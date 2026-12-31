import { expect, fn, userEvent, within } from '@storybook/test'
import { useState } from 'react'

import { Chip } from './Chip'
import anatomy from './Chip.anatomy.json'

import type { Meta, StoryObj } from '@storybook/react'

import { mergeAnatomyMeta } from '@/storybook/mergeAnatomyMeta'

const meta: Meta<typeof Chip> = {
  title: 'Components/L1/Chip',
  component: Chip,
  tags: ['autodocs'],
  argTypes: {
    selected: { control: 'boolean' },
  },
  args: {
    children: '전체',
    selected: true,
    onClick: fn(),
  },
}

mergeAnatomyMeta(meta, anatomy as Record<string, unknown>)

export default meta
type Story = StoryObj<typeof Chip>

export const Default: Story = {
  play: async ({ canvasElement, args }) => {
    const chip = within(canvasElement).getByRole('button', { name: '전체' })
    await expect(chip).toHaveAttribute('aria-pressed', 'true')
    await userEvent.click(chip)
    await expect(args.onClick).toHaveBeenCalledTimes(1)
  },
}

const DAYS = ['전체', '오늘', '내일', '이번 주']

/** 칩 줄 — 하나를 고르면 나머지는 흐린 글자로 */
export const Row: Story = {
  render: () => {
    const [day, setDay] = useState(DAYS[0])
    return (
      <div className="flex gap-1">
        {DAYS.map((label) => (
          <Chip key={label} selected={label === day} onClick={() => setDay(label)}>
            {label}
          </Chip>
        ))}
      </div>
    )
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: '오늘' }))
    await expect(canvas.getByRole('button', { name: '오늘' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    await expect(canvas.getByRole('button', { name: '전체' })).toHaveAttribute(
      'aria-pressed',
      'false',
    )
  },
}
