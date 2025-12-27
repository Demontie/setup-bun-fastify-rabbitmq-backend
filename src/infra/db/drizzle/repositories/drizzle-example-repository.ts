import { Example } from '@/domain/entities/example.entity';
import type { IExampleRepository } from '@/domain/ports/repositories/example-repository.interface';
import { DrizzleClientService } from '../drizzle-client';
import { schema } from '../schemas';

export class DrizzleExampleRepository implements IExampleRepository {
  protected db: any;

  constructor() {
    const instance = DrizzleClientService.getInstance();
    this.db = instance.getClient();
  }

  async create(entity: Example): Promise<Example> {
    const doc = this.toModel(entity);

    const result = await this.db
      .insert(schema.examples)
      .values(doc)
      .returning();

    if (result.length === 0) {
      throw new Error('Failed to create entity');
    }

    return this.toDomain(result[0]);
  }

  toModel(entity: Example): typeof schema.examples.$inferInsert {
    return {
      id: entity.id,
      name: entity.name,
      created_at: entity.createdAt,
      updated_at: entity.updatedAt,
    };
  }

  toDomain(dbUser: typeof schema.examples.$inferSelect): Example {
    return Example.create({
      id: dbUser.id,
      name: dbUser.name,
      createdAt: dbUser.created_at,
      updatedAt: dbUser.updated_at,
    });
  }
}
