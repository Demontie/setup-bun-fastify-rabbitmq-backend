import type { IDomainEvent } from '@/domain/core/domain-events/domain-event.interface';
import type { IEventHandler } from '@/domain/ports/messaging/event-handler.interface';

export type EventType = 'DOCUMENT_UPLOADED' | 'DOCUMENT_CONFIRMED';

export class EventHandlerRegistry {
  private static instance: EventHandlerRegistry;
  private handlers = new Map<EventType, IEventHandler<IDomainEvent>[]>();

  private constructor() {}

  static getInstance(): EventHandlerRegistry {
    if (!EventHandlerRegistry.instance) {
      EventHandlerRegistry.instance = new EventHandlerRegistry();
    }
    return EventHandlerRegistry.instance;
  }

  registerHandler<T extends IDomainEvent>(
    eventType: EventType,
    handler: IEventHandler<T>,
  ): void {
    if (!this.handlers.has(eventType)) {
      this.handlers.set(eventType, []);
    }
    this.handlers.get(eventType)!.push(handler as IEventHandler<IDomainEvent>);
  }

  getHandlers(eventType: EventType): IEventHandler<IDomainEvent>[] {
    return this.handlers.get(eventType) || [];
  }

  hasHandlers(eventType: EventType): boolean {
    const handlers = this.handlers.get(eventType);
    return handlers ? handlers.length > 0 : false;
  }

  getTotalHandlersCount(): number {
    let count = 0;
    for (const handlers of this.handlers.values()) {
      count += handlers.length;
    }
    return count;
  }

  getHandlersCountForEvent(eventType: EventType): number {
    const handlers = this.handlers.get(eventType);
    return handlers ? handlers.length : 0;
  }

  getAllRegisteredEventTypes(): EventType[] {
    return Array.from(this.handlers.keys());
  }

  clear(): void {
    this.handlers.clear();
  }
}
