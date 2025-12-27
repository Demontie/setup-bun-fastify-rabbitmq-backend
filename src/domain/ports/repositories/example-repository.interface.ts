// import type { IBaseRepository } from '@/domain/core/repository.base';
import type { Example } from '@/domain/entities/example.entity';

export interface IExampleRepository {
  // extends IBaseRepository<Example>
  create(entity: Example): Promise<Example>;
}
