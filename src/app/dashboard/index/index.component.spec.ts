import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormBuilder } from '@angular/forms';
import { Router } from '@angular/router';
import { of } from 'rxjs';

import { ChangelogService } from '../../app/changelog.service';
import { STORAGE } from '../../common';
import { DataService } from '../services';
import { DataVMService } from '../services/data-vm.service';
import { DashboardIndexComponent } from './index.component';

describe('IndexComponent', () => {
  let component: DashboardIndexComponent;
  let fixture: ComponentFixture<DashboardIndexComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DashboardIndexComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        FormBuilder,
        { provide: Router, useValue: { navigateByUrl: () => Promise.resolve(true) } },
        { provide: DataService, useValue: { list: () => of([]), getData: () => of({}) } },
        { provide: DataVMService, useValue: { getDataVM: () => of(undefined) } },
        { provide: ChangelogService, useValue: { show: () => {} } },
        { provide: STORAGE, useFactory: () => localStorage },
      ],
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardIndexComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
