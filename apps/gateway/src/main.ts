import { NestFactory } from '@nestjs/core';
import { PORTS } from '@hopla/contracts';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // Gateway is the only HTTP app; its port lives in the shared contract.
  await app.listen(process.env.PORT ?? PORTS.gateway);
}
await bootstrap();
