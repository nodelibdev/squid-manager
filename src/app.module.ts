import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { WhitelistModule } from './whitelist/whitelist.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    WhitelistModule,
  ],
})
export class AppModule {}
