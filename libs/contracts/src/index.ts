// TODO: split according to SOLID principles (many files: settings, types, constants...)

// SETTINGS CONSTANTS
export const PORTS = { gateway: 28700, rides: 28711, pricing: 28712 } as const;

// CODE CONSTANTS 
export const RIDES = { request: 'rides.request', findOne: 'rides.find-one' } as const;
export const PRICING = { estimate: 'pricing.estimate' } as const;

// TYPES 
// diff. from TS classes
// we want JSON data formats => types (no instanciation new MyObject...)

// export type RideRequest = {
//     riderId: string, 
//     // ...
// }

export interface RideRequest {
  riderId: string;
  pickup: string;
  dropoff: string;
  distanceKm: number;
}

export interface Ride extends RideRequest {
  id: string;
  status: 'requested';
  priceCents: number;
  requestedAt: string;
}

export interface EstimateRequest {
  distanceKm: number;
}

export interface PriceEstimate {
  distanceKm: number;
  priceCents: number;
  currency: 'EUR';
}

// GLOBAL UTILS
export function sleep(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}