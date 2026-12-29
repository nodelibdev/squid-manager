import { NestFactory } from '@nestjs/core';
import type { Request, Response } from 'express';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';
import { AppModule } from './app.module';
import { APP_PREFIX, API_PREFIX } from './config';

async function bootstrap() {
  // Fail fast: never start without an API token
  if (!process.env.AUTH_TOKEN) throw new Error('AUTH_TOKEN is required');

  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  app.setGlobalPrefix(API_PREFIX);

  // Runtime config for the frontend; registered before static files so it always wins
  app.getHttpAdapter().get('/config.json', (_req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    res.json({ prefix: APP_PREFIX });
  });

  // Static UI is always served at "/": nginx strips the prefix before proxying
  app.useStaticAssets(join(__dirname, '..', 'public'));
  app.enableShutdownHooks();

  await app.listen(Number(process.env.PORT) || 3000, '0.0.0.0');
  console.log(`Squid Manager running on :3000 (prefix: "${APP_PREFIX}"), API at /${API_PREFIX}`);
}

bootstrap();