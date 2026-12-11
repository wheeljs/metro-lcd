import { CommonModule } from '@angular/common';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StripNewLinePipe } from '../../shared/strip-new-line.pipe';
import { LineNamePipe } from '../line-name.pipe';
import { RunningLineService } from '../running-line.service';
import { HeaderComponent } from './header.component';

describe('HeaderComponent', () => {
  let component: HeaderComponent;
  let fixture: ComponentFixture<HeaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommonModule],
      declarations: [HeaderComponent, LineNamePipe, StripNewLinePipe],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [RunningLineService],
    })
    .compileComponents();

    fixture = TestBed.createComponent(HeaderComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
