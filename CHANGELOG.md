# Changelog

Cada versión lista lo que cambia y, cuando una app tiene que adaptar su código, los **pasos de migración**. Al subir `@gosamply/ui` en una app, aplicá los pasos de todas las versiones entre la que tenías y la nueva.

Este archivo se publica dentro del paquete: en una app está en `node_modules/@gosamply/ui/CHANGELOG.md`.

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
