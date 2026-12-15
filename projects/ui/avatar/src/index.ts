import { HlmAvatar } from './lib/hlm-avatar';
import { HlmAvatarFallback } from './lib/hlm-avatar-fallback';
import { HlmAvatarImage } from './lib/hlm-avatar-image';

export * from './lib/hlm-avatar';
export * from './lib/hlm-avatar-fallback';
export * from './lib/hlm-avatar-image';

export const HlmAvatarImports = [HlmAvatar, HlmAvatarImage, HlmAvatarFallback] as const;
