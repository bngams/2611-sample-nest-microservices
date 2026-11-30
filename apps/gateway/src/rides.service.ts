// Gateway-side rides use case: translate an HTTP call into a TCP message to the
// Rides microservice. No business rule here (that lives in the Rides service),
// only the request/response plumbing + turning "not found" into a clean 404.

import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import { RIDES } from '@hopla/contracts';
import type { Ride, RideRequest } from '@hopla/contracts';

@Injectable()
export class RidesService {
  constructor(
    @Inject('RIDES_SERVICE') private readonly rides: ClientProxy,
  ) {}

  // Request a new ride via the RIDES microservice (which prices it in turn).
  requestRide(payload: RideRequest): Promise<Ride> {
    return firstValueFrom(
      this.rides.send<Ride, RideRequest>(RIDES.request, payload),
    );
  }

  // Fetch an existing ride by id. The microservice emits no value when the ride
  // is unknown, so we fall back to undefined (instead of an EmptyError) and
  // surface a clean 404.
  async findRide(id: string): Promise<Ride> {
    const ride = await firstValueFrom(
      this.rides.send<Ride | undefined, string>(RIDES.findOne, id),
      { defaultValue: undefined },
    );
    if (!ride) {
      throw new NotFoundException(`Ride ${id} not found`);
    }
    return ride;
  }

  // complete an existing ride by id. The microservice emits no value when the ride
  // is unknown, so we fall back to undefined and surface a clean 404.
  async completeRide(id: string): Promise<Ride> {
    const ride = await firstValueFrom(
      this.rides.send<Ride | undefined, string>(RIDES.complete, id),
      { defaultValue: undefined },
    );
    if (!ride) {
      throw new NotFoundException(`Ride ${id} not found`);
    }
    return ride;
  }
}
