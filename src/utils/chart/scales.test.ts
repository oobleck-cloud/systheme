import { describe, expect, it } from 'vitest'

import { createSequentialScale } from './scales'

describe('createSequentialScale', () => {
  it('oklch 토큰도 CSS 가 섞게 넘긴다 — 검은색으로 떨어지지 않는다', () => {
    const color = createSequentialScale([0, 50], 'var(--low)', 'oklch(35% 0.2 264)')
    expect(color(0)).toBe('color-mix(in oklab, var(--low), oklch(35% 0.2 264) 0%)')
    expect(color(25)).toBe('color-mix(in oklab, var(--low), oklch(35% 0.2 264) 50%)')
    expect(color(50)).toBe('color-mix(in oklab, var(--low), oklch(35% 0.2 264) 100%)')
  })

  it('값이 모두 같아도 읽을 수 있는 색을 낸다', () => {
    expect(createSequentialScale([0, 0], 'var(--low)', 'var(--high)')(0)).not.toContain('NaN')
  })
})
