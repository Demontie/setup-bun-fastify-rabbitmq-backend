import type { FastifyInstance } from 'fastify';
import { ExampleController } from '../controllers/example.controller';

export async function exampleRoutes(fastify: FastifyInstance) {
  fastify.post('/example', ExampleController.submit);
}
