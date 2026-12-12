import { describe, it, expect } from 'vitest'
import { buildRounds, SPEAKER_BY_ID } from '../src/data/products'
import { assessQuality } from '../src/lib/quality'
import { buildLabels } from '../src/lib/labels'
import type { Pick } from '../src/components/Products'

const FIELD_KEY: Record<string, string> = { speaker_type: 'type', speaker_style: 'style', speaker_sound: 'sound', speaker_price: 'price', speaker_feature: 'feature', speaker_use: 'use' }

function picksFor(rounds: ReturnType<typeof buildRounds>, how: (r: any, i: number) => string, ms: number): Pick[] {
  return rounds.map((r, i) => {
    const picked = how(r, i)
    const o = r.options.find(x => x.id === picked)
    return { round: r.id, kind: r.kind, field: r.field ?? null, shown: r.options.map(x => x.id), picked, picked_value: o?.value ?? null, picked_is_speaker: Boolean(o?.isSpeaker), ms }
  })
}

describe('rounds', () => {
  it('never repeats a speaker for one person and keeps distinct values per round (3000 draws)', () => {
    for (let n = 0; n < 3000; n++) {
      const rounds = buildRounds()
      const ids = rounds.flatMap(r => r.options.filter(o => o.isSpeaker).map(o => o.id))
      expect(new Set(ids).size).toBe(ids.length)
      expect(ids).toHaveLength(30)
      for (const r of rounds) {
        const spk = r.options.filter(o => o.isSpeaker)
        if (spk.length) { expect(spk.length).toBeGreaterThanOrEqual(2); expect(r.noneLabel).toBeTruthy() }
        if (r.field) expect(new Set(spk.map(o => (SPEAKER_BY_ID[o.id] as any)[FIELD_KEY[r.field!]])).size).toBe(4)
      }
    }
  })
})

describe('quality flags', () => {
  const rounds = buildRounds()
  it('careful answers pass', () => {
    const p = picksFor(rounds, (r, i) => r.kind === 'check' ? r.expect : r.options[i % 4].id, 4000)
    const q = assessQuality(rounds, p, 180)
    expect(q.quality_ok).toBe(true)
  })
  it('flags failed check, fast clicks, same position and all-none', () => {
    const p = picksFor(rounds, r => (r.noneLabel ? 'none' : r.options[0].id === r.expect ? r.options[1].id : r.options[0].id), 300)
    const q = assessQuality(rounds, p, 20)
    expect(q.attention_passed).toBe(false)
    expect(q.quality_flags).toEqual(expect.arrayContaining(['failed_attention', 'too_fast', 'all_none']))
    expect(q.quality_ok).toBe(false)
    const p2 = picksFor(rounds, r => r.options[0].id, 4000)
    expect(assessQuality(rounds, p2, 180).quality_flags).toContain('same_position')
  })
  it('none labels every speaker in the round No', () => {
    const p = picksFor(rounds, r => (r.noneLabel ? 'none' : r.options[0].id), 4000)
    const labels = buildLabels(rounds, p)
    expect(labels).toHaveLength(30)
    expect(labels.every(l => l.label === 'No' && l.basis === 'none_of_these')).toBe(true)
  })
})
