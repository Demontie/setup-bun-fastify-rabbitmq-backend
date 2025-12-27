import type { FastifyReply, FastifyRequest } from 'fastify';
// import type { ExampleDto } from '@/app/dtos/example/example.dto';

import { ExampleUseCase } from '@/app/use-case/example/example.usecase';

import { ExampleRepositoryFactory } from '@/infra/factories/repositories/example-repository.factory';

import { AppError } from '@/shared/erros/base.error';

export class ExampleController {
  static async submit(req: FastifyRequest, res: FastifyReply) {
    try {
      const useCase = new ExampleUseCase(ExampleRepositoryFactory.create());

      await useCase.execute(req.body as any);
      return res.status(200).send({ ok: 'ok' });
    } catch (error: any) {
      const status = error instanceof AppError ? error.statusCode : 400;
      const message = error instanceof Error ? error.message : 'Unknown error';
      return res.status(status).send(message);
    }
  }
}
