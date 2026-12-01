import type { Meta, StoryObj } from '@storybook/angular-vite';
import { Component } from '@angular/core';
import { HlmProgressImports } from '@gosamply/ui/progress';

@Component({
  selector: 'spartan-progress-preview',
  imports: [HlmProgressImports],
  template: `
    <div class="grid w-80 gap-6">
      <div class="grid gap-2">
        <div class="flex justify-between text-sm"><span>Goal</span><span class="font-medium">60%</span></div>
        <hlm-progress [value]="60" aria-label="Goal"><hlm-progress-indicator /></hlm-progress>
      </div>
      <hlm-progress [value]="25" aria-label="Custom color"><hlm-progress-indicator class="bg-destructive" /></hlm-progress>
      <hlm-progress [value]="null" aria-label="Indeterminate"><hlm-progress-indicator /></hlm-progress>
    </div>
  `,
})
export class ProgressPreview {}

const meta: Meta<ProgressPreview> = {
  title: 'Components/Progress',
  component: ProgressPreview,
  tags: ['autodocs'],
};

export default meta;

export const Default: StoryObj<ProgressPreview> = {};
