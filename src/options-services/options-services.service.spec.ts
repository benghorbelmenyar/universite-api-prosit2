import { Test, TestingModule } from '@nestjs/testing';
import { OptionsServicesService } from './options-services.service';

describe('OptionsServicesService', () => {
  let service: OptionsServicesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [OptionsServicesService],
    }).compile();

    service = module.get<OptionsServicesService>(OptionsServicesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
