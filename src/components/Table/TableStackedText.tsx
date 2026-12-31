import { cn } from '@/utils/cn'

const EMPHASIS_CLASS = {
  default: 'font-normal text-fg',
  strong: 'font-medium text-fg',
  muted: 'font-normal text-fg-subtle',
} as const

const SECONDARY_TONE_CLASS = {
  warning: 'font-medium text-warning-text',
  error: 'font-medium text-error-text',
} as const

type TableStackedTextProps = React.HTMLAttributes<HTMLDivElement> & {
  /** 주 라벨 (예: 날짜) */
  primary: React.ReactNode
  /** 보조 라벨 (예: 시간) — 더 작고 muted */
  secondary?: React.ReactNode
  /** 주 라벨의 무게 — `strong`: 내가 손댈 일, `muted`: 남을 기다리는 중. */
  emphasis?: 'default' | 'strong' | 'muted'
  /** 보조 라벨의 색 — 기한이 지났으면 error, 곧이면 warning. */
  secondaryTone?: 'warning' | 'error'
  /** 두 줄 모두 한 줄 말줄임. 폭이 정해진 칸에서 쓴다. */
  truncate?: boolean
}

function TableStackedText({
  className,
  primary,
  secondary,
  emphasis = 'default',
  secondaryTone,
  truncate = false,
  ...props
}: TableStackedTextProps) {
  return (
    <div
      data-slot="table-stacked-text"
      className={cn('flex min-w-0 flex-col gap-0.5 text-left', className)}
      {...props}
    >
      <span
        className={cn('text-sm leading-snug', EMPHASIS_CLASS[emphasis], truncate && 'truncate')}
      >
        {primary}
      </span>
      {secondary != null && secondary !== false ? (
        <span
          className={cn(
            'text-xs leading-snug tabular-nums',
            secondaryTone ? SECONDARY_TONE_CLASS[secondaryTone] : 'text-fg-muted',
            truncate && 'truncate',
          )}
        >
          {secondary}
        </span>
      ) : null}
    </div>
  )
}

export { TableStackedText }
export type { TableStackedTextProps }
