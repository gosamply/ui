import * as i0 from '@angular/core';
import { InjectionToken, inject, input, booleanAttribute, Directive } from '@angular/core';
import { classes } from '@gosamply/ui/utils';
import { cva } from 'class-variance-authority';

const HlmBadgeTonesToken = new InjectionToken('HlmBadgeTones');
/**
 * Registers the app's badge tones, used with `<span hlmBadge tone="created">`. Tones given at a lower level
 * (a route or a component) are added to the ones inherited from above, and win on the same name.
 */
function provideHlmBadgeTones(tones) {
    return {
        provide: HlmBadgeTonesToken,
        useFactory: () => ({ ...inject(HlmBadgeTonesToken, { optional: true, skipSelf: true }), ...tones }),
    };
}
function injectHlmBadgeTones() {
    return inject(HlmBadgeTonesToken, { optional: true }) ?? {};
}

const badgeVariants = cva('h-5 gap-1 rounded-4xl border border-transparent px-2 py-0.5 text-xs font-medium transition-all has-data-[icon=inline-end]:pe-1.5 has-data-[icon=inline-start]:ps-1.5 [&>ng-icon]:text-[length:--spacing(3)] group/badge focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap focus-visible:ring-[3px] [&>ng-icon]:pointer-events-none', {
    variants: {
        variant: {
            default: 'bg-primary text-primary-foreground [a]:hover:bg-primary/80',
            secondary: 'bg-secondary text-secondary-foreground [a]:hover:bg-secondary/80',
            destructive: 'bg-destructive/10 [a]:hover:bg-destructive/20 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 text-destructive dark:bg-destructive/20',
            outline: 'border-border text-foreground [a]:hover:bg-muted [a]:hover:text-muted-foreground bg-input/30',
            ghost: 'hover:bg-muted hover:text-muted-foreground dark:hover:bg-muted/50',
            link: 'text-primary underline-offset-4 hover:underline',
        },
    },
    defaultVariants: {
        variant: 'default',
    },
});
/** Leading dot in the text color (`dot` input). */
const dotClasses = "before:size-1.5 before:shrink-0 before:rounded-full before:bg-current before:content-['']";
class HlmBadge {
    _tones = injectHlmBadgeTones();
    variant = input('default', ...(ngDevMode ? [{ debugName: "variant" }] : /* istanbul ignore next */ []));
    /** App tone registered with `provideHlmBadgeTones`; its classes replace the variant's colors. */
    tone = input(...(ngDevMode ? [undefined, { debugName: "tone" }] : /* istanbul ignore next */ []));
    /** Shows a dot before the text, in the text color. */
    dot = input(false, { ...(ngDevMode ? { debugName: "dot" } : /* istanbul ignore next */ {}), transform: booleanAttribute });
    constructor() {
        classes(() => {
            const tone = this.tone();
            const toneClasses = tone ? this._tones[tone] : undefined;
            if (typeof ngDevMode !== 'undefined' && ngDevMode && tone && toneClasses === undefined) {
                console.warn(`hlmBadge: tone "${tone}" is not registered with provideHlmBadgeTones.`);
            }
            // Tone classes go after the variant, so tailwind-merge lets them replace its colors.
            return [badgeVariants({ variant: this.variant() }), toneClasses, this.dot() && dotClasses];
        });
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.11", ngImport: i0, type: HlmBadge, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "21.2.11", type: HlmBadge, isStandalone: true, selector: "[hlmBadge],hlm-badge", inputs: { variant: { classPropertyName: "variant", publicName: "variant", isSignal: true, isRequired: false, transformFunction: null }, tone: { classPropertyName: "tone", publicName: "tone", isSignal: true, isRequired: false, transformFunction: null }, dot: { classPropertyName: "dot", publicName: "dot", isSignal: true, isRequired: false, transformFunction: null } }, host: { attributes: { "data-slot": "badge" }, properties: { "attr.data-variant": "variant()", "attr.data-tone": "tone()" } }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.11", ngImport: i0, type: HlmBadge, decorators: [{
            type: Directive,
            args: [{
                    selector: '[hlmBadge],hlm-badge',
                    host: {
                        'data-slot': 'badge',
                        '[attr.data-variant]': 'variant()',
                        '[attr.data-tone]': 'tone()',
                    },
                }]
        }], ctorParameters: () => [], propDecorators: { variant: [{ type: i0.Input, args: [{ isSignal: true, alias: "variant", required: false }] }], tone: [{ type: i0.Input, args: [{ isSignal: true, alias: "tone", required: false }] }], dot: [{ type: i0.Input, args: [{ isSignal: true, alias: "dot", required: false }] }] } });

const HlmBadgeImports = [HlmBadge];

/**
 * Generated bundle index. Do not edit.
 */

export { HlmBadge, HlmBadgeImports, injectHlmBadgeTones, provideHlmBadgeTones };
//# sourceMappingURL=gosamply-ui-badge.mjs.map
