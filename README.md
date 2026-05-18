# Sala de Juegos — TP #1 Programación IV

Trabajo Práctico de la materia **Programación IV** (UTN Avellaneda, Tecnicatura Universitaria en Programación).

**Autor:** Santino Cerezo
**Repositorio:** https://github.com/santinocerezo/tp-progra4
**Deploy:** _(pendiente — agregar URL de Vercel al cerrar el Sprint #1)_

## Descripción

Aplicación web de sala de juegos que permite a los usuarios medir sus capacidades cognitivas y motrices a través de distintos minijuegos. Cuenta con autenticación, persistencia de partidas, ranking y chat en tiempo real.

El TP se desarrolla en **4 sprints obligatorios + 1 sprint de recuperatorio**. Cada sprint se entrega y corrige por separado.

## Stack

- **Frontend:** Angular 21 (standalone components, signals, control flow `@if`/`@for`)
- **Lenguaje:** TypeScript
- **Estilos:** Bootstrap 5 + Bootstrap Icons + SCSS
- **Backend (Sprint #2 en adelante):** Supabase (Auth + PostgreSQL + Realtime)
- **Hosting:** Vercel
- **Control de versiones:** Git + GitHub (Conventional Commits, una rama por sprint)

## Estructura del proyecto

```
src/app/
├── core/                    # Singletons (services + models). NO tiene UI.
│   ├── services/
│   │   ├── github.ts        # Consume API pública de GitHub
│   │   ├── auth.ts          # STUB Sprint #1 — implementación Sprint #2
│   │   └── supabase.ts      # STUB Sprint #1 — implementación Sprint #2
│   └── models/
│       ├── github-user.model.ts
│       └── usuario.model.ts
├── shared/                  # Reutilizable entre features
│   └── components/
│       └── modal/           # Reemplazo de alert() — exigido por el PDF
├── layout/                  # Cromo (navbar + footer)
│   ├── navbar/
│   └── footer/
└── features/                # Cada feature en su carpeta
    ├── home/                # Sprint #1 — bienvenida
    ├── login/               # Sprint #1 — form visual + validaciones
    ├── registro/            # Sprint #1 — form visual + validaciones
    ├── quien-soy/           # Sprint #1 — consume API de GitHub
    ├── auth/                # Sprint #2 — guards
    ├── chat/                # Sprint #3 — chat realtime
    ├── juegos/
    │   ├── ahorcado/        # Sprint #3
    │   ├── mayor-menor/     # Sprint #3
    │   ├── preguntados/     # Sprint #4
    │   └── propio/          # Sprint #4 (TODO: elegir juego)
    ├── resultados/          # Sprint #4
    ├── encuesta/            # Sprint #5 (recuperatorio)
    └── admin/               # Sprint #5 (panel encuestas con guard)
```

## Instalación

Requisitos: Node 22+ y npm 11+.

```bash
git clone https://github.com/santinocerezo/tp-progra4.git
cd tp-progra4
npm install
```

## Scripts

| Comando         | Descripción                                          |
|-----------------|------------------------------------------------------|
| `npm start`     | Levanta dev server en `http://localhost:4200`        |
| `npm run build` | Build de producción en `dist/tp-progra4/browser`     |
| `npm run watch` | Build en modo development con recarga                |
| `npm test`      | Corre los tests unitarios con Vitest                 |

## Estado por sprint

### ✅ Sprint #1 — Listo

- [x] Proyecto Angular 21 + Bootstrap 5
- [x] Componentes: Home, Login, Registro, Quién Soy
- [x] Navegación entre componentes (sin restricciones, como pide el PDF)
- [x] Quién Soy consume `https://api.github.com/users/santinocerezo`
- [x] Favicon SVG propio
- [x] Diseño responsive con Bootstrap
- [x] Animaciones CSS (fade-in, hover de cards, modal scale-in)
- [x] Modal propio reemplaza a `alert()`
- [x] Login/Registro: formularios completos con Reactive Forms y validaciones
- [x] Estructura preparada para Sprints #2-#5 (carpetas vacías con README interno)
- [x] Stubs de `AuthService` y `SupabaseService` listos para Sprint #2
- [x] Deploy en Vercel + `vercel.json` para SPA fallback

### ⏳ Sprint #2 — Pendiente

Autenticación real con Supabase: login, registro, cierre de sesión, persistencia del perfil, Home dinámico según sesión, mensajes de error en pantalla.

### ⏳ Sprint #3 — Pendiente

Juego del Ahorcado, Juego "Mayor o Menor" y Sala de Chat global en tiempo real (Supabase Realtime).

### ⏳ Sprint #4 — Pendiente

Juego "Preguntados" (consume API externa de trivia), Juego propio (a definir), Listado de resultados (4 tablas, una por juego).

### ⏳ Sprint #5 — Pendiente (recuperatorio)

Encuesta con validaciones, panel de admin con guard, animaciones de transición entre rutas.

## Estrategia Git

- Una rama por sprint (`sprint-1`, ..., `sprint-5`), creadas desde el día uno.
- Trabajo cotidiano en la rama del sprint correspondiente.
- Al cerrar un sprint: Pull Request `sprint-N → main`, merge squash, tag `vN.0.0`.
- Convención de commits: **Conventional Commits** (`feat`, `fix`, `chore`, `docs`, `style`, `refactor`).

## Deploy en Vercel

1. Iniciar sesión en [vercel.com](https://vercel.com) con la cuenta de GitHub.
2. **Add New Project** → seleccionar `tp-progra4`.
3. Framework preset: **Angular**.
4. Build command: `npm run build`.
5. Output directory: `dist/tp-progra4/browser`.
6. Deploy.

El archivo `vercel.json` ya incluye la regla de rewrite que evita el 404 al refrescar rutas profundas (ej. `/quien-soy`).

## Licencia

Uso académico — UTN Avellaneda — 2026.
