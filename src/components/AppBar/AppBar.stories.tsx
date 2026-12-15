import { expect, fn, userEvent, within } from '@storybook/test'

import { AppBar } from './AppBar'
import anatomy from './AppBar.anatomy.json'

import type { Meta, StoryObj } from '@storybook/react'

import { IconButton } from '@/components/IconButton'
import { MoreHorizontal, X, createIconElement } from '@/icons'
import { mergeAnatomyMeta } from '@/storybook/mergeAnatomyMeta'

const meta: Meta<typeof AppBar> = {
  title: 'Components/L1/AppBar',
  component: AppBar,
  tags: ['autodocs'],
  argTypes: {
    density: { control: 'inline-radio', options: ['default', 'loose'] },
  },
  args: {
    title: '플래너 등록',
    onBack: fn(),
  },
  decorators: [
    (Story) => (
      <div className="w-[390px] border border-border">
        <Story />
      </div>
    ),
  ],
}

mergeAnatomyMeta(meta, anatomy as Record<string, unknown>)

export default meta
type Story = StoryObj<typeof AppBar>

export const Default: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('heading', { name: '플래너 등록' })).toBeInTheDocument()
    await userEvent.click(canvas.getByRole('button', { name: '뒤로' }))
    await expect(args.onBack).toHaveBeenCalledTimes(1)
  },
}

/** 현장용 넉넉한 판 — 높이 64·단추 48·제목 lg */
export const Loose: Story = {
  args: { density: 'loose' },
}

/** 뒤로 없이 오른쪽 단추 하나 — 최상위 화면 */
export const WithTrailing: Story = {
  args: {
    title: '오늘',
    onBack: undefined,
    trailing: (
      <IconButton variant="ghost" shape="rounded" aria-label="더 보기">
        {createIconElement(MoreHorizontal, 'lg')}
      </IconButton>
    ),
  },
}

/** 닫기처럼 다른 단추는 leading 으로 */
export const WithLeading: Story = {
  args: {
    title: '사진 보기',
    onBack: undefined,
    leading: (
      <IconButton variant="ghost" shape="rounded" aria-label="닫기">
        {createIconElement(X, 'lg')}
      </IconButton>
    ),
  },
}
