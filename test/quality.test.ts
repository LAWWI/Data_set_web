import { describe, it, expect } from 'vitest'
import { buildRounds, SPEAKER_BY_ID, PER_STEP, AUDIO_SPEAKERS } from '../src/data/products'
import { ITEMS } from '../src/data/questions'
import type { QuizAnswer } from '../src/lib/mbti'
import { assessQuality } from '../src/lib/quality'
import { buildLabels } from '../src/lib/labels'
import type { Pick } from '../src/components/Products'

function picksFor(rounds: ReturnType<typeof buildRounds>, how: (r: any, i: number) => string, ms: number): Pick[] {
  return rounds.map((r, i) => {
    const picked = how(r, i)
    const o = r.options.find(x => x.id === picked)
    return { round: r.id, kind: r.kind, activity: r.activity, field: r.field ?? null, shown: r.options.map(x => x.id), picked, picked_value: o?.value ?? null, picked_is_speaker: Boolean(o?.isSpeaker), ms }
  })
}

describe('rounds', () => {
  it('never repeats a speaker for one person and keeps speakers where they fit (3000 draws)', () => {
    const fits: Record<string, (x: any) => boolean> = {
      trip_audio: x => x.type === 'portable' || x.use === 'outdoor',
      trip_gear: x => x.type === 'portable' || x.use === 'outdoor',
      desk_audio: x => x.type === 'desktop' || x.use === 'desk',
      party_audio: x => x.type === 'party' || x.use === 'party',
    }
    for (let n = 0; n < 3000; n++) {
      const rounds = buildRounds()
      const ids = rounds.flatMap(r => r.options.filter(o => o.isSpeaker).map(o => o.id))
      expect(new Set(ids).size).toBe(ids.length)
      expect(ids).toHaveLength(18)
      for (const r of rounds) {
        const spk = r.options.filter(o => o.isSpeaker)
        if (r.kind === 'check' || r.kind === 'ask') expect(r.noneLabel).toBeUndefined()
        else expect(r.noneLabel).toBeTruthy()
        if (r.kind === 'ask') { expect(r.options.map(o => o.id)).toEqual(['music_yes', 'music_some', 'music_no']); continue }
        expect(r.options.length).toBeGreaterThanOrEqual(6)
        if (r.id === 'home_speaker') {
          expect(spk).toHaveLength(PER_STEP)
          // every design style is on screen, and nothing made for outdoors sits in the living room
          expect(new Set(spk.map(o => SPEAKER_BY_ID[o.id].style)).size).toBe(4)
          expect(spk.every(o => SPEAKER_BY_ID[o.id].use !== 'outdoor')).toBe(true)
        } else if (r.id in AUDIO_SPEAKERS) {
          expect(spk).toHaveLength(AUDIO_SPEAKERS[r.id as keyof typeof AUDIO_SPEAKERS])
          expect(r.options.length - spk.length).toBeGreaterThanOrEqual(2) // headphones / phone / TV etc. sit beside them
        } else expect(spk.length).toBeLessThanOrEqual(1)
        if (fits[r.id]) expect(spk.every(o => fits[r.id](SPEAKER_BY_ID[o.id]))).toBe(true)
      }
    }
  })
})

const answers = (how: 'mixed' | 'same', ms = 9000): QuizAnswer[] => ITEMS.map((it, i) =>
  ({ q: it.id, axis: it.axis, activity: it.activity, value: how === 'same' ? 4 : (i % 5) + 1, left: it.left.pole, lean: '-', ms }))

describe('quality flags', () => {
  const rounds = buildRounds()
  it('careful answers pass', () => {
    const p = picksFor(rounds, (r, i) => r.kind === 'check' ? r.expect : r.options[(i % 4) % r.options.length].id, 4000)
    const q = assessQuality(rounds, p, 400, answers('mixed'))
    expect(q.quality_ok).toBe(true)
  })
  it('flags failed check, fast clicks, same position and all-none', () => {
    const p = picksFor(rounds, r => (r.noneLabel ? 'none' : r.options[0].id === r.expect ? r.options[1].id : r.options[0].id), 300)
    const q = assessQuality(rounds, p, 20)
    expect(q.attention_passed).toBe(false)
    expect(q.quality_flags).toEqual(expect.arrayContaining(['failed_attention', 'too_fast', 'all_none']))
    expect(q.quality_ok).toBe(false)
    const p2 = picksFor(rounds, r => r.options[0].id, 4000)
    expect(assessQuality(rounds, p2, 400).quality_flags).toContain('same_position')
    const straight = assessQuality(rounds, picksFor(rounds, (r, i) => r.kind === 'check' ? r.expect : r.options[(i % 4) % r.options.length].id, 4000), 400, answers('same'))
    expect(straight.quality_flags).toEqual(['straight_line'])
    const rushed = assessQuality(rounds, picksFor(rounds, (r, i) => r.kind === 'check' ? r.expect : r.options[(i % 4) % r.options.length].id, 4000), 400, answers('mixed', 1500))
    expect(rushed.quality_flags).toEqual(['too_fast'])
  })
  it('none labels every speaker in the round No', () => {
    const p = picksFor(rounds, r => (r.noneLabel ? 'none' : r.options[0].id), 4000)
    const labels = buildLabels(rounds, p)
    expect(labels).toHaveLength(18)
    expect(labels.every(l => l.label === 'No' && l.basis === 'none_of_these')).toBe(true)
  })
  it('headphones or another non-speaker pick labels the speakers shown No (other_item)', () => {
    const p = picksFor(rounds, r => (r.id === 'trip_audio' ? 'audio_earbuds' : r.options[0].id), 4000)
    const trip = buildLabels(rounds, p).filter(l => l.round === 'trip_audio')
    expect(trip).toHaveLength(3)
    expect(trip.every(l => l.label === 'No' && l.basis === 'other_item')).toBe(true)
  })
})

describe('personality scoring', () => {
  it('ties go to I, N, F, P and both ends score 0/100', async () => {
    const { scoreQuiz } = await import('../src/lib/mbti')
    const mid = ITEMS.map(it => ({ q: it.id, axis: it.axis, activity: it.activity, value: 3, left: it.left.pole, lean: '-' as const, ms: 9000 }))
    expect(scoreQuiz(mid)).toEqual({ type: 'INFP', scores: { E: 50, I: 50, S: 50, N: 50, T: 50, F: 50, J: 50, P: 50 } })
    const estj = ITEMS.map(it => ({ q: it.id, axis: it.axis, activity: it.activity, value: 'ESTJ'.includes(it.left.pole) ? 1 : 5, left: it.left.pole, lean: '-' as const, ms: 9000 }))
    expect(scoreQuiz(estj).type).toBe('ESTJ')
    expect(scoreQuiz(estj).scores.E).toBe(100)
  })
  it('has 8 items per dichotomy, half with the first pole on the left', () => {
    for (const ax of ['EI', 'SN', 'TF', 'JP']) {
      const xs = ITEMS.filter(i => i.axis === ax)
      expect(xs).toHaveLength(8)
      expect(xs.filter(i => i.left.pole === ax[0])).toHaveLength(4)
    }
  })
})

import { buildRounds as buildRounds2 } from '../src/data/products'
it('shuffles option order, so the speaker in a mixed round is not always in the same slot', () => {
  const slots = new Set<number>()
  for (let i = 0; i < 200; i++) {
    const mixed = buildRounds2().find(r => r.id === 'home_decor')!
    slots.add(mixed.options.findIndex(o => o.isSpeaker))
  }
  expect(slots.size).toBe(6)
})
