import { Injectable } from '@nestjs/common';
import { PriceEstimate } from '@hopla/contracts';

@Injectable()
export class PricingService {
  estimate(distanceKm: number): PriceEstimate {
    // TODO: implement calc
    console.log(`Estimating price for distance: ${distanceKm} km`);
    return {
      distanceKm,
      priceCents: Math.round(distanceKm * 2.5),
      currency: 'EUR',
    };
  }
}
