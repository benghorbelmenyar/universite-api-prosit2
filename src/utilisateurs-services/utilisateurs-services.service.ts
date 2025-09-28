import { Injectable , NotFoundException} from '@nestjs/common';
import {CreateUtilisateurDto} from './dto/create-utilisateur.dto';


export type Utilisateur = CreateUtilisateurDto & { id: number };

@Injectable()
export class UtilisateursServicesService {
    private utilisateurs: Utilisateur[] = []; 
    create (dto:CreateUtilisateurDto){
        const newUtilisateur = {id: Date.now(), ...dto};
        this.utilisateurs.push(newUtilisateur);
        return newUtilisateur ;


    }
    findAll(){
        return this.utilisateurs ;
    }
     // READ ONE
  findOne(id: number): Utilisateur {
    const user = this.utilisateurs.find(u => u.id === id);
    if (!user) throw new NotFoundException(`Utilisateur #${id} introuvable`);
    return user;
  }

  // UPDATE
  update(id: number, dto: Partial<CreateUtilisateurDto>): Utilisateur {
    const user = this.findOne(id);
    Object.assign(user, dto);
    return user;
  }
   // DELETE
  remove(id: number): Utilisateur {
    const index = this.utilisateurs.findIndex(u => u.id === id);
    if (index === -1) throw new NotFoundException(`Utilisateur #${id} introuvable`);
    const deleted = this.utilisateurs.splice(index, 1);
    return deleted[0];
  }
}
