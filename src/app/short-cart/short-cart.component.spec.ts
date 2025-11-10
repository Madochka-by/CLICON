import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShortCartComponent } from './short-cart.component';

describe('ShortCartComponent', () => {
  let component: ShortCartComponent;
  let fixture: ComponentFixture<ShortCartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShortCartComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShortCartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
