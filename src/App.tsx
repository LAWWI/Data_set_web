import { useEffect, useRef, useState } from 'react'
import { Consent } from './components/Consent'
import { Journey } from './components/Journey'
import type { Pick } from './components/Products'
import { Result } from './components/Result'
import { Admin } from './components/Admin'
import { scoreQuiz, type QuizAnswer } from './lib/mbti'
import { buildRounds, CATALOG_VERSION } from './data/products'
import { buildLabels } from './lib/labels'
import { assessQuality } from './lib/quality'
import { supabase, supabaseReady, TABLE } from './lib/supabase'
import { respondentId, deviceKind } from './lib/anon'
import { APP_VERSION, CONSENT_VERSION } from './config'
import { DEMO, demoSave } from './lib/demo'

type Stage = 'consent' | 'journey' | 'result'

export default function App() {
  const [isAdmin, setIsAdmin] = useState(location.hash === '#admin')
  const [stage, setStage] = useState<Stage>('consent')
  const [quiz, setQuiz] = useState<QuizAnswer[]>([])
  const [picks, setPicks] = useState<Pick[]>([])
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const consentAt = useRef<string>('')
  const startedAt = useRef(0)
  const rid = useRef(respondentId())
  const [rounds, setRounds] = useState(buildRounds)

  useEffect(() => {
    const on = () => setIsAdmin(location.hash === '#admin')
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  useEffect(() => { window.scrollTo(0, 0) }, [stage])

  if (isAdmin) return <Admin />

  const { type, scores } = scoreQuiz(quiz)

  const submit = async (answers: QuizAnswer[], p: Pick[], age: string | null) => {
    setSaving(true); setError(null)
    const { type, scores } = scoreQuiz(answers)
    const val = (field: string) => p.find(x => x.field === field)?.picked_value ?? null
    const mixed = p.filter(x => x.kind === 'mixed')
    const duration_sec = Math.round((performance.now() - startedAt.current) / 1000)
    const row = {
      respondent_id: rid.current,
      consent_version: CONSENT_VERSION,
      consent_at: consentAt.current,
      mbti_type: type,
      axis_scores: scores,
      quiz_answers: answers,
      product_picks: p,
      speaker_type: val('speaker_type'),
      speaker_style: val('speaker_style'),
      speaker_sound: val('speaker_sound'),
      speaker_price: val('speaker_price'),
      speaker_feature: val('speaker_feature'),
      speaker_use: val('speaker_use'),
      speaker_labels: buildLabels(rounds, p),
      catalog_version: CATALOG_VERSION,
      speaker_in_mixed: mixed.filter(x => x.picked_is_speaker).length,
      mixed_rounds: mixed.length,
      age_range: age,
      device: deviceKind(),
      duration_sec,
      ...assessQuality(rounds, p, duration_sec, answers),
      app_version: APP_VERSION,
    }
    if (DEMO) demoSave(row)
    else if (supabaseReady) {
      const { error } = await supabase.from(TABLE).insert(row)
      if (error) {
        setSaving(false)
        setError('บันทึกคำตอบไม่สำเร็จ ลองกดอีกครั้งได้เลย (ตรวจสอบอินเทอร์เน็ตด้วยนะ)')
        console.error(error)
        return
      }
    }
    setSaving(false)
    setQuiz(answers)
    setPicks(p)
    setStage('result')
  }

  if (stage === 'consent') return <Consent onStart={() => {
    consentAt.current = new Date().toISOString()
    startedAt.current = performance.now()
    setStage('journey')
  }} />
  if (stage === 'journey') return <Journey rounds={rounds} saving={saving} error={error} onDone={submit} />
  return <Result rounds={rounds} type={type} scores={scores} picks={picks} respondent={rid.current} onRestart={() => { setRounds(buildRounds()); setQuiz([]); setPicks([]); setStage('consent') }} />
}
