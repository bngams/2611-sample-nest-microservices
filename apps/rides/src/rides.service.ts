import { randomUUID } from 'node:crypto';
import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import { PRICING } from '@hopla/contracts';
import type {
  EstimateRequest,
  PriceEstimate,
  Ride,
  RideRequest,
} from '@hopla/contracts';

@Injectable()
export class RidesService {
  // In-memory store. Fine for the demo; swap for a DB later.
  private readonly rides = new Map<string, Ride>();

  constructor(
    @Inject('PRICING_SERVICE') private readonly pricing: ClientProxy,
  ) {}

  async request(payload: RideRequest): Promise<Ride> {
    // Ask the Pricing microservice for the fare (TCP call).
    const estimate = await firstValueFrom(
      this.pricing.send<PriceEstimate, EstimateRequest>(PRICING.estimate, {
        distanceKm: payload.distanceKm,
      }),
    );

    const ride: Ride = {
      ...payload,
      id: randomUUID(),
      status: 'requested',
      priceCents: estimate.priceCents,
      requestedAt: new Date().toISOString(),
    };

    this.rides.set(ride.id, ride);
    return ride;
  }

  findOne(id: string): Ride | undefined {
    return this.rides.get(id);
  }
}
