import { Routes } from '@angular/router';
import { ConferenceList } from './components/conference-list/conference-list';
import { Home } from './components/home/home';
import { Admin } from './admin/admin/admin';
export const routes: Routes = [
    {path: '', redirectTo: 'home', pathMatch: 'full'},
    {path: 'home', component: Home},
    {path: 'profil', loadComponent: () => import('./components/profile-user/profile-user').then(m => m.ProfileUser)},
    {path: 'friends', loadComponent: () => import('./components/friends-list/friends-list').then(m => m.FriendsList)},
    {path: 'notifications', loadComponent: () => import('./components/notification-list/notification-list').then(m => m.NotificationList)},
    {path: 'inscription/:id/:title', loadComponent: () => import('./components/inscription-conference/inscription-conference').then(m => m.InscriptionConference)}, //localhost:4200/inscription/1/Angular%2021%20Conference

    {path: 'conferences', loadComponent: () => import('./components/conference-list/conference-list').then(m => m.ConferenceList), children: [
           {path: 'inscription/:id/:title', loadComponent: () => import('./components/inscription-conference/inscription-conference').then(m => m.InscriptionConference)},  //localhost:4200/conferences/inscription/1/Angular%2021%20Conference
    ]

    },
     {path:"admin", component:Admin, loadChildren:()=>import('./admin/admin.routes').then(m=>m.ADMIN_ROUTES)},
     
    // a placer à la fin de la liste des routes
//{path: '**', redirectTo: 'home', pathMatch: 'full'}
];
