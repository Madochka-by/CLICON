import { TestBed } from '@angular/core/testing';

import { GetDbServiceService } from './get-db-service.service';

describe('GetDbServiceService', () => {
  let service: GetDbServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GetDbServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
