import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Favorito } from '../models/favorito.model';

@Injectable({ providedIn: 'root' })
export class FavoritosService {
  private http = inject(HttpClient);
  private apiUrl = 'https://angular-wp58.onrender.com/api/favoritos';

  listar(): Observable<Favorito[]> {
    return this.http.get<Favorito[]>(this.apiUrl);
  }

  obtener(id: number): Observable<Favorito> {
    return this.http.get<Favorito>(`${this.apiUrl}/${id}`);
  }

  crear(f: Favorito): Observable<Favorito> {
    return this.http.post<Favorito>(this.apiUrl, f);
  }

  actualizar(id: number, f: Favorito): Observable<Favorito> {
    return this.http.put<Favorito>(`${this.apiUrl}/${id}`, f);
  }

  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
