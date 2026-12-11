import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PaginaMonitores } from './pagina-monitores';

describe('PaginaMonitores', () => {
  let component: PaginaMonitores;
  let fixture: ComponentFixture<PaginaMonitores>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaginaMonitores],
    }).compileComponents();

    fixture = TestBed.createComponent(PaginaMonitores);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
