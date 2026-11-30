// Single responsibility: declare *how* the Gateway reaches the downstream
// microservices (transport + address). Controllers/services depend on the
// injected ClientProxy tokens, not on this wiring — swap TCP for something
// else here without touching the business code.

import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { PORTS } from '@hopla/contracts';

@Module({
  imports: [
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
  // Re-export so any module importing GatewayClientsModule gets the clients.
  exports: [ClientsModule],
})
export class GatewayClientsModule {}
