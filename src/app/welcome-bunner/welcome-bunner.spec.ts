import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WelcomeBunner } from './welcome-bunner';

describe('WelcomeBunner', () => {
  let component: WelcomeBunner;
  let fixture: ComponentFixture<WelcomeBunner>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WelcomeBunner],
    }).compileComponents();

    fixture = TestBed.createComponent(WelcomeBunner);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
