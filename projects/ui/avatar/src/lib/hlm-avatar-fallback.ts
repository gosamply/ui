import { Directive } from '@angular/core';
import { classes } from '@gosamply/ui/utils';

@Directive({
  selector: '[hlmAvatarFallback]',
  exportAs: 'avatarFallback',
  host: { 'data-slot': 'avatar-fallback' },
})
export class HlmAvatarFallback {
  constructor() {
    classes(() => 'bg-muted text-muted-foreground flex size-full items-center justify-center rounded-[inherit] text-sm font-medium');
  }
}
