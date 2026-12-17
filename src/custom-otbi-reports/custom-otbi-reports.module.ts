import { Module } from '@nestjs/common';
import { BaseCumplimientoEgpController } from './base-cumplimiento-egp/base-cumplimiento-egp.controller';
import { BbddController } from './bbdd/bbdd.controller';
import { BasePerdidasItemMfgRptController } from './base-perdidas-item-mfg-rpt/base-perdidas-item-mfg-rpt.controller';
import { NatsModule } from 'src/transports/nats.module';

@Module({
  controllers: [
    BaseCumplimientoEgpController,
    BbddController,
    BasePerdidasItemMfgRptController,
  ],
  imports: [NatsModule],
})
export class CustomOtbiReportsModule {}
