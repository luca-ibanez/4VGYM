import { Component, Input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-componente-actividades',
  styleUrl: './componente-actividades.css',
  templateUrl: './componente-actividades.html',
})
export class ComponenteActividades {
  @Input() fecha!: Date; //Esto es lo que tendra la fecha que le pasara la pagina de actividades.
  //Tener 3 variables que almacenaran los datos de las 3 actividades de la fecha declarada, mirando el API y demas.

  borrar() {
    alert("Aqui, si hubiera hecho todo finalmente, borraria la actividad.");
  }
  editar() {
    alert("Aqui, si hubiera hecho todo finalmente, editaria la actividad.");
  }
  crear() {
    alert("Aqui, si hubiera hecho todo finalmente, abriria una ventana para añadir la actividad")
  }
}
