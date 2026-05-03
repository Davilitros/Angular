import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="card shadow-sm">
      <div class="card-body p-4">
        <h2 class="card-title">Bienvenido</h2>
        <p class="card-text">
          Esta aplicación te permite buscar coches mediante la
          <strong>API pública NHTSA</strong> del Departamento de Transporte de EE. UU.
          y guardar tus favoritos en una base de datos propia (Node.js + SQLite).
        </p>
        <p class="card-text">
          Puedes:
        </p>
        <ul>
          <li>Buscar modelos por marca y guardarlos como favoritos.</li>
          <li>Gestionar tu colección con un CRUD completo.</li>
          <li>Visualizar estadísticas mediante un gráfico de barras.</li>
        </ul>
        <div class="d-flex gap-2 flex-wrap mt-3">
          <a class="btn btn-primary" routerLink="/buscar">Buscar coches</a>
          <a class="btn btn-success" routerLink="/favoritos">Mis favoritos</a>
          <a class="btn btn-info text-white" routerLink="/estadisticas">Ver estadísticas</a>
        </div>
      </div>
    </div>
  `
})
export class InicioComponent {}
