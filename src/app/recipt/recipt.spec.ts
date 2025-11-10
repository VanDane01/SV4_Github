import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Recipt } from './recipt';

describe('Recipt', () => {
  let component: Recipt;
  let fixture: ComponentFixture<Recipt>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Recipt]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Recipt);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
