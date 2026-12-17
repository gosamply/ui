import { type FactoryProvider, inject, InjectionToken } from '@angular/core';

/**
 * Badge tones of an app: tone name → Tailwind classes, e.g.
 * `{ created: 'border-transparent bg-[#E3F0FD] text-[#1565C0]' }`. Add `dark:` classes to a tone if it needs
 * different colors in dark mode.
 */
export type HlmBadgeTones = Record<string, string>;

const HlmBadgeTonesToken = new InjectionToken<HlmBadgeTones>('HlmBadgeTones');

/**
 * Registers the app's badge tones, used with `<span hlmBadge tone="created">`. Tones given at a lower level
 * (a route or a component) are added to the ones inherited from above, and win on the same name.
 */
export function provideHlmBadgeTones(tones: HlmBadgeTones): FactoryProvider {
  return {
    provide: HlmBadgeTonesToken,
    useFactory: () => ({ ...inject(HlmBadgeTonesToken, { optional: true, skipSelf: true }), ...tones }),
  };
}

export function injectHlmBadgeTones(): HlmBadgeTones {
  return inject(HlmBadgeTonesToken, { optional: true }) ?? {};
}
