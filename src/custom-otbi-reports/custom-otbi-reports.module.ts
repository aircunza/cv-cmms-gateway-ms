import { Module } from '@nestjs/common';
import { BaseCumplimientoEgpController } from './base-cumplimiento-egp/base-cumplimiento-egp.controller';
import { BbddController } from './bbdd/bbdd.controller';
import { NatsModule } from 'src/transports/nats.module';

@Module({
  controllers: [BaseCumplimientoEgpController, BbddController],
  imports: [NatsModule],
})
export class CustomOtbiReportsModule {}
