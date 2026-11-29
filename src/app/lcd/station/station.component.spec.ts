import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContainerConfigService } from '../container-config.service';
import { StationComponent } from './station.component';

describe('StationComponent', () => {
  let component: StationComponent;
  let fixture: ComponentFixture<StationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [StationComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [ContainerConfigService],
    })
    .compileComponents();

    fixture = TestBed.createComponent(StationComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
