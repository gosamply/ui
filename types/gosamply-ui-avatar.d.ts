import * as i1 from '@spartan-ng/brain/avatar';
import { BrnAvatar } from '@spartan-ng/brain/avatar';
import * as i0 from '@angular/core';

declare class HlmAvatar extends BrnAvatar {
    constructor();
    static ɵfac: i0.ɵɵFactoryDeclaration<HlmAvatar, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<HlmAvatar, "hlm-avatar", never, {}, {}, never, ["[hlmAvatarImage],[brnAvatarImage]", "[hlmAvatarFallback],[brnAvatarFallback]"], true, never>;
}

declare class HlmAvatarFallback {
    constructor();
    static ɵfac: i0.ɵɵFactoryDeclaration<HlmAvatarFallback, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<HlmAvatarFallback, "[hlmAvatarFallback]", ["avatarFallback"], {}, {}, never, never, true, never>;
}

declare class HlmAvatarImage {
    readonly canShow: i0.Signal<boolean>;
    constructor();
    static ɵfac: i0.ɵɵFactoryDeclaration<HlmAvatarImage, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<HlmAvatarImage, "img[hlmAvatarImage]", ["avatarImage"], {}, {}, never, never, true, [{ directive: typeof i1.BrnAvatarImage; inputs: {}; outputs: {}; }]>;
}

declare const HlmAvatarImports: readonly [typeof HlmAvatar, typeof HlmAvatarImage, typeof HlmAvatarFallback];

export { HlmAvatar, HlmAvatarFallback, HlmAvatarImage, HlmAvatarImports };
