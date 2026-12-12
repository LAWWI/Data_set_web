import { describe, it, expect, vi, beforeAll } from 'vitest'
import { render, screen, fireEvent, waitFor, cleanup } from '@testing-library/react'
import { writeFileSync } from 'node:fs'
import App from '../src/App'
import { QUESTIONS } from '../src/data/questions'
import { ROUND_IDS } from '../src/data/products'

const calls: { url: string; method: string; body: any }[] = []
let clock = 0
beforeAll(() => {
  // every read of the clock moves 2.5 s on, so picks look like a person reading the cards
  vi.spyOn(performance, 'now').mockImplementation(() => (clock += 2500))
  globalThis.fetch = vi.fn(async (input: any, init: any = {}) => {
    const url = typeof input === 'string' ? input : input.url
    const body = init.body ? JSON.parse(init.body) : null
    calls.push({ url, method: init.method ?? 'GET', body })
    if (url.includes('mbti_dataset_count')) return new Response('3', { status: 200, headers: { 'content-type': 'application/json' } })
    return new Response(null, { status: 201 })
  }) as any
})

describe('full participant flow', () => {
  it('consent → 12 questions → 10 rounds → age → saved → result', async () => {
    render(<App />)
    const start = screen.getByRole('button', { name: 'เริ่มทำแบบทดสอบ' }) as HTMLButtonElement
    expect(start.disabled).toBe(true)
    // nothing saved before consent
    expect(calls.filter(c => c.method === 'POST' && c.url.includes('/rest/v1/mbti_dataset_responses'))).toHaveLength(0)
    const boxes = screen.getAllByRole('checkbox')
    fireEvent.click(boxes[0]); fireEvent.click(boxes[1])
    expect(start.disabled).toBe(false)
    fireEvent.click(start)

    // Answer pattern aiming for INTJ: pick the option whose pole is in INTJ
    for (const q of QUESTIONS) {
      screen.getByText(q.text)
      const want = 'INTJ'.includes(q.a.pole) ? q.a.label : q.b.label
      fireEvent.click(screen.getByText(want))
    }
    // products: pick a speaker when one is shown, "none" in the sound round, the plant in the check round
    const seen = new Set<string>()
    for (const id of ROUND_IDS) {
      const all = [...document.querySelectorAll('[data-option]')] as HTMLElement[]
      const opts = all.filter(o => o.dataset.option !== 'none')
      const none = all.find(o => o.dataset.option === 'none')
      expect(opts).toHaveLength(4)
      const spk = opts.filter(o => /^S\d+$/.test(o.dataset.option!))
      for (const o of spk) { expect(seen.has(o.dataset.option!)).toBe(false); seen.add(o.dataset.option!) }
      if (id === 'r3_shoes' || id === 'r_check') { expect(spk).toHaveLength(0); expect(none).toBeUndefined() }
      else { expect(spk.length).toBeGreaterThanOrEqual(2); expect(none).toBeTruthy() }
      if (id === 'r_check') fireEvent.click(opts.find(o => o.dataset.option === 'chk_plant')!)
      else if (id === 'r6_spk_sound') fireEvent.click(none!)
      else fireEvent.click(spk[0] ?? opts[0])
    }
    expect(seen.size).toBe(30)
    fireEvent.click(screen.getByText('23–29'))
    fireEvent.click(screen.getByRole('button', { name: 'ดูผลบุคลิกภาพของฉัน' }))
    await waitFor(() => screen.getByText('INTJ'))
    screen.getByText('นักวางแผนเชิงกลยุทธ์')

    const ins = calls.filter(c => c.method === 'POST' && c.url.includes('/rest/v1/mbti_dataset_responses'))
    expect(ins).toHaveLength(1)
    const row = ins[0].body
    expect(row.mbti_type).toBe('INTJ')
    expect(row.quiz_answers).toHaveLength(12)
    expect(row.product_picks).toHaveLength(11)
    expect(row.mixed_rounds).toBe(3)
    expect(row.speaker_in_mixed).toBe(3)
    expect(row.age_range).toBe('23–29')
    expect(row.speaker_labels).toHaveLength(30)
    expect(row.speaker_labels.filter((l: any) => l.label === 'Yes')).toHaveLength(8)
    expect(row.speaker_labels.filter((l: any) => l.basis === 'none_of_these')).toHaveLength(4)
    expect(new Set(row.speaker_labels.map((l: any) => l.item)).size).toBe(30)
    expect(row.catalog_version).toBe('spk-v2')
    expect(row.attention_passed).toBe(true)
    expect(row.none_rounds).toBe(1)
    expect(row.quality_flags).toEqual([])
    expect(row.quality_ok).toBe(true)
    expect(row.median_pick_ms).toBeGreaterThanOrEqual(1500)
    for (const f of ['speaker_type','speaker_style','speaker_price','speaker_feature','speaker_use']) expect(row[f]).toBeTruthy()
    expect(row.speaker_sound).toBeNull()
    expect(row).not.toHaveProperty('name'); expect(row).not.toHaveProperty('email')
    writeFileSync('test/captured_row.json', JSON.stringify(row))
    console.log('ROW', JSON.stringify(row).slice(0, 600))
    cleanup()
  })
})
