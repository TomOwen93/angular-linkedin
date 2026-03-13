import { Routes } from '@angular/router';
import { Home } from './home';
import { Login } from './login';

export const routes: Routes = [
  {
    path: '',
    component: Home,
  },
  {
    path: 'login',
    component: Login,
  },
];
