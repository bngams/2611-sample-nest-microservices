import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { PORTS } from '@hopla/contracts';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';

@Module({
  imports: [
    // service declaration for the Gateway application
    // register PRICING and RIDES microservices
    ClientsModule.register([
      {
        name: 'PRICING_SERVICE',
        transport: Transport.TCP,
        options: {
          host: process.env.PRICING_HOST ?? '127.0.0.1',
          port: Number(process.env.PRICING_PORT ?? PORTS.pricing),
        },
      },
      {
        name: 'RIDES_SERVICE',
        transport: Transport.TCP,
        options: {
          host: process.env.RIDES_HOST ?? '127.0.0.1',
          port: Number(process.env.RIDES_PORT ?? PORTS.rides),
        },
      },
    ]),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
