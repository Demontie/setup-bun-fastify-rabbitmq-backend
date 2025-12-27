import type { ExampleCreated } from '@/domain/events/domain-event/example-created.event';

export class ExampleDomainEventHandler {
  async handle(event: ExampleCreated): Promise<void> {
    // Apenas processamento in-memory, sem mensageria
    console.log(`Sending welcome email to: ${event.aggregateId}`);
    console.log(
      `Email content: Welcome ${event.aggregateId}! Your account has been created.`,
    );

    console.log(`Welcome email sent to: ${event.aggregateId}`);
  }
}
