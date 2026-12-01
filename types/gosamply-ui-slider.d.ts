import * as i1 from '@spartan-ng/brain/slider';
import { BrnSlider } from '@spartan-ng/brain/slider';
import * as i0 from '@angular/core';

declare class HlmSlider {
    protected readonly _slider: BrnSlider;
    constructor();
    static ɵfac: i0.ɵɵFactoryDeclaration<HlmSlider, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<HlmSlider, "hlm-slider, brn-slider [hlm]", never, {}, {}, never, never, true, [{ directive: typeof i1.BrnSlider; inputs: { "id": "id"; "value": "value"; "disabled": "disabled"; "min": "min"; "max": "max"; "step": "step"; "minStepsBetweenThumbs": "minStepsBetweenThumbs"; "maxStepsBetweenThumbs": "maxStepsBetweenThumbs"; "preventStepOverThumb": "preventStepOverThumb"; "inverted": "inverted"; "orientation": "orientation"; "showTicks": "showTicks"; "maxTicks": "maxTicks"; "tickLabelInterval": "tickLabelInterval"; "formatTick": "formatTick"; "draggableRange": "draggableRange"; "draggableRangeOnly": "draggableRangeOnly"; "aria-label": "aria-label"; "aria-labelledby": "aria-labelledby"; }; outputs: { "valueChange": "valueChange"; }; }]>;
}

declare const HlmSliderImports: readonly [typeof HlmSlider];

export { HlmSlider, HlmSliderImports };
