import { Routes } from '@angular/router';
import { Home } from './core/home/home';
import { Notfound } from './core/notfound/notfound';

export const routes: Routes = [
    {path:'',redirectTo:'home', pathMatch:'full'},
    {path:'home',component:Home},
    {path:'conferences', loadChildren:()=> import('../app/features/conferences/conferences.routes').then((m)=>m.routes)},
    {path:'**',component:Notfound}
];
