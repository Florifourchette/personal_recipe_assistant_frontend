import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApiBubble } from './api-bubble';

describe('ApiBubble', () => {
  let component: ApiBubble;
  let fixture: ComponentFixture<ApiBubble>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ApiBubble]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ApiBubble);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
