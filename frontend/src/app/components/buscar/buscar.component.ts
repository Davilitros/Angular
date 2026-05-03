import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { NhtsaService, Modelo } from '../../services/nhtsa.service';
import { FavoritosService } from '../../services/favoritos.service';

@Component({
  selector: 'app-buscar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './buscar.component.html'
})
export class BuscarComponent {
  private nhtsa = inject(NhtsaService);
  private favSrv = inject(FavoritosService);

  marca = '';
  modelos = signal<Modelo[]>([]);
  cargando = signal(false);
  error = signal<string | null>(null);
  mensaje = signal<string | null>(null);

  buscar(): void {
    if (!this.marca.trim()) return;
    this.cargando.set(true);
    this.error.set(null);
    this.mensaje.set(null);

    this.nhtsa.modelosPorMarca(this.marca.trim()).subscribe({
      next: (resp) => {
        this.modelos.set(resp.Results);
        this.cargando.set(false);
        if (resp.Results.length === 0) {
          this.error.set(`No se encontraron modelos para "${this.marca}".`);
        }
      },
      error: () => {
        this.error.set('Error al consultar la API NHTSA.');
        this.cargando.set(false);
      }
    });
  }

  guardarFavorito(modelo: Modelo): void {
    this.favSrv.crear({
      marca: modelo.Make_Name,
      modelo: modelo.Model_Name,
      anyo: null,
      notas: 'Añadido desde búsqueda NHTSA'
    }).subscribe({
      next: () =>
        this.mensaje.set(`✅ "${modelo.Make_Name} ${modelo.Model_Name}" guardado en favoritos.`),
      error: () => this.error.set('Error al guardar en favoritos.')
    });
  }
}
