/**
 * MobileBottomNav · MobileNavItem — 고름·밀도 계약
 *
 * A. 단추 항목은 aria-pressed, 링크 항목은 aria-current=page 로 고름을 알린다
 * B. 고른 항목만 표시 영역에 primary-container 가 깔린다
 * C. 항목은 감싼 메뉴의 density 를 따르고, 제 density 가 있으면 그쪽이 먼저다
 */

import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import { MobileBottomNav } from './MobileBottomNav'
import { MobileNavItem } from './MobileNavItem'

const indicatorOf = (element: HTMLElement) =>
  element.querySelector('[data-slot="mobile-nav-item-indicator"]')!

describe('MobileBottomNav 고름·밀도 계약', () => {
  it('단추 항목은 aria-pressed 로 고름을 알리고 누르면 onClick 을 부른다', () => {
    const onClick = vi.fn()
    render(
      <MobileBottomNav>
        <MobileNavItem icon={null} label="오늘" selected />
        <MobileNavItem icon={null} label="지도" onClick={onClick} />
      </MobileBottomNav>,
    )
    expect(screen.getByRole('navigation', { name: '주 메뉴' })).toBeInTheDocument()
    const today = screen.getByRole('button', { name: '오늘' })
    const map = screen.getByRole('button', { name: '지도' })
    expect(today).toHaveAttribute('aria-pressed', 'true')
    expect(map).toHaveAttribute('aria-pressed', 'false')
    expect(indicatorOf(today).className).toContain('bg-primary-container')
    expect(indicatorOf(map).className).not.toContain('bg-primary-container')
    fireEvent.click(map)
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('링크 항목은 고르면 aria-current=page 이다', () => {
    render(
      <MobileBottomNav>
        <MobileNavItem href="/today" icon={null} label="오늘" selected />
        <MobileNavItem href="/map" icon={null} label="지도" />
      </MobileBottomNav>,
    )
    expect(screen.getByRole('link', { name: '오늘' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('link', { name: '지도' })).not.toHaveAttribute('aria-current')
  })

  it('항목은 메뉴의 density 를 따르고 제 density 가 먼저다', () => {
    render(
      <MobileBottomNav density="loose">
        <MobileNavItem icon={null} label="오늘" />
        <MobileNavItem icon={null} label="지도" density="default" />
      </MobileBottomNav>,
    )
    expect(indicatorOf(screen.getByRole('button', { name: '오늘' })).className).toContain('w-16')
    expect(indicatorOf(screen.getByRole('button', { name: '지도' })).className).toContain('w-14')
  })
})
