import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { ArrowLeftOutline } from '@ant-design/icons-angular/icons';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzIconModule } from 'ng-zorro-antd/icon';
import type { ECElementEvent } from 'echarts/core';
import type { DatasetComponentOption } from 'echarts/components';
import { DrilldownableChartComponent } from '../drilldownable-chart/drilldownable-chart.component';
import { MonthCitiesBarChartComponent } from './month-cities-operation.component';

describe('MonthCitiesBarChartComponent', () => {
  let component: MonthCitiesBarChartComponent;
  let fixture: ComponentFixture<MonthCitiesBarChartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NzButtonModule, NzIconModule.forRoot([ArrowLeftOutline])],
      declarations: [MonthCitiesBarChartComponent, DrilldownableChartComponent],
      schemas: [NO_ERRORS_SCHEMA],
    })
    .compileComponents();

    fixture = TestBed.createComponent(MonthCitiesBarChartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should generate correct options when set cities', () => {
    component.cities = [
      {
        id: 'shanghai',
        number: 1,
        city: '上海',
        lines: 22,
        operationLength: 864.8,
        passengerCapacity: 327607000,
        inStationCapacity: 181983000,
        passengerStrong: 1.26,
      }
    ];

    const citiesDataset = (component.merge.dataset as DatasetComponentOption[])[0];
    const citiesSource = citiesDataset.source as DatasetComponentOption['source'];
    expect((citiesSource as any[])[0]).toEqual({
      id: 'shanghai',
      number: 1,
      city: '上海',
      lines: 22,
      operationLength: 864.8,
      passengerCapacity: 32760.7,
      inStationCapacity: 18198.3,
      passengerStrong: 1.26,
    });
  });

  it('should show back button when drilldowned', () => {
    (component.drilldownableChart as any).onChartInit({
      getOption: () => ({ dataZoom: [{ startValue: 0, endValue: 10 }] }),
    });
    component.drilldownableChart.onChartClick({
      value: {
        id: 'shanghai',
        drilldownable: true,
      },
    } as unknown as ECElementEvent);
    (component.drilldownableChart as any).cdr.markForCheck();
    fixture.detectChanges();

    const backButton = fixture.debugElement.query(By.css('.md-drilldownable-chart__toolbars button')).nativeElement as HTMLElement;
    expect(backButton).toBeTruthy();
  });
});
