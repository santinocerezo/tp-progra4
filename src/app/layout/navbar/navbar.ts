import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

// Navbar superior con enlaces a las cuatro pantallas del Sprint #1.
// Es un componente "presentacional": no tiene estado propio.
// En Sprint #2 se le agrega un signal que lee AuthService.currentUser para
// mostrar/ocultar Login/Registro/Logout según haya sesión iniciada.
@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class NavbarComponent {}
