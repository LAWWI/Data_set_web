import { useState } from 'react'
import { QUESTIONS } from '../data/questions'
import type { QuizAnswer } from '../lib/mbti'
import { Shell } from './ui'

export function Quiz({ onDone, totalSteps }: { onDone: (a: QuizAnswer[]) => void; totalSteps: number }) {
  const [answers, setAnswers] = useState<QuizAnswer[]>([])
  const i = answers.length
  const q = QUESTIONS[i]
  if (!q) return null

  const pick = (choice: 'A' | 'B') => {
    const opt = choice === 'A' ? q.a : q.b
    const next = [...answers, { q: q.id, axis: q.axis, choice, pole: opt.pole }]
    if (next.length === QUESTIONS.length) onDone(next)
    else setAnswers(next)
  }

  return (
    <Shell step={i + 1} total={totalSteps}>
      <p className="text-sm font-semibold text-plum">คำถามที่ {i + 1} จาก {QUESTIONS.length}</p>
      <h2 className="mt-2 font-display text-2xl leading-snug sm:text-3xl">{q.text}</h2>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {(['A', 'B'] as const).map(c => (
          <button key={`${q.id}${c}`} onClick={() => pick(c)}
            className="min-h-24 rounded-3xl border-2 border-ink/10 bg-white p-5 text-left text-lg shadow-sm transition hover:-translate-y-0.5 hover:border-plum">
            <span className="mr-2 inline-flex size-8 items-center justify-center rounded-full bg-plum text-white">{c}</span>
            {c === 'A' ? q.a.label : q.b.label}
          </button>
        ))}
      </div>
      {i > 0 ? (
        <button className="mt-6 min-h-11 text-sm text-ink/60 underline" onClick={() => setAnswers(answers.slice(0, -1))}>ย้อนกลับข้อก่อนหน้า</button>
      ) : null}
    </Shell>
  )
}
