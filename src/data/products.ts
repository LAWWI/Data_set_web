// Generic products (no brands, no copied images).
// Speakers come from one catalog with full attributes, so every speaker shown can become
// a Like (picked) / Not Like (shown, not picked) example for fine-tuning.

export const CATALOG_VERSION = 'spk-v2'

export type SpeakerField = 'speaker_type' | 'speaker_style' | 'speaker_sound' | 'speaker_price' | 'speaker_feature' | 'speaker_use'

export interface Speaker {
  id: string
  name: string
  type: 'portable' | 'smart' | 'bookshelf' | 'party'
  style: 'minimal' | 'retro' | 'rugged' | 'rgb'
  sound: 'bass' | 'balanced' | 'vocal' | 'surround'
  price: 'budget' | 'mid' | 'upper' | 'premium'
  feature: 'waterproof' | 'battery' | 'assistant' | 'multiroom'
  use: 'room' | 'outdoor' | 'party' | 'desk'
  thb: number
}

export const SPEAKERS: Speaker[] = [
  { id: 'S01', name: 'ลำโพงพกพา ยางหุ้มกันกระแทก', type: 'portable', style: 'rugged', sound: 'bass', price: 'budget', feature: 'waterproof', use: 'outdoor', thb: 890 },
  { id: 'S02', name: 'ลำโพงอัจฉริยะ หุ้มผ้าสีเทา', type: 'smart', style: 'minimal', sound: 'balanced', price: 'mid', feature: 'assistant', use: 'room', thb: 2490 },
  { id: 'S03', name: 'ลำโพงวางชั้นคู่ ตู้ไม้วอลนัท', type: 'bookshelf', style: 'retro', sound: 'vocal', price: 'upper', feature: 'multiroom', use: 'room', thb: 5900 },
  { id: 'S04', name: 'ลำโพงปาร์ตี้ ไฟ RGB วิ่งตามเพลง', type: 'party', style: 'rgb', sound: 'bass', price: 'upper', feature: 'battery', use: 'party', thb: 6990 },
  { id: 'S05', name: 'ลำโพงพกพา ทรงกระบอกสีพื้น', type: 'portable', style: 'minimal', sound: 'balanced', price: 'mid', feature: 'battery', use: 'desk', thb: 1590 },
  { id: 'S06', name: 'ลำโพงอัจฉริยะ ทรงวิทยุยุค 70', type: 'smart', style: 'retro', sound: 'vocal', price: 'mid', feature: 'assistant', use: 'room', thb: 2990 },
  { id: 'S07', name: 'ลำโพงวางชั้นไร้สาย สีขาวด้าน', type: 'bookshelf', style: 'minimal', sound: 'balanced', price: 'premium', feature: 'multiroom', use: 'room', thb: 12900 },
  { id: 'S08', name: 'ลำโพงปาร์ตี้กันน้ำ มีล้อลาก', type: 'party', style: 'rugged', sound: 'bass', price: 'premium', feature: 'waterproof', use: 'outdoor', thb: 9900 },
  { id: 'S09', name: 'ลำโพงพกพามีไฟ เสียงรอบทิศ', type: 'portable', style: 'rgb', sound: 'surround', price: 'budget', feature: 'battery', use: 'party', thb: 790 },
  { id: 'S10', name: 'ลำโพงอัจฉริยะ เสียง 360°', type: 'smart', style: 'minimal', sound: 'surround', price: 'upper', feature: 'multiroom', use: 'room', thb: 4590 },
  { id: 'S11', name: 'ลำโพงตั้งโต๊ะ ตู้ไม้', type: 'bookshelf', style: 'retro', sound: 'bass', price: 'mid', feature: 'multiroom', use: 'desk', thb: 2290 },
  { id: 'S12', name: 'ลำโพงจิ๋ว ห้อยกระเป๋า', type: 'portable', style: 'rugged', sound: 'vocal', price: 'budget', feature: 'waterproof', use: 'outdoor', thb: 590 },
  { id: 'S13', name: 'ลำโพงทาวเวอร์ เสียงรอบทิศ', type: 'party', style: 'minimal', sound: 'surround', price: 'mid', feature: 'battery', use: 'party', thb: 3490 },
  { id: 'S14', name: 'ลำโพงพกพา หุ้มหนัง มีหูหิ้ว', type: 'portable', style: 'retro', sound: 'balanced', price: 'upper', feature: 'battery', use: 'outdoor', thb: 4290 },
  { id: 'S15', name: 'ลำโพงเกมมิ่ง สั่งงานด้วยเสียง', type: 'smart', style: 'rgb', sound: 'bass', price: 'budget', feature: 'assistant', use: 'desk', thb: 990 },
  { id: 'S16', name: 'ลำโพงคอมพิวเตอร์คู่ ไฟ RGB', type: 'bookshelf', style: 'rgb', sound: 'surround', price: 'budget', feature: 'multiroom', use: 'desk', thb: 1290 },
  { id: 'S17', name: 'ลำโพงปาร์ตี้ ตู้ไม้ไมค์คาราโอเกะ', type: 'party', style: 'retro', sound: 'vocal', price: 'mid', feature: 'battery', use: 'party', thb: 2890 },
  { id: 'S18', name: 'ลำโพงอัจฉริยะกันน้ำ ใช้ในครัว/ห้องน้ำ', type: 'smart', style: 'rugged', sound: 'vocal', price: 'mid', feature: 'waterproof', use: 'room', thb: 1990 },
  { id: 'S19', name: 'ลำโพงพกพาพรีเมียม อะลูมิเนียม', type: 'portable', style: 'minimal', sound: 'vocal', price: 'premium', feature: 'waterproof', use: 'outdoor', thb: 8900 },
  { id: 'S20', name: 'ลำโพงวางชั้นสตูดิโอ ฟังละเอียด', type: 'bookshelf', style: 'minimal', sound: 'vocal', price: 'premium', feature: 'multiroom', use: 'desk', thb: 15900 },
  { id: 'S21', name: 'ลำโพงพกพาเรโทร ปุ่มหมุน', type: 'portable', style: 'retro', sound: 'bass', price: 'mid', feature: 'battery', use: 'room', thb: 1890 },
  { id: 'S22', name: 'ลำโพงพกพาไฟวิบวับ กันน้ำ', type: 'portable', style: 'rgb', sound: 'bass', price: 'mid', feature: 'waterproof', use: 'outdoor', thb: 1490 },
  { id: 'S23', name: 'ลำโพงลอยน้ำ ใช้ข้างสระ', type: 'portable', style: 'rugged', sound: 'surround', price: 'mid', feature: 'waterproof', use: 'party', thb: 1790 },
  { id: 'S24', name: 'ลำโพงพกพา สั่งงานด้วยเสียง', type: 'portable', style: 'minimal', sound: 'vocal', price: 'upper', feature: 'assistant', use: 'desk', thb: 3290 },
  { id: 'S25', name: 'ลำโพงอัจฉริยะมีจอสัมผัส', type: 'smart', style: 'minimal', sound: 'vocal', price: 'upper', feature: 'assistant', use: 'desk', thb: 5490 },
  { id: 'S26', name: 'ลำโพงอัจฉริยะ ไฟ RGB', type: 'smart', style: 'rgb', sound: 'surround', price: 'mid', feature: 'multiroom', use: 'party', thb: 2790 },
  { id: 'S27', name: 'ลำโพงอัจฉริยะตัวจิ๋ว', type: 'smart', style: 'minimal', sound: 'balanced', price: 'budget', feature: 'assistant', use: 'room', thb: 890 },
  { id: 'S28', name: 'ลำโพงอัจฉริยะ ตู้ไม้เบสหนัก', type: 'smart', style: 'retro', sound: 'bass', price: 'premium', feature: 'multiroom', use: 'room', thb: 9490 },
  { id: 'S29', name: 'ลำโพงอัจฉริยะ ทนแดดทนฝน', type: 'smart', style: 'rugged', sound: 'balanced', price: 'upper', feature: 'battery', use: 'outdoor', thb: 3990 },
  { id: 'S30', name: 'ลำโพงวางชั้น ไฟ RGB เบสแน่น', type: 'bookshelf', style: 'rgb', sound: 'bass', price: 'upper', feature: 'assistant', use: 'room', thb: 4990 },
  { id: 'S31', name: 'ลำโพงวางชั้น บอดี้โลหะ', type: 'bookshelf', style: 'rugged', sound: 'balanced', price: 'mid', feature: 'battery', use: 'desk', thb: 2590 },
  { id: 'S32', name: 'ลำโพงตั้งโต๊ะเรโทร มีวิทยุ', type: 'bookshelf', style: 'retro', sound: 'balanced', price: 'budget', feature: 'battery', use: 'desk', thb: 990 },
  { id: 'S33', name: 'ลำโพงวางชั้นพรีเมียม เสียงรอบทิศ', type: 'bookshelf', style: 'minimal', sound: 'surround', price: 'premium', feature: 'assistant', use: 'room', thb: 18900 },
  { id: 'S34', name: 'ลำโพงวางชั้นงบน้อย เสียงร้องชัด', type: 'bookshelf', style: 'rugged', sound: 'vocal', price: 'budget', feature: 'waterproof', use: 'room', thb: 790 },
  { id: 'S35', name: 'ลำโพงปาร์ตี้ทรงสูง ไฟ RGB', type: 'party', style: 'rgb', sound: 'bass', price: 'mid', feature: 'battery', use: 'party', thb: 2990 },
  { id: 'S36', name: 'ลำโพงปาร์ตี้ลุยแคมป์ กันน้ำ', type: 'party', style: 'rugged', sound: 'surround', price: 'upper', feature: 'waterproof', use: 'outdoor', thb: 5990 },
  { id: 'S37', name: 'ลำโพงปาร์ตี้งบประหยัด มีไมค์', type: 'party', style: 'minimal', sound: 'vocal', price: 'budget', feature: 'battery', use: 'party', thb: 990 },
  { id: 'S38', name: 'ลำโพงปาร์ตี้พรีเมียม สั่งด้วยเสียง', type: 'party', style: 'minimal', sound: 'balanced', price: 'premium', feature: 'assistant', use: 'party', thb: 14900 },
  { id: 'S39', name: 'ลำโพงปาร์ตี้เรโทร ทรงกระเป๋าเดินทาง', type: 'party', style: 'retro', sound: 'balanced', price: 'upper', feature: 'multiroom', use: 'outdoor', thb: 4590 },
  { id: 'S40', name: 'ลำโพงตั้งพื้น เสียงรอบทิศ ไฟ RGB', type: 'party', style: 'rgb', sound: 'surround', price: 'premium', feature: 'multiroom', use: 'room', thb: 10900 },
]

export const TH = {
  type: { portable: 'พกพา', smart: 'อัจฉริยะ', bookshelf: 'วางชั้น/ตั้งโต๊ะ', party: 'ปาร์ตี้' },
  style: { minimal: 'มินิมอล', retro: 'เรโทร', rugged: 'สายลุย', rgb: 'ไฟ RGB' },
  sound: { bass: 'เบสหนัก', balanced: 'เสียงสมดุล', vocal: 'เสียงร้องชัด', surround: 'รอบทิศ 360°' },
  price: { budget: 'ไม่เกิน 1,000 บาท', mid: '1,000–3,000 บาท', upper: '3,000–8,000 บาท', premium: 'มากกว่า 8,000 บาท' },
  feature: { waterproof: 'กันน้ำ', battery: 'แบตอึด', assistant: 'สั่งด้วยเสียง', multiroom: 'ต่อหลายตัวได้' },
  use: { room: 'ห้องนอน/ห้องนั่งเล่น', outdoor: 'นอกบ้าน เที่ยว', party: 'ปาร์ตี้ สังสรรค์', desk: 'โต๊ะทำงาน' },
} as const

const STYLE_TONE: Record<Speaker['style'], string> = { minimal: '#7d8794', retro: '#8a5a2b', rugged: '#4f7a3a', rgb: '#e0337a' }
const TYPE_ICON: Record<Speaker['type'], string> = { portable: 'spk_portable', smart: 'spk_smart', bookshelf: 'spk_bookshelf', party: 'spk_party' }
const FIELD_KEY: Record<SpeakerField, keyof typeof TH> = {
  speaker_type: 'type', speaker_style: 'style', speaker_sound: 'sound', speaker_price: 'price', speaker_feature: 'feature', speaker_use: 'use',
}

/** English one-line description used in the fine-tuning export. */
export function speakerText(s: Speaker): string {
  return `${s.type} speaker, ${s.style} design, ${s.sound} sound, ${s.feature}, for ${s.use}, ${s.thb} THB (${s.price})`
}

export interface Option {
  id: string
  name: string
  detail: string
  badge?: string
  icon: string
  tone: string
  isSpeaker: boolean
  value?: string
}

export interface Round {
  id: string
  kind: 'mixed' | 'general' | 'speaker' | 'check'
  field?: SpeakerField
  prompt: string
  hint: string
  options: Option[]
  /** Text of the "none of these" button; set on every round that shows speakers. */
  noneLabel?: string
  /** For the attention check: the option the person was asked to pick. */
  expect?: string
}

export const NONE_ID = 'none'

export function speakerOption(s: Speaker, field?: SpeakerField): Option {
  const key = field ? FIELD_KEY[field] : undefined
  return {
    id: s.id,
    name: s.name,
    detail: `${TH.sound[s.sound]} · ${TH.feature[s.feature]} · ${s.thb.toLocaleString('th-TH')} บาท`,
    badge: key ? (TH[key] as Record<string, string>)[s[key]] : undefined,
    icon: TYPE_ICON[s.type],
    tone: STYLE_TONE[s.style],
    isSpeaker: true,
    value: key ? s[key] : undefined,
  }
}

const shuffle = <T,>(a: T[]): T[] => {
  const r = [...a]
  for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]] }
  return r
}

const FIELDS: SpeakerField[] = ['speaker_type', 'speaker_style', 'speaker_sound', 'speaker_use', 'speaker_price', 'speaker_feature']

/**
 * Speakers for one person with no model shown twice: 6 rounds × 4 speakers (each with a different
 * value of that round's field) + 3 mixed rounds × 2 speakers = 30 different models out of 40.
 * Random with retries; returns null in the rare case it can't fill every round.
 */
function drawSpeakers(): { byField: Record<SpeakerField, Speaker[]>; mixed: Speaker[][] } | null {
  const used = new Set<string>()
  const byField = {} as Record<SpeakerField, Speaker[]>
  for (const field of shuffle(FIELDS)) {
    const key = FIELD_KEY[field] as keyof Speaker
    const picked: Speaker[] = []
    // fill the value with the fewest fresh candidates first
    const values = Object.keys(TH[FIELD_KEY[field]])
      .map(v => ({ v, pool: SPEAKERS.filter(s => s[key] === v && !used.has(s.id)) }))
      .sort((a, b) => a.pool.length - b.pool.length)
    for (const { v } of values) {
      const pool = shuffle(SPEAKERS.filter(s => s[key] === v && !used.has(s.id)))
      if (!pool.length) return null
      used.add(pool[0].id); picked.push(pool[0])
    }
    byField[field] = shuffle(picked)
  }
  const mixed: Speaker[][] = []
  for (let k = 0; k < 3; k++) {
    const fresh = shuffle(SPEAKERS.filter(s => !used.has(s.id)))
    if (fresh.length < 2) return null
    const a = fresh[0]
    const b = fresh.find(s => s !== a && s.type !== a.type) ?? fresh[1]
    used.add(a.id); used.add(b.id); mixed.push([a, b])
  }
  return { byField, mixed }
}

const N = (id: string, name: string, detail: string, icon: string, tone: string, value?: string): Option =>
  ({ id, name, detail, icon, tone, isSpeaker: false, value })

const NONE_SPK = 'ไม่ชอบสักตัวเลย'
const NONE_MIXED = 'ไม่อยากได้สักชิ้น'

/** Rounds for one person: speakers are drawn at random from the catalog and no model is shown twice. */
export function buildRounds(): Round[] {
  let d = drawSpeakers()
  for (let t = 0; !d && t < 500; t++) d = drawSpeakers()
  if (!d) throw new Error('could not draw speakers')
  const sp = (field: SpeakerField) => d!.byField[field].map(s => speakerOption(s, field))
  const two = (k: number) => d!.mixed[k].map(s => speakerOption(s))
  return [
    { id: 'r1_gift', kind: 'mixed', prompt: 'ได้ของขวัญปีใหม่ 1 ชิ้น อยากได้อะไรที่สุด', hint: 'เลือกจากความรู้สึกแรกได้เลย', noneLabel: NONE_MIXED,
      options: [N('earbuds', 'หูฟังไร้สาย', 'ตัดเสียงรบกวน ใส่ฟังได้ทั้งวัน', 'earbuds', '#4b2a8a'), N('smartwatch', 'สมาร์ตวอตช์', 'นับก้าว วัดการนอน แจ้งเตือน', 'watch', '#2fbf9b'), ...two(0)] },
    { id: 'r2_spk_type', kind: 'speaker', field: 'speaker_type', prompt: 'ลำโพงตัวไหนที่อยากมีไว้สักตัว', hint: 'คิดถึงการใช้งานของคุณจริง ๆ', noneLabel: NONE_SPK, options: sp('speaker_type') },
    { id: 'r3_shoes', kind: 'general', prompt: 'รองเท้าคู่ใหม่ คุณจะหยิบคู่ไหน', hint: 'ดูจากสไตล์ที่ชอบ',
      options: [N('shoe_minimal', 'ผ้าใบสีขาวเรียบ', 'ใส่ได้กับทุกชุด', 'shoe', '#9aa3ad', 'minimal'), N('shoe_retro', 'รองเท้าหนังวินเทจ', 'ลุคคลาสสิกแบบยุค 70', 'shoe', '#8a5a2b', 'retro'),
        N('shoe_trail', 'รองเท้าเดินป่า', 'ดอกยางลึก กันน้ำ ลุยได้', 'shoe', '#4f7a3a', 'rugged'), N('shoe_neon', 'สนีกเกอร์สีนีออน', 'สีจัด โดดเด่น ไม่ซ้ำใคร', 'shoe', '#e0337a', 'rgb')] },
    { id: 'r4_spk_style', kind: 'speaker', field: 'speaker_style', prompt: 'ถ้าต้องวางโชว์ในห้อง เลือกตัวไหน', hint: 'ดูที่ดีไซน์เป็นหลัก', noneLabel: NONE_SPK, options: sp('speaker_style') },
    { id: 'r5_desk', kind: 'mixed', prompt: 'ของแต่งโต๊ะ/ห้องชิ้นต่อไปที่อยากซื้อ', hint: 'เลือกได้ชิ้นเดียว', noneLabel: NONE_MIXED,
      options: [N('desk_lamp', 'โคมไฟตั้งโต๊ะ', 'ปรับแสงได้ ถนอมสายตา', 'lamp', '#ffc845'), N('desk_keyboard', 'คีย์บอร์ดแมคคานิคอล', 'เสียงคลิกเพลิน พิมพ์มันมือ', 'keyboard', '#4b2a8a'), ...two(1)] },
    { id: 'r_check', kind: 'check', prompt: 'ข้อนี้เช็กว่าคุณยังอ่านอยู่ ช่วยกดเลือก “ต้นไม้ในกระถาง” นะ', hint: 'ข้อนี้มีคำตอบเดียว', expect: 'chk_plant',
      options: [N('chk_plant', 'ต้นไม้ในกระถาง', 'วางริมหน้าต่าง', 'plant', '#4f7a3a'), N('chk_camera', 'กล้องถ่ายรูป', 'พกง่าย ถ่ายสวย', 'camera', '#6a4c93'),
        N('chk_powerbank', 'แบตสำรอง', 'ชาร์จเร็ว', 'powerbank', '#2fbf9b'), N('chk_book', 'หนังสือ', 'อ่านก่อนนอน', 'book', '#8a5a2b')] },
    { id: 'r6_spk_sound', kind: 'speaker', field: 'speaker_sound', prompt: 'เปิดเพลงโปรด อยากได้ตัวไหน', hint: 'ดูที่แนวเสียงเป็นหลัก', noneLabel: NONE_SPK, options: sp('speaker_sound') },
    { id: 'r7_trip', kind: 'mixed', prompt: 'ไปเที่ยวสุดสัปดาห์ หยิบอะไรใส่กระเป๋าเพิ่ม', hint: 'เลือกได้ชิ้นเดียว', noneLabel: NONE_MIXED,
      options: [N('trip_lantern', 'ตะเกียงแคมป์ปิ้ง', 'ชาร์จได้ แสงอุ่น', 'lantern', '#ffc845'), N('trip_ereader', 'เครื่องอ่านอีบุ๊ก', 'พกหนังสือได้เป็นร้อยเล่ม', 'book', '#6a4c93'), ...two(2)] },
    { id: 'r8_spk_use', kind: 'speaker', field: 'speaker_use', prompt: 'ตัวไหนเข้ากับที่ที่คุณฟังเพลงบ่อยที่สุด', hint: 'ดูที่ป้าย "เหมาะกับ"', noneLabel: NONE_SPK, options: sp('speaker_use') },
    { id: 'r9_spk_price', kind: 'speaker', field: 'speaker_price', prompt: 'ถ้าจ่ายเงินเอง จะซื้อตัวไหน', hint: 'ราคาที่คุณจ่ายได้สบายใจ', noneLabel: NONE_SPK, options: sp('speaker_price') },
    { id: 'r10_spk_feature', kind: 'speaker', field: 'speaker_feature', prompt: 'ตัวไหนมีฟีเจอร์ที่คุณขาดไม่ได้', hint: 'ดูที่ฟีเจอร์เด่นของแต่ละตัว', noneLabel: NONE_SPK, options: sp('speaker_feature') },
  ]
}

export const ROUND_IDS = ['r1_gift', 'r2_spk_type', 'r3_shoes', 'r4_spk_style', 'r5_desk', 'r_check', 'r6_spk_sound', 'r7_trip', 'r8_spk_use', 'r9_spk_price', 'r10_spk_feature']
export const SPEAKER_BY_ID = Object.fromEntries(SPEAKERS.map(s => [s.id, s]))
export const AGE_RANGES = ['18–22', '23–29', '30–39', '40 ขึ้นไป']
