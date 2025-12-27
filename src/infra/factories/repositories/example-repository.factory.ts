import type { IExampleRepository } from '@/domain/ports/repositories/example-repository.interface';
import { DrizzleExampleRepository } from '@/infra/db/drizzle/repositories/drizzle-example-repository';

export class ExampleRepositoryFactory {
  static create(): IExampleRepository {
    return new DrizzleExampleRepository();
  }
}
