import { TableStackedText } from './TableStackedText'
import anatomy from './TableStackedText.anatomy.json'

import type { Meta, StoryObj } from '@storybook/react'

import { mergeAnatomyMeta } from '@/storybook/mergeAnatomyMeta'

const meta: Meta<typeof TableStackedText> = {
  title: 'Components/L2/Table/TableStackedText',
  component: TableStackedText,
  tags: ['autodocs'],
  args: {
    primary: '2026.05.19',
    secondary: '오전 10:38',
  },
}

mergeAnatomyMeta(meta, anatomy as Record<string, unknown>)

export default meta
type Story = StoryObj<typeof TableStackedText>

export const Default: Story = {}

export const PrimaryOnly: Story = {
  args: { primary: '2026.05.19', secondary: undefined },
}

export const LongLabels: Story = {
  args: {
    primary: '2026.05.19 (월)',
    secondary: '근무 11:02 ~ 18:30',
  },
}

/** 「지금 할 일」 칸 — 손댈 일은 진하게, 기다리는 중이면 흐리게. 아랫줄은 기한. */
export const NextStep: Story = {
  render: () => (
    <div className="flex w-32 flex-col gap-3">
      <TableStackedText
        truncate
        emphasis="strong"
        primary="방문상담 예약"
        secondary="2시간 지남"
        secondaryTone="error"
      />
      <TableStackedText
        truncate
        emphasis="strong"
        primary="견적 요청 열기"
        secondary="40분 남음"
        secondaryTone="warning"
      />
      <TableStackedText
        truncate
        emphasis="muted"
        primary="견적 요청일 기다리는 중"
        secondary="1월 6일"
      />
    </div>
  ),
}
