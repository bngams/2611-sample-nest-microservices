import { Controller, Get } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { PricingService } from './pricing.service.js';
import { PRICING, sleep } from '@hopla/contracts';
import type { EstimateRequest, PriceEstimate } from '@hopla/contracts';

// GET /
@Controller()
export class PricingController {
  constructor(private readonly pricingService: PricingService) {}

  // Communication TCP pattern for price estimation
  @MessagePattern(PRICING.estimate)
  async estimate(@Payload() data: EstimateRequest): Promise<PriceEstimate> {
    // simulate delay
    // await sleep(Number(process.env.PRICING_DELAY_MS ?? 0));
    console.log(`Received estimate request for distance:`, data);
    return this.pricingService.estimate(data.distanceKm);
  }
}
