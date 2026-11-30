// AppService handles the core business logic for the Gateway application.
// Eg: Call to Pricing microservice to fetch pricing details.
// PRICING.estimate should be called to get the estimated pricing details from the Pricing microservice.
// (TCP Call)

import { EstimateRequest, PRICING, RIDES } from '@hopla/contracts';
import type { Ride, RideRequest } from '@hopla/contracts';
import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class AppService {
    //  constructor to inject the PRICING_SERVICE and RIDES_SERVICE client proxies.
    constructor(
        @Inject('PRICING_SERVICE') private pricing: ClientProxy,
        @Inject('RIDES_SERVICE') private rides: ClientProxy,
    ) {}


    // Method to call the PRICING microservice to get estimated pricing details.
    // This will use the injected ClientProxy to make a TCP call to the PRICING service.
    async getEstimatedPricingDetails(payload: EstimateRequest) {
        return firstValueFrom(this.pricing.send(PRICING.estimate, payload));
    }

    // Request a new ride via the RIDES microservice (which prices it in turn).
    async requestRide(payload: RideRequest): Promise<Ride> {
        return firstValueFrom(this.rides.send<Ride, RideRequest>(RIDES.request, payload));
    }

    // Fetch an existing ride by id via the RIDES microservice.
    // The microservice emits no value when the ride is unknown, so we fall back
    // to undefined (instead of an EmptyError) and surface a clean 404.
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
}
