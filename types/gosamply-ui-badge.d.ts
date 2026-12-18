import * as _angular_core from '@angular/core';
import { FactoryProvider } from '@angular/core';
import * as class_variance_authority_types from 'class-variance-authority/types';
import { VariantProps } from 'class-variance-authority';

declare const badgeVariants: (props?: ({
    variant?: "default" | "secondary" | "destructive" | "outline" | "ghost" | "link" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
type BadgeVariants = VariantProps<typeof badgeVariants>;
declare class HlmBadge {
    private readonly _tones;
    readonly variant: _angular_core.InputSignal<"default" | "secondary" | "destructive" | "outline" | "ghost" | "link" | null | undefined>;
    /** App tone registered with `provideHlmBadgeTones`; its classes replace the variant's colors. */
    readonly tone: _angular_core.InputSignal<string | undefined>;
    /** Shows a dot before the text, in the text color. */
    readonly dot: _angular_core.InputSignalWithTransform<boolean, unknown>;
    constructor();
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<HlmBadge, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<HlmBadge, "[hlmBadge],hlm-badge", never, { "variant": { "alias": "variant"; "required": false; "isSignal": true; }; "tone": { "alias": "tone"; "required": false; "isSignal": true; }; "dot": { "alias": "dot"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

/**
 * Badge tones of an app: tone name → Tailwind classes, e.g.
 * `{ created: 'border-transparent bg-[#E3F0FD] text-[#1565C0]' }`. Add `dark:` classes to a tone if it needs
 * different colors in dark mode.
 */
type HlmBadgeTones = Record<string, string>;
/**
 * Registers the app's badge tones, used with `<span hlmBadge tone="created">`. Tones given at a lower level
 * (a route or a component) are added to the ones inherited from above, and win on the same name.
 */
declare function provideHlmBadgeTones(tones: HlmBadgeTones): FactoryProvider;
declare function injectHlmBadgeTones(): HlmBadgeTones;

declare const HlmBadgeImports: readonly [typeof HlmBadge];

export { HlmBadge, HlmBadgeImports, injectHlmBadgeTones, provideHlmBadgeTones };
export type { BadgeVariants, HlmBadgeTones };
