import { Routes } from '@angular/router';
import { PrincipalModule } from './pages/principal/principal-module';
import { Principal } from './pages/principal/principal';

export const routes: Routes = [
    { path: '', loadComponent: () => import('./pages/principal/principal').then(m => m.Principal)},

];
