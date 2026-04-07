import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApiRecipeBubble } from './api-recipe-bubble';

describe('ApiRecipeBubble', () => {
  let component: ApiRecipeBubble;
  let fixture: ComponentFixture<ApiRecipeBubble>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ApiRecipeBubble]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ApiRecipeBubble);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
