import { Component, input, output } from '@angular/core';

// Modal reutilizable que reemplaza al alert() del navegador.
// El PDF prohíbe usar alert(): toda notificación debe pasar por un modal.
//
// API:
//   <app-modal
//     [title]="'Atención'"
//     [message]="'Algo pasó'"
//     [type]="'info'"          (info | error | success)
//     (closed)="cuandoCierre()" />
//
// Se renderiza solo cuando el padre lo decide (con @if). No tiene estado
// "visible" interno: el padre controla cuándo aparece y cuándo se va.
@Component({
  selector: 'app-modal',
  templateUrl: './modal.html',
  styleUrl: './modal.scss',
})
export class ModalComponent {
  // input() es la API nueva (Angular 17+) — equivalente a @Input pero tipada
  // y compatible con signals. .required obliga al padre a pasarlo.
  readonly title = input.required<string>();
  readonly message = input.required<string>();
  readonly type = input<'info' | 'error' | 'success'>('info');

  // output() es el reemplazo moderno de @Output. El padre escucha (closed).
  readonly closed = output<void>();

  cerrar(): void {
    this.closed.emit();
  }

  // Devuelve la clase Bootstrap correspondiente al tipo del modal.
  // Computar esto en el template como expresión también funcionaría;
  // tenerlo en un getter mantiene el HTML más limpio.
  get iconoClase(): string {
    switch (this.type()) {
      case 'error':
        return 'bi-x-circle-fill text-danger';
      case 'success':
        return 'bi-check-circle-fill text-success';
      default:
        return 'bi-info-circle-fill text-primary';
    }
  }
}
