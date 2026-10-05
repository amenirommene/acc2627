import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { NotFound } from './components/not-found/not-found';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home, title: 'Accueil' },

  {
    path: 'conferences',
    loadChildren: () =>
      import('./features/conferences/conferences.routes').then((m) => m.CONFERENCES_ROUTES),
  },

  { path: '**', component: NotFound, title: 'Page introuvable' },
];
