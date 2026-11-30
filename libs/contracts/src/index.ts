// TODO: split according to SOLID principles (many files: settings, types, constants...)

// SETTINGS CONSTANTS
export const PORTS = { gateway: 28700, rides: 28711, pricing: 28712 } as const;

// CODE CONSTANTS
export const RIDES = { 
  request: 'rides.request', 
  findOne: 'rides.find-one', 
  complete: 'rides.complete' 
} as const;

export const PRICING = { estimate: 'pricing.estimate' } as const;

// RABBITMQ (async: rides deposits an invoicing command and answers right away)
export const RABBITMQ = {
  url: 'amqp://hopla:hopla@127.0.0.1:28720',
  invoicingQueue: 'invoicing.commands',
} as const;

export const INVOICING = { generate: 'invoice.generate' } as const;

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
  status: 'requested' | 'completed';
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

export interface GenerateInvoice {
  rideId: string;
  riderId: string;
  priceCents: number;
}

// GLOBAL UTILS
export function sleep(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}