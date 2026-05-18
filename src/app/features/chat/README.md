# features/chat

Sprint #3.

Sala de chat global en tiempo real:
- Componente `ChatComponent` (lista de mensajes + input de envío).
- Servicio `ChatService` que use el canal Realtime de Supabase (`channel().on('postgres_changes', ...)`).
- Tabla `mensajes` en Supabase con columnas `id`, `usuario`, `mensaje`, `created_at`.
- Diferenciar visualmente el mensaje propio del resto.
- Mostrar fecha/hora de envío.
