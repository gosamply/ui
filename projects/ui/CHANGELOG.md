# Changelog

Cada versión lista lo que cambia y, cuando una app tiene que adaptar su código, los **pasos de migración**. Al subir `@gosamply/ui` en una app, aplicá los pasos de todas las versiones entre la que tenías y la nueva.

Este archivo se publica dentro del paquete: en una app está en `node_modules/@gosamply/ui/CHANGELOG.md`.

## 0.13.0

### Cambiado

- `--info` pasa de aqua (`#5FD3E0`) a blue light (`#42A5F5`) de Glow. `--info-soft` se ajusta al nuevo color (12 % sobre la card en claro, 16 % sobre el fondo en oscuro). En oscuro, `--info` queda igual que `--primary`.
- Alerts `info`, `success`, `warning` y `error`: el título, la descripción y el ícono pasan a un tono oscuro del color de la variante, sobre el mismo fondo suave y con el mismo borde. El tono es el color mezclado con `--foreground`, así que en oscuro queda claro.
- Toasts con `richColors` (`<hlm-toaster richColors />`): success, info, warning y error usan la paleta de Glow, con el mismo estilo que las alerts (fondo suave, borde y texto en un tono oscuro del color). Antes usaban los colores de fábrica de sonner.

### Pasos de migración

Ninguno obligatorio. Si una app tenía clases propias en alerts o toasts para lograr este estilo, se pueden quitar.

## 0.12.0

### Cambiado (rompe compatibilidad)

- `hlmBadge` vuelve a las variantes originales de spartan: `default` (azul sólido), `secondary`, `destructive` (rojo suave con texto rojo), `outline`, `ghost` y `link`. Se quitan `info`, `neutral`, `success`, `warning` y `solid`: los colores propios de cada producto pasan a definirse en la app con tonos.

### Agregado

- Tonos de badge por app: `provideHlmBadgeTones({ nombre: 'clases de Tailwind' })` y `<span hlmBadge tone="nombre">`. Las clases del tono reemplazan los colores de la variante (se combinan con tailwind-merge). Un provider en una ruta o un componente suma tonos a los heredados. Ver el README.
- Input `dot` en `hlmBadge`: punto delante del texto, del color del texto.

### Pasos de migración

1. Creá un archivo de tonos en la app (por ejemplo `app/config/badge-tones.ts`) y registralo en los providers con `provideHlmBadgeTones(BADGE_TONES)` (de `@gosamply/ui/badge`).
2. Reemplazá cada `variant` quitado por un tono: `variant="info|neutral|success|warning|solid"` → `tone="…"`. Para conservar el aspecto de 0.11, estos son los equivalentes:
   - `info`: `border-info/70 bg-info-soft text-foreground`
   - `neutral`: `border-border bg-muted text-foreground`
   - `success`: `border-success/40 bg-success-soft text-foreground`
   - `warning`: `border-warning/40 bg-warning-soft text-foreground`
   - `solid`: `border-transparent bg-primary text-primary-foreground`
3. Revisá los badges con `variant="destructive"` o sin `variant`: ahora `destructive` es rojo suave con texto rojo, y el `default` es azul sólido. Si querías el aspecto suave de 0.11, usá un tono.
4. En el código TypeScript que tipaba variantes (`BadgeVariants['variant']`) con los valores quitados, cambiá a `string` para el nombre del tono, o a `keyof typeof BADGE_TONES`.

## 0.11.0

### Cambiado

- Tokens nuevos de fondo suave, opacos: `--primary-soft`, `--info-soft`, `--success-soft`, `--warning-soft` y `--destructive-soft` (utilidades `bg-primary-soft`, `bg-info-soft`, etc.). En claro son el color mezclado con la card, casi iguales a los `/10` anteriores. En oscuro se mezclan con el fondo navy-900 y quedan más oscuros que la card. Al ser opacos, se ven igual sobre cualquier superficie.
- Token nuevo `--info` (`#5FD3E0`, aqua de Glow), con utilidades `bg-info`, `text-info` y `border-info`.
- Badges: `default`, `info`, `success`, `warning` y `destructive` usan los fondos suaves. `info` pasa de celeste (sky) a aqua, para distinguirse de `default` (azul), que tiene un fondo un poco más marcado.
- Alerts: `info`, `success`, `warning` y `error` usan los fondos suaves. `info` pasa a aqua (antes era `bg-secondary`).
- `--muted-foreground` en oscuro pasa de sky (`#6DA8DA`) a gris azulado (`#A9B8D3`): el texto secundario, los placeholders y las descripciones de alertas dejan de verse celestes.

### Pasos de migración

- Ninguno obligatorio. Si una app pintaba algo «info» a mano con `bg-sky`, puede pasarlo a `bg-info-soft` / `border-info` para que combine con los badges y alerts.

## 0.10.4

### Corregido

- `hlm-input-group`: al deshabilitar el control (`hlmInputGroupInput` o `hlmInputGroupTextarea`), todo el grupo se ve deshabilitado: fondo `bg-muted`, opacidad 50 % y cursor `not-allowed`, incluidos los addons y botones. Antes solo el input se ponía gris y el addon quedaba blanco.
- `hlmInputGroupInput`: deshabilitado ya no pinta su propio gris ni opacidad (lo hace el grupo), para que el fondo sea parejo.

### Migración

No requiere cambios. El atributo `data-disabled="true"` en `hlm-input-group` deja de ser necesario para atenuar los addons: podés quitarlo si lo agregabas a mano.

## 0.10.3

### Corregido

- `hlmBtn` `variant="destructive"`: el texto y los íconos no eran blancos en modo claro. La clase `text-destructive-foreground` no se generaba porque el color `--color-destructive-foreground` no estaba registrado en `@theme` (el preset de spartan solo registra `--color-destructive`). Ahora `theme.css` lo registra, así que `text-destructive-foreground`, `bg-destructive-foreground`, etc. funcionan en cualquier app.

### Migración

Opcional: reemplazá los parches `text-(--destructive-foreground)` por `text-destructive-foreground`.

## 0.10.2

### Cambiado

- `band`: toma el aspecto de `hlm-card` (`bg-card`, `text-card-foreground`, `ring-1 ring-border`, `shadow-sm`) en lugar de los colores del sidebar. Sigue con las esquinas de arriba rectas (`rounded-b-2xl`), para ir pegada al header de la app.

### Migración

No requiere cambios de código. Revisá que la acción principal de cada banda sea `default` y las secundarias `outline`, ahora sobre fondo blanco.

## 0.10.1

### Cambiado

- `band`: toma el fondo y el texto del sidebar (`bg-sidebar`, `text-sidebar-foreground`: navy con texto blanco) en lugar de celeste con texto navy, y solo redondea las esquinas de abajo (`rounded-b-2xl`).

### Migración

1. Ubicá cada `band` pegada al header de la app: sin margen ni padding arriba (por ejemplo, sacala del contenedor con `p-4` o cambiá ese padding por `px-4 pb-4`).
2. Revisá los botones dentro de la banda sobre fondo navy: `outline` (blanco) para acciones secundarias y `default` para la principal.

## 0.10.0

Aplica Samply Glow a las pantallas de trabajo (SAMU-1808): acción principal clara, estados legibles, menú navy y jerarquía de títulos.

### Cambiado

- `hlmBtn`:
  - `default`: hover `#114E96`, presionado `#0E417D` y sombra azul de Glow.
  - `outline`: fondo blanco (`bg-card`), borde `#C9D6E5` y hover `#E3F2FD`. Antes era gris (`bg-input/30`) y se confundía con un botón deshabilitado.
  - `destructive`: rojo sólido con texto blanco. Antes era rosado (texto rojo sobre fondo rojo al 10 %).
- `hlmBadge`: las variantes son **suaves** (fondo del color al 10 %, borde del color y texto navy, legibles en claro y oscuro): `default` (azul), `success`, `warning` y `destructive`.
- `hlm-input`, `hlmTextarea`, `hlm-select-trigger`, `hlm-input-group` y `hlm-combobox-chips`: fondo blanco, radio de 8 px (`rounded-lg`) y anillo de foco `ring-ring/25`. El gris queda solo para deshabilitado.
- Tablas: encabezado `#EAF1FA` (`bg-muted`) con texto 600; hover de fila `#FAFCFF` y fila seleccionada `#DCEAF8` (`data-state="selected"` o `aria-selected="true"` en el `tr`).
- `hlm-card`: borde `--border` y `shadow-sm`.
- Sidebar: navy `#0D1B4B` en claro y oscuro, texto blanco, hover `#1B2C66` y activo `#25387A`.
- Fondo de diálogos y sheets: navy translúcido con desenfoque leve (antes casi negro).
- `--muted-foreground` en claro pasa de `#5F7D9C` a `#4E6A88`, para llegar a 4,5:1 sobre el fondo y los encabezados de tabla.

### Agregado

- `hlmBadge`: variantes `info` (celeste), `neutral` (gris, para agentes y etiquetas) y `solid` (azul sólido, solo para descuentos).
- Tokens: `--primary-hover`, `--primary-active`, `--row-hover`, `--row-selected` y `--sidebar-active`, con sus clases (`bg-primary-hover`, `bg-row-selected`, `bg-sidebar-active`…).
- Utilidades en `theme.css`:
  - `band` y `band-title`: banda de sección celeste con texto navy (`<header class="band"><h1 class="band-title">…</h1><div>acciones</div></header>`).
  - `sticky-col`: primera columna fija de una tabla, opaca, con el fondo de la fila en hover y selección y una línea a la derecha.

### Migración

1. **Acción principal:** `outline` ya no es gris, así que deja de servir como "botón neutro" para la acción principal. En cada pantalla o bloque, la acción principal (guardar, confirmar, filtrar, ingresar un pago) usa la variante por defecto (sin `variant`); Volver y Cancelar usan `outline`, y limpiar filtros `ghost`.
2. **Badges de estado:** reemplazá las clases de color por variantes: `class="bg-success text-success-foreground"` → `variant="success"`, `bg-warning …` → `variant="warning"`, `bg-destructive …` → `variant="destructive"`, `bg-sky text-white` → `variant="info"`, `bg-muted-foreground text-white` → `variant="neutral"`, `bg-navy text-white` → `variant="default"` o, si es un descuento, `variant="solid"`. Un `hlmBadge` sin `variant` deja de ser azul sólido: si era un descuento, pasalo a `variant="solid"`.
3. **Botón `destructive`:** ahora es sólido. Si se usaba como botón "suave" (por ejemplo en un grupo de íconos), cambialo por `outline` con el ícono en `text-destructive`.
4. **Columna fija:** reemplazá las clases hechas a mano (`position: sticky`, `bg-card/30`, `backdrop-blur-sm`, sombra) en el `th` y los `td` de la columna por `sticky-col`. Para que la fila seleccionada se vea, poné `[attr.data-state]="checked ? 'selected' : null"` en el `tr`.
5. **Títulos de pantalla:** pasá el título (`hlm-card-header` con `h2` en mayúsculas) a una banda `band` fuera de la card, con las acciones de la pantalla a la derecha.
6. **Header de la app:** si el header usaba `bg-(--sidebar)` para verse igual que el sidebar, ahora quedaría navy: usá `bg-background` o la utilidad `glass`.
7. **Verificación:** el build tiene que pasar; un grep de `backdrop-blur-sm` y de `text-white` sobre badges no debería devolver nada.

## 0.9.0

### Agregado

- `hlm-glow-backdrop`: los colores se pueden cambiar con variables CSS en un ancestro: `--glow-1` (luz principal), `--glow-2`, `--glow-3`, `--glow-4` (sombra de la esquina) y `--glow-dots` (color de la cuadrícula de puntos, con su alpha). Sin definirlas, el glow queda con los colores de Samply.

### Migración

- Ninguna.

## 0.8.0

### Agregado

- `@gosamply/ui/avatar`: `hlm-avatar` + `img[hlmAvatarImage]` + `[hlmAvatarFallback]` (spartan avatar sobre `@spartan-ng/brain/avatar`). Muestra la imagen cuando terminó de cargar; mientras tanto, o si falla, el fallback. Uso:

  ```html
  <hlm-avatar>
    <img hlmAvatarImage [src]="url" alt="…" />
    <span hlmAvatarFallback>JD</span>
  </hlm-avatar>
  ```

  Tamaño base `size-8` y forma redonda: se cambian con clases en el host (`class="size-10 rounded-lg"`). El color del fallback se cambia con clases en el propio fallback (`class="bg-primary text-primary-foreground"`), que reemplazan a `bg-muted text-muted-foreground`.

### Migración

- Opcional: reemplazá los avatares hechos a mano (un `span` redondo con iniciales o un `img`) por `hlm-avatar`.

## 0.7.0

### Agregado

- `@gosamply/ui/progress`: `hlm-progress` + `hlm-progress-indicator` (spartan progress). Uso: `<hlm-progress [value]="60" aria-label="…"><hlm-progress-indicator /></hlm-progress>`. Con `[value]="null"` queda indeterminado. `hlm-progress` ya expone `role="progressbar"` y los `aria-value*`. El color del indicador se cambia con una clase de fondo, por ejemplo `<hlm-progress-indicator class="bg-destructive" />`, que reemplaza a `bg-primary`.

### Migración

- Opcional: reemplazá las barras hechas a mano (`<div role="progressbar" …>` con un hijo de `width: %`) por `hlm-progress`. El porcentaje en texto va fuera de la barra.

## 0.6.1

- El CHANGELOG se publica dentro del paquete. No hay cambios de código ni pasos de migración.

## 0.6.0

### Agregado

- `hlm-alert`: variantes `info`, `success`, `warning` y `error`, tintadas y construidas con tokens del tema (funcionan en light y dark). `destructive` sigue siendo el estilo de spartan (texto rojo sobre la card); `error` es la variante tintada.
- `hlm-badge`: variantes `success` y `warning`.
- `hlm-dialog-content`: la grilla tiene una sola columna que se puede achicar (`grid-cols-[minmax(0,1fr)] *:min-w-0`), así el contenido ancho (tablas `nowrap`, triggers de select) ya no desborda el diálogo. A los componentes que se abren con `HlmDialogService` se les aplica `flex-col` con `gap-6` y `min-h-0`, para que header, cuerpo y footer queden espaciados y un cuerpo `flex-1 overflow-y-auto` pueda hacer scroll.
- `theme.css`: en dark, el `shimmer` atenúa el resaltado en vez de aclararlo; antes no se veía sobre texto casi blanco.

### Migración (desde 0.5.x)

1. **Alertas:** cambiá `<hlm-alert class="alert-info">` por `<hlm-alert variant="info">`, y lo mismo con `alert-success`, `alert-warning` y `alert-error`. Las demás clases se mantienen: `<hlm-alert class="alert-warning mb-4">` pasa a ser `<hlm-alert variant="warning" class="mb-4">`.
2. **Badges:** cambiá `hlmBadge class="bg-success text-success-foreground"` por `hlmBadge variant="success"`, y lo mismo con `warning`. Si la clase se elegía con `[ngClass]`, usá `[variant]="cond ? 'warning' : 'success'"` y quitá `NgClass` de los `imports` si ya no se usa.
3. **Overrides de la app:** borrá de la hoja de estilos global los parches que ahora trae la librería. En telesales y vault están en `src/main/webapp/content/scss/vendor.scss`:
   - las clases `.alert-info`, `.alert-success`, `.alert-warning` y `.alert-error`;
   - `.dark .shimmer { --_highlight: … }`;
   - las reglas `[data-slot='dialog-content']`, `[data-slot='dialog-content'] > *` y `[data-slot='dialog-content'] > :not(button)`.
4. **Verificación:**
   - un grep de `alert-(info|success|warning|error)` en los templates no debería devolver nada;
   - el build tiene que pasar;
   - los diálogos con contenido ancho no deberían desbordar.
