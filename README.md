# Samply UI

Sistema de diseño de Samply, que se publica como el paquete `@gosamply/ui`. Contiene los componentes helm de [spartan/ui](https://spartan.ng) con el tema Samply Glow (navy/blue, Poppins incluida, estilo maia, colores success/warning y modo oscuro), documentados en Storybook.

Stack: Angular 21, ng-packagr, Tailwind v4, Storybook 10 (`@storybook/angular-vite`) y pnpm 11.

## Estructura

```
projects/ui/
├─ <componente>/        un secondary entry point por componente (@gosamply/ui/<componente>)
│  ├─ ng-package.json
│  └─ src/index.ts, src/lib/*.ts
├─ theme.css            tokens light/dark y preset de spartan; se publica como @gosamply/ui/theme.css
├─ stories/             una story por componente
└─ .storybook/
```

## Comandos

| Comando | Qué hace |
| --- | --- |
| `pnpm storybook` | Storybook en http://localhost:6006 |
| `pnpm build` | Compila la librería en `dist/ui` |
| `pnpm build-storybook` | Genera el Storybook estático en `storybook-static/` |
| `pnpm release` | Compila la librería y publica `dist/ui` como tag `v<version>` |

## Añadir un componente de spartan

```bash
pnpm ng g @spartan-ng/cli:ui <nombre>
```

`components.json` ya apunta a `projects/ui` con el alias `@gosamply/ui`. Después de generar el componente:

1. Crea `projects/ui/<nombre>/ng-package.json` con `{ "lib": { "entryFile": "src/index.ts" } }`.
2. Añade `projects/ui/stories/<nombre>.stories.ts`.
3. Si el CLI añadió dependencias al `package.json` raíz, decláralas también en `projects/ui/package.json`: como `peerDependencies` si tienen estado o *injection tokens* (Angular, cdk, brain o ng-icons), o como `dependencies` si son utilidades puras.

## Publicar una versión

1. Sube `version` en `projects/ui/package.json`.
2. Añade la entrada de la versión en [`projects/ui/CHANGELOG.md`](projects/ui/CHANGELOG.md): qué cambia y, si las apps tienen que adaptar su código (clases que reemplaza una variante, overrides que ya no hacen falta, APIs que cambian), los **pasos de migración** concretos. Las apps los leen desde `node_modules/@gosamply/ui/CHANGELOG.md` al actualizar.
3. Haz commit de los cambios.
4. Ejecuta `pnpm release`.

El script compila la librería, hace commit de `dist/ui` en la raíz de un tag `v<version>` y lo sube a `origin`. El commit del tag tiene como padre el commit de código, de modo que cada versión se puede rastrear hasta su código fuente.

## Consumir desde una app

```bash
pnpm add @gosamply/ui@github:<org>/<repo>#v0.1.0
# con repo privado y SSH:
pnpm add @gosamply/ui@git+ssh://git@github.com/<org>/<repo>.git#v0.1.0
```

La app debe tener instalados los peers: `@angular/*` ^21, `@angular/cdk`, `@spartan-ng/brain`, `@ng-icons/core` y `@ng-icons/lucide` ^34, `tailwindcss` ^4 y `tw-animate-css`.

En la hoja de estilos global, después de Tailwind:

```css
@import '@gosamply/ui/theme.css';
```

Añade también `provideSpartanHlm()` (de `@gosamply/ui/utils`) a los providers de la app. `theme.css` incluye `@source './fesm2022'`, así que el Tailwind de la app escanea las clases de la librería aunque esté en `node_modules`.

Para las pantallas de bienvenida (login, onboarding, estados vacíos) está `<hlm-glow-backdrop />` (de `@gosamply/ui/glow`): luces, puntos y grano de Samply Glow. El contenedor padre pone el fondo, con `light relative isolate overflow-hidden bg-navy text-white`. No va en pantallas de trabajo. Para una marca propia, definí `--glow-1`…`--glow-4` y `--glow-dots` en un ancestro.

Las clases `light` y `dark` también funcionan sobre una sección, no solo sobre `<html>`: fijan el tema dentro de ese contenedor, sea cual sea el de la app. La variante `dark:` se detiene en una sección `.light`.

La utilidad `glass` da el efecto vidrio de Glow: fondo translúcido (`--glass`), borde (`--glass-border`) y desenfoque. Está pensada para barras fijas sobre contenido que se desplaza. Con el tema claro es blanco esmerilado; en `.dark`, el blanco al 6 % de Glow. El sidebar es navy en claro y en oscuro (hover `--sidebar-accent`, ítem activo `--sidebar-active`).

Para las pantallas de trabajo:

- `band` + `band-title`: banda de sección con el aspecto de `hlm-card` (fondo, texto, borde y sombra), sin radio arriba para ir pegada al header de la app, con el título de la pantalla a la izquierda y sus acciones a la derecha (`<header class="band"><h1 class="band-title">…</h1><div>…</div></header>`).
- `sticky-col`: primera columna fija de una tabla con scroll horizontal; es opaca y toma el fondo de la fila (hover y `data-state="selected"`).

Los colores de los badges de cada producto (estados, etiquetas, etc.) se definen en la app, no en la librería. `hlmBadge` trae solo las variantes de spartan (`default`, `secondary`, `destructive`, `outline`, `ghost`, `link`), y cada app registra sus **tonos** con clases de Tailwind:

```ts
// app/config/badge-tones.ts (misma forma en cada app)
export const BADGE_TONES = {
  created: 'border-transparent bg-[#E3F0FD] text-[#1565C0]',
  pending: 'border-transparent bg-[#FFF3E0] text-[#B26A00] dark:bg-[#3D2A0A] dark:text-[#FFC266]',
} satisfies HlmBadgeTones;

// providers de la app
provideHlmBadgeTones(BADGE_TONES),
```

```html
<span hlmBadge tone="created" dot>Creado</span>
```

Las clases del tono reemplazan los colores de la variante. `dot` agrega un punto del color del texto. Nombrá los tonos por su significado (`created`, `pending`) y no por el color, así cambiar un color no obliga a tocar las pantallas. Un `provideHlmBadgeTones` en una ruta o un componente suma tonos a los de la app. Si se usa un tono que no está registrado, en desarrollo aparece un aviso en la consola.

**Nota:** `@ng-icons` 35 o superior exige Angular 22. Con Angular 21 hay que usar `^34`.
