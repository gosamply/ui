import type { Meta, StoryObj } from '@storybook/angular-vite';
import { Component, signal } from '@angular/core';
import { HlmSliderImports } from '@gosamply/ui/slider';

@Component({
  selector: 'spartan-slider-preview',
  imports: [HlmSliderImports],
  template: `
    <div class="flex w-80 items-center gap-4">
      <span class="text-sm">0%</span>
      <hlm-slider [(value)]="value" [min]="0" [max]="100" [step]="1" />
      <span class="text-sm">100%</span>
    </div>
    <p class="mt-2 text-sm text-muted-foreground">Value: {{ value() }}</p>
  `,
})
export class SliderPreview {
  value = signal([50]);
}

const meta: Meta<SliderPreview> = {
  title: 'Components/Slider',
  component: SliderPreview,
  tags: ['autodocs'],
};

export default meta;

export const Default: StoryObj<SliderPreview> = {};
