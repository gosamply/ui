import type { Meta, StoryObj } from '@storybook/angular-vite';
import { Component } from '@angular/core';
import { HlmAvatarImports } from '@gosamply/ui/avatar';

@Component({
  selector: 'spartan-avatar-preview',
  imports: [HlmAvatarImports],
  template: `
    <div class="flex items-center gap-4">
      <hlm-avatar>
        <img hlmAvatarImage src="https://github.com/spartan-ng.png" alt="spartan" />
        <span hlmAvatarFallback>SP</span>
      </hlm-avatar>
      <hlm-avatar>
        <img hlmAvatarImage src="https://invalid.example/broken.png" alt="Broken" />
        <span hlmAvatarFallback>JD</span>
      </hlm-avatar>
      <hlm-avatar class="size-10 rounded-lg">
        <span hlmAvatarFallback class="bg-primary text-primary-foreground">SB</span>
      </hlm-avatar>
    </div>
  `,
})
export class AvatarPreview {}

const meta: Meta<AvatarPreview> = {
  title: 'Components/Avatar',
  component: AvatarPreview,
  tags: ['autodocs'],
};

export default meta;

export const Default: StoryObj<AvatarPreview> = {};
