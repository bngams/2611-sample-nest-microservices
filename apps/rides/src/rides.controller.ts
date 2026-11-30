import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { RidesService } from './rides.service.js';
import { RIDES } from '@hopla/contracts';
import type { Ride, RideRequest } from '@hopla/contracts';

@Controller()
export class RidesController {
  constructor(private readonly ridesService: RidesService) {}

  // Create a ride: prices it via the Pricing service, then stores it.
  @MessagePattern(RIDES.request)
  request(@Payload() data: RideRequest): Promise<Ride> {
    console.log('Received ride request:', data);
    return this.ridesService.request(data);
  }

  // Look up a previously created ride by its id.
  @MessagePattern(RIDES.findOne)
  findOne(@Payload() id: string): Ride | undefined {
    console.log('Received ride lookup for id:', id);
    return this.ridesService.findOne(id);
  }

  // Complete an existing ride by id.
  @MessagePattern(RIDES.complete)
  complete(@Payload() id: string): Ride {
    console.log('Received ride complete for id:', id);
    return this.ridesService.complete(id);
  }
}
