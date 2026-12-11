import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { Footer } from './footer/footer';
import { PaginaActividades } from './pagina-actividades/pagina-actividades';

@Component({
  imports: [RouterOutlet, Header, Footer, PaginaActividades],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('4VGYM');
}
