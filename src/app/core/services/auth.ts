import { Injectable, signal } from '@angular/core';
import { Usuario } from '../models/usuario.model';

// STUB de Sprint #1.
//
// En Sprint #1 los formularios de Login y Registro son solo visuales; al
// hacer submit muestran un modal "Funcionalidad disponible en Sprint #2".
//
// En Sprint #2 esta clase pasa a:
//   - Inyectar SupabaseService.
//   - Implementar login() llamando supabase.auth.signInWithPassword(...)
//   - Implementar register() llamando supabase.auth.signUp(...) y luego
//     insertar el perfil en la tabla `usuarios`.
//   - Implementar logout() llamando supabase.auth.signOut(...)
//   - Mantener `currentUser` actualizado escuchando auth.onAuthStateChange().
//
// El signal `currentUser` está expuesto desde ya para que la navbar (Sprint #2)
// pueda leerlo y mostrar/ocultar botones según haya sesión iniciada.
@Injectable({ providedIn: 'root' })
export class AuthService {
  readonly currentUser = signal<Usuario | null>(null);

  login(_email: string, _password: string): Promise<void> {
    throw new Error('Funcionalidad disponible en Sprint #2');
  }

  register(_data: Partial<Usuario> & { password: string }): Promise<void> {
    throw new Error('Funcionalidad disponible en Sprint #2');
  }

  logout(): Promise<void> {
    throw new Error('Funcionalidad disponible en Sprint #2');
  }
}
