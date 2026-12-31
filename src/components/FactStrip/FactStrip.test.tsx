import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { FactStrip } from './FactStrip'

const ITEMS = [
  { id: 'next', label: '지금 할 일', value: '방문상담 예약', sub: '2시간 지남', subTone: 'error' },
  { id: 'move', label: '이사일', value: '1월 20일' },
] as const

describe('FactStrip', () => {
  it('라벨과 값을 정의 목록으로 잇고, 급한 기한은 아랫줄만 색을 준다', () => {
    render(<FactStrip items={[...ITEMS]} />)
    expect(screen.getAllByRole('term').map((t) => t.textContent)).toEqual(['지금 할 일', '이사일'])
    expect(screen.getByText('2시간 지남').className).toContain('text-error-text')
    expect(screen.getByText('방문상담 예약').className).toContain('text-fg')
  })

  it('읽는 중에는 값 대신 자리만 잡고 aria-busy 로 말한다', () => {
    const { container } = render(<FactStrip items={[...ITEMS]} loading loadingCount={2} />)
    expect(screen.queryByText('이사일')).toBeNull()
    expect(container.querySelectorAll('[data-slot="fact-strip-placeholder"]')).toHaveLength(2)
    expect(container.firstElementChild?.getAttribute('aria-busy')).toBe('true')
  })
})
