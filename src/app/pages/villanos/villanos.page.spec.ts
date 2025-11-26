import { ComponentFixture, TestBed } from '@angular/core/testing';
import { VillanosPage } from './villanos.page';

describe('VillanosPage', () => {
  let component: VillanosPage;
  let fixture: ComponentFixture<VillanosPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(VillanosPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
