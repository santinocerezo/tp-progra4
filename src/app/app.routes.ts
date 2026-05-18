import { Routes } from '@angular/router';

// Rutas de la aplicación.
//
// Sprint #1: todas las rutas son accesibles sin restricciones (el PDF
// explícitamente dice "Sin límites de accesibilidad"). En Sprint #2 algunas
// se protegerán con `canActivate: [authGuard]`.
//
// Lazy loading (`loadComponent`) en lugar de imports directos: cada componente
// se trae en su propio chunk, así el bundle inicial sigue chico aún cuando
// crezca la app con los juegos del Sprint #3 y #4.
export const routes: Routes = [
  // Redirección por defecto al Home.
  { path: '', redirectTo: 'home', pathMatch: 'full' },

  {
    path: 'home',
    title: 'Sala de Juegos · Inicio',
    loadComponent: () =>
      import('./features/home/home').then((m) => m.HomeComponent),
  },
  {
    path: 'login',
    title: 'Iniciar sesión',
    loadComponent: () =>
      import('./features/login/login').then((m) => m.LoginComponent),
  },
  {
    path: 'registro',
    title: 'Registro',
    loadComponent: () =>
      import('./features/registro/registro').then((m) => m.RegistroComponent),
  },
  {
    path: 'quien-soy',
    title: 'Quién Soy',
    loadComponent: () =>
      import('./features/quien-soy/quien-soy').then((m) => m.QuienSoyComponent),
  },

  // SPRINT #3: agregar rutas de juegos con guard
  //   { path: 'juegos/ahorcado',    loadComponent: ..., canActivate: [authGuard] }
  //   { path: 'juegos/mayor-menor', loadComponent: ..., canActivate: [authGuard] }
  //   { path: 'chat',               loadComponent: ..., canActivate: [authGuard] }
  // SPRINT #4: preguntados, juego propio, resultados
  // SPRINT #5: encuesta, admin (con adminGuard)

  // Wildcard: cualquier ruta desconocida redirige al Home.
  { path: '**', redirectTo: 'home' },
];
