import * as i0 from '@angular/core';
import { ChangeDetectionStrategy, Component, Directive, inject } from '@angular/core';
import * as i1 from '@spartan-ng/brain/avatar';
import { BrnAvatar, BrnAvatarImage } from '@spartan-ng/brain/avatar';
import { classes } from '@gosamply/ui/utils';

// Muestra la imagen cuando terminó de cargar; mientras tanto, o si falla, el fallback (iniciales, icono).
// El tamaño se cambia con una clase (`class="size-10"`) y la forma con `rounded-lg`, que reemplazan a las de base.
class HlmAvatar extends BrnAvatar {
    constructor() {
        super();
        classes(() => 'relative flex size-8 shrink-0 overflow-hidden rounded-full select-none');
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.11", ngImport: i0, type: HlmAvatar, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.11", type: HlmAvatar, isStandalone: true, selector: "hlm-avatar", host: { attributes: { "data-slot": "avatar" } }, usesInheritance: true, ngImport: i0, template: `
    @if (_image()?.canShow()) {
      <ng-content select="[hlmAvatarImage],[brnAvatarImage]" />
    } @else {
      <ng-content select="[hlmAvatarFallback],[brnAvatarFallback]" />
    }
  `, isInline: true, changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.11", ngImport: i0, type: HlmAvatar, decorators: [{
            type: Component,
            args: [{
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
                }]
        }], ctorParameters: () => [] });

class HlmAvatarFallback {
    constructor() {
        classes(() => 'bg-muted text-muted-foreground flex size-full items-center justify-center rounded-[inherit] text-sm font-medium');
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.11", ngImport: i0, type: HlmAvatarFallback, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "14.0.0", version: "21.2.11", type: HlmAvatarFallback, isStandalone: true, selector: "[hlmAvatarFallback]", host: { attributes: { "data-slot": "avatar-fallback" } }, exportAs: ["avatarFallback"], ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.11", ngImport: i0, type: HlmAvatarFallback, decorators: [{
            type: Directive,
            args: [{
                    selector: '[hlmAvatarFallback]',
                    exportAs: 'avatarFallback',
                    host: { 'data-slot': 'avatar-fallback' },
                }]
        }], ctorParameters: () => [] });

// BrnAvatarImage como host directive: hlm-avatar la encuentra con su contentChild y escucha load/error del <img>
class HlmAvatarImage {
    canShow = inject(BrnAvatarImage).canShow;
    constructor() {
        classes(() => 'aspect-square size-full object-cover');
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.11", ngImport: i0, type: HlmAvatarImage, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "14.0.0", version: "21.2.11", type: HlmAvatarImage, isStandalone: true, selector: "img[hlmAvatarImage]", host: { attributes: { "data-slot": "avatar-image" } }, exportAs: ["avatarImage"], hostDirectives: [{ directive: i1.BrnAvatarImage }], ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.11", ngImport: i0, type: HlmAvatarImage, decorators: [{
            type: Directive,
            args: [{
                    selector: 'img[hlmAvatarImage]',
                    exportAs: 'avatarImage',
                    hostDirectives: [BrnAvatarImage],
                    host: { 'data-slot': 'avatar-image' },
                }]
        }], ctorParameters: () => [] });

const HlmAvatarImports = [HlmAvatar, HlmAvatarImage, HlmAvatarFallback];

/**
 * Generated bundle index. Do not edit.
 */

export { HlmAvatar, HlmAvatarFallback, HlmAvatarImage, HlmAvatarImports };
//# sourceMappingURL=gosamply-ui-avatar.mjs.map
