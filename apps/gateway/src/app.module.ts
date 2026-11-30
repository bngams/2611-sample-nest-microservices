// The Gateway is the single HTTP entry point. Its root module just assembles the
// per-domain controllers/services and the client wiring. Each concern lives in
// its own file (SOLID): clients.module (transport), {rides,pricing}.controller
// (HTTP surface), {rides,pricing}.service (use cases).

import { Module } from '@nestjs/common';
import { GatewayClientsModule } from './clients.module.js';
import { RidesController } from './rides.controller.js';
import { RidesService } from './rides.service.js';
import { PricingController } from './pricing.controller.js';
import { PricingService } from './pricing.service.js';

@Module({
  imports: [GatewayClientsModule],
  controllers: [RidesController, PricingController],
  providers: [RidesService, PricingService],
})
export class AppModule {}
