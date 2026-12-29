import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  const prefix = process.env.APP_PREFIX ?? '';

  // Serve config.json relative to prefix so frontend can fetch it
  // without knowing the prefix in advance
  app.use(`${prefix}/config.json`, (_req: any, res: any) => {
    res.json({ prefix });
  });

  // Serve static files (index.html, assets) under the prefix
  app.useStaticAssets(join(__dirname, '..', 'public'), {
    prefix: prefix || '/',
  });

  if (prefix) {
    app.setGlobalPrefix(prefix);
  }

  await app.listen(3000);
  console.log(`Squid Manager running on :3000 (prefix: "${prefix}")`);
}

bootstrap();