'use client'

import { forwardRef } from 'react'

import { cn } from '@/utils/cn'

export type ChipProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  /** 고른 칩 — primary 채움. 안 고른 칩은 바탕 없이 흐린 글자 */
  selected?: boolean
}

/**
 * 모바일 화면 위쪽에서 목록을 한 갈래로 좁히는 낱개 칩(전체·오늘·내일).
 * 여러 칩을 묶어 상태까지 맡기려면 FilterChipGroup 을 쓴다. 이 부품은 칩 하나만 그리고
 * 고름 상태는 부르는 쪽이 정한다.
 */
const Chip = forwardRef<HTMLButtonElement, ChipProps>(
  ({ selected = false, className, type = 'button', ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      data-slot="chip"
      aria-pressed={selected}
      data-selected={selected || undefined}
      className={cn(
        'inline-flex shrink-0 items-center rounded-full px-3 py-1 text-sm whitespace-nowrap transition-colors',
        'focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:outline-none',
        'disabled:pointer-events-none disabled:opacity-50',
        selected
          ? 'bg-primary font-medium text-primary-fg'
          : 'text-fg-muted hover:bg-muted hover:text-fg',
        className,
      )}
      {...props}
    />
  ),
)

Chip.displayName = 'Chip'

export { Chip }
