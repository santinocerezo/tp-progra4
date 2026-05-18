# features/admin

Sprint #5 (Recuperatorio).

Panel de administrador para ver los resultados de las encuestas. Solo accesible para usuarios marcados como administradores en la base de datos.

- Usar `AdminGuard` (guard de ruta) que verifique el flag `is_admin` en el perfil del usuario.
- Componente `EncuestasResultadosComponent` que liste todas las encuestas con sus respuestas.
