import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Steps } from './Steps'

const STEPS = ['접수', '방문', '견적'].map((label) => ({ id: label, label }))

describe('Steps appearance="bar"', () => {
  it('지난·지금·다음 단계를 구분하고 지금 단계만 aria-current 다', () => {
    render(<Steps appearance="bar" steps={STEPS} currentStep={1} aria-label="진행 단계" />)
    const items = screen.getAllByRole('listitem')
    expect(items.map((li) => li.dataset.status)).toEqual(['completed', 'current', 'upcoming'])
    expect(items.map((li) => li.getAttribute('aria-current'))).toEqual([null, 'step', null])
  })

  it('hideLabels 는 라벨을 화면에서만 숨긴다', () => {
    render(<Steps appearance="bar" hideLabels steps={STEPS} currentStep={0} />)
    expect(screen.getByText('견적').className).toContain('sr-only')
  })
})
