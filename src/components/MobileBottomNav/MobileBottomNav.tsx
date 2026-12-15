'use client'

import { forwardRef, useMemo } from 'react'

import { MobileBottomNavContext, type MobileNavDensity } from './mobile-bottom-nav-context'

import { cn } from '@/utils/cn'

export type MobileBottomNavProps = React.HTMLAttributes<HTMLElement> & {
  /** `loose` — 현장용 넉넉한 판(표시 영역·라벨이 커진다). 안의 MobileNavItem 이 따른다 */
  density?: MobileNavDensity
}

/**
 * 모바일 앱 화면 맨 아래 고정 메뉴. 항목은 children 에 MobileNavItem 으로 3~5개 넣는다.
 * 기기 하단 안전 영역만큼 아래 여백을 둔다.
 */
const MobileBottomNav = forwardRef<HTMLElement, MobileBottomNavProps>(
  ({ density = 'default', className, 'aria-label': ariaLabel = '주 메뉴', ...props }, ref) => {
    const context = useMemo(() => ({ density }), [density])
    return (
      <MobileBottomNavContext.Provider value={context}>
        <nav
          ref={ref}
          data-slot="mobile-bottom-nav-root"
          aria-label={ariaLabel}
          className={cn(
            'flex w-full items-start justify-between border-t border-border bg-background px-2 pb-[env(safe-area-inset-bottom)]',
            className,
          )}
          {...props}
        />
      </MobileBottomNavContext.Provider>
    )
  },
)

MobileBottomNav.displayName = 'MobileBottomNav'

export { MobileBottomNav }
