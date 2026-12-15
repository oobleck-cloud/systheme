/**
 * Chip — 고름 계약
 *
 * A. selected 는 aria-pressed 와 primary 채움으로 드러난다
 * B. 안 고른 칩은 바탕 없이 흐린 글자다
 */

import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Chip } from './Chip'

describe('Chip 고름 계약', () => {
  it('고른 칩은 aria-pressed=true 와 primary 채움이다', () => {
    render(<Chip selected>전체</Chip>)
    const chip = screen.getByRole('button', { name: '전체' })
    expect(chip).toHaveAttribute('aria-pressed', 'true')
    expect(chip.className).toContain('bg-primary')
  })

  it('안 고른 칩은 바탕 없이 흐린 글자다', () => {
    render(<Chip>오늘</Chip>)
    const chip = screen.getByRole('button', { name: '오늘' })
    expect(chip).toHaveAttribute('aria-pressed', 'false')
    expect(chip.className).toContain('text-fg-muted')
    expect(chip.className).not.toContain('bg-primary')
  })
})
