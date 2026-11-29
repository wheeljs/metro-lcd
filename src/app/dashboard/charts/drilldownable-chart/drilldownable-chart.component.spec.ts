import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DrilldownableChartComponent } from './drilldownable-chart.component';

describe('DrilldownableChartComponent', () => {
  let component: DrilldownableChartComponent;
  let fixture: ComponentFixture<DrilldownableChartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DrilldownableChartComponent],
      schemas: [NO_ERRORS_SCHEMA],
    })
    .compileComponents();

    fixture = TestBed.createComponent(DrilldownableChartComponent);
    component = fixture.componentInstance;
    component.topLevelOptions = () => ({});
    component.drilldownOptions = () => ({});
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
