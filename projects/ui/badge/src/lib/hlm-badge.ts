import { booleanAttribute, Directive, input } from '@angular/core';
import { classes } from '@gosamply/ui/utils';
import { type VariantProps, cva } from 'class-variance-authority';
import { injectHlmBadgeTones } from './hlm-badge-tones.token';

const badgeVariants = cva(
  'h-5 gap-1 rounded-4xl border border-transparent px-2 py-0.5 text-xs font-medium transition-all has-data-[icon=inline-end]:pe-1.5 has-data-[icon=inline-start]:ps-1.5 [&>ng-icon]:text-[length:--spacing(3)] group/badge focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap focus-visible:ring-[3px] [&>ng-icon]:pointer-events-none',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground [a]:hover:bg-primary/80',
        secondary: 'bg-secondary text-secondary-foreground [a]:hover:bg-secondary/80',
        destructive:
          'bg-destructive/10 [a]:hover:bg-destructive/20 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 text-destructive dark:bg-destructive/20',
        outline: 'border-border text-foreground [a]:hover:bg-muted [a]:hover:text-muted-foreground bg-input/30',
        ghost: 'hover:bg-muted hover:text-muted-foreground dark:hover:bg-muted/50',
        link: 'text-primary underline-offset-4 hover:underline',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

/** Leading dot in the text color (`dot` input). */
const dotClasses = "before:size-1.5 before:shrink-0 before:rounded-full before:bg-current before:content-['']";

export type BadgeVariants = VariantProps<typeof badgeVariants>;

@Directive({
  selector: '[hlmBadge],hlm-badge',
  host: {
    'data-slot': 'badge',
    '[attr.data-variant]': 'variant()',
    '[attr.data-tone]': 'tone()',
  },
})
export class HlmBadge {
  private readonly _tones = injectHlmBadgeTones();

  public readonly variant = input<BadgeVariants['variant']>('default');

  /** App tone registered with `provideHlmBadgeTones`; its classes replace the variant's colors. */
  public readonly tone = input<string>();

  /** Shows a dot before the text, in the text color. */
  public readonly dot = input(false, { transform: booleanAttribute });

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
}
