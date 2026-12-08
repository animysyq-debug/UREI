# «КЕШІККЕН ОҚУШЫ»: handoff for the next session

> Next session: read this file first. The user shouldn't have to write the brief again.
> The brief is below, along with the current state and what the user criticised.

## 1. Original brief (ҮРЕЙ channel)
- **Inputs:** `input/voiceover.mp3` (8:44.1 = 524.1 s, the master clock), `input/script.txt` (40 scenes),
  `references/style_guide.pdf` (style PDF), `references/ref_1_kan_bala.webp`, `references/ref_2_ony_korsen_kash.webp`.
- **Style:**
  - Shadow theatre (black silhouettes with rim light; human eyes are white dots, spirit eyes red #FF3D2A).
  - Petroglyphs (E8AD6A / C4472C), engraving (paper EBE0C6), Қошқар мүйіз ornament bars.
- **Reference style (toon: thick outlines, grey skin, detailed faces):** used for human emotion close-ups
  and for ALL monsters/spirits, still tied to the PDF style.
- **Output:** 1920×1080, 30 fps, H.264 + AAC; −14 LUFS, true peak ≤ −1 dB; an SFX list.
- **Rules:**
  - The late student's FACE is never shown.
  - No gore at all (YouTube) — the references have blood, we do not.
  - No melodic music (no dombra, no piano). Only drones, wind and room tone; ≥180 SFX, foley, an SFX on every transition.
  - The child voice is thin and "from inside the wall"; living sounds (dog, child, human) from real recordings where possible.
  - Narrator always on top (ducking).
  - Don't repeat shots to fill the timeline.
- **Pacing:** hook 0.5–1 s per shot; elsewhere 1–2.5 s; night scenes 1.5–2 s; climax 0.5–1 s; nothing static for more than 1.5 s.
- **Colour:** school is cold moon-blue/green; grandma's house is the only warm (amber) place; 1976 is sepia film.
- **Motifs:**
  - Three chalk tallies (total silence after the third); 02:47 pulses like a heartbeat; «ҮН ҚАТПА» in chalk.
  - The 14th door trace gets clearer each time it is shown.
  - Kinetic chalk words: ҮН ҚАТПА, 02:47, БІРІНШІ/ЕКІНШІ/ҮШІНШІ РЕТ, МҰНДАМЫН, ӘЗІРГЕ.
- **Ending:** comic narrator → lamp flicker → ҮН ҚАТПА → children's laughter → bell → ҮРЕЙ card with the empty register line.
- **Added later:** cinema subtitles — black bars (top 108 / bottom 132 px), subtitles in the bottom bar,
  wall/spirit voices in red italics. Done: `story/subtitles.ass|srt`, `story/finalize.sh`.
- **Working rules:**
  - Use as many skills as possible and say which did what.
  - Show growth versus earlier videos; end with a final checklist.
  - **Commit + push after every step** (the session gets wiped).

## 2. Current state (v1, 2026-12-07)
- **Delivered:** `out/KESHIKKEN_OKUSHY_FINAL.mp4` (not in git, rebuilt from the steps below). Sound, mix, subtitles and timing are good.
- **Shot list:** `story/plan.py` → `story/shots.json` (230 shots); `story/TIMING_MAP_SHOTLIST.md`.
- **Shots:** `scenes/shots/h_hook.js` (H01–H45), `p1.js` … `p4.js` (P09a–P40d).
- **Character and set code:** `scenes/lib/cast.js`, `sets3.js`, …
- **Sound:**
  - `story/sound.json` (543 cues) ← `story/sound_rest.py`; mix with `python3 audio/urei_mix.py --project projects/keshikken`.
  - SFX list: `story/SFX_LIST.md` ← `story/sfx_list.py`.
- **Subtitles:** `story/subs.py` (script ↔ Whisper alignment, `timeline/whisper_full.json` + `timeline/seg_*.json`).
- **Build:**
  1. `PW_CHROMIUM=/opt/pw-browsers/chromium node render.mjs --project projects/keshikken --out projects/keshikken/build/video_silent.mp4` (~100 min)
  2. `python3 audio/urei_mix.py --project projects/keshikken`
  3. `story/finalize.sh build/video_silent.mp4 build/mix.wav out/KESHIKKEN_OKUSHY_FINAL.mp4`

## 3. User's criticism of v1 (main task for the next session)
> «Қателіктер көп, анимация тым шикі, адамдар формалары қорқынышты емес, күрделі емес, көңіл бөлініп салынбаған.
> Референс фотоммен өзіңнің фотоңды салыстырып көр — өте әлсіз салынған. Келесіде қайталама.»
> ("Lots of mistakes, the animation is far too raw, the human figures aren't scary or complex and weren't drawn with care.
> Compare my reference photo with your own — it's very weakly drawn. Don't repeat this next time.")

Comparison: `references/compare_ref_vs_mine.png` (top row = reference, bottom = v1).

**What the reference has that v1 lacks:**
1. **Faces:** wrinkles, sunken eyes, glowing yellow/red irises, teeth, open mouths. Grey skin with soft shading.
   v1: dot eyes, a flat "emoji" face (grandma).
2. **Hands:** long bony fingers, joints, sharp black nails, claws spread. v1 hands are flat mittens.
3. **Hair:** dozens of separate strands, a dark mass with highlights. v1 has none.
4. **Clothing:** folds, frayed hems, ornament, beads, dirt and stains (no blood!). v1 is a single flat colour.
5. **Proportions:** elongated limbs, a wrong-feeling pose, hooves or bare feet, silhouette breaking out of the frame. v1 is a gingerbread blob.
6. **Light:** a strong red/moon backlight, a halo around the figure, volumetric lighting, a ground shadow. v1 is flat.
7. **Composition:** the monster large in the foreground (40–60 % of the frame); in v1 the figures are tiny in the distance.

### 3b. Aibek and Dana compared with the PDF: «тым ұсқынсыз» ("far too ugly", user, 2026-12-08)
Comparison: `references/compare_pdf_aibek_dana.png` (top = PDF page 2, A3 + A1; bottom = v1).

| PDF (correct) | v1 Aibek/Dana (wrong) |
|---|---|
| Realistic proportions, head ≈ 1/7 of the body; thin neck, shoulders, long legs | Head the size of the body, capsule body like a "gingerbread man" or toddler |
| Detailed **profile** in close-ups: nose, lips, chin, forehead line, hair and feathers | A round dome with a big white dot, no face profile |
| Rim light **only on the side facing the light**, thin (1–2 px) | A thick contour around the whole figure (looks like a sticker) |
| Figure at the 1/3 line, small in the landscape, or a large profile that breaks out of the frame | Figures cut off at the bottom edge, composition by chance |
| Silhouette alone shows who it is: clothing hem, hair, objects in hand | Dana's braid is a "caterpillar" of beads, Aibek has no shape |
| Eyes: a small white dot (humans) | Dot too big, at cartoon scale |

**Spec for v2:**
- **Aibek:** a 15–16 year-old teen, slim and tall; hoodie/jacket with a hood on the back (sleeves and folds shown in silhouette); phone in hand with its light on his face.
  Profile close-up like A3: nose, lips and chin outline, hair strands sticking out.
- **Dana:** a teenage girl of the same height; one long braid drawn as a real plait (not a bead chain); coat with a scarf.
  A тұмар (triangle amulet) on her neck as a small red accent. Her profile is softer.
- Both 1:7 proportions, walking/turning poses (knees and elbows bend), rim light on one side only.
- Before building shots: render a turnaround sheet (front, side, back) + a profile close-up, place it next to the PDF A3/A1, and get the user's approval.

## 4. Plan for v2 (do it in this order; nothing moves forward without a reference comparison)
1. **Character sheet first.** In `scenes/lib/` build detailed rigs using bezier paths:
   - `ghostBoy` (the late student, **back view or face hidden in shadow**: long bony fingers, sleeves too long,
     hair strands, grey skin on the neck and hands)
   - `grandma` (toon face at reference level: wrinkles, eyes, beads, ornament)
   - `dana`, `aibek` (emotion close-ups in toon style)
   - `saken` (Сәкен ата)
   - `childrenGhosts` (13 children: each with a different silhouette, uniform folds, hands hanging down)
   - `scaryHands` (claws, joints)
   - Layers per character: line art (thick outline) + grey skin gradient + shadow + rim light + texture (noise).
2. **Render each rig as a still and place it next to `references/*.webp` in one image** → look at it yourself,
   and if it isn't at the same level, redraw it. Show it to the user and get approval before going on.
3. **Monster/spirit scenes:** the figure fills 40–60 % of the frame, red or moon backlight, fog,
   slow creeping motion (not sudden), a 1–2 frame "glitch" jump scare at the climax.
4. **Update the shots part by part** (hook → P1 → P2 → P3 → P4). For each part: contact sheet + comparison image with the reference. Commit + push.
5. **Then** do a full render and the finalize step (sound and subtitles are already done; only re-run them if timing changes).

## 5. Not criticised (kept for now)
- The user hasn't commented on the sound design, the cinema bars + subtitles, or the timing to the voiceover.
  Keep them; the main problem is the drawing.
- Synthetic SFX are standing in for real dog/child/human recordings. If the user provides files or a freesound key, swap them in.
