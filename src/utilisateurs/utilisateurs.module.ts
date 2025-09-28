import { Module } from '@nestjs/common';
import { UtilisateursServicesService } from '../utilisateurs-services/utilisateurs-services.service';
import { UtilisateursServicesController } from '../utilisateurs-services/utilisateurs-services.controller';


@Module({
  controllers: [UtilisateursServicesController],
  providers: [UtilisateursServicesService],
})
export class UtilisateursModule {}
