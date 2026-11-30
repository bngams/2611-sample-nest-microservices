import { NestFactory } from '@nestjs/core';
import { type MicroserviceOptions, Transport } from '@nestjs/microservices';
import { PORTS } from '@hopla/contracts';
import { RidesModule } from './rides.module.js';

// Rides is a TCP microservice (same shape as Pricing), not an HTTP app.
// It listens for the RIDES.* message patterns coming from the Gateway.
const app = await NestFactory.createMicroservice<MicroserviceOptions>(RidesModule, {
  transport: Transport.TCP,
  options: {
    host: process.env.RIDES_HOST ?? '127.0.0.1',
    port: Number(process.env.RIDES_PORT ?? PORTS.rides),
  },
});

await app.listen();
