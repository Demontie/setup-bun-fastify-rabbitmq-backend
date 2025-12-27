import type { IIntegrationEvent } from '@/domain/core/domain-events/integration-event.interface';
import type { ExampleCreated } from '../domain-event/example-created.event';

const eventName = 'example.created';
export class ExampleCreatedIntegrationEvent
  implements IIntegrationEvent<ExampleCreated>
{
  readonly eventVersion: number = 1;
  readonly occurredOn: Date;
  readonly eventName: string = eventName;
  readonly payload: any;

  constructor(domainEvent: ExampleCreated) {
    this.occurredOn = new Date();
    this.payload = {
      aggregateId: domainEvent.aggregateId,
      address: domainEvent.address,
    };
  }

  static getEventName(): string {
    return eventName;
  }
}
