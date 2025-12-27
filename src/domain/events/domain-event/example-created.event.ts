import type { IDomainEvent } from '@/domain/core/domain-events/domain-event.interface';

export class ExampleCreated implements IDomainEvent {
  readonly eventVersion: number = 1;
  readonly occurredOn: Date;

  constructor(
    public readonly aggregateId: string,
    public readonly address: string,
  ) {
    this.occurredOn = new Date();
  }
}
