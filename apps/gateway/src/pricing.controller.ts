// HTTP surface for pricing estimates. REST mapping only; logic lives in
// PricingService.

import { Body, Controller, Logger, Post } from '@nestjs/common';
import type { EstimateRequest } from '@hopla/contracts';
import { PricingService } from './pricing.service.js';

@Controller('estimate-pricing')
export class PricingController {
  private readonly logger = new Logger(PricingController.name);

  constructor(private readonly pricingService: PricingService) {}

  @Post()
  async estimate(@Body() query: EstimateRequest) {
    this.logger.log(`estimate request: ${JSON.stringify(query)}`);
    return this.pricingService.estimate(query);
  }
}
