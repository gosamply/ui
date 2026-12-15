import { ChangeDetectionStrategy, Component } from '@angular/core';
import { classes } from '@gosamply/ui/utils';

/**
 * Samply Glow backdrop: moving light blobs, a fading dot grid and grain, for welcome screens only
 * (login, onboarding, empty states), never on work screens.
 *
 * Colors default to Samply's; to rebrand, set on an ancestor: --glow-1 (main blob), --glow-2, --glow-3,
 * --glow-4 (corner shade) and --glow-dots (dot grid color, with its alpha).
 *
 * The parent owns the surface and the stacking context:
 *   <section class="relative isolate overflow-hidden bg-navy text-white">
 *     <hlm-glow-backdrop />
 *     ...
 *   </section>
 */
@Component({
  selector: 'hlm-glow-backdrop',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'aria-hidden': 'true',
    'data-slot': 'glow-backdrop',
  },
  template: `
    <div class="mesh"><i></i><i></i><i></i><i></i></div>
    <div class="dots"></div>
    <div class="grain"></div>
  `,
  // Ported from Samply Glow css/glow-base.css (.mesh, .dots, .grain, .glow-hero). Default hex mirrors glow-tokens.css.
  styles: `
    .mesh,
    .dots,
    .grain {
      position: absolute;
      inset: 0;
    }
    .mesh {
      overflow: hidden;
    }
    .mesh i {
      position: absolute;
      left: var(--x);
      top: var(--y);
      width: var(--s);
      height: var(--s);
      border-radius: 50%;
      background: var(--c);
      filter: blur(90px);
      opacity: var(--o);
    }
    .mesh i:nth-child(1) {
      --x: 42%;
      --y: 0%;
      --s: 760px;
      --c: var(--glow-1, #1565c0);
      --o: 0.95;
    }
    .mesh i:nth-child(2) {
      --x: 68%;
      --y: 38%;
      --s: 520px;
      --c: var(--glow-2, #5fd3e0);
      --o: 0.5;
    }
    .mesh i:nth-child(3) {
      --x: 18%;
      --y: 62%;
      --s: 560px;
      --c: var(--glow-3, #42a5f5);
      --o: 0.42;
    }
    .mesh i:nth-child(4) {
      --x: -10%;
      --y: -20%;
      --s: 420px;
      --c: var(--glow-4, #25387a);
      --o: 0.8;
    }
    .dots {
      background: radial-gradient(var(--glow-dots, rgb(255 255 255 / 0.09)) 1px, transparent 1.2px) 0 0 / 26px 26px;
      mask-image: radial-gradient(70% 60% at 50% 40%, #000, transparent);
    }
    .grain {
      background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
      opacity: 0.07;
      mix-blend-mode: overlay;
    }
    @media (prefers-reduced-motion: no-preference) {
      .mesh i {
        animation: drift 22s ease-in-out infinite alternate;
      }
      .mesh i:nth-child(2) {
        animation-duration: 27s;
        animation-delay: -9s;
      }
      .mesh i:nth-child(3) {
        animation-duration: 31s;
        animation-delay: -4s;
      }
    }
    @keyframes drift {
      0% {
        transform: translate(0, 0) scale(1);
      }
      50% {
        transform: translate(7%, -6%) scale(1.12);
      }
      100% {
        transform: translate(-6%, 7%) scale(0.94);
      }
    }
  `,
})
export class HlmGlowBackdrop {
  constructor() {
    classes(() => 'pointer-events-none absolute inset-0 -z-10 overflow-hidden');
  }
}
