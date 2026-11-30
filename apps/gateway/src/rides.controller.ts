// HTTP surface for rides: only responsible for the REST mapping (routes, status
// codes, body/param binding). It delegates every decision to RidesService.

import { Body, Controller, Get, Logger, Param, Post } from '@nestjs/common';
import type { RideRequest } from '@hopla/contracts';
import { RidesService } from './rides.service.js';

@Controller('rides')
export class RidesController {
  private readonly logger = new Logger(RidesController.name);

  constructor(private readonly ridesService: RidesService) {}

  @Post()
  async requestRide(@Body() body: RideRequest) {
    this.logger.log(`ride request: ${JSON.stringify(body)}`);
    return this.ridesService.requestRide(body);
  }

  @Get(':id')
  async findRide(@Param('id') id: string) {
    this.logger.log(`ride lookup for id: ${id}`);
    return this.ridesService.findRide(id);
  }

  // GET Rides Complete @MessagePattern(RIDES.complete)
  @Get(':id/complete')
  async completeRide(@Param('id') id: string) {
    this.logger.log(`ride complete for id: ${id}`);
    return this.ridesService.completeRide(id);
  }
}
