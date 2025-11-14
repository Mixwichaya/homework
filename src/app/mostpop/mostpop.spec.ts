import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Mostpop } from './mostpop';

describe('Mostpop', () => {
  let component: Mostpop;
  let fixture: ComponentFixture<Mostpop>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Mostpop]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Mostpop);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
