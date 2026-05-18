import { Injectable } from '@angular/core';
// Sprint #2: descomentar el import una vez instalado el paquete.
// import { createClient, SupabaseClient } from '@supabase/supabase-js';
// import { environment } from '../../../environments/environment';

// STUB de Sprint #1.
//
// Esta clase deja "el terreno preparado" para que en Sprint #2 solo haya que:
//   1. Ejecutar `npm install @supabase/supabase-js`
//   2. Descomentar los imports de arriba.
//   3. Inicializar `this.client = createClient(environment.supabaseUrl, environment.supabaseAnonKey)`.
//   4. Exponer `client` para que AuthService y los servicios de juegos lo consuman.
//
// No agregamos la dependencia en Sprint #1 a propósito: el PDF separa cada
// funcionalidad por sprint y conviene mantener el alcance acotado.
@Injectable({ providedIn: 'root' })
export class SupabaseService {
  // readonly client: SupabaseClient = createClient(
  //   environment.supabaseUrl,
  //   environment.supabaseAnonKey,
  // );
}
