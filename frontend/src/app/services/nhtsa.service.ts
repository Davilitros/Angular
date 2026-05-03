import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Modelo {
  Make_ID: number;
  Make_Name: string;
  Model_ID: number;
  Model_Name: string;
}

export interface Marca {
  Make_ID: number;
  Make_Name: string;
}

export interface NhtsaResponse<T> {
  Count: number;
  Message: string;
  Results: T[];
}

@Injectable({ providedIn: 'root' })
export class NhtsaService {
  private http = inject(HttpClient);
  private base = 'https://vpic.nhtsa.dot.gov/api/vehicles';

  /** Lista de modelos para una marca concreta. */
  modelosPorMarca(marca: string): Observable<NhtsaResponse<Modelo>> {
    const url = `${this.base}/GetModelsForMake/${encodeURIComponent(marca)}?format=json`;
    return this.http.get<NhtsaResponse<Modelo>>(url);
  }

  /** Lista completa de marcas registradas en NHTSA. */
  todasLasMarcas(): Observable<NhtsaResponse<Marca>> {
    return this.http.get<NhtsaResponse<Marca>>(`${this.base}/getallmakes?format=json`);
  }
}
