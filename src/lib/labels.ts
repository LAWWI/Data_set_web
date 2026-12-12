// Implicit Like / Not Like labels for fine-tuning.
// In every round that shows speakers: the speaker the person picked = "Yes",
// every speaker shown in that round but not picked = "No".
// basis says why: picked / not_picked (another speaker was picked) / none_of_these (person pressed
// "none") / other_item (a non-speaker item was picked in a mixed round, the weakest kind of No).
import { SPEAKER_BY_ID, speakerText, type Round } from '../data/products'
import type { Pick } from '../components/Products'

export type Basis = 'picked' | 'not_picked' | 'none_of_these' | 'other_item'
export interface Label { round: string; kind: string; item: string; label: 'Yes' | 'No'; basis: Basis; ms: number }

export function buildLabels(rounds: Round[], picks: Pick[]): Label[] {
  const out: Label[] = []
  for (const p of picks) {
    const r = rounds.find(x => x.id === p.round)
    if (!r) continue
    const none = p.picked === 'none'
    for (const o of r.options) {
      if (!o.isSpeaker) continue
      const yes = o.id === p.picked
      const basis: Basis = yes ? 'picked' : none ? 'none_of_these' : p.picked_is_speaker ? 'not_picked' : 'other_item'
      out.push({ round: r.id, kind: r.kind, item: o.id, label: yes ? 'Yes' : 'No', basis, ms: p.ms })
    }
  }
  return out
}

type Row = Record<string, any>

export const LABEL_COLUMNS = ['response_id', 'created_at', 'mbti_type', 'age_range', 'round', 'round_kind', 'item_id', 'item_name',
  'type', 'style', 'sound', 'price', 'feature', 'use', 'price_thb', 'label', 'like', 'basis', 'round_ms',
  'attention_passed', 'median_pick_ms', 'none_rounds', 'quality_flags', 'quality_ok']

const flagText = (r: Row) => ((r.quality_flags ?? []) as string[]).join('|')

export function labelRows(rows: Row[]): Row[] {
  const out: Row[] = []
  for (const r of rows) for (const l of (r.speaker_labels ?? []) as Label[]) {
    const s = SPEAKER_BY_ID[l.item]
    if (!s) continue
    out.push({ response_id: r.id, created_at: r.created_at, mbti_type: r.mbti_type, age_range: r.age_range, round: l.round, round_kind: l.kind,
      item_id: s.id, item_name: s.name, type: s.type, style: s.style, sound: s.sound, price: s.price, feature: s.feature, use: s.use,
      price_thb: s.thb, label: l.label, like: l.label === 'Yes' ? 1 : 0, basis: l.basis ?? '', round_ms: l.ms ?? '',
      attention_passed: r.attention_passed, median_pick_ms: r.median_pick_ms, none_rounds: r.none_rounds,
      quality_flags: flagText(r), quality_ok: r.quality_ok })
  }
  return out
}

const INSTRUCTION = 'Given the user\'s personality type, the speakers the user liked and the speakers the user did not like, identify whether the user will like the target speaker by answering "Yes." or "No.".'

/** Clean subset: responses with no quality flag, and no "other_item" labels (a non-speaker was picked). */
export function cleanRows(rows: Row[]): Row[] {
  return rows.filter(r => r.quality_ok === true)
    .map(r => ({ ...r, speaker_labels: ((r.speaker_labels ?? []) as Label[]).filter(l => l.basis !== 'other_item') }))
}

/** One JSON line per shown speaker, in the instruction / input / output layout used by TALLRec-style tuning. */
export function toJsonl(rows: Row[]): string {
  const lines: string[] = []
  for (const r of rows) {
    const labels = (r.speaker_labels ?? []) as Label[]
    labels.forEach((t, i) => {
      const s = SPEAKER_BY_ID[t.item]
      if (!s) return
      const others = labels.filter((_, j) => j !== i && labels[j].item !== t.item)
      const uniq = (xs: Label[]) => [...new Set(xs.map(x => x.item))].map(id => `"${speakerText(SPEAKER_BY_ID[id])}"`)
      const liked = uniq(others.filter(o => o.label === 'Yes'))
      const notLiked = uniq(others.filter(o => o.label === 'No' && !others.some(y => y.item === o.item && y.label === 'Yes')))
      lines.push(JSON.stringify({
        instruction: INSTRUCTION,
        input: `User personality (MBTI): ${r.mbti_type}\nUser Preference: ${liked.join(', ') || 'none'}\nUser Unpreference: ${notLiked.join(', ') || 'none'}\nWhether the user will like the target speaker "${speakerText(s)}"?`,
        output: t.label === 'Yes' ? 'Yes.' : 'No.',
        meta: { response_id: r.id, round: t.round, round_kind: t.kind, item_id: s.id, basis: t.basis, round_ms: t.ms,
          attention_passed: r.attention_passed, median_pick_ms: r.median_pick_ms, quality_flags: r.quality_flags ?? [], quality_ok: r.quality_ok },
      }))
    })
  }
  return lines.join('\n') + (lines.length ? '\n' : '')
}
