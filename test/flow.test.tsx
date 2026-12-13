import { describe, it, expect, vi, beforeAll } from 'vitest'
import { render, screen, fireEvent, waitFor, cleanup } from '@testing-library/react'
import App from '../src/App'
import { ROUND_IDS, PER_STEP, AUDIO_SPEAKERS } from '../src/data/products'
import { walkJourney } from './walk'

const calls: { url: string; method: string; body: any }[] = []
let clock = 0
beforeAll(() => {
  // every read of the clock moves 5 s on, so picks look like a person reading the cards
  vi.spyOn(performance, 'now').mockImplementation(() => (clock += 5000))
  globalThis.fetch = vi.fn(async (input: any, init: any = {}) => {
    const url = typeof input === 'string' ? input : input.url
    const body = init.body ? JSON.parse(init.body) : null
    calls.push({ url, method: init.method ?? 'GET', body })
    if (url.includes('mbti_dataset_count')) return new Response('3', { status: 200, headers: { 'content-type': 'application/json' } })
    return new Response(null, { status: 201 })
  }) as any
})

describe('full participant flow', () => {
  it('consent → 4 activities (32 items, 15 picks, one step skipped) → age → saved → result', async () => {
    render(<App />)
    const start = screen.getByRole('button', { name: 'เริ่มทำแบบทดสอบ' }) as HTMLButtonElement
    expect(start.disabled).toBe(true)
    // nothing saved before consent
    expect(calls.filter(c => c.method === 'POST' && c.url.includes('/rest/v1/mbti_dataset_responses'))).toHaveLength(0)
    const boxes = screen.getAllByRole('checkbox')
    fireEvent.click(boxes[0]); fireEvent.click(boxes[1])
    expect(start.disabled).toBe(false)
    fireEvent.click(start)

    // Personality items aiming for INTJ; picks: a speaker whenever one is shown, "none" in the party music step,
    // "I don't listen" at the desk (so the desk "listen with what?" step is skipped), the bottle in the attention check.
    const { seenRounds, speakers } = walkJourney('INTJ', (round, opts, none) => {
      const spk = opts.filter(o => /^S\d+$/.test(o.dataset.option!))
      if (round === 'trip_check') { expect(none).toBeUndefined(); return opts.find(o => o.dataset.option === 'chk_bottle')! }
      if (round === 'trip_music' || round === 'desk_music') {
        expect(none).toBeUndefined(); expect(spk).toHaveLength(0)
        return opts.find(o => o.dataset.option === (round === 'desk_music' ? 'music_no' : 'music_yes'))!
      }
      expect(none).toBeTruthy()
      if (round === 'home_speaker') expect(spk).toHaveLength(PER_STEP)
      else if (round in AUDIO_SPEAKERS) {
        expect(spk).toHaveLength(AUDIO_SPEAKERS[round as keyof typeof AUDIO_SPEAKERS])
        expect(opts.some(o => o.dataset.option === 'audio_phone' || o.dataset.option === 'audio_overear')).toBe(true)
      } else if (round === 'home_decor' || round === 'trip_gear') expect(spk).toHaveLength(1)
      else expect(spk).toHaveLength(0)
      expect(opts.length).toBeGreaterThanOrEqual(5)
      if (round === 'party_audio') return none!
      return spk[0] ?? opts[0]
    })
    expect(seenRounds).toEqual(ROUND_IDS.filter(r => r !== 'desk_audio'))
    expect(new Set(speakers).size).toBe(speakers.length)
    expect(speakers).toHaveLength(15)
    fireEvent.click(screen.getByText('23–29'))
    fireEvent.click(screen.getByRole('button', { name: 'ดูผลบุคลิกภาพของฉัน' }))
    await waitFor(() => screen.getByText('INTJ'))
    screen.getByText('นักวางแผนเชิงกลยุทธ์')

    const ins = calls.filter(c => c.method === 'POST' && c.url.includes('/rest/v1/mbti_dataset_responses'))
    expect(ins).toHaveLength(1)
    const row = ins[0].body
    expect(row.mbti_type).toBe('INTJ')
    expect(row.quiz_answers).toHaveLength(32)
    expect(row.axis_scores).toEqual({ E: 0, I: 100, S: 0, N: 100, T: 100, F: 0, J: 100, P: 0 })
    expect(row.product_picks).toHaveLength(15)
    expect(row.product_picks.some((p: any) => p.round === 'desk_audio')).toBe(false)
    expect(row.mixed_rounds).toBe(4)
    expect(row.speaker_in_mixed).toBe(3)
    expect(row.age_range).toBe('23–29')
    expect(row.speaker_labels).toHaveLength(15)
    expect(row.speaker_labels.filter((l: any) => l.label === 'Yes')).toHaveLength(4)
    expect(row.speaker_labels.filter((l: any) => l.basis === 'none_of_these')).toHaveLength(4)
    expect(new Set(row.speaker_labels.map((l: any) => l.item)).size).toBe(15)
    expect(row.catalog_version).toBe('spk-v3')
    expect(row.attention_passed).toBe(true)
    expect(row.none_rounds).toBe(1)
    expect(row.quality_flags).toEqual([])
    expect(row.quality_ok).toBe(true)
    expect(row.median_pick_ms).toBeGreaterThanOrEqual(1500)
    // speaker_* columns describe the speaker placed in the home
    const home = row.product_picks.find((p: any) => p.round === 'home_speaker')
    expect(row.speaker_style).toBe(home.picked_value)
    for (const f of ['speaker_type','speaker_style','speaker_sound','speaker_price','speaker_feature','speaker_use']) expect(row[f]).toBeTruthy()
    expect(row.app_version).toBe('2.1.0')
    expect(row).not.toHaveProperty('name'); expect(row).not.toHaveProperty('email')
    console.log('ROW', JSON.stringify(row).slice(0, 600))
    cleanup()
  })
})
