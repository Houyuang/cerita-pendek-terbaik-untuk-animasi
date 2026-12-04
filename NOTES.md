# Notes — Cerita Pendek Terbaik untuk Animasi AI

## Pool

- **Slug / pool ID:** `u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6`
- **Title:** "Cerita Pendek Terbaik untuk Animasi AI" (Best Short Story for AI Animation)
- **Repo name for badges:** `cerita-pendek-terbaik-untuk-animasi`
- **Deadline:** 2026-12-06T06:20:00Z (UTC) — 13:20 Bangkok time (UTC+7) on 2026-12-06
- **Pot:** $2, winner takes all
- **Places:** 1 (winner takes all)
- **Entry fee:** null — verified at the requirements endpoint by the coordinator

## Brief (verbatim)

Indonesian:

> Punya cerita yang layak jadi animasi? Tulis cerita pendek terbaikmu — satu cerita, maksimal 1000 karakter. Cerita paling orisinal, paling emosional, dan paling mudah divisualisasikan menjadi animasi AI menang.

English (sponsor's):

> Got a story worth animating? Write your best short story — one story, at most 1000 characters. The most original, most emotional, and most easily visualised as AI animation wins.

Note: Entering grants the sponsor usage rights over the winning story for AI animation — informational only.

## Judge criteria

- Originality — the most original story wins.
- Emotion — the most emotional story wins.
- Visualisability — the story must be easy to visualise as AI animation.

## 雷区 (danger zones / hard constraints from the brief)

- HARD CAP: 1000 characters maximum. Over the cap is out.
- Exactly ONE story. No collections, no second story tucked in.
- Judged on originality, emotion, and how easily it visualises as AI animation.
- Write in Bahasa Indonesia (the pool's language).
- Favour concrete visual scenes (light, movement, places) over abstraction.

## Compliance checklist

- [x] One story only ✓ — a single self-contained tale about Sari and her tree of light.
- [x] ≤1000 characters ✓ — entry text is ~590 characters; exact count to be confirmed in the format-measurement section below.
- [x] Indonesian ✓ — the entry is written entirely in Bahasa Indonesia.
- [x] Emotional beat: mother returns from merantau ✓ — Sari's mother works far away (merantau) and only comes home once a year; the tree guides her back from the station.
- [x] Visualisable scenes ✓:
  - [x] Glowing tree — fallen stars grow into a tree of light in the yard.
  - [x] Bell-like leaves — the leaves ring like small bells.
  - [x] Light-flowers like fireflies — on the seventh night the tree blooms and thousands of light-flowers fly out like fireflies.
  - [x] Station walk — a woman walks from the station carrying an old suitcase, following the light home.
- [x] Entry fee compliance — entry_fee is null, verified at the requirements endpoint by the coordinator.

## Format measurements

- Measured with python3: `len()` of entry.txt decoded as UTF-8.
- Story text: **598 characters** (excluding the single trailing newline); 599 characters including the trailing newline; 601 bytes on disk (UTF-8).
- Cap: 1000 characters — **598 ≤ 1000 ✓**, comfortably under the hard cap.

## Real-run results

- Setup: only `main.ts` + `entry.txt` copied into a fresh clean directory `/tmp/realrun-cerita/`, nothing else.
- Run 1: `node main.ts > out1.bin` → **exit 0**.
- Run 2: `node main.ts > out2.bin` → **exit 0**.
- `cmp out1.bin out2.bin` → identical — output is deterministic across runs ✓.
- `cmp out1.bin entry.txt` → identical — stdout is byte-identical to entry.txt, verbatim ✓.
- Checklist: complete — all items above ticked and verified by measurement and real run.
