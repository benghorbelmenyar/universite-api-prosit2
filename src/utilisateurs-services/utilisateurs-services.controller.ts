import { Body, Controller, Post, Get, Param, Patch, Delete, NotFoundException } from "@nestjs/common";
import {  UtilisateursServicesService } from "./utilisateurs-services.service";
import { CreateUtilisateurDto } from "./dto/create-utilisateur.dto";
import type { Utilisateur } from './utilisateurs-services.service';



@Controller('utilisateurs')
export class UtilisateursServicesController{
    constructor(private readonly utilisateursService:UtilisateursServicesService){}

    //create

    @Post ()
    create(@Body() dto : CreateUtilisateurDto): Utilisateur
    {return this.utilisateursService.create(dto);

    }
    // read all
 
      @Get()

    findAll():Utilisateur[]
    {
        return this.utilisateursService.findAll();
    }
  // READ ONE
  @Get(':id')
  findOne(@Param('id') id: string): Utilisateur {
    const user = this.utilisateursService.findOne(+id);
    if (!user) throw new NotFoundException(`Utilisateur #${id} introuvable`);
    return user;
  }
   // UPDATE
  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: Partial<CreateUtilisateurDto>): Utilisateur {
    return this.utilisateursService.update(+id, dto);
  }

    // DELETE
  @Delete(':id')
  remove(@Param('id') id: string): Utilisateur {
    return this.utilisateursService.remove(+id);
  }

}
