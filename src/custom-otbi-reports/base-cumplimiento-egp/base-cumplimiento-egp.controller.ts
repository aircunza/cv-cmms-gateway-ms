import { Controller, Get, Inject, Query, UseGuards } from '@nestjs/common';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { catchError } from 'rxjs';
import { AuthGuard } from 'src/auth/guards/auth.guard';
import { NATS_SERVICE } from 'src/config';
import { FindAllCustomReportDto } from '../dto';
import { parseFindAllQuery } from '../custom-report-query';

@Controller('custom-otbi-reports/base-cumplimiento-egp')
export class BaseCumplimientoEgpController {
  constructor(@Inject(NATS_SERVICE) private readonly client: ClientProxy) {}

  @UseGuards(AuthGuard)
  @Get()
  findAll(@Query() dto: FindAllCustomReportDto) {
    return this.client
      .send('base.cumplimiento.egp.find.all', parseFindAllQuery(dto))
      .pipe(
        catchError((error: unknown) => {
          throw new RpcException(
            typeof error === 'object' && error !== null ? error : String(error),
          );
        }),
      );
  }
}
