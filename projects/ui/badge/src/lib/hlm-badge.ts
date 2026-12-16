import { Directive, input } from '@angular/core';
import { classes } from '@gosamply/ui/utils';
import { type VariantProps, cva } from 'class-variance-authority';

const badgeVariants = cva(
  'h-5 gap-1 rounded-4xl border border-transparent px-2 py-0.5 text-xs font-medium transition-all has-data-[icon=inline-end]:pe-1.5 has-data-[icon=inline-start]:ps-1.5 [&>ng-icon]:text-[length:--spacing(3)] group/badge focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap focus-visible:ring-[3px] [&>ng-icon]:pointer-events-none',
  {
    variants: {
      variant: {
        /* Soft badges (Samply app design system): tint of the color, border of the color, navy text. */
        default: 'bg-primary/10 border-primary/40 text-foreground [a]:hover:bg-primary/20',
        info: 'bg-sky/15 border-sky/70 text-foreground [a]:hover:bg-sky/25',
        neutral: 'bg-muted border-border text-foreground [a]:hover:bg-muted/80',
        secondary: 'bg-secondary text-secondary-foreground [a]:hover:bg-secondary/80',
        destructive:
          'bg-destructive/10 border-destructive/40 text-foreground [a]:hover:bg-destructive/20 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40',
        success: 'bg-success/10 border-success/40 text-foreground [a]:hover:bg-success/20',
        warning: 'bg-warning/10 border-warning/40 text-foreground [a]:hover:bg-warning/20',
        /* Solid blue: only for discounts. */
        solid: 'bg-primary text-primary-foreground [a]:hover:bg-primary/80',
        outline: 'border-border text-foreground [a]:hover:bg-muted [a]:hover:text-muted-foreground bg-card',
        ghost: 'hover:bg-muted hover:text-muted-foreground dark:hover:bg-muted/50',
        link: 'text-primary underline-offset-4 hover:underline',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

export type BadgeVariants = VariantProps<typeof badgeVariants>;

@Directive({
  selector: '[hlmBadge],hlm-badge',
  host: {
    'data-slot': 'badge',
    '[attr.data-variant]': 'variant()',
  },
})
export class HlmBadge {
  public readonly variant = input<BadgeVariants['variant']>('default');

  constructor() {
    classes(() => badgeVariants({ variant: this.variant() }));
  }
}
