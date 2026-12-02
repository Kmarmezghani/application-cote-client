import { Routes } from '@angular/router';
import { Home } from './core/home/home';
import { ConferenceList } from './core/conference-list/conference-list';
import { Notfound } from './core/notfound/notfound';

export const routes: Routes = [
    {path:'',redirectTo:'home', pathMatch:'full'},
    {path:'home',component:Home},
    {path:'conferences',component:ConferenceList},
    {path:'**',component:Notfound}
];
