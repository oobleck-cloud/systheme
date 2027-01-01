import { Badge } from '../Badge'
import { Button } from '../Button/Button'
import { PageHeader } from '../PageHeader'
import { Steps } from '../Steps'

import { FactStrip, type FactStripItem } from './FactStrip'
import anatomy from './FactStrip.anatomy.json'

import type { Meta, StoryObj } from '@storybook/react'

import { mergeAnatomyMeta } from '@/storybook/mergeAnatomyMeta'

const items: FactStripItem[] = [
  { id: 'next', label: '지금 할 일', value: '방문상담 예약', sub: '2시간 지남', subTone: 'error' },
  { id: 'preferred', label: '희망 일정', value: '1월 6일 (수) 14:00', sub: '외 2개' },
  { id: 'move', label: '이사일', value: '1월 20일 (수)', sub: 'D-20' },
]

const stages = (
  <Steps
    appearance="bar"
    currentStep={0}
    aria-label="진행 단계"
    steps={['접수', '방문', '견적', '계약', '이사'].map((label) => ({ id: label, label }))}
  />
)

const meta: Meta<typeof FactStrip> = {
  title: 'Components/L1/FactStrip',
  component: FactStrip,
  tags: ['autodocs'],
  args: { items },
}

mergeAnatomyMeta(meta, anatomy as Record<string, unknown>)

export default meta
type Story = StoryObj<typeof FactStrip>

export const Default: Story = {}

export const WithStages: Story = { args: { trailing: stages } }

export const Loading: Story = { args: { loading: true } }

/** 좁으면 다음 줄로 넘어간다 — 줄 첫 칸 앞에는 선이 없다. */
export const Wrapped: Story = {
  args: { trailing: stages },
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
}

/** 상세 머리 — 위험한 동작은 왼쪽 끝(글자만), 지금 할 일은 오른쪽 끝. */
export const InDetailHeader: Story = {
  render: (args) => (
    <PageHeader
      eyebrow="주문"
      title="1234567"
      titleAddon={<Badge size="sm">접수됨</Badge>}
      description="접수 12월 31일 09:12"
      actions={
        <>
          <Button type="button" size="sm" variant="destructive-ghost">
            주문 취소
          </Button>
          <Button type="button" size="sm" variant="outline">
            정보 수정
          </Button>
          <Button type="button" size="sm">
            방문상담 예약
          </Button>
        </>
      }
    >
      <FactStrip {...args} trailing={stages} />
    </PageHeader>
  ),
}
