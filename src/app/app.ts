import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './layout/navbar/navbar';
import { FooterComponent } from './layout/footer/footer';

// Componente raíz.
// Estructura del template: navbar arriba, router-outlet en el medio, footer
// abajo. El layout de tres filas con flex permite que el footer quede pegado
// al pie incluso cuando el contenido es corto.
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarComponent, FooterComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
