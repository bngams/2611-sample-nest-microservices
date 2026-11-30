import { randomUUID } from 'node:crypto';
import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import { INVOICING, PRICING } from '@hopla/contracts';
import type {
  EstimateRequest,
  GenerateInvoice,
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
    @Inject('INVOICING_SERVICE') private readonly invoicing: ClientProxy,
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

    // Drop an invoicing command on the queue and return immediately — we do NOT
    // wait for the (slow) PDF generation. emit() is fire-and-forget.
    this.invoicing.emit<void, GenerateInvoice>(INVOICING.generate, {
      rideId: ride.id,
      riderId: ride.riderId,
      priceCents: ride.priceCents,
    });

    return ride;
  }

  findOne(id: string): Ride | undefined {
    return this.rides.get(id);
  }

  complete(id: string): Ride {
    const ride = this.findOne(id);
    if (!ride) {
      throw new Error(`Ride ${id} not found`);
    } 
    ride.status = 'completed';
    this.invoicing.emit<void, GenerateInvoice>(INVOICING.generate, {
      rideId: ride.id,
      riderId: ride.riderId,
      priceCents: ride.priceCents,
    });
    return ride;
  }
}
