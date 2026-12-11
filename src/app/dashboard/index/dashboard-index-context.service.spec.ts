import { TestBed } from '@angular/core/testing';

import { STORAGE } from '../../common';
import { DashboardIndexContextService } from './dashboard-index-context.service';

describe('DashboardIndexContextService', () => {
  let service: DashboardIndexContextService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        DashboardIndexContextService,
        { provide: STORAGE, useFactory: () => localStorage },
      ],
    });
    service = TestBed.inject(DashboardIndexContextService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
