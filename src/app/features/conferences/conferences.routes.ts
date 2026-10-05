import { Routes } from '@angular/router';

export const CONFERENCES_ROUTES: Routes = [
  {
    path: '',                                   // /conferences
    loadComponent: () =>
      import('./conference-list/conference-list').then(m => m.ConferenceList),
    title: 'Conférences',
  },
  {
    path: ':id',                                // /conferences/2
    loadComponent: () =>
      import('./conferencedetails/conferencedetails').then(m => m.Conferencedetails),
    title: 'Détail de la conférence',
  },
];