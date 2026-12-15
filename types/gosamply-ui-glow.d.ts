import * as i0 from '@angular/core';

/**
 * Samply Glow backdrop: moving light blobs, a fading dot grid and grain, for welcome screens only
 * (login, onboarding, empty states), never on work screens.
 *
 * Colors default to Samply's; to rebrand, set on an ancestor: --glow-1 (main blob), --glow-2, --glow-3,
 * --glow-4 (corner shade) and --glow-dots (dot grid color, with its alpha).
 *
 * The parent owns the surface and the stacking context:
 *   <section class="relative isolate overflow-hidden bg-navy text-white">
 *     <hlm-glow-backdrop />
 *     ...
 *   </section>
 */
declare class HlmGlowBackdrop {
    constructor();
    static ɵfac: i0.ɵɵFactoryDeclaration<HlmGlowBackdrop, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<HlmGlowBackdrop, "hlm-glow-backdrop", never, {}, {}, never, never, true, never>;
}

declare const HlmGlowImports: readonly [typeof HlmGlowBackdrop];

export { HlmGlowBackdrop, HlmGlowImports };
