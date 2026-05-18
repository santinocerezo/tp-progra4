import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { GithubUser } from '../models/github-user.model';

// Servicio que consume la API pública de GitHub.
// `providedIn: 'root'` lo convierte en singleton tree-shakable: si nadie lo
// inyecta, no entra al bundle final.
@Injectable({ providedIn: 'root' })
export class GithubService {
  // Inyección moderna con la función inject() (Angular 14+). Reemplaza al
  // constructor con parámetros y permite usarla fuera de la clase si hiciera falta.
  private readonly http = inject(HttpClient);

  private readonly baseUrl = 'https://api.github.com/users';

  // Devuelve un Observable con los datos del usuario.
  // No llamamos .subscribe() acá: el componente que use el servicio decide
  // cómo consumirlo (async pipe, signals, subscribe manual). Así el servicio
  // queda agnóstico al ciclo de vida.
  getUser(username: string): Observable<GithubUser> {
    return this.http.get<GithubUser>(`${this.baseUrl}/${username}`);
  }
}
