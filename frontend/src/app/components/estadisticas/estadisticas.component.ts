import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartData } from 'chart.js';
import { forkJoin } from 'rxjs';
import { NhtsaService } from '../../services/nhtsa.service';

@Component({
  selector: 'app-estadisticas',
  standalone: true,
  imports: [CommonModule, BaseChartDirective],
  templateUrl: './estadisticas.component.html'
})
export class EstadisticasComponent implements OnInit {
  private nhtsa = inject(NhtsaService);

  marcasPorDefecto = ['ford', 'toyota', 'honda', 'bmw', 'audi', 'mercedes-benz'];
  cargando = signal(false);
  error = signal<string | null>(null);

  chartData = signal<ChartData<'bar'>>({
    labels: [],
    datasets: [{
      label: 'Número de modelos',
      data: [],
      backgroundColor: ['#0d6efd', '#198754', '#dc3545', '#ffc107', '#6f42c1', '#fd7e14']
    }]
  });

  chartOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      title: { display: true, text: 'Número de modelos por marca (datos NHTSA)' }
    },
    scales: {
      y: { beginAtZero: true, title: { display: true, text: 'Nº de modelos' } },
      x: { title: { display: true, text: 'Marca' } }
    }
  };

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.cargando.set(true);
    this.error.set(null);
    const peticiones = this.marcasPorDefecto.map(m => this.nhtsa.modelosPorMarca(m));

    forkJoin(peticiones).subscribe({
      next: (resps) => {
        const labels = this.marcasPorDefecto.map(m => m.toUpperCase());
        const data = resps.map(r => r.Count);
        this.chartData.set({
          labels,
          datasets: [{
            label: 'Número de modelos',
            data,
            backgroundColor: ['#0d6efd', '#198754', '#dc3545', '#ffc107', '#6f42c1', '#fd7e14']
          }]
        });
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('Error al cargar datos de NHTSA.');
        this.cargando.set(false);
      }
    });
  }
}
