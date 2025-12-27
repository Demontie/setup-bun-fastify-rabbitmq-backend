// import { IEventHandler } from '@/domain/ports/messaging/event-handler.interface';
// import { DocumentUploadedEvent } from '@/domain/events/domain-event/document-uploaded.event';
// import { IMessagePublisher } from '@/domain/ports/messaging/message-publisher.interface';
// import { MessagingRegistry } from '@/infra/messaging/config/messaging.registry';
// import { getIntegrationEventQueue } from '@/infra/messaging/config/messaging.config';

// export class SendConfirmationEmailHandler implements IEventHandler<DocumentUploadedEvent> {
//   private messagingRegistry: MessagingRegistry;

//   constructor(
//     private messagePublisher: IMessagePublisher,
//     messagingRegistry?: MessagingRegistry,
//   ) {
//     this.messagingRegistry = messagingRegistry ?? MessagingRegistry.getInstance();
//   }

//   async handle(event: DocumentUploadedEvent): Promise<void> {
//     // Simular envio de email
//     console.log(`📧 Enviando email de confirmação para usuário ${event.userId}`);
//     console.log(`📄 Documento: ${event.documentUrl}`);

//     // Simular processamento
//     await new Promise((resolve) => setTimeout(resolve, 1000));

//     // Publicar evento de integração - AGORA COM O MÉTODO CORRETO
//     const integrationEvent = {
//       userId: event.userId,
//       documentUrl: event.documentUrl,
//       confirmedAt: new Date(),
//       eventType: 'DOCUMENT_CONFIRMED',
//     };

//     // Obter configuração do exchange de integration event
//     const integrationEventQueueKey = getIntegrationEventQueue('DOCUMENT_CONFIRMED');
//     const integrationEventConfig = this.messagingRegistry.getQueueConfig(integrationEventQueueKey);

//     await this.messagePublisher.publishMessage(integrationEventConfig.exchange, integrationEvent);

//     console.log(
//       `✅ Email confirmado e evento de integração publicado para usuário ${event.userId}`,
//     );
//   }
// }
