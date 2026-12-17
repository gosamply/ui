import { type Meta, moduleMetadata, type StoryObj } from '@storybook/angular-vite';
import { HlmBadgeImports, provideHlmBadgeTones } from '@gosamply/ui/badge';

const meta: Meta = {
  title: 'Components/Badge',
  tags: ['autodocs'],
  decorators: [
    moduleMetadata({
      imports: [HlmBadgeImports],
      // Each app registers its own tones, usually in its bootstrap providers.
      providers: [
        provideHlmBadgeTones({
          created: 'border-transparent bg-[#E3F0FD] text-[#1565C0]',
          delivered: 'border-transparent bg-[#E6F6EC] text-[#1E8449]',
          pending: 'border-transparent bg-[#FFF3E0] text-[#B26A00]',
          invoiced: 'border-transparent bg-[#1E8449] text-white',
        }),
      ],
    }),
  ],
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => ({
    template: `
      <div class="flex flex-wrap gap-2">
        <span hlmBadge>Default</span>
        <span hlmBadge variant="secondary">Secondary</span>
        <span hlmBadge variant="destructive">Destructive</span>
        <span hlmBadge variant="outline">Outline</span>
        <span hlmBadge variant="ghost">Ghost</span>
        <a hlmBadge variant="link" href="#">Link</a>
      </div>
    `,
  }),
};

export const Tones: Story = {
  render: () => ({
    template: `
      <div class="flex flex-wrap gap-2">
        <span hlmBadge tone="created" dot>Creado</span>
        <span hlmBadge tone="delivered" dot>Entregado</span>
        <span hlmBadge tone="pending" dot>Pendiente</span>
        <span hlmBadge tone="invoiced">Facturado</span>
      </div>
    `,
  }),
};
