import { Routes } from '@angular/router';
import { InicioPage } from './pages/inicio';
import { AulaPage } from './pages/aula';

export const routes: Routes = [
  { path: '', component: InicioPage, title: 'SEFAZ AL: TI por questões' },
  { path: 'aula/:id', component: AulaPage, title: 'Bloco · SEFAZ AL: TI por questões' },
  { path: 'labs', loadComponent: () => import('./pages/labs').then((m) => m.LabsPage), title: 'Simulações · SEFAZ AL: TI por questões' },
  { path: 'labs/:id', loadComponent: () => import('./pages/labs').then((m) => m.LabsPage), title: 'Simulação · SEFAZ AL: TI por questões' },
  { path: 'questoes', loadComponent: () => import('./pages/questoes').then((m) => m.QuestoesPage), title: 'Questões · SEFAZ AL: TI por questões' },
  { path: 'simulado', loadComponent: () => import('./pages/simulado').then((m) => m.SimuladoPage), title: 'Simulado · SEFAZ AL: TI por questões' },
  { path: 'revisao', loadComponent: () => import('./pages/revisao').then((m) => m.RevisaoPage), title: 'Revisão · SEFAZ AL: TI por questões' },
  { path: '**', redirectTo: '' },
];
