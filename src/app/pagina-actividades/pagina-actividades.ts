import { Component } from '@angular/core';
import { DatePipe } from '@angular/common';

@Component({
  imports: [DatePipe],
  selector: 'app-pagina-actividades',
  styleUrl: './pagina-actividades.css',
  templateUrl: './pagina-actividades.html',
})
export class PaginaActividades {
  fecha: Date = new Date();

  unDiaAtras() {
    this.fecha = new Date(this.fecha); //Esto es necesario ya que si no, no cambiara por algo de como angular funciona sobre referencias y tal
    this.fecha.setDate(this.fecha.getDate() - 1);
  }
  unDiaAdelante() {
    this.fecha = new Date(this.fecha);
    this.fecha.setDate(this.fecha.getDate() + 1);
  }
}
