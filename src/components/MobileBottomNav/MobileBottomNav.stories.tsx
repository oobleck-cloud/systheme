import { expect, userEvent, within } from '@storybook/test'
import { useState } from 'react'

import { MobileBottomNav } from './MobileBottomNav'
import anatomy from './MobileBottomNav.anatomy.json'
import { MobileNavItem } from './MobileNavItem'

import type { Meta, StoryObj } from '@storybook/react'

import { ClipboardList, Home, Map, User, createIconElement } from '@/icons'
import { mergeAnatomyMeta } from '@/storybook/mergeAnatomyMeta'

const ITEMS = [
  { id: 'today', label: '오늘', icon: Home },
  { id: 'map', label: '지도', icon: Map },
  { id: 'all', label: '전체 상담', icon: ClipboardList },
  { id: 'me', label: '내 정보', icon: User },
] as const

function Tabs({ density }: { density?: 'default' | 'loose' }) {
  const [active, setActive] = useState<string>('today')
  return (
    <MobileBottomNav density={density}>
      {ITEMS.map((item) => (
        <MobileNavItem
          key={item.id}
          icon={createIconElement(item.icon, 'lg')}
          label={item.label}
          selected={item.id === active}
          onClick={() => setActive(item.id)}
        />
      ))}
    </MobileBottomNav>
  )
}

const meta: Meta<typeof MobileBottomNav> = {
  title: 'Components/L1/MobileBottomNav',
  component: MobileBottomNav,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className="w-[393px]">
        <Story />
      </div>
    ),
  ],
}

mergeAnatomyMeta(meta, anatomy as Record<string, unknown>)

export default meta
type Story = StoryObj<typeof MobileBottomNav>

export const Default: Story = {
  render: () => <Tabs />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('navigation', { name: '주 메뉴' })).toBeInTheDocument()
    await userEvent.click(canvas.getByRole('button', { name: '지도' }))
    await expect(canvas.getByRole('button', { name: '지도' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    await expect(canvas.getByRole('button', { name: '오늘' })).toHaveAttribute(
      'aria-pressed',
      'false',
    )
  },
}

/** 현장용 넉넉한 판 — 표시 영역·라벨이 커지고 고른 라벨이 굵어진다 */
export const Loose: Story = {
  render: () => <Tabs density="loose" />,
}

/** 링크 항목 — 지금 화면은 aria-current="page" */
export const Links: Story = {
  render: () => (
    <MobileBottomNav>
      {ITEMS.map((item) => (
        <MobileNavItem
          key={item.id}
          href={`#${item.id}`}
          icon={createIconElement(item.icon, 'lg')}
          label={item.label}
          selected={item.id === 'all'}
        />
      ))}
    </MobileBottomNav>
  ),
  play: async ({ canvasElement }) => {
    const link = within(canvasElement).getByRole('link', { name: '전체 상담' })
    await expect(link).toHaveAttribute('aria-current', 'page')
  },
}
