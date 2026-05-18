import { Component, inject, OnInit, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { GithubService } from '../../core/services/github';
import { GithubUser } from '../../core/models/github-user.model';
import { environment } from '../../../environments/environment';

// Pantalla "Quién Soy" (Sprint #1).
//
// Cumple lo que pide el PDF:
//   - Trae datos del alumno desde https://api.github.com/users/USERNAME
//   - Muestra nombre, imagen de perfil y más datos
//   - Explica el juego propio (placeholder hasta Sprint #4)
//
// Uso de signals:
//   `usuario`  → estado del perfil (null mientras carga, o `GithubUser`).
//   `cargando` → flag para mostrar el spinner.
//   `error`    → mensaje si la API falló (rate limit, sin conexión, etc.).
// Tres signals separados son más explícitos que un único objeto con flags.
@Component({
  selector: 'app-quien-soy',
  imports: [DatePipe],
  templateUrl: './quien-soy.html',
  styleUrl: './quien-soy.scss',
})
export class QuienSoyComponent implements OnInit {
  private readonly github = inject(GithubService);

  readonly usuario = signal<GithubUser | null>(null);
  readonly cargando = signal(true);
  readonly error = signal<string | null>(null);

  // Nombre tomado del environment para no hardcodear en el template.
  readonly username = environment.githubUsername;

  ngOnInit(): void {
    // Suscripción manual porque queremos guardar el resultado en un signal.
    // Para una sola request (sin cleanup complejo) no hace falta takeUntilDestroyed.
    this.github.getUser(this.username).subscribe({
      next: (user) => {
        this.usuario.set(user);
        this.cargando.set(false);
      },
      error: (err) => {
        this.error.set(
          err?.status === 403
            ? 'GitHub limitó las peticiones desde esta IP. Probá de nuevo en un rato.'
            : 'No pudimos cargar los datos de GitHub.',
        );
        this.cargando.set(false);
      },
    });
  }
}
