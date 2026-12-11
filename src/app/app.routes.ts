import { Routes } from '@angular/router';
import { PaginaActividades } from './pagina-actividades/pagina-actividades';

export const routes: Routes = [
    { path: 'actividades', component: PaginaActividades },
    { path: '', component: PaginaActividades}
];
