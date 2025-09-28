import { Test, TestingModule } from '@nestjs/testing';
import { UtilisateursServicesService } from './utilisateurs-services.service';

describe('UtilisateursServicesService', () => {
  let service: UtilisateursServicesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UtilisateursServicesService],
    }).compile();

    service = module.get<UtilisateursServicesService>(UtilisateursServicesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
