/**
 * AppBar — 자리 계약
 *
 * A. onBack 을 주면 뒤로 단추가 나오고 누르면 부른다
 * B. onBack 이 없으면 단추가 없고, 비어도 양쪽 자리가 같은 폭이다
 * C. leading 이 onBack 보다 먼저다
 * D. loose 는 높이·단추·제목이 커진다
 */

import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import { AppBar } from './AppBar'

describe('AppBar 자리 계약', () => {
  it('onBack 을 주면 뒤로 단추를 그리고 누르면 부른다', () => {
    const onBack = vi.fn()
    render(<AppBar title="플래너 등록" onBack={onBack} />)
    expect(screen.getByRole('heading', { name: '플래너 등록' })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: '뒤로' }))
    expect(onBack).toHaveBeenCalledTimes(1)
  })

  it('onBack 이 없으면 단추가 없고 양쪽 자리는 같은 폭이다', () => {
    const { container } = render(<AppBar title="오늘" />)
    expect(screen.queryByRole('button')).toBeNull()
    const leading = container.querySelector('[data-slot="app-bar-leading"]')!
    const trailing = container.querySelector('[data-slot="app-bar-trailing"]')!
    expect(leading.className).toContain('size-10')
    expect(trailing.className).toContain('size-10')
  })

  it('leading 이 onBack 보다 먼저다', () => {
    render(<AppBar title="사진" onBack={() => {}} leading={<button type="button">닫기</button>} />)
    expect(screen.getByRole('button', { name: '닫기' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: '뒤로' })).toBeNull()
  })

  it('loose 는 높이 64·단추 48·제목 lg 이다', () => {
    const { container } = render(<AppBar title="플래너 등록" onBack={() => {}} density="loose" />)
    expect(container.querySelector('[data-slot="app-bar-root"]')!.className).toContain('h-16')
    expect(screen.getByRole('button', { name: '뒤로' }).className).toContain('h-12')
    expect(screen.getByRole('heading').className).toContain('text-lg')
  })
})
