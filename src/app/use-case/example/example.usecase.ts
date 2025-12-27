import type { ExampleDto } from '@/app/dtos/example/example.dto';
import { Example } from '@/domain/entities/example.entity';
import type { IExampleRepository } from '@/domain/ports/repositories/example-repository.interface';
import { DomainEventManager } from '@/shared/domain-event-emitter';
import { ResourceNotFoundError } from '@/shared/erros';

export class ExampleUseCase {
  constructor(private readonly exampleRepository: IExampleRepository) {}

  async execute(dto: ExampleDto) {
    const example = await this.exampleRepository.findById(dto.exampleId);
    if (!example) {
      throw new ResourceNotFoundError('Example');
    }

    const updatedExample = Example.create({
      name: dto.name,
    });

    const created = await this.exampleRepository.create(updatedExample);

    const eventManager = DomainEventManager.getInstance();
    await eventManager.publish(created);
    await eventManager.publishForIntegrationEvent(created);

    return created.toJSON();
  }
}
