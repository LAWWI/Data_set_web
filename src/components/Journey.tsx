import { useEffect, useRef, useState } from 'react'
import { ACTIVITIES, AGE_RANGES, NONE_ID, resolveRound, SCREENS, screenShows, type Option, type Round } from '../data/products'
import { ITEM_BY_ID, ITEMS } from '../data/questions'
import { leanOf, type QuizAnswer } from '../lib/mbti'
import { PickStep, type Pick } from './Products'
import { ProductIcon } from './ProductIcon'
import { Button, Shell } from './ui'

const SCALE = [1, 2, 3, 4, 5]

/**
 * The whole test: 8 activities, each mixing personality items with things to pick.
 * Pick steps can build on earlier picks (resolveRound), so each step is worked out from the picks made before it.
 */
export function Journey({ rounds, onDone, saving, error }: {
  rounds: Round[]
  onDone: (answers: QuizAnswer[], picks: Pick[], age: string | null, shown: Round[]) => void
  saving: boolean
  error: string | null
}) {
  const [idx, setIdx] = useState(0)
  const [answers, setAnswers] = useState<Record<string, QuizAnswer>>({})
  const [picks, setPicks] = useState<Record<string, Pick>>({})
  const [age, setAge] = useState<string | null>(null)
  const shownAt = useRef(0) // set when each screen shows (effect below)
  useEffect(() => { shownAt.current = performance.now(); window.scrollTo(0, 0) }, [idx])

  const total = SCREENS.length + 1
  const screen = SCREENS[idx]
  const pickedBy = (ps: Record<string, Pick>) => Object.fromEntries(Object.values(ps).map(x => [x.round, x.picked]))
  const shows = (i: number, ps = picks) => i >= SCREENS.length || screenShows(SCREENS[i], pickedBy(ps))
  // next / previous screen that shows (a "listen with what?" step is skipped after "I don't listen")
  const forward = (ps = picks) => { let i = idx + 1; while (!shows(i, ps)) i++; return i }
  const backward = () => { let i = idx - 1; while (i > 0 && !shows(i)) i--; return Math.max(i, 0) }
  // a pick step as this person sees it, given the picks on the steps before it
  const view = (i: number, ps = picks): Round => {
    const sc = SCREENS[i] as Extract<typeof SCREENS[number], { type: 'pick' }>
    const before = SCREENS.slice(0, i).flatMap(x => (x.type === 'pick' && ps[x.round] ? [ps[x.round]] : []))
    return resolveRound(rounds.find(r => r.id === sc.round)!, before, rounds)
  }
  const back = idx > 0 ? <button className="mt-6 min-h-11 text-sm text-ink/60 underline" onClick={() => setIdx(backward())}>ย้อนกลับ</button> : null

  if (!screen) {
    const shownRounds = SCREENS.flatMap((x, i) => (x.type === 'pick' && shows(i) ? [view(i)] : []))
    const showing = new Set(shownRounds.map(r => r.id))
    const ordered = rounds.map(r => picks[r.id]).filter(p => p && showing.has(p.round))
    const quiz = ITEMS.map(i => answers[i.id]).filter(Boolean)
    return (
      <Shell step={total} total={total}>
        <h2 className="font-display text-3xl">ครบทุกกิจกรรมแล้ว!</h2>
        <p className="mt-2 text-ink/80">ช่วงอายุของคุณ (ไม่บังคับ ข้ามได้)</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {AGE_RANGES.map(a => (
            <button key={a} onClick={() => setAge(age === a ? null : a)}
              className={`min-h-11 rounded-full border-2 px-5 ${age === a ? 'border-plum bg-plum text-white' : 'border-ink/15 bg-white'}`}>{a}</button>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button onClick={() => onDone(quiz, ordered, age, shownRounds)} disabled={saving}>{saving ? 'กำลังบันทึก…' : 'ดูผลบุคลิกภาพของฉัน'}</Button>
          <Button variant="ghost" onClick={() => setIdx(backward())} disabled={saving}>ย้อนกลับ</Button>
        </div>
        {error ? <p className="mt-4 rounded-xl bg-coral/10 p-3 text-coral" role="alert">{error}</p> : null}
      </Shell>
    )
  }

  const act = ACTIVITIES.find(a => a.id === screen.activity)!
  const actNo = ACTIVITIES.indexOf(act) + 1
  const label = <p className="text-sm font-semibold text-plum">กิจกรรมที่ {actNo} จาก {ACTIVITIES.length} · {act.title}</p>

  if (screen.type === 'intro') {
    return (
      <Shell step={idx + 1} total={total}>
        <section className="rounded-3xl p-6 text-white sm:p-10" style={{ background: act.tone }}>
          <p className="text-white/80">กิจกรรมที่ {actNo} จาก {ACTIVITIES.length}</p>
          <div className="mt-3 size-16 rounded-2xl bg-white/90 p-2"><ProductIcon icon={act.icon} tone={act.tone} /></div>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl">{act.title}</h2>
          <p className="mt-2 text-lg text-white/90">{act.scene}</p>
          {actNo === 1 ? <p className="mt-3 text-white/90">ระหว่างทางจะมีข้อความสองฝั่งให้เลือกว่าคุณใกล้ฝั่งไหนมากกว่า ไม่มีถูกหรือผิด ตอบตามที่เป็นตัวคุณจริง ๆ</p> : null}
        </section>
        <div className="mt-6 flex flex-wrap items-center gap-3"><Button onClick={() => setIdx(forward())}>เริ่มกิจกรรม</Button></div>
        {back}
      </Shell>
    )
  }

  if (screen.type === 'items') {
    const done = screen.items.every(id => answers[id])
    const set = (id: string, value: number) => {
      const it = ITEM_BY_ID[id]
      setAnswers(a => ({ ...a, [id]: { q: id, axis: it.axis, activity: it.activity, value, left: it.left.pole, lean: leanOf(it.left.pole, it.right.pole, value), ms: 0 } }))
    }
    const next = () => {
      const ms = Math.round(performance.now() - shownAt.current)
      setAnswers(a => ({ ...a, ...Object.fromEntries(screen.items.map(id => [id, { ...a[id], ms }])) }))
      setIdx(forward())
    }
    return (
      <Shell step={idx + 1} total={total}>
        {label}
        <h2 className="mt-1 font-display text-2xl leading-snug sm:text-3xl">ในสถานการณ์นี้ คุณใกล้ฝั่งไหนมากกว่า</h2>
        <div className="mt-6 space-y-4">
          {screen.items.map(id => {
            const it = ITEM_BY_ID[id]
            const v = answers[id]?.value
            return (
              <fieldset key={id} className="rounded-3xl bg-white p-4 shadow-sm ring-1 ring-ink/10 sm:p-5" data-item={id}>
                <legend className="sr-only">{it.left.label} หรือ {it.right.label}</legend>
                <div className="grid grid-cols-2 gap-3 text-sm sm:text-base">
                  <p className="font-semibold">{it.left.label}</p>
                  <p className="text-right font-semibold">{it.right.label}</p>
                </div>
                <div className="mt-3 flex items-center justify-between gap-1">
                  {SCALE.map(n => (
                    <button key={n} onClick={() => set(id, n)} data-value={n} aria-pressed={v === n}
                      aria-label={n === 3 ? 'ตรงกลาง' : n < 3 ? `ใกล้ฝั่งซ้าย ระดับ ${3 - n}` : `ใกล้ฝั่งขวา ระดับ ${n - 3}`}
                      className={`flex min-h-11 min-w-11 items-center justify-center rounded-full border-2 transition ${v === n ? 'border-plum bg-plum' : 'border-ink/20 bg-white hover:border-plum'}`}
                      style={{ width: n === 3 ? 36 : n === 1 || n === 5 ? 52 : 44, height: n === 3 ? 36 : n === 1 || n === 5 ? 52 : 44 }} />
                  ))}
                </div>
              </fieldset>
            )
          })}
        </div>
        <div className="mt-6"><Button onClick={next} disabled={!done}>ต่อไป</Button></div>
        {back}
      </Shell>
    )
  }

  const round = view(idx)
  const choose = (o: Option | null) => {
    const ms = Math.round(performance.now() - shownAt.current)
    const next = { ...picks, [round.id]: {
      round: round.id, kind: round.kind, activity: round.activity, field: round.field ?? null, shown: round.options.map(x => x.id),
      picked: o ? o.id : NONE_ID, picked_value: o?.value ?? null, picked_is_speaker: Boolean(o?.isSpeaker), ms,
      ...(o?.brand ? { brand: o.brand } : {}),
      ...(round.link ? { built_on: round.builtOn ?? null } : {}), ...(round.musicSwap ? { music: round.music ?? null } : {}),
    } }
    setPicks(next)
    setIdx(forward(next))
  }
  return (
    <Shell step={idx + 1} total={total}>
      {label}
      <PickStep round={round} order={round.options} chosen={picks[round.id]?.picked} onChoose={choose} />
      {back}
    </Shell>
  )
}
