import * as i0 from '@angular/core';
import * as i1 from '@spartan-ng/brain/progress';

declare class HlmProgress {
    constructor();
    static ɵfac: i0.ɵɵFactoryDeclaration<HlmProgress, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<HlmProgress, "hlm-progress,[hlmProgress]", never, {}, {}, never, never, true, [{ directive: typeof i1.BrnProgress; inputs: { "value": "value"; "max": "max"; "getValueLabel": "getValueLabel"; }; outputs: {}; }]>;
}

declare class HlmProgressIndicator {
    private readonly _progress;
    private readonly _dir;
    protected readonly _transform: i0.Signal<string>;
    protected readonly _indeterminate: i0.Signal<boolean>;
    constructor();
    static ɵfac: i0.ɵɵFactoryDeclaration<HlmProgressIndicator, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<HlmProgressIndicator, "[hlmProgressIndicator],hlm-progress-indicator", never, {}, {}, never, never, true, [{ directive: typeof i1.BrnProgressIndicator; inputs: {}; outputs: {}; }]>;
}

declare const HlmProgressImports: readonly [typeof HlmProgress, typeof HlmProgressIndicator];

export { HlmProgress, HlmProgressImports, HlmProgressIndicator };
