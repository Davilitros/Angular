import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { FavoritosService } from '../../services/favoritos.service';
import { Favorito } from '../../models/favorito.model';

@Component({
  selector: 'app-favoritos',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './favoritos.component.html'
})
export class FavoritosComponent implements OnInit {
  private srv = inject(FavoritosService);
  private fb = inject(FormBuilder);

  favoritos = signal<Favorito[]>([]);
  editando = signal<number | null>(null);
  error = signal<string | null>(null);

  form = this.fb.group({
    marca: ['', Validators.required],
    modelo: ['', Validators.required],
    anyo: [null as number | null],
    notas: ['']
  });

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.srv.listar().subscribe({
      next: data => this.favoritos.set(data),
      error: () => this.error.set('Error al cargar favoritos. ¿Está el backend levantado?')
    });
  }

  guardar(): void {
    if (this.form.invalid) return;
    const data = this.form.value as Favorito;
    const id = this.editando();

    const obs$ = id
      ? this.srv.actualizar(id, data)
      : this.srv.crear(data);

    obs$.subscribe({
      next: () => {
        this.form.reset();
        this.editando.set(null);
        this.cargar();
      },
      error: () => this.error.set('Error al guardar.')
    });
  }

  editar(f: Favorito): void {
    this.editando.set(f.id!);
    this.form.patchValue(f);
  }

  cancelar(): void {
    this.editando.set(null);
    this.form.reset();
  }

  eliminar(id: number): void {
    if (!confirm('¿Seguro que quieres eliminar este favorito?')) return;
    this.srv.eliminar(id).subscribe({
      next: () => this.cargar(),
      error: () => this.error.set('Error al eliminar.')
    });
  }
}
