// AppController handles incoming HTTP requests for the Gateway application.
// It delegates the business logic to the AppService.
// Eg: Call to Pricing microservice to fetch pricing details.

import { Controller, Get, Param, Post, Body } from '@nestjs/common';
import type { EstimateRequest, RideRequest } from '@hopla/contracts';
import { AppService } from './app.service.js';

@Controller()
export class AppController {
    constructor(private readonly appService: AppService) {}

    @Post('estimate-pricing')
    async getEstimatedPricingDetails(@Body() query: EstimateRequest) {
        console.log(`Received estimate request with payload:`, query);
        return this.appService.getEstimatedPricingDetails(query);
    }

    @Post('rides')
    async requestRide(@Body() body: RideRequest) {
        console.log(`Received ride request with payload:`, body);
        return this.appService.requestRide(body);
    }

    @Get('rides/:id')
    async findRide(@Param('id') id: string) {
        console.log(`Received ride lookup for id:`, id);
        return this.appService.findRide(id);
    }
}
