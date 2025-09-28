import { Module } from '@nestjs/common';
import { OptionsServicesService } from './options-services.service';
import { OptionsServicesController } from './options-services.controller';

@Module({
  controllers: [OptionsServicesController],
  providers: [OptionsServicesService],
})
export class OptionsServicesModule {}
