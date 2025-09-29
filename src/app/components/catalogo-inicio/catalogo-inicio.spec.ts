import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CatalogoInicio } from './catalogo-inicio';

describe('CatalogoInicio', () => {
  let component: CatalogoInicio;
  let fixture: ComponentFixture<CatalogoInicio>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CatalogoInicio]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CatalogoInicio);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
