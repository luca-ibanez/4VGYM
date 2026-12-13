import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ComponenteActividades } from './componente-actividades';

describe('ComponenteActividades', () => {
  let component: ComponenteActividades;
  let fixture: ComponentFixture<ComponenteActividades>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComponenteActividades],
    }).compileComponents();

    fixture = TestBed.createComponent(ComponenteActividades);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
