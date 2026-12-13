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
5. ขึ้นเว็บด้วย Vercel: ดูหัวข้อ "ตั้งค่า CI/CD ครั้งแรก" ด้านล่าง

### CI/CD ทำงานอย่างไร
ทุก Pull Request และทุกครั้งที่ merge เข้า `main` GitHub Actions (`.github/workflows/ci.yml`) จะรันตามลำดับนี้
1. **Lint and type check** (ESLint + TypeScript) และ **Tests** (ทุกเทสต์ + เทสต์โหมดเดโม ตาราง "Test results" ในหน้ารัน) รันพร้อมกัน
2. **Build** สร้างเว็บและเดโม ทำต่อเมื่อขั้นที่ 1 ผ่านทั้งคู่
3. **Deploy** ทำต่อเมื่อ build ผ่าน: PR → ขึ้นเว็บตัวอย่าง (environment `preview`), merge เข้า main → ขึ้นเว็บจริง (environment `production`)

ถ้าขั้นไหนแดง ขั้นถัดไปจะไม่รัน จึงไม่มีโค้ดที่เทสต์ไม่ผ่านขึ้นเว็บ
`vercel.json` ปิดการ deploy อัตโนมัติของ Vercel เองไว้ เว็บจะขึ้นผ่าน workflow นี้ทางเดียว
Dependabot (`.github/dependabot.yml`) จะเปิด PR อัปเดตแพ็กเกจและ action ทุกสัปดาห์ และต้องผ่าน CI เหมือนกัน
`.github/workflows/dependabot-auto-merge.yml` สั่ง auto-merge ให้เฉพาะ PR ของ Dependabot ที่เป็นอัปเดตย่อย (minor, patch)
GitHub จะ merge ให้ก็ต่อเมื่อเช็กที่บังคับในข้อ 5–6 ด้านล่างผ่านครบแล้วเท่านั้น อัปเดตเวอร์ชันใหญ่ (major) และ PR ที่คนเปิดยังต้อง merge เอง
การ merge แบบอัตโนมัติไม่สั่ง deploy เว็บจริงรอบใหม่ (GitHub ไม่รัน workflow ต่อจาก token ของ Actions) เว็บจริงจะอัปเดตตอน merge ครั้งถัดไปที่คนกดเอง

### ตั้งค่า CI/CD ครั้งแรก (ทำครั้งเดียว)
1. สร้าง token: Vercel → รูปโปรไฟล์ → Account Settings → Tokens → Create Token (ตั้งชื่อเช่น `github-actions`, scope เลือกทีมของโปรเจกต์) → คัดลอกเก็บไว้
2. หา ID 2 ตัว
   - วิธีที่ 1: บนเครื่องรัน `npx vercel link` ในโฟลเดอร์โปรเจกต์ แล้วเปิด `.vercel/project.json` จะมี `orgId` และ `projectId` (โฟลเดอร์ `.vercel` ถูก ignore ไว้แล้ว ไม่ต้อง commit)
   - วิธีที่ 2: Vercel → โปรเจกต์ `data-set-web` → Settings → General → **Project ID** และ Team Settings → General → **Team ID**
3. ใส่ secret 3 ตัวใน GitHub: repo → Settings → Secrets and variables → Actions → New repository secret
   - `VERCEL_TOKEN` = token จากข้อ 1
   - `VERCEL_ORG_ID` = orgId / Team ID
   - `VERCEL_PROJECT_ID` = projectId / Project ID
4. เช็กว่าใน Vercel → โปรเจกต์ → Settings → Environment Variables มี `VITE_SUPABASE_URL` และ `VITE_SUPABASE_PUBLISHABLE_KEY` ทั้ง Preview และ Production
   (ถ้าไม่มี workflow จะใช้ค่าสาธารณะจาก `.env.example` แทน)
5. กัน merge โค้ดที่เทสต์ไม่ผ่าน: GitHub repo → Settings → Rules → Rulesets → New branch ruleset (หรือ Branches → Add branch protection rule)
   - Target: branch `main`
   - เปิด **Require a pull request before merging**
   - เปิด **Require status checks to pass** แล้วเพิ่ม `Lint and type check`, `Tests`, `Build`
   - จำนวน approval ที่บังคับ (Required approvals) ให้เป็น 0 ไม่งั้น auto-merge ของ Dependabot จะรอไปตลอด
   - ถ้าต้องการกดอนุมัติก่อนขึ้นเว็บจริง: Settings → Environments → `production` → Required reviewers ใส่ชื่อตัวเอง
6. เปิด auto-merge: GitHub repo → Settings → General → หัวข้อ Pull Requests → ติ๊ก **Allow auto-merge**
   (ถ้าไม่มีกฎในข้อ 5 GitHub จะ merge ทันทีโดยไม่รอเทสต์ จึงต้องทำข้อ 5 ก่อน)

ก่อนใส่ secret ขั้น Deploy จะแดงพร้อมข้อความว่าขาด secret ตัวไหน ขั้นอื่นไม่กระทบ

### รอบการปรับเว็บ
ได้ฟีดแบ็กมา → แก้บน branch ใหม่ → เปิด Pull Request → รอ CI/CD เขียวทั้งหมดและลองเว็บตัวอย่าง → merge → เว็บจริงอัปเดตเอง
ถ้ามีเทสต์ไหนไม่ผ่าน PR จะขึ้นกากบาทแดง ห้าม merge จนกว่าจะแก้

ห้าม commit รหัสผู้ดูแล, service-role key หรือรหัสผ่านใดๆ ลงใน repo นี้ ค่า URL และ publishable key ของ Supabase ใส่ได้เพราะเป็นค่าสาธารณะ

## Flow (app 2.1.0)
1. Consent screen (Thai, PDPA): what is collected and why; 18+ and consent boxes. Nothing is saved before the end.
2. Four activities, each told as a small story: **แต่งบ้านหลังใหม่**, **ทริปสุดสัปดาห์**, **จัดมุมทำงาน**, **ปาร์ตี้ที่บ้าน**.
   Each activity has 8 personality items (2 pages of 4) between its picks.
   - Personality: 32 items, 8 per dichotomy, each a 5-point scale between two opposite behaviours that fit the activity
     (`src/data/questions.ts`). Half the items put E/S/T/J on the left, half on the right. Not an official MBTI® test.
   - Picks (`src/data/products.ts`): there is no separate "pick a speaker" or "what music do you like" question.
     A speaker is one more thing to place, like any other item:
     - **Home:** wall colour, a decor piece (one of the options is a speaker), and "place one speaker in the living room"
       (6 speakers covering the 4 styles), picked the same way as the wall colour.
     - **Trip:** shoes, bag, the attention check (pick "ขวดน้ำ"), gear (one option is a portable speaker), then
       "do you listen to music on this trip?". Only if the answer is not "no" comes "listen with what?":
       over-ear headphones, earbuds, the phone's own speaker, and 3 portable speakers.
     - **Desk:** desk light, desk item, "do you play music while working?", then (unless "no") headphones, earbuds,
       laptop speakers and 3 desk speakers.
     - **Party:** food, lights, then "you are in charge of the music": TV, phone and 4 party speakers.
   - Every round's option order is shuffled per person, except the yes/sometimes/no music questions.
   - A step whose earlier answer was "no music" is skipped, so no labels are made for speakers the person never saw.
   - Picks are **not** used to score the type, so the type and the speaker choices stay independent for training.
3. Optional age range → one row saved to `public.mbti_dataset_responses` → result page (type + style picks + "your speaker").
   The `speaker_*` columns describe the speaker placed in the home (or, if none, the first speaker picked).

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
- No speaker model is shown twice to the same person (18 different models out of 60 in catalog `spk-v3`: 10 each of portable,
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
`speaker_labels` as `{round, kind, item, label, basis, ms}`. Each person gives up to 18 speaker labels (fewer when a music step is skipped), up to 6 Yes.
Notes: in mixed rounds (decor, trip gear and the music-device rounds) a person may pick a non-speaker item such as earbuds, which makes the speaker No (`basis = other_item`).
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

`.github/workflows/ci.yml` (CI/CD) runs on every pull request to `main` and every push to `main`:
`lint` (ESLint + `tsc -b`) and `test` (each test listed, demo test, a **Test results** table, JUnit artifact) in parallel →
`build` (site + demo, uploaded as an artifact) → `deploy-preview` on pull requests / `deploy-production` on `main`,
using the Vercel CLI (`vercel pull` → `vercel build` → `vercel deploy --prebuilt`) with the GitHub environments `preview` and `production`.
Deploy needs the secrets `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`; `vercel.json` turns off Vercel's own Git deploys.
Stale pull-request runs are cancelled; runs on `main` are never cancelled. Dependabot updates npm packages and actions weekly.

## Demo mode
`npm run build:demo` builds into `dist-demo/` with `VITE_DEMO=1` (from `.env.demo`): no Supabase calls, answers stay in the
browser (localStorage), a "เดโม" label shows, and `/#admin` opens without a password. A private demo copy was published on claude.ai (Dec 12, 2026).
