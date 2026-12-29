import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  // Normalize: strip leading/trailing slashes → "squid-manager"
  const prefixNoSlash = (process.env.APP_PREFIX ?? '').replace(/^\/|\/$/g, '');
  // With leading slash → "/squid-manager", or "" if no prefix
  const prefix = prefixNoSlash ? `/${prefixNoSlash}` : '';

  // Serve config.json at /<prefix>/config.json (or /config.json if no prefix)
  app.use(`${prefix}/config.json`, (_req: any, res: any) => {
    res.json({ prefix });
  });

  // Static files served from "/" — nginx strips the prefix before forwarding
  app.useStaticAssets(join(__dirname, '..', 'public'));

  // API routes under /<prefix>/api/...
  if (prefixNoSlash) {
    app.setGlobalPrefix(`${prefixNoSlash}/api`);
  } else {
    app.setGlobalPrefix('api');
  }

  await app.listen(3000);
  console.log(`Squid Manager running on :3000 (prefix: "${prefix}")`);
}

bootstrap();