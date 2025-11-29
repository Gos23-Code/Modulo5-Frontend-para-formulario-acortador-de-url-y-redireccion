import { Routes } from '@angular/router';

import { HomeComponent } from './pages/home/home.component';
import { RedirectComponent } from './pages/redirect/redirect.component';
import { NotFoundComponent } from './pages/not-found/not-found.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent
  },

  // Redirección dinámicamente por código
  {
    path: ':code',
    component: RedirectComponent
  },

  // Not Found
  {
    path: '**',
    component: NotFoundComponent
  }
];
