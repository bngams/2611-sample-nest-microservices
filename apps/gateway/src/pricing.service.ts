// Gateway-side pricing use case: forward an estimate request to the Pricing
// microservice over TCP and return its answer.

import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import { PRICING } from '@hopla/contracts';
import type { EstimateRequest, PriceEstimate } from '@hopla/contracts';

@Injectable()
export class PricingService {
  constructor(
    @Inject('PRICING_SERVICE') private readonly pricing: ClientProxy,
  ) {}

  estimate(payload: EstimateRequest): Promise<PriceEstimate> {
    return firstValueFrom(
      this.pricing.send<PriceEstimate, EstimateRequest>(PRICING.estimate, payload),
    );
  }
}
