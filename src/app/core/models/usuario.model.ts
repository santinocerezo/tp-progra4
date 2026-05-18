// Sprint #2 — Shape del usuario de la app, almacenado en Supabase.
// Lo dejamos definido desde el día uno para que AuthService y SupabaseService
// ya tengan un tipo al que apuntar.
export interface Usuario {
  id: string;
  email: string;
  nombre: string;
  apellido: string;
  edad: number;
  is_admin?: boolean;
  created_at?: string;
}
