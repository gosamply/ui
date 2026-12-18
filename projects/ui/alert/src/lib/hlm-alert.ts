import { Directive, input } from '@angular/core';
import { classes } from '@gosamply/ui/utils';
import { cva, type VariantProps } from 'class-variance-authority';

const alertVariants = cva(
  "grid gap-0.5 rounded-lg border px-4 py-3 text-start text-sm has-data-[slot=alert-action]:relative has-data-[slot=alert-action]:pe-18 has-[>ng-icon]:grid-cols-[auto_1fr] has-[>ng-icon]:gap-x-2.5 *:[ng-icon]:row-span-2 *:[ng-icon]:translate-y-0.5 *:[ng-icon]:text-current *:[ng-icon:not([class*='text-'])]:text-[length:--spacing(4)] group/alert relative w-full",
  {
    variants: {
      variant: {
        default: 'bg-card text-card-foreground',
        destructive: 'text-destructive bg-card *:data-[slot=alert-description]:text-destructive/90 *:[ng-icon]:text-current',
        // Status variants: opaque --*-soft background, and text and icon in a dark shade of the color (mixed with
        // --foreground, so it turns light in dark mode). Same look as the richColors toasts.
        info: 'border-info/50 bg-info-soft text-[color-mix(in_srgb,var(--info)_60%,var(--foreground))] *:data-[slot=alert-description]:text-current',
        success:
          'border-success/30 bg-success-soft text-[color-mix(in_srgb,var(--success)_60%,var(--foreground))] *:data-[slot=alert-description]:text-current',
        warning:
          'border-warning/30 bg-warning-soft text-[color-mix(in_srgb,var(--warning)_60%,var(--foreground))] *:data-[slot=alert-description]:text-current',
        error:
          'border-destructive/30 bg-destructive-soft text-[color-mix(in_srgb,var(--destructive)_70%,var(--foreground))] *:data-[slot=alert-description]:text-current',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

export type AlertVariants = VariantProps<typeof alertVariants>;

@Directive({
  selector: 'hlm-alert,[hlmAlert]',
  host: {
    'data-slot': 'alert',
    role: 'alert',
  },
})
export class HlmAlert {
  public readonly variant = input<AlertVariants['variant']>('default');

  constructor() {
    classes(() => alertVariants({ variant: this.variant() }));
  }
}
