import { NestFactory } from '@nestjs/core';
import { type MicroserviceOptions, Transport } from '@nestjs/microservices';
import { RABBITMQ } from '@hopla/contracts';
import { InvoicingModule } from './invoicing.module.js';

// Invoicing is a pure RabbitMQ consumer: it listens on the invoicing queue and
// has no HTTP surface. We keep manual ack (noAck: false) so a message is only
// removed from the queue once the invoice is actually generated — if the process
// crashes mid-work, RabbitMQ redelivers it.
const app = await NestFactory.createMicroservice<MicroserviceOptions>(
  InvoicingModule,
  {
    transport: Transport.RMQ,
    options: {
      urls: [RABBITMQ.url],
      queue: RABBITMQ.invoicingQueue,
      noAck: false,
      queueOptions: {
        durable: true, // the queue survives a broker restart
      },
    },
  },
);

await app.listen();
