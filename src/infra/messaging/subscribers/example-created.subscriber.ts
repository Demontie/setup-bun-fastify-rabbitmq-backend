import { ExampleCreatedIntegrationEvent } from '@/domain/events/integration-event/example-created.integration.event';
import type { IMessageSubscriber } from '@/domain/ports/messaging/message-subscriber.interface';
import type { ISubscriber } from '@/domain/ports/messaging/subscriber.interface';

export class ExampleCreatedSubscriber implements ISubscriber {
  public readonly name = ExampleCreatedSubscriber.name;
  public readonly topic = ExampleCreatedIntegrationEvent.getEventName();
  private isSubscriberRunning = false;

  constructor(private readonly messageBroker: IMessageSubscriber) {}

  async start(): Promise<void> {
    if (this.isSubscriberRunning) {
      console.warn(`⚠️ ${this.name} is already running`);
      return;
    }

    this.messageBroker.subscribe(this.topic, async (message) => {
      await this.handleMessage(message);
    });

    this.isSubscriberRunning = true;
    console.log(`🔄 ${this.name} started`);
  }

  async stop(): Promise<void> {
    this.isSubscriberRunning = false;
    console.log(`🛑 ${this.name} stopped`);
  }

  isRunning(): boolean {
    return this.isSubscriberRunning;
  }

  private async handleMessage(message: any): Promise<void> {
    try {
      console.log(`📨 ${this.name} processing:`, message);
      await this.processNotification(message);
      console.log(`✅ ${this.name} processed successfully`);
    } catch (error) {
      console.error(`❌ ${this.name} error:`, error);
      throw error;
    }
  }

  private async processNotification(message: any): Promise<void> {
    console.log(`Notify consumer about new example ${message.aggregateId}`);
    await new Promise((resolve) => setTimeout(resolve, 50));
  }
}
