import type { Meta, StoryObj } from '@storybook/angular-vite';
import { Component } from '@angular/core';
import { HlmButtonImports } from '@gosamply/ui/button';
import { HlmCardImports } from '@gosamply/ui/card';
import { HlmGlowImports } from '@gosamply/ui/glow';
import { HlmInputImports } from '@gosamply/ui/input';
import { HlmLabelImports } from '@gosamply/ui/label';

@Component({
  selector: 'spartan-glow-preview',
  imports: [HlmGlowImports, HlmCardImports, HlmLabelImports, HlmInputImports, HlmButtonImports],
  template: `
    <section class="light relative isolate flex min-h-[600px] items-center justify-center overflow-hidden rounded-2xl bg-navy p-4 text-white">
      <hlm-glow-backdrop />
      <hlm-card class="w-full max-w-sm shadow-xl">
        <hlm-card-header>
          <h3 hlmCardTitle>Welcome back</h3>
          <p hlmCardDescription>Glow is for welcome screens: login, onboarding and empty states.</p>
        </hlm-card-header>
        <div hlmCardContent class="grid gap-2">
          <label hlmLabel for="glow-email">Email</label>
          <input hlmInput id="glow-email" type="email" placeholder="m@example.com" />
        </div>
        <hlm-card-footer>
          <button hlmBtn class="w-full">Continue</button>
        </hlm-card-footer>
      </hlm-card>
    </section>
  `,
})
export class GlowPreview {}

const meta: Meta<GlowPreview> = {
  title: 'Components/Glow',
  component: GlowPreview,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
};

export default meta;

export const Default: StoryObj<GlowPreview> = {};
