import { MobileNavItem } from './MobileNavItem'
import anatomy from './MobileNavItem.anatomy.json'

import type { Meta, StoryObj } from '@storybook/react'

import { Home, createIconElement } from '@/icons'
import { mergeAnatomyMeta } from '@/storybook/mergeAnatomyMeta'

const meta: Meta<typeof MobileNavItem> = {
  title: 'Components/L1/MobileNavItem',
  component: MobileNavItem,
  tags: ['autodocs'],
  argTypes: {
    selected: { control: 'boolean' },
    density: { control: 'inline-radio', options: ['default', 'loose'] },
  },
  args: {
    icon: createIconElement(Home, 'lg'),
    label: '오늘',
    selected: true,
  },
}

mergeAnatomyMeta(meta, anatomy as Record<string, unknown>)

export default meta
type Story = StoryObj<typeof MobileNavItem>

export const Default: Story = {}

export const States: Story = {
  render: () => (
    <div className="flex gap-2">
      <MobileNavItem icon={createIconElement(Home, 'lg')} label="오늘" selected />
      <MobileNavItem icon={createIconElement(Home, 'lg')} label="오늘" />
      <MobileNavItem icon={createIconElement(Home, 'lg')} label="오늘" selected density="loose" />
      <MobileNavItem icon={createIconElement(Home, 'lg')} label="오늘" density="loose" />
    </div>
  ),
}
