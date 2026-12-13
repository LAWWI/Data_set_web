import type { ActivityId } from './questions'

// Generic products (no brands, no copied images).
// Speakers come from one catalog with full attributes, so every speaker shown can become
// a Like (picked) / Not Like (shown, not picked) example for fine-tuning.

export const CATALOG_VERSION = 'spk-v3'

export type SpeakerField = 'speaker_type' | 'speaker_style' | 'speaker_sound' | 'speaker_price' | 'speaker_feature' | 'speaker_use'

export interface Speaker {
  id: string
  name: string
  type: 'portable' | 'smart' | 'bookshelf' | 'party' | 'soundbar' | 'desktop'
  style: 'minimal' | 'retro' | 'rugged' | 'rgb'
  sound: 'bass' | 'balanced' | 'vocal' | 'surround'
  price: 'budget' | 'mid' | 'upper' | 'premium'
  feature: 'waterproof' | 'battery' | 'assistant' | 'multiroom'
  use: 'room' | 'outdoor' | 'party' | 'desk'
  size: 'compact' | 'medium' | 'large'
  color: 'black' | 'white' | 'grey' | 'wood' | 'colorful' | 'pastel'
  thb: number
}

export const SPEAKERS: Speaker[] = [
  { id: 'S01', name: 'ลำโพงพกพา ยางหุ้มกันกระแทก', type: 'portable', style: 'rugged', sound: 'bass', price: 'budget', feature: 'waterproof', use: 'outdoor', size: 'compact', color: 'black', thb: 890 },
  { id: 'S02', name: 'ลำโพงอัจฉริยะ หุ้มผ้าสีเทา', type: 'smart', style: 'minimal', sound: 'balanced', price: 'mid', feature: 'assistant', use: 'room', size: 'compact', color: 'grey', thb: 2490 },
  { id: 'S03', name: 'ลำโพงวางชั้นคู่ ตู้ไม้วอลนัท', type: 'bookshelf', style: 'retro', sound: 'vocal', price: 'upper', feature: 'multiroom', use: 'room', size: 'medium', color: 'wood', thb: 5900 },
  { id: 'S04', name: 'ลำโพงปาร์ตี้ ไฟ RGB วิ่งตามเพลง', type: 'party', style: 'rgb', sound: 'bass', price: 'upper', feature: 'battery', use: 'party', size: 'large', color: 'colorful', thb: 6990 },
  { id: 'S05', name: 'ลำโพงพกพา ทรงกระบอกสีพื้น', type: 'portable', style: 'minimal', sound: 'balanced', price: 'mid', feature: 'battery', use: 'desk', size: 'compact', color: 'black', thb: 1590 },
  { id: 'S06', name: 'ลำโพงอัจฉริยะ ทรงวิทยุยุค 70', type: 'smart', style: 'retro', sound: 'vocal', price: 'mid', feature: 'assistant', use: 'room', size: 'compact', color: 'wood', thb: 2990 },
  { id: 'S07', name: 'ลำโพงวางชั้นไร้สาย สีขาวด้าน', type: 'bookshelf', style: 'minimal', sound: 'balanced', price: 'premium', feature: 'multiroom', use: 'room', size: 'medium', color: 'white', thb: 12900 },
  { id: 'S08', name: 'ลำโพงปาร์ตี้กันน้ำ มีล้อลาก', type: 'party', style: 'rugged', sound: 'bass', price: 'premium', feature: 'waterproof', use: 'outdoor', size: 'large', color: 'black', thb: 9900 },
  { id: 'S09', name: 'ลำโพงพกพามีไฟ เสียงรอบทิศ', type: 'portable', style: 'rgb', sound: 'surround', price: 'budget', feature: 'battery', use: 'party', size: 'compact', color: 'colorful', thb: 790 },
  { id: 'S10', name: 'ลำโพงอัจฉริยะ เสียง 360°', type: 'smart', style: 'minimal', sound: 'surround', price: 'upper', feature: 'multiroom', use: 'room', size: 'compact', color: 'black', thb: 4590 },
  { id: 'S11', name: 'ลำโพงตั้งโต๊ะ ตู้ไม้', type: 'bookshelf', style: 'retro', sound: 'bass', price: 'mid', feature: 'multiroom', use: 'desk', size: 'medium', color: 'wood', thb: 2290 },
  { id: 'S12', name: 'ลำโพงจิ๋ว ห้อยกระเป๋า', type: 'portable', style: 'rugged', sound: 'vocal', price: 'budget', feature: 'waterproof', use: 'outdoor', size: 'compact', color: 'black', thb: 590 },
  { id: 'S13', name: 'ลำโพงทาวเวอร์ เสียงรอบทิศ', type: 'party', style: 'minimal', sound: 'surround', price: 'mid', feature: 'battery', use: 'party', size: 'large', color: 'black', thb: 3490 },
  { id: 'S14', name: 'ลำโพงพกพา หุ้มหนัง มีหูหิ้ว', type: 'portable', style: 'retro', sound: 'balanced', price: 'upper', feature: 'battery', use: 'outdoor', size: 'medium', color: 'wood', thb: 4290 },
  { id: 'S15', name: 'ลำโพงเกมมิ่ง สั่งงานด้วยเสียง', type: 'smart', style: 'rgb', sound: 'bass', price: 'budget', feature: 'assistant', use: 'desk', size: 'compact', color: 'colorful', thb: 990 },
  { id: 'S16', name: 'ลำโพงคอมพิวเตอร์คู่ ไฟ RGB', type: 'bookshelf', style: 'rgb', sound: 'surround', price: 'budget', feature: 'multiroom', use: 'desk', size: 'medium', color: 'colorful', thb: 1290 },
  { id: 'S17', name: 'ลำโพงปาร์ตี้ ตู้ไม้ไมค์คาราโอเกะ', type: 'party', style: 'retro', sound: 'vocal', price: 'mid', feature: 'battery', use: 'party', size: 'large', color: 'wood', thb: 2890 },
  { id: 'S18', name: 'ลำโพงอัจฉริยะกันน้ำ ใช้ในครัว/ห้องน้ำ', type: 'smart', style: 'rugged', sound: 'vocal', price: 'mid', feature: 'waterproof', use: 'room', size: 'compact', color: 'black', thb: 1990 },
  { id: 'S19', name: 'ลำโพงพกพาพรีเมียม อะลูมิเนียม', type: 'portable', style: 'minimal', sound: 'vocal', price: 'premium', feature: 'waterproof', use: 'outdoor', size: 'compact', color: 'grey', thb: 8900 },
  { id: 'S20', name: 'ลำโพงวางชั้นสตูดิโอ ฟังละเอียด', type: 'bookshelf', style: 'minimal', sound: 'vocal', price: 'premium', feature: 'multiroom', use: 'desk', size: 'medium', color: 'black', thb: 15900 },
  { id: 'S21', name: 'ลำโพงพกพาเรโทร ปุ่มหมุน', type: 'portable', style: 'retro', sound: 'bass', price: 'mid', feature: 'battery', use: 'room', size: 'compact', color: 'wood', thb: 1890 },
  { id: 'S22', name: 'ลำโพงพกพาไฟวิบวับ กันน้ำ', type: 'portable', style: 'rgb', sound: 'bass', price: 'mid', feature: 'waterproof', use: 'outdoor', size: 'compact', color: 'colorful', thb: 1490 },
  { id: 'S23', name: 'ลำโพงลอยน้ำ ใช้ข้างสระ', type: 'portable', style: 'rugged', sound: 'surround', price: 'mid', feature: 'waterproof', use: 'party', size: 'compact', color: 'black', thb: 1790 },
  { id: 'S24', name: 'ลำโพงพกพา สั่งงานด้วยเสียง', type: 'portable', style: 'minimal', sound: 'vocal', price: 'upper', feature: 'assistant', use: 'desk', size: 'compact', color: 'black', thb: 3290 },
  { id: 'S25', name: 'ลำโพงอัจฉริยะมีจอสัมผัส', type: 'smart', style: 'minimal', sound: 'vocal', price: 'upper', feature: 'assistant', use: 'desk', size: 'medium', color: 'black', thb: 5490 },
  { id: 'S26', name: 'ลำโพงอัจฉริยะ ไฟ RGB', type: 'smart', style: 'rgb', sound: 'surround', price: 'mid', feature: 'multiroom', use: 'party', size: 'compact', color: 'colorful', thb: 2790 },
  { id: 'S27', name: 'ลำโพงอัจฉริยะตัวจิ๋ว', type: 'smart', style: 'minimal', sound: 'balanced', price: 'budget', feature: 'assistant', use: 'room', size: 'compact', color: 'black', thb: 890 },
  { id: 'S28', name: 'ลำโพงอัจฉริยะ ตู้ไม้เบสหนัก', type: 'smart', style: 'retro', sound: 'bass', price: 'premium', feature: 'multiroom', use: 'room', size: 'medium', color: 'wood', thb: 9490 },
  { id: 'S29', name: 'ลำโพงอัจฉริยะ ทนแดดทนฝน', type: 'smart', style: 'rugged', sound: 'balanced', price: 'upper', feature: 'battery', use: 'outdoor', size: 'compact', color: 'black', thb: 3990 },
  { id: 'S30', name: 'ลำโพงวางชั้น ไฟ RGB เบสแน่น', type: 'bookshelf', style: 'rgb', sound: 'bass', price: 'upper', feature: 'assistant', use: 'room', size: 'medium', color: 'colorful', thb: 4990 },
  { id: 'S31', name: 'ลำโพงวางชั้น บอดี้โลหะ', type: 'bookshelf', style: 'rugged', sound: 'balanced', price: 'mid', feature: 'battery', use: 'desk', size: 'medium', color: 'grey', thb: 2590 },
  { id: 'S32', name: 'ลำโพงตั้งโต๊ะเรโทร มีวิทยุ', type: 'bookshelf', style: 'retro', sound: 'balanced', price: 'budget', feature: 'battery', use: 'desk', size: 'medium', color: 'wood', thb: 990 },
  { id: 'S33', name: 'ลำโพงวางชั้นพรีเมียม เสียงรอบทิศ', type: 'bookshelf', style: 'minimal', sound: 'surround', price: 'premium', feature: 'assistant', use: 'room', size: 'medium', color: 'black', thb: 18900 },
  { id: 'S34', name: 'ลำโพงวางชั้นงบน้อย เสียงร้องชัด', type: 'bookshelf', style: 'rugged', sound: 'vocal', price: 'budget', feature: 'waterproof', use: 'room', size: 'medium', color: 'black', thb: 790 },
  { id: 'S35', name: 'ลำโพงปาร์ตี้ทรงสูง ไฟ RGB', type: 'party', style: 'rgb', sound: 'bass', price: 'mid', feature: 'battery', use: 'party', size: 'large', color: 'colorful', thb: 2990 },
  { id: 'S36', name: 'ลำโพงปาร์ตี้ลุยแคมป์ กันน้ำ', type: 'party', style: 'rugged', sound: 'surround', price: 'upper', feature: 'waterproof', use: 'outdoor', size: 'large', color: 'black', thb: 5990 },
  { id: 'S37', name: 'ลำโพงปาร์ตี้งบประหยัด มีไมค์', type: 'party', style: 'minimal', sound: 'vocal', price: 'budget', feature: 'battery', use: 'party', size: 'large', color: 'black', thb: 990 },
  { id: 'S38', name: 'ลำโพงปาร์ตี้พรีเมียม สั่งด้วยเสียง', type: 'party', style: 'minimal', sound: 'balanced', price: 'premium', feature: 'assistant', use: 'party', size: 'large', color: 'black', thb: 14900 },
  { id: 'S39', name: 'ลำโพงปาร์ตี้เรโทร ทรงกระเป๋าเดินทาง', type: 'party', style: 'retro', sound: 'balanced', price: 'upper', feature: 'multiroom', use: 'outdoor', size: 'large', color: 'wood', thb: 4590 },
  { id: 'S40', name: 'ลำโพงตั้งพื้น เสียงรอบทิศ ไฟ RGB', type: 'party', style: 'rgb', sound: 'surround', price: 'premium', feature: 'multiroom', use: 'room', size: 'large', color: 'colorful', thb: 10900 },
  { id: 'S41', name: 'ซาวด์บาร์ทรงบาง', type: 'soundbar', style: 'minimal', sound: 'surround', price: 'upper', feature: 'multiroom', use: 'room', size: 'medium', color: 'black', thb: 4990 },
  { id: 'S42', name: 'ซาวด์บาร์พร้อมซับวูฟเฟอร์', type: 'soundbar', style: 'minimal', sound: 'bass', price: 'premium', feature: 'multiroom', use: 'room', size: 'large', color: 'black', thb: 12900 },
  { id: 'S43', name: 'ซาวด์บาร์จิ๋ว วางใต้จอ', type: 'soundbar', style: 'minimal', sound: 'vocal', price: 'budget', feature: 'multiroom', use: 'desk', size: 'compact', color: 'white', thb: 990 },
  { id: 'S44', name: 'ซาวด์บาร์หุ้มผ้า สั่งด้วยเสียง', type: 'soundbar', style: 'minimal', sound: 'balanced', price: 'upper', feature: 'assistant', use: 'room', size: 'medium', color: 'grey', thb: 6490 },
  { id: 'S45', name: 'ซาวด์บาร์เกมมิ่ง ไฟ RGB', type: 'soundbar', style: 'rgb', sound: 'bass', price: 'mid', feature: 'assistant', use: 'desk', size: 'compact', color: 'colorful', thb: 2490 },
  { id: 'S46', name: 'ซาวด์บาร์ตู้ไม้วอลนัท', type: 'soundbar', style: 'retro', sound: 'vocal', price: 'upper', feature: 'multiroom', use: 'room', size: 'medium', color: 'wood', thb: 5590 },
  { id: 'S47', name: 'ซาวด์บาร์โฮมเธียเตอร์ เสียงรอบทิศ', type: 'soundbar', style: 'minimal', sound: 'surround', price: 'premium', feature: 'assistant', use: 'room', size: 'large', color: 'black', thb: 18900 },
  { id: 'S48', name: 'ซาวด์บาร์แบตในตัว พกออกนอกบ้าน', type: 'soundbar', style: 'rugged', sound: 'balanced', price: 'mid', feature: 'battery', use: 'outdoor', size: 'medium', color: 'grey', thb: 2890 },
  { id: 'S49', name: 'ซาวด์บาร์สีพาสเทล', type: 'soundbar', style: 'minimal', sound: 'balanced', price: 'mid', feature: 'multiroom', use: 'room', size: 'compact', color: 'pastel', thb: 1990 },
  { id: 'S50', name: 'ซาวด์บาร์คาราโอเกะ มีไมค์', type: 'soundbar', style: 'rgb', sound: 'vocal', price: 'upper', feature: 'battery', use: 'party', size: 'large', color: 'colorful', thb: 4290 },
  { id: 'S51', name: 'ลำโพงคอมคู่ ไร้สาย สีขาว', type: 'desktop', style: 'minimal', sound: 'balanced', price: 'budget', feature: 'battery', use: 'desk', size: 'compact', color: 'white', thb: 690 },
  { id: 'S52', name: 'ลำโพงมอนิเตอร์สตูดิโอ', type: 'desktop', style: 'minimal', sound: 'vocal', price: 'premium', feature: 'multiroom', use: 'desk', size: 'medium', color: 'black', thb: 9900 },
  { id: 'S53', name: 'ลำโพงคอม ไฟ RGB เบสแน่น', type: 'desktop', style: 'rgb', sound: 'bass', price: 'mid', feature: 'multiroom', use: 'desk', size: 'medium', color: 'colorful', thb: 1890 },
  { id: 'S54', name: 'ลำโพงตั้งโต๊ะเรโทร ปุ่มหมุนไม้', type: 'desktop', style: 'retro', sound: 'balanced', price: 'mid', feature: 'battery', use: 'desk', size: 'compact', color: 'wood', thb: 2490 },
  { id: 'S55', name: 'ลำโพงคอมพร้อมซับ 2.1', type: 'desktop', style: 'minimal', sound: 'bass', price: 'upper', feature: 'multiroom', use: 'desk', size: 'large', color: 'black', thb: 3490 },
  { id: 'S56', name: 'ลำโพงตั้งโต๊ะมีจอเล็ก สั่งด้วยเสียง', type: 'desktop', style: 'minimal', sound: 'vocal', price: 'upper', feature: 'assistant', use: 'desk', size: 'compact', color: 'white', thb: 3990 },
  { id: 'S57', name: 'ลำโพงตั้งโต๊ะทรงกลม สีพาสเทล', type: 'desktop', style: 'minimal', sound: 'balanced', price: 'budget', feature: 'battery', use: 'room', size: 'compact', color: 'pastel', thb: 890 },
  { id: 'S58', name: 'ลำโพงคอมบอดี้อะลูมิเนียม', type: 'desktop', style: 'rugged', sound: 'surround', price: 'upper', feature: 'multiroom', use: 'desk', size: 'medium', color: 'grey', thb: 4590 },
  { id: 'S59', name: 'ลำโพงตั้งโต๊ะเกมมิ่ง เสียงรอบทิศ', type: 'desktop', style: 'rgb', sound: 'surround', price: 'mid', feature: 'assistant', use: 'desk', size: 'medium', color: 'colorful', thb: 2690 },
  { id: 'S60', name: 'ลำโพงตั้งโต๊ะกันน้ำ ใช้ในครัว', type: 'desktop', style: 'rugged', sound: 'vocal', price: 'budget', feature: 'waterproof', use: 'room', size: 'compact', color: 'white', thb: 790 },
]

export const TH = {
  type: { portable: 'พกพา', smart: 'อัจฉริยะ', bookshelf: 'วางชั้น', party: 'ปาร์ตี้', soundbar: 'ซาวด์บาร์', desktop: 'ตั้งโต๊ะ/คอม' },
  style: { minimal: 'มินิมอล', retro: 'เรโทร', rugged: 'สายลุย', rgb: 'ไฟ RGB' },
  sound: { bass: 'เบสหนัก', balanced: 'เสียงสมดุล', vocal: 'เสียงร้องชัด', surround: 'รอบทิศ 360°' },
  price: { budget: 'ไม่เกิน 1,000 บาท', mid: '1,000–3,000 บาท', upper: '3,000–8,000 บาท', premium: 'มากกว่า 8,000 บาท' },
  feature: { waterproof: 'กันน้ำ', battery: 'แบตอึด', assistant: 'สั่งด้วยเสียง', multiroom: 'ต่อหลายตัวได้' },
  use: { room: 'ห้องนอน/ห้องนั่งเล่น', outdoor: 'นอกบ้าน เที่ยว', party: 'ปาร์ตี้ สังสรรค์', desk: 'โต๊ะทำงาน' },
} as const
export const TH_SIZE = { compact: 'ขนาดเล็ก', medium: 'ขนาดกลาง', large: 'ขนาดใหญ่' } as const
export const TH_COLOR = { black: 'สีดำ', white: 'สีขาว', grey: 'สีเทา', wood: 'ลายไม้', colorful: 'หลากสี', pastel: 'สีพาสเทล' } as const
const COLOR_TONE: Record<Speaker['color'], string> = { black: '#3a3a44', white: '#b9bfc6', grey: '#7d8794', wood: '#8a5a2b', colorful: '#e0337a', pastel: '#e8a0b4' }

const STYLE_TONE: Record<Speaker['style'], string> = { minimal: '#7d8794', retro: '#8a5a2b', rugged: '#4f7a3a', rgb: '#e0337a' }
const TYPE_ICON: Record<Speaker['type'], string> = { portable: 'spk_portable', smart: 'spk_smart', bookshelf: 'spk_bookshelf', party: 'spk_party', soundbar: 'spk_soundbar', desktop: 'spk_desktop' }
const FIELD_KEY: Record<SpeakerField, keyof typeof TH> = {
  speaker_type: 'type', speaker_style: 'style', speaker_sound: 'sound', speaker_price: 'price', speaker_feature: 'feature', speaker_use: 'use',
}

/** English one-line description used in the fine-tuning export. */
export function speakerText(s: Speaker): string {
  return `${s.type} speaker, ${s.size}, ${s.color}, ${s.style} design, ${s.sound} sound, ${s.feature}, for ${s.use}, ${s.thb} THB (${s.price})`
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
  kind: 'mixed' | 'taste' | 'speaker' | 'check'
  activity: ActivityId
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
    detail: `${TH.sound[s.sound]} · ${TH.feature[s.feature]} · ${TH_SIZE[s.size]} · ${s.thb.toLocaleString('th-TH')} บาท`,
    icon: TYPE_ICON[s.type],
    tone: COLOR_TONE[s.color] ?? STYLE_TONE[s.style],
    isSpeaker: true,
    value: key ? s[key] : undefined,
  }
}

const shuffle = <T,>(a: T[]): T[] => {
  const r = [...a]
  for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]] }
  return r
}

export const PER_STEP = 6
const FIELDS: SpeakerField[] = ['speaker_type', 'speaker_style', 'speaker_sound', 'speaker_use', 'speaker_price', 'speaker_feature']

/**
 * Speakers for one person with no model shown twice: 6 speaker steps × 6 speakers (one for every value of
 * that step's field, the rest random) + 2 mixed steps × 1 speaker = 38 different models out of 60.
 * Random with retries; returns null in the rare case it can't fill every step.
 */
function drawSpeakers(): { byField: Record<SpeakerField, Speaker[]>; mixed: Speaker[] } | null {
  const used = new Set<string>()
  const byField = {} as Record<SpeakerField, Speaker[]>
  for (const field of shuffle(FIELDS)) {
    const key = FIELD_KEY[field] as keyof Speaker
    const picked: Speaker[] = []
    const values = Object.keys(TH[FIELD_KEY[field]])
      .map(v => ({ v, pool: SPEAKERS.filter(s => s[key] === v && !used.has(s.id)) }))
      .sort((a, b) => a.pool.length - b.pool.length)
    for (const { v } of values) {
      const pool = shuffle(SPEAKERS.filter(s => s[key] === v && !used.has(s.id)))
      if (!pool.length) return null
      used.add(pool[0].id); picked.push(pool[0])
    }
    while (picked.length < PER_STEP) {
      const pool = shuffle(SPEAKERS.filter(s => !used.has(s.id)))
      if (!pool.length) return null
      used.add(pool[0].id); picked.push(pool[0])
    }
    byField[field] = shuffle(picked)
  }
  const fresh = shuffle(SPEAKERS.filter(s => !used.has(s.id)))
  if (fresh.length < 2) return null
  return { byField, mixed: [fresh[0], fresh[1]] }
}

const N = (id: string, name: string, detail: string, icon: string, tone: string, value?: string): Option =>
  ({ id, name, detail, icon, tone, isSpeaker: false, value: value ?? id })
const C = (id: string, name: string, tone: string): Option => N(id, name, '', 'swatch', tone)

export const NONE_LABEL = 'ไม่ถูกใจสักอัน'

export interface Activity { id: ActivityId; title: string; scene: string; icon: string; tone: string }

export const ACTIVITIES: Activity[] = [
  { id: 'home', title: 'แต่งบ้านหลังใหม่', scene: 'คุณเพิ่งย้ายเข้าบ้านใหม่ มาแต่งให้เป็นแบบของคุณกัน', icon: 'home', tone: '#4f8a7a' },
  { id: 'trip', title: 'ทริปสุดสัปดาห์', scene: 'วันหยุดยาวมาแล้ว เตรียมตัวออกเดินทางกัน', icon: 'place_tent', tone: '#e0582f' },
  { id: 'desk', title: 'จัดมุมทำงาน', scene: 'จัดมุมทำงานหรืออ่านหนังสือให้เข้ากับตัวคุณ', icon: 'place_desk', tone: '#3f7cac' },
  { id: 'party', title: 'ปาร์ตี้ที่บ้าน', scene: 'คืนนี้มีปาร์ตี้เล็ก ๆ ที่บ้านเพื่อน', icon: 'place_party', tone: '#c46b8a' },
]

/** One screen of the journey: an activity intro, a page of 4 personality items, or one pick step. */
export type Screen =
  | { type: 'intro'; activity: ActivityId }
  | { type: 'items'; activity: ActivityId; items: string[] }
  | { type: 'pick'; activity: ActivityId; round: string }

/** Order of screens: activities alternate pick steps with pages of personality items. */
export const SCREENS: Screen[] = [
  { type: 'intro', activity: 'home' },
  { type: 'pick', activity: 'home', round: 'home_wall' },
  { type: 'items', activity: 'home', items: ['h1', 'h3', 'h5', 'h7'] },
  { type: 'pick', activity: 'home', round: 'home_spk_style' },
  { type: 'pick', activity: 'home', round: 'home_decor' },
  { type: 'items', activity: 'home', items: ['h2', 'h4', 'h6', 'h8'] },
  { type: 'pick', activity: 'home', round: 'home_spk_sound' },
  { type: 'intro', activity: 'trip' },
  { type: 'pick', activity: 'trip', round: 'trip_shoes' },
  { type: 'items', activity: 'trip', items: ['t1', 't3', 't5', 't7'] },
  { type: 'pick', activity: 'trip', round: 'trip_bag' },
  { type: 'pick', activity: 'trip', round: 'trip_check' },
  { type: 'pick', activity: 'trip', round: 'trip_gear' },
  { type: 'items', activity: 'trip', items: ['t2', 't4', 't6', 't8'] },
  { type: 'pick', activity: 'trip', round: 'trip_spk_feature' },
  { type: 'intro', activity: 'desk' },
  { type: 'pick', activity: 'desk', round: 'desk_light' },
  { type: 'items', activity: 'desk', items: ['d1', 'd3', 'd5', 'd7'] },
  { type: 'pick', activity: 'desk', round: 'desk_spk_type' },
  { type: 'pick', activity: 'desk', round: 'desk_item' },
  { type: 'items', activity: 'desk', items: ['d2', 'd4', 'd6', 'd8'] },
  { type: 'pick', activity: 'desk', round: 'desk_spk_price' },
  { type: 'intro', activity: 'party' },
  { type: 'pick', activity: 'party', round: 'party_food' },
  { type: 'items', activity: 'party', items: ['p1', 'p3', 'p5', 'p7'] },
  { type: 'pick', activity: 'party', round: 'party_light' },
  { type: 'items', activity: 'party', items: ['p2', 'p4', 'p6', 'p8'] },
  { type: 'pick', activity: 'party', round: 'party_spk_use' },
]

/** Pick steps for one person: speakers are drawn at random from the catalog and no model is shown twice. */
export function buildRounds(): Round[] {
  let d = drawSpeakers()
  for (let t = 0; !d && t < 500; t++) d = drawSpeakers()
  if (!d) throw new Error('could not draw speakers')
  const sp = (field: SpeakerField) => d!.byField[field].map(s => speakerOption(s, field))
  const R = (id: string, activity: ActivityId, kind: Round['kind'], prompt: string, hint: string, options: Option[], field?: SpeakerField): Round =>
    // every round's options are shuffled per person, so no option (e.g. the speaker in a mixed round) always sits in the same slot
    ({ id, activity, kind, prompt, hint, options: shuffle(options), field, noneLabel: kind === 'check' ? undefined : NONE_LABEL })
  return [
    R('home_wall', 'home', 'taste', 'เลือกสีผนังห้องนั่งเล่น', 'สีไหนที่อยู่แล้วสบายใจที่สุด', [
      C('wall_white', 'ขาวนวล', '#f3ecdc'), C('wall_grey', 'เทาหมอก', '#a9b0b7'), C('wall_beige', 'เบจไม้', '#d8b98f'), C('wall_sage', 'เขียวเซจ', '#9cb39a'),
      C('wall_sky', 'ฟ้าพาสเทล', '#a9cfe8'), C('wall_navy', 'กรมท่า', '#2c3e70'), C('wall_terracotta', 'ส้มอิฐ', '#c4683f'), C('wall_peach', 'ชมพูพีช', '#f2b8a2')]),
    R('home_spk_style', 'home', 'speaker', 'ลำโพงตัวไหนเข้ากับห้องนั่งเล่นของคุณ', 'ดูที่ดีไซน์เป็นหลัก', sp('speaker_style'), 'speaker_style'),
    R('home_decor', 'home', 'mixed', 'ของแต่งห้องชิ้นต่อไปที่อยากได้', 'เลือกได้ชิ้นเดียว', [
      N('decor_plant', 'ต้นไม้ใบใหญ่', 'มุมห้องดูมีชีวิต', 'plant', '#4f7a3a'), N('decor_floorlamp', 'โคมไฟตั้งพื้น', 'แสงอุ่นตอนกลางคืน', 'lamp', '#ffc845'),
      N('decor_rug', 'พรมลายกราฟิก', 'นุ่มเท้า เพิ่มสีสัน', 'rug', '#c46b8a'), N('decor_art', 'ภาพติดผนัง', 'งานศิลปะชิ้นโปรด', 'frame', '#6a4c93'),
      N('decor_candle', 'เทียนหอม', 'กลิ่นผ่อนคลาย', 'candle', '#f08a24'), speakerOption(d.mixed[0])]),
    R('home_spk_sound', 'home', 'speaker', 'คืนวันศุกร์อยู่บ้าน อยากเปิดเพลงด้วยตัวไหน', 'ดูที่แนวเสียงเป็นหลัก', sp('speaker_sound'), 'speaker_sound'),
    R('trip_shoes', 'trip', 'taste', 'รองเท้าคู่ที่จะใส่ไปทริปนี้', 'เลือกจากสไตล์ที่ชอบ', [
      N('shoe_white', 'ผ้าใบสีขาว', 'เรียบ ใส่ได้กับทุกชุด', 'shoe', '#c9ced4'), N('shoe_sandal', 'รองเท้าแตะรัดส้น', 'สบาย ลุยน้ำได้', 'shoe', '#d8b98f'),
      N('shoe_trail', 'รองเท้าเดินป่า', 'ดอกยางลึก ลุยได้', 'shoe', '#4f7a3a'), N('shoe_neon', 'สนีกเกอร์สีจัด', 'โดดเด่น ไม่ซ้ำใคร', 'shoe', '#e0337a'),
      N('shoe_leather', 'หนังลำลอง', 'ดูดี เข้าร้านอาหารได้', 'shoe', '#8a5a2b'), N('shoe_slipon', 'สลิปออน', 'ถอดง่าย ใส่ง่าย', 'shoe', '#2c3e70'),
      N('shoe_running', 'รองเท้าวิ่ง', 'เบา เดินได้ทั้งวัน', 'shoe', '#2fbf9b'), N('shoe_boots', 'บูทหุ้มข้อสั้น', 'ลุคเท่ ทนทาน', 'shoe', '#5b4636')]),
    R('trip_bag', 'trip', 'taste', 'กระเป๋าใบไหนที่จะหยิบไป', 'ใบเดียวพอ', [
      N('bag_hiking', 'เป้เดินป่า', 'จุเยอะ มีช่องเยอะ', 'bag', '#4f7a3a'), N('bag_tote', 'กระเป๋าผ้า', 'เบา พับเก็บได้', 'bag', '#d8b98f'),
      N('bag_sling', 'กระเป๋าคาดอก', 'คล่องตัว ของจำเป็นพอ', 'bag', '#2c3e70'), N('bag_minimal', 'เป้มินิมอล', 'ทรงเรียบ สีเดียว', 'bag', '#a9b0b7'),
      N('bag_roller', 'กระเป๋าเดินทางล้อลาก', 'ใส่ได้ครบทุกอย่าง', 'bag', '#e0582f'), N('bag_leather', 'กระเป๋าหนังวินเทจ', 'คลาสสิก ใช้ได้นาน', 'bag', '#8a5a2b')]),
    { id: 'trip_check', activity: 'trip', kind: 'check', prompt: 'ข้อนี้เช็กว่าคุณยังอ่านอยู่ ช่วยกดเลือก “ขวดน้ำ” นะ', hint: 'ข้อนี้มีคำตอบเดียว', expect: 'chk_bottle', options: shuffle([
      N('chk_bottle', 'ขวดน้ำ', 'เติมได้ทั้งทริป', 'bottle', '#3f9ad8'), N('chk_hat', 'หมวก', 'กันแดด', 'hat', '#d8b98f'),
      N('chk_camera', 'กล้องถ่ายรูป', 'พกง่าย ถ่ายสวย', 'camera', '#6a4c93'), N('chk_book', 'หนังสือ', 'อ่านระหว่างทาง', 'book', '#8a5a2b'),
      N('chk_powerbank', 'แบตสำรอง', 'ชาร์จเร็ว', 'powerbank', '#2fbf9b'), N('chk_glasses', 'แว่นกันแดด', 'ทรงกลม', 'glasses', '#1b1530')]) },
    R('trip_gear', 'trip', 'mixed', 'ของที่อยากหยิบใส่กระเป๋าเพิ่มอีก 1 ชิ้น', 'เลือกได้ชิ้นเดียว', [
      N('gear_lantern', 'ตะเกียงแคมป์ปิ้ง', 'ชาร์จได้ แสงอุ่น', 'lantern', '#ffc845'), N('gear_ereader', 'เครื่องอ่านอีบุ๊ก', 'พกหนังสือได้เป็นร้อยเล่ม', 'book', '#6a4c93'),
      N('gear_camera', 'กล้องฟิล์ม', 'เก็บภาพแบบวินเทจ', 'camera', '#8a5a2b'), N('gear_hammock', 'เปลญวนพกพา', 'นอนเล่นใต้ต้นไม้', 'rug', '#2fbf9b'),
      N('gear_cards', 'เกมการ์ด', 'เล่นกับเพื่อนตอนค่ำ', 'cards', '#d9443c'), speakerOption(d.mixed[1])]),
    R('trip_spk_feature', 'trip', 'speaker', 'ลำโพงที่จะพกไปทริป ต้องมีอะไร', 'ดูที่ฟีเจอร์เด่นของแต่ละตัว', sp('speaker_feature'), 'speaker_feature'),
    R('desk_light', 'desk', 'taste', 'แสงไฟแบบไหนที่ทำงานได้ดีที่สุด', 'นึกถึงมุมที่นั่งนาน ๆ', [
      N('light_daylight', 'ไฟขาวสว่าง', 'ชัด ตื่นตัว', 'bulb', '#e8eef5'), N('light_warm', 'ไฟส้มอุ่น', 'สบายตา ผ่อนคลาย', 'bulb', '#ffb347'),
      N('light_rgb', 'ไฟ RGB เปลี่ยนสี', 'ปรับตามอารมณ์', 'bulb', '#e0337a'), N('light_window', 'แสงธรรมชาติริมหน้าต่าง', 'เห็นวิวข้างนอก', 'window', '#a9cfe8'),
      N('light_reading', 'โคมไฟอ่านหนังสือ', 'ส่องเฉพาะจุด', 'lamp', '#4f8a7a'), N('light_strip', 'ไฟเส้นหลังจอ', 'ลดแสงจ้า ดูเท่', 'bulb', '#6a4c93')]),
    R('desk_spk_type', 'desk', 'speaker', 'ลำโพงข้างโต๊ะทำงาน แบบไหนดี', 'คิดถึงการใช้งานจริงของคุณ', sp('speaker_type'), 'speaker_type'),
    R('desk_item', 'desk', 'taste', 'ของบนโต๊ะที่ขาดไม่ได้', 'เลือกได้ชิ้นเดียว', [
      N('item_mug', 'แก้วกาแฟใบโปรด', 'เติมพลังระหว่างวัน', 'mug', '#8a5a2b'), N('item_cactus', 'ต้นไม้จิ๋ว', 'สีเขียวบนโต๊ะ', 'plant', '#4f7a3a'),
      N('item_planner', 'สมุดแพลนเนอร์', 'จดทุกอย่างให้เป็นระบบ', 'book', '#2c3e70'), N('item_keyboard', 'คีย์บอร์ดแมคคานิคอล', 'พิมพ์มันมือ', 'keyboard', '#4b2a8a'),
      N('item_figure', 'ฟิกเกอร์ตัวโปรด', 'ของสะสมที่ชอบ', 'figure', '#f08a24'), N('item_clock', 'นาฬิกาตั้งโต๊ะ', 'ดูเวลาได้ตลอด', 'clock', '#a9b0b7')]),
    R('desk_spk_price', 'desk', 'speaker', 'ถ้าจ่ายเงินเอง จะซื้อตัวไหนไว้ที่โต๊ะ', 'ราคาที่คุณจ่ายได้สบายใจ', sp('speaker_price'), 'speaker_price'),
    R('party_food', 'party', 'taste', 'เมนูที่อยากให้มีในปาร์ตี้', 'เลือกเมนูเดียว', [
      N('food_mookata', 'หมูกระทะ', 'ปิ้งไปคุยไป', 'food', '#d9443c'), N('food_pizza', 'พิซซ่า', 'แชร์กันง่าย', 'food', '#f2a516'),
      N('food_shabu', 'ชาบู', 'อุ่น ๆ นั่งกินนาน ๆ', 'food', '#e0582f'), N('food_somtam', 'ส้มตำ ไก่ย่าง', 'แซ่บ ๆ', 'food', '#4f7a3a'),
      N('food_snacks', 'ขนมกับเครื่องดื่ม', 'เดินหยิบได้ทั้งคืน', 'food', '#c46b8a'), N('food_fruit', 'ผลไม้กับสลัด', 'สดชื่น เบา ๆ', 'food', '#2fbf9b')]),
    R('party_light', 'party', 'taste', 'บรรยากาศไฟแบบไหน', 'เลือกแบบที่อยากให้เป็น', [
      N('plight_string', 'ไฟสตริงสีอุ่น', 'ดูอบอุ่น ถ่ายรูปสวย', 'bulb', '#ffc845'), N('plight_disco', 'ไฟดิสโก้หมุน', 'สนุก มันส์', 'bulb', '#e0337a'),
      N('plight_candle', 'เทียนรอบโต๊ะ', 'เงียบ ๆ คุยกันลึก', 'candle', '#f08a24'), N('plight_neon', 'ไฟนีออน', 'สีจัด เท่', 'bulb', '#6a4c93'),
      N('plight_bright', 'เปิดไฟสว่างปกติ', 'เห็นหน้ากันชัด ๆ', 'bulb', '#e8eef5'), N('plight_outdoor', 'ไฟสนามในสวน', 'นั่งกันกลางแจ้ง', 'lantern', '#4f7a3a')]),
    R('party_spk_use', 'party', 'speaker', 'หลังปาร์ตี้นี้ ถ้าซื้อลำโพงสักตัว อยากได้ตัวไหน', 'ดูที่ป้าย "เหมาะกับ"', sp('speaker_use'), 'speaker_use'),
  ]
}

export const ROUND_IDS = SCREENS.filter((s): s is Extract<Screen, { type: 'pick' }> => s.type === 'pick').map(s => s.round)
export const SPEAKER_BY_ID = Object.fromEntries(SPEAKERS.map(s => [s.id, s]))
export const AGE_RANGES = ['18–22', '23–29', '30–39', '40 ขึ้นไป']
