import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection,
} from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations';

import { routes } from './app.routes';

// Configuración a nivel de aplicación (reemplazo de los antiguos NgModule).
//
// provideRouter           → habilita las rutas declaradas en app.routes.ts.
// provideHttpClient       → habilita HttpClient (lo usa GithubService).
// provideAnimations       → habilita el módulo de animaciones de Angular.
// provideZonelessChangeDetection → Angular 21 puede correr sin Zone.js;
//                          activarlo desde el día uno mejora performance.
// withFetch()             → usa Fetch API en vez del XHR clásico, alineado
//                          con SSR/edge runtimes.
// withComponentInputBinding → permite recibir parámetros de la URL como
//                             @Input() directamente, listo para Sprint #4.
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes, withComponentInputBinding()),
    provideHttpClient(withFetch()),
    provideAnimations(),
  ],
};
