import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Mdb } from './mdb';

describe('Mdb', () => {
  let component: Mdb;
  let fixture: ComponentFixture<Mdb>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Mdb]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Mdb);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
