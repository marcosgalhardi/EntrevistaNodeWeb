import { Routes } from '@angular/router';
import { ClientesComponent } from './pages/clientes/clientes.component';
import { ClienteEditarComponent } from './pages/cliente-editar/cliente-editar.component';
import { ClienteCriarComponent } from './pages/cliente-criar/cliente-criar.component';
import { LoginComponent } from './pages/login/login.component';
import { ClienteDepositarComponent } from './pages/cliente-depositar/cliente-depositar.component';
import { ClienteSacarComponent } from './pages/cliente-sacar/cliente-sacar.component';
import { authGuard } from './core/services/auth.guard';

export const routes: Routes = [
    { path: 'login', component: LoginComponent },
    { path: 'clientes', component: ClientesComponent, canActivate: [authGuard] },
    { path: 'clientes/criar', component: ClienteCriarComponent, canActivate: [authGuard] },
    { path: 'clientes/:id/editar', component: ClienteEditarComponent, canActivate: [authGuard] },
    { path: 'clientes/:id/depositar', component: ClienteDepositarComponent, canActivate: [authGuard] },
    { path: 'clientes/:id/sacar', component: ClienteSacarComponent, canActivate: [authGuard] },
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: '**', redirectTo: 'login' }
];
