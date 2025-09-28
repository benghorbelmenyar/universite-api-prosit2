import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateOptionDto } from "./dto/create-option.dto";
export type Option = CreateOptionDto & { id: number };


@Injectable()
export class OptionsServicesService {
     private options: Option[] = [];

  // CREATE
  create(dto: CreateOptionDto): Option {
    const newOption: Option = { id: Date.now(), ...dto };
    this.options.push(newOption);
    return newOption;
  }

  // READ ALL
  findAll(): Option[] {
    return this.options;
  }
  // READ ONE
  findOne(id: number): Option {
    const option = this.options.find(o => o.id === id);
    if (!option) throw new NotFoundException(`Option #${id} introuvable`);
    return option;
  }

  // UPDATE
  update(id: number, dto: Partial<CreateOptionDto>): Option {
    const option = this.findOne(id);
    Object.assign(option, dto);
    return option;
  }

  // DELETE
  remove(id: number): Option {
    const index = this.options.findIndex(o => o.id === id);
    if (index === -1) throw new NotFoundException(`Option #${id} introuvable`);
    const deleted = this.options.splice(index, 1);
    return deleted[0];
  }

}
