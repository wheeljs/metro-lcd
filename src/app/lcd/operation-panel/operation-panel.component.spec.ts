import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChangelogService } from '../../app/changelog.service';
import { ContainerConfigService } from '../container-config.service';
import { RunningLineService } from '../running-line.service';
import { OperationPanelComponent } from './operation-panel.component';

describe('OperationPanelComponent', () => {
  let component: OperationPanelComponent;
  let fixture: ComponentFixture<OperationPanelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [OperationPanelComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        RunningLineService,
        ContainerConfigService,
        { provide: ChangelogService, useValue: { show: () => {} } },
      ],
    })
    .compileComponents();

    fixture = TestBed.createComponent(OperationPanelComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
