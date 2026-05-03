import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./components/inicio/inicio.component').then(m => m.InicioComponent)
  },
  {
    path: 'buscar',
    loadComponent: () =>
      import('./components/buscar/buscar.component').then(m => m.BuscarComponent)
  },
  {
    path: 'favoritos',
    loadComponent: () =>
      import('./components/favoritos/favoritos.component').then(m => m.FavoritosComponent)
  },
  {
    path: 'estadisticas',
    loadComponent: () =>
      import('./components/estadisticas/estadisticas.component').then(m => m.EstadisticasComponent)
  },
  { path: '**', redirectTo: '' }
];
