import { describe, it, expect } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { buildRounds, SPEAKER_BY_ID, SCENE_SPEAKERS, SCENE_POOL, SPEAKER_FITS, TOTAL_SPEAKERS, ROUND_IDS, ACTIVITIES, type SceneRound } from '../src/data/products'
import { ProductIcon } from '../src/components/ProductIcon'
import { makeRow } from './walk'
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
  it('never repeats a speaker, keeps speakers where they fit and hides them among other things (3000 draws)', () => {
    for (let n = 0; n < 3000; n++) {
      const rounds = buildRounds()
      const ids = rounds.flatMap(r => r.options.filter(o => o.isSpeaker).map(o => o.id))
      expect(new Set(ids).size).toBe(ids.length)
      expect(ids).toHaveLength(TOTAL_SPEAKERS)
      for (const r of rounds) {
        const spk = r.options.filter(o => o.isSpeaker)
        if (r.kind === 'check') expect(r.noneLabel).toBeUndefined()
        else expect(r.noneLabel).toBeTruthy()
        expect(r.kind).not.toBe('ask')
        expect(r.options.length).toBeGreaterThanOrEqual(5)
        if (r.id in SCENE_SPEAKERS) {
          const id = r.id as SceneRound
          expect(r.kind).toBe('mixed')
          expect(spk).toHaveLength(SCENE_SPEAKERS[id])
          // speakers are never the majority of a scene: at least 4 other things sit beside them
          expect(r.options.length - spk.length).toBeGreaterThanOrEqual(4)
          expect(spk.every(o => SPEAKER_FITS[SCENE_POOL[id]](SPEAKER_BY_ID[o.id]))).toBe(true)
          // speakers of different types, so a pick says which type wins
          if (spk.length > 1) expect(new Set(spk.map(o => SPEAKER_BY_ID[o.id].type)).size).toBeGreaterThan(1)
          expect(spk.every(o => o.value === SPEAKER_BY_ID[o.id].type)).toBe(true)
        } else expect(spk).toHaveLength(0)
      }
    }
  })
  it('never asks about music or speakers directly', () => {
    for (const r of buildRounds()) expect(`${r.prompt} ${r.hint}`).not.toMatch(/เพลง|ลำโพง|เสียง|หูฟัง/)
  })
  it('has one pick step per screen, 8 activities, every activity with a speaker scene', () => {
    const rounds = buildRounds()
    expect(rounds.map(r => r.id).sort()).toEqual([...ROUND_IDS].sort())
    expect(ACTIVITIES).toHaveLength(8)
    for (const a of ACTIVITIES) expect(rounds.some(r => r.activity === a.id && r.id in SCENE_SPEAKERS)).toBe(true)
  })
  it('every option and activity has its own drawn icon', () => {
    const fallback = renderToStaticMarkup(<ProductIcon icon="__none__" tone="#000" />)
    const icons = new Set([...buildRounds().flatMap(r => r.options.map(o => o.icon)), ...ACTIVITIES.map(a => a.icon)])
    for (const icon of icons) expect(renderToStaticMarkup(<ProductIcon icon={icon} tone="#000" />), icon).not.toBe(fallback)
  })
  it('a saved row stays inside the database size limits', () => {
    const row = makeRow('size')
    const pg = (x: unknown) => JSON.stringify(x).replace(/([,:])/g, '$1 ').length
    expect(pg(row.quiz_answers)).toBeLessThan(8000)
    expect(pg(row.product_picks)).toBeLessThan(16000)
    expect(pg(row.speaker_labels)).toBeLessThan(24000)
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
    expect(labels).toHaveLength(TOTAL_SPEAKERS)
    expect(labels.every(l => l.label === 'No' && l.basis === 'none_of_these')).toBe(true)
  })
  it('earbuds or another non-speaker pick labels the speakers shown No (other_item)', () => {
    const p = picksFor(rounds, r => (r.id === 'workout_gear' ? 'wg_earbuds' : r.options[0].id), 4000)
    const gym = buildLabels(rounds, p).filter(l => l.round === 'workout_gear')
    expect(gym).toHaveLength(SCENE_SPEAKERS.workout_gear)
    expect(gym.every(l => l.label === 'No' && l.basis === 'other_item')).toBe(true)
  })
  it('a speaker picked in a scene is Yes and the other speakers there are No (not_picked)', () => {
    const p = picksFor(rounds, r => (r.options.find(o => o.isSpeaker) ?? r.options[0]).id, 4000)
    const beach = buildLabels(rounds, p).filter(l => l.round === 'beach_pack')
    expect(beach.filter(l => l.label === 'Yes')).toHaveLength(1)
    expect(beach.filter(l => l.basis === 'not_picked')).toHaveLength(SCENE_SPEAKERS.beach_pack - 1)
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
  it('has 12 items per dichotomy, half with the first pole on the left, and every activity covers all four', () => {
    for (const ax of ['EI', 'SN', 'TF', 'JP']) {
      const xs = ITEMS.filter(i => i.axis === ax)
      expect(xs).toHaveLength(12)
      expect(xs.filter(i => i.left.pole === ax[0])).toHaveLength(6)
    }
    for (const a of ACTIVITIES) expect(new Set(ITEMS.filter(i => i.activity === a.id).map(i => i.axis)).size).toBe(4)
  })
  it('shows every personality item exactly once', () => {
    const shown = SCREENS.flatMap(s => (s.type === 'items' ? s.items : []))
    expect([...shown].sort()).toEqual(ITEMS.map(i => i.id).sort())
  })
})

import { buildRounds as buildRounds2, SCREENS } from '../src/data/products'
it('shuffles option order, so the speaker in a mixed round is not always in the same slot', () => {
  const slots = new Set<number>()
  for (let i = 0; i < 200; i++) {
    const mixed = buildRounds2().find(r => r.id === 'home_decor')!
    slots.add(mixed.options.findIndex(o => o.isSpeaker))
  }
  expect(slots.size).toBe(6)
})
