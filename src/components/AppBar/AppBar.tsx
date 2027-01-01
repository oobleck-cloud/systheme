'use client'

import { cva } from 'class-variance-authority'
import { forwardRef } from 'react'

import { IconButton } from '@/components/IconButton'
import { ChevronLeft, createIconElement } from '@/icons'
import { cn } from '@/utils/cn'

const appBarVariants = cva('flex w-full shrink-0 items-center bg-background px-2', {
  variants: {
    density: {
      default: 'h-14',
      loose: 'h-16',
    },
  },
  defaultVariants: { density: 'default' },
})

const sideClass = { default: 'size-10', loose: 'size-12' } as const

export type AppBarProps = Omit<React.HTMLAttributes<HTMLElement>, 'title'> & {
  title: React.ReactNode
  /** 주면 왼쪽에 뒤로 단추가 나온다. leading 을 주면 그쪽이 먼저다 */
  onBack?: () => void
  /** 뒤로 단추의 읽히는 이름 */
  backLabel?: string
  /** 왼쪽 자리를 통째로 바꿀 때(닫기 단추 등) */
  leading?: React.ReactNode
  /** 오른쪽 자리(아이콘 단추 하나 정도) */
  trailing?: React.ReactNode
  /** `loose` — 현장용 넉넉한 판(높이 64·단추 48·제목 lg) */
  density?: 'default' | 'loose'
}

/**
 * 모바일 앱 화면 맨 위의 제목 줄. 가운데 제목, 왼쪽 뒤로(또는 leading), 오른쪽 trailing.
 * 양쪽 자리는 비어 있어도 같은 폭을 차지해 제목이 늘 가운데에 선다.
 */
const AppBar = forwardRef<HTMLElement, AppBarProps>(
  (
    {
      title,
      onBack,
      backLabel = '뒤로',
      leading,
      trailing,
      density = 'default',
      className,
      ...props
    },
    ref,
  ) => {
    const side = sideClass[density]
    const start =
      leading ??
      (onBack ? (
        <IconButton
          data-slot="app-bar-back"
          variant="ghost"
          shape="rounded"
          size={density === 'loose' ? 'lg' : 'md'}
          aria-label={backLabel}
          onClick={onBack}
        >
          {createIconElement(ChevronLeft, 'lg')}
        </IconButton>
      ) : null)
    return (
      <header
        ref={ref}
        data-slot="app-bar-root"
        className={cn(appBarVariants({ density }), className)}
        {...props}
      >
        <div
          data-slot="app-bar-leading"
          className={cn('flex shrink-0 items-center justify-center', side)}
        >
          {start}
        </div>
        <h1
          data-slot="app-bar-title"
          className={cn(
            'min-w-0 grow truncate text-center font-semibold text-fg',
            density === 'loose' ? 'text-lg' : 'text-md',
          )}
        >
          {title}
        </h1>
        <div
          data-slot="app-bar-trailing"
          className={cn('flex shrink-0 items-center justify-center', side)}
        >
          {trailing}
        </div>
      </header>
    )
  },
)

AppBar.displayName = 'AppBar'

export { AppBar }
