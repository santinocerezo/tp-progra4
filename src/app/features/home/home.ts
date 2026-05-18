import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

// Pantalla de bienvenida (Sprint #1).
// Por ahora es estática: muestra cards con accesos a las otras 3 pantallas.
// En Sprint #2 se vuelve dinámica: detecta sesión iniciada y muestra distintos
// botones según corresponda.
@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class HomeComponent {}
