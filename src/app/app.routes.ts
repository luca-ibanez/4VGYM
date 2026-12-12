import { Routes } from '@angular/router';
import { PaginaActividades } from './pagina-actividades/pagina-actividades';
import { PaginaMonitores } from './pagina-monitores/pagina-monitores';

export const routes: Routes = [
    { path: 'actividades', component: PaginaActividades },
    { path: 'monitores', component: PaginaMonitores},
    { path: '', component: PaginaActividades}
];
