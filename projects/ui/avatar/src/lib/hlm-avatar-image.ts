import { Directive, inject } from '@angular/core';
import { BrnAvatarImage } from '@spartan-ng/brain/avatar';
import { classes } from '@gosamply/ui/utils';

// BrnAvatarImage como host directive: hlm-avatar la encuentra con su contentChild y escucha load/error del <img>
@Directive({
  selector: 'img[hlmAvatarImage]',
  exportAs: 'avatarImage',
  hostDirectives: [BrnAvatarImage],
  host: { 'data-slot': 'avatar-image' },
})
export class HlmAvatarImage {
  readonly canShow = inject(BrnAvatarImage).canShow;

  constructor() {
    classes(() => 'aspect-square size-full object-cover');
  }
}
