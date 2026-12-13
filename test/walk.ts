import { screen, fireEvent } from '@testing-library/react'
import { ITEM_BY_ID } from '../src/data/questions'

/** Drives the participant journey from the first activity intro to the age screen. */
export function walkJourney(aim: string, pickFor: (round: string, options: HTMLElement[], none?: HTMLElement) => HTMLElement) {
  const seenRounds: string[] = []
  const speakers: string[] = []
  for (let guard = 0; guard < 80; guard++) {
    if (screen.queryByText('ครบทุกกิจกรรมแล้ว!')) return { seenRounds, speakers }
    const start = screen.queryByRole('button', { name: 'เริ่มกิจกรรม' })
    if (start) { fireEvent.click(start); continue }
    const items = [...document.querySelectorAll('[data-item]')] as HTMLElement[]
    if (items.length) {
      for (const f of items) {
        const it = ITEM_BY_ID[f.dataset.item!]
        const v = aim.includes(it.left.pole) ? 1 : 5
        fireEvent.click(f.querySelector(`[data-value="${v}"]`)!)
      }
      fireEvent.click(screen.getByRole('button', { name: 'ต่อไป' }))
      continue
    }
    const round = (document.querySelector('[data-round]') as HTMLElement).dataset.round!
    seenRounds.push(round)
    const all = [...document.querySelectorAll('[data-option]')] as HTMLElement[]
    const opts = all.filter(o => o.dataset.option !== 'none')
    for (const o of opts) if (/^S\d+$/.test(o.dataset.option!)) speakers.push(o.dataset.option!)
    fireEvent.click(pickFor(round, opts, all.find(o => o.dataset.option === 'none')))
  }
  throw new Error('journey did not finish')
}

import { buildRounds, CATALOG_VERSION } from '../src/data/products'
import { ITEMS } from '../src/data/questions'
import { buildLabels } from '../src/lib/labels'
import { assessQuality } from '../src/lib/quality'
import { scoreQuiz, leanOf, type QuizAnswer } from '../src/lib/mbti'

/** A saved response built with the app's own functions (no browser): a speaker picked whenever shown, "none" in one step. */
export function makeRow(id: string) {
  const rounds = buildRounds()
  const picks = rounds.map((r, k) => {
    const spk = r.options.find(o => o.isSpeaker)
    const picked = r.kind === 'check' ? r.expect! : r.kind === 'ask' ? 'music_yes' : r.id === 'party_audio' ? 'none' : (spk ?? r.options[k % r.options.length]).id
    const o = r.options.find(x => x.id === picked)
    return { round: r.id, kind: r.kind, activity: r.activity, field: r.field ?? null, shown: r.options.map(x => x.id), picked,
      picked_value: o?.value ?? null, picked_is_speaker: Boolean(o?.isSpeaker), ms: 3000 + k * 200 }
  })
  const answers: QuizAnswer[] = ITEMS.map((it, i) => {
    const value = (i % 5) + 1
    return { q: it.id, axis: it.axis, activity: it.activity, value, left: it.left.pole, lean: leanOf(it.left.pole, it.right.pole, value), ms: 9000 }
  })
  const { type, scores } = scoreQuiz(answers)
  return { id, created_at: new Date().toISOString(), mbti_type: type, axis_scores: scores, quiz_answers: answers, product_picks: picks,
    speaker_labels: buildLabels(rounds, picks), catalog_version: CATALOG_VERSION, speaker_in_mixed: 2, mixed_rounds: 2,
    device: 'mobile', age_range: '23–29', duration_sec: 420, ...assessQuality(rounds, picks, 420, answers) }
}
