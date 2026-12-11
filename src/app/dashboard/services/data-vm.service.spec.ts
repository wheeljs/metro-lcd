import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';

import { DataService } from '.';
import { DataVMService } from './data-vm.service';

describe('DataVMService', () => {
  let service: DataVMService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        DataVMService,
        {
          provide: DataService,
          useValue: {
            list: () => of([]),
            getData: () => of({}),
          },
        },
      ],
    });
    service = TestBed.inject(DataVMService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
