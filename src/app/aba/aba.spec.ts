import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Aba } from './aba';

describe('Aba', () => {
  let component: Aba;
  let fixture: ComponentFixture<Aba>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Aba]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Aba);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
