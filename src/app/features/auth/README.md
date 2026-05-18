# features/auth

Sprint #2.

Esta carpeta contendrá la lógica relacionada a la autenticación real cuando se integre Supabase:
- Guards (`AuthGuard`) para proteger rutas que requieran sesión iniciada (Home dinámico, juegos, chat, resultados).
- Interceptores HTTP si fuera necesario (por ejemplo, para inyectar el token).
- Componente opcional de "cerrar sesión".

Hoy los servicios `AuthService` y `SupabaseService` viven en `core/services/` como STUBS. En Sprint #2 se completan con la lógica real (`signInWithPassword`, `signUp`, `signOut`).
