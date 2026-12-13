import { describe, it, expect } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'
import { buildRounds, TOTAL_SPEAKERS } from '../src/data/products'
import { buildLabels } from '../src/lib/labels'
import { assessQuality } from '../src/lib/quality'
import { computeStats, statsText } from '../src/lib/stats'
import { Analytics } from '../src/components/Analytics'

// synthetic respondents built with the app's own functions: careful ones and careless ones
function fake(i: number, careless: boolean) {
  const rounds = buildRounds()
  const picks = rounds.map((r, k) => {
    const picked = careless ? (r.noneLabel ? 'none' : r.options[0].id === r.expect ? r.options[1].id : r.options[0].id)
      : r.kind === 'check' ? r.expect! : r.options[((i + k) % 4) % r.options.length].id
    const o = r.options.find(x => x.id === picked)
    return { round: r.id, kind: r.kind, activity: r.activity, field: r.field ?? null, shown: r.options.map(x => x.id), picked, picked_value: o?.value ?? null, picked_is_speaker: Boolean(o?.isSpeaker), ms: careless ? 400 : 2500 + k * 300 }
  })
  const dur = careless ? 25 : 400
  return { id: `r${i}`, mbti_type: i % 2 ? 'INTJ' : 'ENFP', device: 'mobile', age_range: null, duration_sec: dur, product_picks: picks,
    speaker_labels: buildLabels(rounds, picks), ...assessQuality(rounds, picks, dur) }
}

describe('dataset stats', () => {
  const rows = [...Array.from({ length: 8 }, (_, i) => fake(i, false)), ...Array.from({ length: 2 }, (_, i) => fake(100 + i, true))]
  const s = computeStats(rows)
  it('counts quality from the rows', () => {
    expect(s.n).toBe(10)
    expect(s.okN).toBe(8); expect(s.okPct).toBe(80)
    expect(s.attention.passed).toBe(8); expect(s.attention.pct).toBe(80)
    expect(s.flags.find(f => f.key === 'too_fast')!.n).toBe(2)
    expect(s.flags.find(f => f.key === 'all_none')!.n).toBe(2)
    expect(s.labels.total).toBe(10 * TOTAL_SPEAKERS)
    expect(s.clean.total).toBeLessThanOrEqual(304)
    expect(s.clean.yes + s.clean.no).toBe(s.clean.total)
    expect(s.speakers.reduce((a, x) => a + x.shown, 0)).toBe(10 * TOTAL_SPEAKERS)
    expect(s.positions.reduce((a, p) => a + p.n, 0)).toBe(s.time.picks - s.none.none)
    expect(s.mbti.find(m => m.key === 'INTJ')!.n + s.mbti.find(m => m.key === 'ENFP')!.n).toBe(10)
    const t = statsText(s)
    expect(t).not.toMatch(/NaN|undefined|Infinity/)
    console.log(t)
  })
  it('renders charts with data and an empty state with none', () => {
    render(<Analytics rows={rows} />)
    expect(screen.getByTestId('analytics').textContent).not.toMatch(/NaN|undefined|Infinity/)
    expect(screen.getAllByText('80%').length).toBeGreaterThanOrEqual(2)
    cleanup()
    render(<Analytics rows={[]} />)
    screen.getByTestId('analytics-empty')
    expect(computeStats([]).okPct).toBe(0)
    cleanup()
  })
})
