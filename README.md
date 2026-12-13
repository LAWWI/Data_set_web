# Verdict · MBTI x Product preference dataset web

Fun 16-type personality quiz that also collects which products (with speakers mixed in) each type prefers.
Built for the Verdict senior project (CE69-30). React 19 + TypeScript + Tailwind CSS v4 + Vite, data in Supabase.


## เริ่มใช้งาน (ภาษาไทย)
1. ติดตั้งและรันบนเครื่อง
   ```bash
   npm install
   cp .env.example .env.local   # URL และ publishable key ของโปรเจกต์ Supabase verdict-dataset (เป็นค่าสาธารณะ)
   npm run dev                  # เปิดเว็บที่ http://localhost:5173
   npm test                     # รันเทสต์
   npm run build                # สร้างไฟล์เว็บไว้ใน dist/
   ```
2. ตั้งรหัสผู้ดูแลครั้งแรก: เปิด SQL editor ของโปรเจกต์ **verdict-dataset** ใน Supabase แล้วรัน
   `select public.mbti_dataset_set_admin_key('รหัสยาวๆ-ของคุณ');`
   จากนั้นเปิด `/#admin` บนเว็บแล้วใส่รหัสนี้ (ระบบเก็บแค่ค่า hash ไม่เก็บรหัสจริง)
3. ใส่ช่องทางติดต่อผู้ทำวิจัยใน `src/config.ts` (ค่า `CONTACT`) ก่อนเปิดให้คนทั่วไปทำ
4. โครงสร้างฐานข้อมูลทั้งชุดอยู่ที่ `supabase/schema_full.sql` (หรือ `supabase/migrations/` ตามลำดับ)
5. ขึ้นเว็บด้วย Vercel (ทำครั้งเดียว): เข้า Vercel → Add New Project → Import repo `Data_set_web` จาก GitHub →
   Framework: Vite, Build command `npm run build`, Output `dist` → ใส่ Environment Variables 2 ตัวจาก `.env.example`
   (`VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`) → Deploy
   หลังจากนั้นทุก PR จะได้ลิงก์ preview และทุกครั้งที่ merge เข้า main เว็บจริงจะอัปเดตเอง

### รอบการปรับเว็บ (CI/CD)
ได้ฟีดแบ็กมา → แก้บน branch ใหม่ → เปิด Pull Request → GitHub Actions รันเทสต์และ build ให้อัตโนมัติ
(ดูผลได้ที่แท็บ Actions หรือในหน้า PR ตาราง "Test results" จะบอกว่าเทสต์ไหนผ่าน) → ถ้าเขียวทั้งหมดค่อย merge → Vercel ขึ้นเว็บใหม่ให้
ถ้ามีเทสต์ไหนไม่ผ่าน PR จะขึ้นกากบาทแดง ห้าม merge จนกว่าจะแก้

ห้าม commit รหัสผู้ดูแล, service-role key หรือรหัสผ่านใดๆ ลงใน repo นี้ ค่า URL และ publishable key ของ Supabase ใส่ได้เพราะเป็นค่าสาธารณะ

## Flow (app 2.0.0)
1. Consent screen (Thai, PDPA): what is collected and why; 18+ and consent boxes. Nothing is saved before the end.
2. Four activities, each told as a small story: **แต่งบ้านหลังใหม่**, **ทริปสุดสัปดาห์**, **จัดมุมทำงาน**, **ปาร์ตี้ที่บ้าน**.
   Each activity has 8 personality items (2 pages of 4) and 4 picks.
   - Personality: 32 items, 8 per dichotomy, each a 5-point scale between two opposite behaviours that fit the activity
     (`src/data/questions.ts`). Half the items put E/S/T/J on the left, half on the right. Not an official MBTI® test.
   - Picks: 16 rounds with 6–8 options (`src/data/products.ts`). Everyday choices (wall colour, shoe styles, bags, desk light,
     party food and lights) sit next to 6 speaker rounds and 2 mixed rounds where one speaker is among 5 other items.
     Every round's option order is shuffled per person. One attention check (pick "ขวดน้ำ") is inside the trip activity.
   - Picks are **not** used to score the type, so the type and the speaker choices stay independent for training.
3. Optional age range → one row saved to `public.mbti_dataset_responses` → result page (type + style picks + "your speaker").

No name, email or phone is collected. `respondent_id` is a random id kept in the visitor's browser.

## Run it
```bash
npm install
cp .env.example .env.local   # Supabase URL + publishable key (public values)
npm run dev                  # http://localhost:5173
npm run build                # static site in dist/ (deploy to Vercel, Netlify, GitHub Pages...)
```

## Database
The dataset lives in its own Supabase project **verdict-dataset** (ref `adpdbcfclyutseigjpzk`, Singapore, free plan), separate from the main
Verdict system database. Run the migrations below in order on that project (already applied).
`supabase/migrations/001_mbti_dataset.sql` creates the table, RLS (visitors can only INSERT, nobody can read through the API),
an admin export function and a public count function. It is separate from Verdict's existing tables.
`002_speaker_like_labels.sql` adds `speaker_labels` (jsonb) and `catalog_version`.
`003_quality_flags.sql` adds `attention_passed`, `median_pick_ms`, `fast_rounds`, `none_rounds`, `quality_flags`, `quality_ok`.

## Data quality
- Every round that shows speakers has a "none of these" button. Picking it labels every speaker in that round No (`basis = none_of_these`).
- No speaker model is shown twice to the same person (38 different models out of 60 in catalog `spk-v3`: 10 each of portable,
  smart, bookshelf, party, soundbar and desktop speakers, with price, size and colour variety).
- One attention-check round (`trip_check`) asks the person to pick the water bottle; `attention_passed` records the result.
- Time per round and per item page is kept (`ms`). Flags: `failed_attention`, `too_fast` (median pick under 1.5 s, 4+ picks
  under 1 s, whole visit under 120 s, or median item page under 4 s), `same_position` (same spot every round), `all_none`,
  `straight_line` (all personality answers the same). `quality_ok` is true only with no flag. Nothing is dropped.
- Rows saved by app 1.0.0 (catalog `spk-v2`) stay in the table; the exports read both versions.
- Each label carries `basis`: picked / not_picked / none_of_these / other_item (a non-speaker was picked in a mixed round, the weakest No).

## Like / Not Like labels (implicit)
Nobody is asked "do you like this?". In every round that shows speakers (at least 2 per round), the speaker the person
picks is labelled **Yes** and every other speaker shown in that round is **No**. Labels are saved per item in
`speaker_labels` as `{round, kind, item, label, basis, ms}`. Each person gives 38 speaker labels, up to 6 Yes.
Notes: in mixed rounds a person may pick a non-speaker item, which makes the speaker No (`basis = other_item`).
In the TALLRec JSONL, the liked/not-liked history for a target speaker comes only from the person's **other** rounds,
so the answer for the target can't be read from the other speakers shown next to it.

## See and export the data
1. Set the admin password once in the SQL editor of the **verdict-dataset** project:
   ```sql
   select public.mbti_dataset_set_admin_key('choose-a-long-password');
   ```
2. Open `/#admin` on the site, enter the password.
3. Buttons: **CSV (1 row per person)** with type, % per pole, `item_h1`..`item_p8` (1–5), older `v1_q*` answers, speaker columns, pick per round, age, device, duration;
   **CSV picks (1 row per round)** for model training (round, picked, position shown, time to pick);
   **JSONL TALLRec (Yes/No)** one line per labelled speaker with `instruction`, `input` (MBTI, liked and not-liked speakers
   from the same person, target speaker) and `output` `Yes.`/`No.`; **CSV Like/Not Like** one row per labelled speaker. All exports carry the quality columns.
   **JSONL clean set** keeps only `quality_ok` responses and drops `other_item` labels.

Or export straight from Supabase → Table editor → `mbti_dataset_responses` → Export CSV.

## Quality dashboard (admin page)
The admin page shows charts computed live from the loaded rows (`src/lib/stats.ts`, `src/components/Analytics.tsx`):
respondents, % passing the quality rules and the attention check, each flag, kept vs filtered, Yes/No ratio overall and in the clean set,
where labels come from, time per round, which card position was picked (should be near 25% each), MBTI spread, how often each speaker
was shown and liked, device and age. With no rows it shows an empty state. "Copy summary" gives plain text for the report.

## Edit before sharing
`src/config.ts`: put a contact in `CONTACT` so people can ask to delete their answer (shown on the consent page).
Questions: `src/data/questions.ts`. Products: `src/data/products.ts`. Type texts: `src/data/types.ts`.

## Tests and CI
`npm test` runs every test (jsdom): the whole participant flow (consent → 4 activities → saved row), the admin page and its exports
(including the JSONL leak check), quality flags and scoring (3000 random draws), the dashboard stats, and rows from the older version.
`npm run test:demo` runs the demo-mode flow.

`.github/workflows/ci.yml` runs on every pull request to `main` and every push to `main`: install (`npm ci`), type check,
tests (each test listed), demo test, a **Test results** table on the run page, then both builds. A failing test fails the check.
Deployment is done by Vercel's Git integration (see the Thai section above).

## Demo mode
`npm run build:demo` builds into `dist-demo/` with `VITE_DEMO=1` (from `.env.demo`): no Supabase calls, answers stay in the
browser (localStorage), a "เดโม" label shows, and `/#admin` opens without a password. A private demo copy was published on claude.ai (Dec 12, 2026).
