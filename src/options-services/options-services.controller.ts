import { Body, Controller, Post, Get, Param, Patch, Delete, NotFoundException } from "@nestjs/common";
import { OptionsServicesService } from "./options-services.service";
import type { Option } from "./options-services.service"; 
import { CreateOptionDto } from "./dto/create-option.dto";

@Controller('options')
export class OptionsServicesController {
  constructor(private readonly optionsService: OptionsServicesService) {}

  // CREATE
  @Post()
  create(@Body() dto: CreateOptionDto): Option {
    return this.optionsService.create(dto);
  }

  // READ ALL
  @Get()
  findAll(): Option[] {
    return this.optionsService.findAll();
  }

  // READ ONE
  @Get(':id')
  findOne(@Param('id') id: string): Option {
    return this.optionsService.findOne(+id);
  }

  // UPDATE
  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: Partial<CreateOptionDto>): Option {
    return this.optionsService.update(+id, dto);
  }

  // DELETE
  @Delete(':id')
  remove(@Param('id') id: string): Option {
    return this.optionsService.remove(+id);
  }
}
