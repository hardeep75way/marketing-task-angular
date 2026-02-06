import { TestBed } from '@angular/core/testing';

import { RegisteStateService } from './registe-state.service';

describe('RegisteStateService', () => {
  let service: RegisteStateService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RegisteStateService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
