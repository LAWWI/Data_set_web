import { it, expect, vi } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { readFileSync } from 'node:fs'
import App from '../src/App'

it('admin page loads rows with key and builds CSVs', async () => {
  const row = { id: 'r1', created_at: new Date().toISOString(), ...JSON.parse(readFileSync('test/captured_row.json', 'utf8')) }
  globalThis.fetch = vi.fn(async (u: any, init: any) => {
    const body = JSON.parse(init.body)
    if (body.p_key !== 'correct-key-1') return new Response(JSON.stringify({ message: 'invalid admin key', code: '28000' }), { status: 400, headers: { 'content-type': 'application/json' } })
    return new Response(JSON.stringify([row, { ...row, id: 'r2', quality_ok: false, quality_flags: ['too_fast'] }]), { status: 200, headers: { 'content-type': 'application/json' } })
  }) as any
  const blobs: Blob[] = []
  URL.createObjectURL = vi.fn((b: Blob) => { blobs.push(b); return 'blob:x' }) as any
  URL.revokeObjectURL = vi.fn()
  location.hash = '#admin'
  render(<App />)
  const input = screen.getByLabelText('รหัสผู้ดูแล')
  fireEvent.change(input, { target: { value: 'wrong-key-1' } })
  fireEvent.click(screen.getByRole('button', { name: 'ดูข้อมูล' }))
  await waitFor(() => screen.getByText('รหัสผู้ดูแลไม่ถูกต้อง'))
  fireEvent.change(input, { target: { value: 'correct-key-1' } })
  fireEvent.click(screen.getByRole('button', { name: 'ดูข้อมูล' }))
  await waitFor(() => screen.getByText(/ข้อมูลที่เก็บได้ 2 คำตอบ/))
  fireEvent.click(screen.getByRole('button', { name: 'ดาวน์โหลด CSV (1 แถวต่อคน)' }))
  fireEvent.click(screen.getByRole('button', { name: 'CSV รายการที่เลือก (1 แถวต่อรอบ)' }))
  fireEvent.click(screen.getByRole('button', { name: 'JSONL แบบ TALLRec ทั้งหมด (มีธงคุณภาพ)' }))
  fireEvent.click(screen.getByRole('button', { name: 'CSV Like/Not Like (1 แถวต่อลำโพง)' }))
  fireEvent.click(screen.getByRole('button', { name: 'JSONL ชุดคุณภาพดี (กรองแล้ว)' }))
  const jl = (await blobs[2].text()).trim().split('\n').map(l => JSON.parse(l))
  const lab = (await blobs[3].text()).replace('\uFEFF', '').split('\r\n')
  const clean = (await blobs[4].text()).trim().split('\n').map(l => JSON.parse(l))
  expect(jl).toHaveLength(60)
  expect(jl.filter(j => j.output === 'Yes.')).toHaveLength(16)
  expect(jl.filter(j => j.meta.quality_ok === false)).toHaveLength(30)
  expect(jl.filter(j => j.meta.basis === 'none_of_these')).toHaveLength(8)
  expect(clean).toHaveLength(30)
  expect(clean.every(j => j.meta.quality_ok === true && j.meta.basis !== 'other_item')).toBe(true)
  expect(lab).toHaveLength(61)
  expect(lab[0]).toContain('quality_ok')
  expect(lab[0]).toContain('basis')
  console.log(JSON.stringify(jl[0], null, 1)); console.log(lab[0]); console.log(lab[1])
  const wide = await blobs[0].text(), long = await blobs[1].text()
  const wl = wide.replace('﻿', '').split('\r\n'), ll = long.replace('﻿', '').split('\r\n')
  console.log(wl[0]); console.log(wl[1]); console.log(ll[0]); console.log(ll[1])
  expect(wl).toHaveLength(3)
  expect(ll).toHaveLength(23)
  expect(wl[0]).toContain('quality_flags')
  expect(wl[0]).toContain('pick_r_check')
  expect(wl[0]).toContain('speaker_type')
})
