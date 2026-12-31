'use client'

import { cva } from 'class-variance-authority'
import { forwardRef } from 'react'

import { useMobileBottomNavContext, type MobileNavDensity } from './mobile-bottom-nav-context'

import { cn } from '@/utils/cn'

const mobileNavItemVariants = cva(
  [
    'flex shrink-0 flex-col items-center gap-1 transition-colors',
    'focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:outline-none',
  ],
  {
    variants: {
      density: {
        default: 'w-22 py-3',
        loose: 'w-23 py-2.5',
      },
    },
    defaultVariants: { density: 'default' },
  },
)

const indicatorVariants = cva('flex items-center justify-center rounded-full transition-colors', {
  variants: {
    density: {
      default: 'h-8 w-14',
      loose: 'h-9 w-16',
    },
  },
  defaultVariants: { density: 'default' },
})

type MobileNavItemOwnProps = {
  icon: React.ReactNode
  label: React.ReactNode
  /** 지금 화면의 항목 — 아이콘 뒤에 primary-container 표시가 깔리고 라벨이 짙어진다 */
  selected?: boolean
  /** 주지 않으면 감싼 MobileBottomNav 의 density, 그것도 없으면 default */
  density?: MobileNavDensity
}

export type MobileNavItemProps = MobileNavItemOwnProps &
  (
    | (Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'children'> & { href: string })
    | (Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & { href?: undefined })
  )

/**
 * MobileBottomNav 의 한 항목. href 를 주면 링크(a), 아니면 단추로 그린다.
 * 고른 항목은 링크면 aria-current="page", 단추면 aria-pressed 로 알린다.
 */
const MobileNavItem = forwardRef<HTMLAnchorElement | HTMLButtonElement, MobileNavItemProps>(
  ({ icon, label, selected = false, density: densityProp, className, ...props }, ref) => {
    const context = useMobileBottomNavContext()
    const density = densityProp ?? context?.density ?? 'default'
    const inside = (
      <>
        <span
          data-slot="mobile-nav-item-indicator"
          aria-hidden
          className={cn(indicatorVariants({ density }), selected && 'bg-primary-container')}
        >
          <span data-slot="mobile-nav-item-icon" className="grid size-6 place-items-center">
            {icon}
          </span>
        </span>
        <span
          data-slot="mobile-nav-item-label"
          className={cn(
            'whitespace-nowrap',
            density === 'loose' ? 'text-sm' : 'text-xs',
            selected
              ? cn('text-fg', density === 'loose' ? 'font-bold' : 'font-medium')
              : 'font-medium text-fg-subtle',
          )}
        >
          {label}
        </span>
      </>
    )
    const shared = {
      'data-slot': 'mobile-nav-item-root',
      'data-selected': selected || undefined,
      className: cn(mobileNavItemVariants({ density }), className),
    }
    if (props.href !== undefined) {
      return (
        <a
          ref={ref as React.Ref<HTMLAnchorElement>}
          aria-current={selected ? 'page' : undefined}
          {...shared}
          {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
        >
          {inside}
        </a>
      )
    }
    const { type = 'button', ...rest } = props as React.ButtonHTMLAttributes<HTMLButtonElement>
    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        type={type}
        aria-pressed={selected}
        {...shared}
        {...rest}
      >
        {inside}
      </button>
    )
  },
)

MobileNavItem.displayName = 'MobileNavItem'

export { MobileNavItem }
