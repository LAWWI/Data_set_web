import { useMemo, useRef, useState } from 'react'
import { AGE_RANGES, NONE_ID, type Option, type Round } from '../data/products'
import { ProductIcon } from './ProductIcon'
import { Button, Shell } from './ui'

export interface Pick {
  round: string
  kind: string
  field: string | null
  shown: string[]
  picked: string
  picked_value: string | null
  picked_is_speaker: boolean
  ms: number
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export function Products({ rounds: ROUNDS, onDone, stepOffset, totalSteps, saving, error }: {
  rounds: Round[]
  onDone: (picks: Pick[], age: string | null) => void
  stepOffset: number
  totalSteps: number
  saving: boolean
  error: string | null
}) {
  const orders = useMemo(() => ROUNDS.map(r => shuffle(r.options)), [])
  const [picks, setPicks] = useState<Pick[]>([])
  const [age, setAge] = useState<string | null>(null)
  const shownAt = useRef(performance.now())
  const i = picks.length
  const round = ROUNDS[i]

  const chooseNone = () => {
    const r = ROUNDS[i]
    const ms = Math.round(performance.now() - shownAt.current)
    shownAt.current = performance.now()
    setPicks([...picks, {
      round: r.id, kind: r.kind, field: r.field ?? null, shown: orders[i].map(x => x.id),
      picked: NONE_ID, picked_value: null, picked_is_speaker: false, ms,
    }])
  }

  const choose = (o: Option) => {
    const r = ROUNDS[i]
    const ms = Math.round(performance.now() - shownAt.current)
    shownAt.current = performance.now()
    setPicks([...picks, {
      round: r.id, kind: r.kind, field: r.field ?? null, shown: orders[i].map(x => x.id),
      picked: o.id, picked_value: o.value ?? null, picked_is_speaker: o.isSpeaker, ms,
    }])
  }

  if (!round) {
    return (
      <Shell step={totalSteps} total={totalSteps}>
        <h2 className="font-display text-3xl">เกือบเสร็จแล้ว!</h2>
        <p className="mt-2 text-ink/80">ช่วงอายุของคุณ (ไม่บังคับ ข้ามได้)</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {AGE_RANGES.map(a => (
            <button key={a} onClick={() => setAge(age === a ? null : a)}
              className={`min-h-11 rounded-full border-2 px-5 ${age === a ? 'border-plum bg-plum text-white' : 'border-ink/15 bg-white'}`}>{a}</button>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button onClick={() => onDone(picks, age)} disabled={saving}>{saving ? 'กำลังบันทึก…' : 'ดูผลบุคลิกภาพของฉัน'}</Button>
          <Button variant="ghost" onClick={() => setPicks(picks.slice(0, -1))} disabled={saving}>ย้อนกลับ</Button>
        </div>
        {error ? <p className="mt-4 rounded-xl bg-coral/10 p-3 text-coral" role="alert">{error}</p> : null}
      </Shell>
    )
  }

  return (
    <Shell step={stepOffset + i + 1} total={totalSteps}>
      <p className="text-sm font-semibold text-plum">เลือกของที่ชอบ · รอบที่ {i + 1} จาก {ROUNDS.length}</p>
      <h2 className="mt-2 font-display text-2xl leading-snug sm:text-3xl">{round.prompt}</h2>
      <p className="mt-1 text-ink/60">{round.hint}</p>
      <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4">
        {orders[i].map(o => (
          <button key={o.id} onClick={() => choose(o)} data-option={o.id}
            className="group flex flex-col items-center rounded-3xl border-2 border-ink/10 bg-white p-3 text-center shadow-sm transition hover:-translate-y-0.5 hover:border-coral sm:p-5">
            <div className="flex aspect-square w-full max-w-36 items-center justify-center rounded-2xl p-4" style={{ background: `${o.tone}22` }}>
              <ProductIcon icon={o.icon} tone={o.tone} />
            </div>
            {o.badge ? <span className="mt-3 rounded-full bg-plum/10 px-3 py-0.5 text-xs font-semibold text-plum">{o.badge}</span> : null}
            <span className="mt-2 font-semibold leading-snug">{o.name}</span>
            <span className="mt-1 text-sm text-ink/60">{o.detail}</span>
          </button>
        ))}
      </div>
      {round.noneLabel ? (
        <button onClick={chooseNone} data-option={NONE_ID}
          className="mt-3 min-h-12 w-full rounded-2xl border-2 border-dashed border-ink/20 bg-white/60 px-4 text-ink/70 transition hover:border-coral hover:text-ink">
          {round.noneLabel}
        </button>
      ) : null}
      {i > 0 ? <button className="mt-6 min-h-11 text-sm text-ink/60 underline" onClick={() => setPicks(picks.slice(0, -1))}>ย้อนกลับรอบก่อนหน้า</button> : null}
    </Shell>
  )
}
