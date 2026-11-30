import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { PORTS, RABBITMQ } from '@hopla/contracts';
import { RidesController } from './rides.controller.js';
import { RidesService } from './rides.service.js';

@Module({
  imports: [
    ClientsModule.register([
      // Pricing: synchronous TCP request/response (rides needs the fare now).
      {
        name: 'PRICING_SERVICE',
        transport: Transport.TCP,
        options: {
          host: process.env.PRICING_HOST ?? '127.0.0.1',
          port: Number(process.env.PRICING_PORT ?? PORTS.pricing),
        },
      },
      // Invoicing: asynchronous RabbitMQ. Rides drops a command on the queue and
      // answers the rider right away; the (slow) invoice is generated later.
      {
        name: 'INVOICING_SERVICE',
        transport: Transport.RMQ,
        options: {
          urls: [RABBITMQ.url],
          queue: RABBITMQ.invoicingQueue,
          queueOptions: {
            durable: true,
          },
        },
      },
    ]),
  ],
  controllers: [RidesController],
  providers: [RidesService],
})
export class RidesModule {}
