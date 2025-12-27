import { ExampleCreated } from '@/domain/events/domain-event/example-created.event';
import { ExampleCreatedIntegrationEvent } from '@/domain/events/integration-event/example-created.integration.event';

import { ExampleDomainEventHandler } from '@/infra/handlers/example.handler';

import type { IntegrationEventsPublisher } from '@/infra/messaging/integration-events.publisher';
import type { DomainEventManager } from '@/shared/domain-event-emitter';

export class DomainEventRegistrationService {
  constructor(
    private readonly domainEventManager: DomainEventManager,
    private readonly integrationEventsPublisher: IntegrationEventsPublisher,
  ) {}

  /**
   * Registra todos os handlers de eventos de domínio
   */
  registerDomainEvent(): void {
    const consumerCreatedHandler = new ExampleDomainEventHandler();
    const domainEvents = [
      {
        event: ExampleCreated.name,
        handler: (data: ExampleCreated) => consumerCreatedHandler.handle(data),
      },
    ];

    domainEvents.forEach(({ event, handler }) => {
      this.domainEventManager.register(event, handler);
    });

    console.log('✅ Domain event handlers registered');
  }

  /**
   * Registra todos os handlers de eventos de integração
   */
  registerIntegrationEvent(): void {
    // ✅ Múltiplos eventos de forma limpa
    const integrationEvents = [
      {
        event: ExampleCreated.name,
        handler: async (event: ExampleCreated) => {
          const integrationEvent = new ExampleCreatedIntegrationEvent(event);
          await this.integrationEventsPublisher.handle(integrationEvent);
        },
      },
    ];

    integrationEvents.forEach(({ event, handler }) => {
      this.domainEventManager.registerForIntegrationEvent(event, handler);
    });

    console.log('✅ Integration event handlers registered');
  }
}
