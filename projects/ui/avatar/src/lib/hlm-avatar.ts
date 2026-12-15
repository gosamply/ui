import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BrnAvatar } from '@spartan-ng/brain/avatar';
import { classes } from '@gosamply/ui/utils';

// Muestra la imagen cuando terminó de cargar; mientras tanto, o si falla, el fallback (iniciales, icono).
// El tamaño se cambia con una clase (`class="size-10"`) y la forma con `rounded-lg`, que reemplazan a las de base.
@Component({
  selector: 'hlm-avatar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'data-slot': 'avatar' },
  template: `
    @if (_image()?.canShow()) {
      <ng-content select="[hlmAvatarImage],[brnAvatarImage]" />
    } @else {
      <ng-content select="[hlmAvatarFallback],[brnAvatarFallback]" />
    }
  `,
})
export class HlmAvatar extends BrnAvatar {
  constructor() {
    super();
    classes(() => 'relative flex size-8 shrink-0 overflow-hidden rounded-full select-none');
  }
}
