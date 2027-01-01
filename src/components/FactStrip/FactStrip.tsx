import { forwardRef } from 'react'

import { cn } from '@/utils/cn'

/** 지금 조치가 필요한 정도 — 지났으면 error, 곧이면 warning. 그 밖에는 색을 주지 않는다. */
export type FactStripTone = 'warning' | 'error'

export type FactStripItem = {
  id: string
  label: React.ReactNode
  value: React.ReactNode
  /** 값 아랫줄 — 기한·기준처럼 값을 거드는 말. */
  sub?: React.ReactNode
  /** 값의 색. */
  tone?: FactStripTone
  /** 아랫줄만의 색 — 값은 그대로 두고 기한만 급할 때. */
  subTone?: FactStripTone
}

export type FactStripProps = Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> & {
  items: FactStripItem[]
  /** 오른쪽 끝 — 진행 단계(`Steps appearance="bar"`)나 이 줄에 딸린 동작. 좁으면 다음 줄로 내려간다. */
  trailing?: React.ReactNode
  /** 값을 읽는 중 — 같은 높이의 자리만 잡는다. `items` 는 그리지 않는다. */
  loading?: boolean
  /** 읽는 중에 잡아 둘 칸 수. */
  loadingCount?: number
}

const TONE_CLASS: Record<FactStripTone, string> = {
  warning: 'text-warning-text',
  error: 'text-error-text',
}

// 칸마다 왼쪽 선을 긋고 목록을 그만큼 왼쪽으로 당겨 자른다 — 줄이 바뀌어도 줄 첫 칸 앞에는 선이 남지 않는다.
const CELL = 'mr-6 flex max-w-72 min-w-0 flex-col gap-0.5 border-l border-border pl-6'
const LIST = '-ml-[calc(1.5rem+1px)] flex flex-wrap items-stretch gap-y-3'

/**
 * 핵심 줄 — 상세 머리 아래에서 이 레코드의 지금을 말하는 가로 한 줄(「지금 할 일 | 방문 | 이사일」).
 *
 * 칸은 내용 폭이고 모두 같은 글자 비중이다. 첫 칸만 키우면 그 칸만 다른 글꼴처럼 튄다. 급한 것은 크기가 아니라
 * 색(`tone`·`subTone`)으로 말한다.
 */
const FactStrip = forwardRef<HTMLDivElement, FactStripProps>(
  ({ items, trailing, loading = false, loadingCount = 3, className, ...props }, ref) => (
    <div
      ref={ref}
      data-slot="fact-strip"
      aria-busy={loading || undefined}
      className={cn(
        'flex flex-wrap items-center gap-x-8 gap-y-3 rounded-lg border border-border bg-surface px-5 py-3',
        className,
      )}
      {...props}
    >
      <div className="min-w-0 overflow-x-clip">
        {loading ? (
          <div aria-hidden className={LIST}>
            {Array.from({ length: loadingCount }, (_, i) => (
              <div key={i} data-slot="fact-strip-placeholder" className={CELL}>
                <Placeholder line="h-4" bar="w-12" />
                <Placeholder line="h-5" bar="w-24" />
                <Placeholder line="h-4" bar="w-16" />
              </div>
            ))}
          </div>
        ) : (
          <dl className={LIST}>
            {items.map(({ id, label, value, sub, tone, subTone }) => (
              <div key={id} data-slot="fact-strip-item" className={CELL}>
                <dt className="text-xs text-fg-subtle">{label}</dt>
                <dd
                  data-part="value"
                  className={cn(
                    'truncate text-sm font-semibold tabular-nums',
                    tone ? TONE_CLASS[tone] : 'text-fg',
                  )}
                >
                  {value}
                </dd>
                {sub != null && sub !== false ? (
                  <dd
                    data-part="sub"
                    className={cn(
                      'truncate text-xs tabular-nums',
                      subTone ? cn(TONE_CLASS[subTone], 'font-medium') : 'text-fg-subtle',
                    )}
                  >
                    {sub}
                  </dd>
                ) : null}
              </div>
            ))}
          </dl>
        )}
      </div>
      {trailing != null && trailing !== false ? (
        <div data-slot="fact-strip-trailing" className="ml-auto flex items-center gap-4">
          {trailing}
        </div>
      ) : null}
    </div>
  ),
)
FactStrip.displayName = 'FactStrip'

/** 글자 한 줄 높이를 그대로 차지하는 빈 막대 — 값이 와도 줄 높이가 바뀌지 않는다. */
function Placeholder({ line, bar }: { line: string; bar: string }) {
  return (
    <span className={cn('flex items-center', line)}>
      <span className={cn('h-3 rounded-sm bg-border motion-safe:animate-pulse', bar)} />
    </span>
  )
}

export { FactStrip }
