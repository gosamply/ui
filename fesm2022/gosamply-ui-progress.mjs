import * as i0 from '@angular/core';
import { Directive, inject, computed } from '@angular/core';
import * as i1 from '@spartan-ng/brain/progress';
import { BrnProgress, injectBrnProgress, BrnProgressIndicator } from '@spartan-ng/brain/progress';
import { classes } from '@gosamply/ui/utils';
import { Directionality } from '@angular/cdk/bidi';

class HlmProgress {
    constructor() {
        classes(() => 'bg-muted h-3 rounded-4xl relative inline-flex w-full overflow-hidden');
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.11", ngImport: i0, type: HlmProgress, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "14.0.0", version: "21.2.11", type: HlmProgress, isStandalone: true, selector: "hlm-progress,[hlmProgress]", host: { attributes: { "data-slot": "progress" } }, hostDirectives: [{ directive: i1.BrnProgress, inputs: ["value", "value", "max", "max", "getValueLabel", "getValueLabel"] }], ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.11", ngImport: i0, type: HlmProgress, decorators: [{
            type: Directive,
            args: [{
                    selector: 'hlm-progress,[hlmProgress]',
                    hostDirectives: [{ directive: BrnProgress, inputs: ['value', 'max', 'getValueLabel'] }],
                    host: { 'data-slot': 'progress' },
                }]
        }], ctorParameters: () => [] });

class HlmProgressIndicator {
    _progress = injectBrnProgress();
    _dir = inject(Directionality);
    // Offset the indicator by the unfilled remainder. In RTL the bar fills from the inline-start
    // (visually the right), so translate the opposite way to keep the fill on the correct side.
    _transform = computed(() => {
        const offset = 100 - (this._progress.value() ?? 100);
        return `translateX(${this._dir.valueSignal() === 'rtl' ? '' : '-'}${offset}%)`;
    }, ...(ngDevMode ? [{ debugName: "_transform" }] : /* istanbul ignore next */ []));
    _indeterminate = computed(() => this._progress.value() === null || this._progress.value() === undefined, ...(ngDevMode ? [{ debugName: "_indeterminate" }] : /* istanbul ignore next */ []));
    constructor() {
        classes(() => 'bg-primary h-full w-full flex-1 transition-all');
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.11", ngImport: i0, type: HlmProgressIndicator, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "14.0.0", version: "21.2.11", type: HlmProgressIndicator, isStandalone: true, selector: "[hlmProgressIndicator],hlm-progress-indicator", host: { attributes: { "data-slot": "progress-indicator" }, properties: { "class.animate-indeterminate": "_indeterminate()", "style.transform": "_transform()" } }, hostDirectives: [{ directive: i1.BrnProgressIndicator }], ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.11", ngImport: i0, type: HlmProgressIndicator, decorators: [{
            type: Directive,
            args: [{
                    selector: '[hlmProgressIndicator],hlm-progress-indicator',
                    hostDirectives: [BrnProgressIndicator],
                    host: {
                        'data-slot': 'progress-indicator',
                        '[class.animate-indeterminate]': '_indeterminate()',
                        '[style.transform]': '_transform()',
                    },
                }]
        }], ctorParameters: () => [] });

const HlmProgressImports = [HlmProgress, HlmProgressIndicator];

/**
 * Generated bundle index. Do not edit.
 */

export { HlmProgress, HlmProgressImports, HlmProgressIndicator };
//# sourceMappingURL=gosamply-ui-progress.mjs.map
