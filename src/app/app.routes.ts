import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', loadComponent: () => import('./pages/login/login.component.js').then(m => m.LoginComponent) },
  { path: '2fa-setup', loadComponent: () => import('./pages/twofa-setup/twofa-setup.component.js').then(m => m.TwofaSetupComponent) },
  { path: '2fa-verify', loadComponent: () => import('./pages/twofa-verify/twofa-verify.component.js').then(m => m.TwofaVerifyComponent) },
  { path: 'home', loadComponent: () => import('./pages/home/home.component.js').then(m => m.HomeComponent) },
  { path: '**', redirectTo: 'login' }
];
