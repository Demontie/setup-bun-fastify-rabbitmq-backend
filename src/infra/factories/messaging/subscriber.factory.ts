import type { IMessageSubscriber } from '@/domain/ports/messaging/message-subscriber.interface';
import type { ISubscriber } from '@/domain/ports/messaging/subscriber.interface';
import { ExampleCreatedSubscriber } from '@/infra/messaging/subscribers/example-created.subscriber';

export class SubscriberFactory {
  static getSubscribers(messageBroker: IMessageSubscriber): ISubscriber[] {
    return [new ExampleCreatedSubscriber(messageBroker)];
  }
}
