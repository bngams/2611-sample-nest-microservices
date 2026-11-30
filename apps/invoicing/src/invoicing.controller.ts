import { Controller } from '@nestjs/common';
import { Ctx, EventPattern, Payload, RmqContext } from '@nestjs/microservices';
import { INVOICING } from '@hopla/contracts';
import type { GenerateInvoice } from '@hopla/contracts';
import { InvoicingService } from './invoicing.service.js';

@Controller()
export class InvoicingController {
  constructor(private readonly invoicingService: InvoicingService) {}

  // Fire-and-forget: rides emits this event and does NOT wait for us. Because
  // the queue uses manual ack (noAck: false, see main.ts), we ack the message
  // ourselves only after the invoice is generated. If this process crashes
  // before the ack, RabbitMQ redelivers the message (redelivered === true).
  @EventPattern(INVOICING.generate)
  // `rawContext` is typed `unknown` on purpose: the @EventPattern typed overload
  // declares handler args as `...args: unknown[]`, so a directly-typed RmqContext
  // param is rejected under strictFunctionTypes. @Ctx() still injects an
  // RmqContext at runtime; we just narrow it here.
  async generate(@Payload() data: GenerateInvoice, @Ctx() rawContext: unknown) {
    const context = rawContext as RmqContext;
    const channel = context.getChannelRef();
    const originalMsg = context.getMessage();
    const redelivered = originalMsg.fields.redelivered;

    await this.invoicingService.generate(data.rideId, data.priceCents, redelivered);

    channel.ack(originalMsg);
  }
}
