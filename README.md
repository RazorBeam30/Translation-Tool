# Galactic Translator

**Gadget Name:** Galactic Translator (Translation Tool — inspired by Doraemon's Translation Konjac)

**Problem It Solves:** Communication barriers between people speaking different languages.

**How It Solves It:** After eating Translation Konjac, a person can understand and speak other languages instantly. This web app brings that gadget into the browser—type or speak a phrase, get an instant translation with automatic language detection, and listen to how it sounds.

**Key Features:**
- **Home screen** featuring the Figma handheld translator concept illustration and feature overview (`Text translation`, `Voice input`, `Language detection`)
- **Instant language translation** across 11 languages + **Detect Language** (Google Translate primary, **MyMemory** backup, and a 6-phrase offline Konjac phrasebook fallback)
- **Searchable language dropdown menus** with selected checkmarks, live filtering, and `Escape` / outside-click dismissal
- **Voice input** (with dedicated `Listening…` and `Stop listening` UI states) and **speech output** (`speechSynthesis` with `Listen` / `Stop` toggle)
- **One-tap language swap**, **copy translation**, **input validation** state, **translating spinner** state, **failed / retry** state, and **Try an example** cycling button
- Dedicated **History screen** (search/filter, relative timestamps, individual **Remove**, tap-to-restore, and **Clear all**) stored in `localStorage`

**Name:** P. Jayanth Kumar

## Languages & Offline Fallback
- **Source auto-detection:** Defaults to **Detect Language** (`sl=auto`) and updates to show `{Language} · Detected` once translated.
- **11 supported languages:** English, Spanish, French, German, Japanese, Portuguese, Hindi, Telugu, Korean, Chinese (Simplified), and Arabic (with automatic RTL text direction).
- **Live translation chain:** Requests Google Translate first, then falls back to **MyMemory** if the primary request fails, with a 9-second timeout (`AbortController`).
- **Offline Konjac phrasebook:** If both live APIs fail or time out, checks a built-in 6-phrase Konjac phrasebook (case-insensitive exact match across all 11 languages):
  - *Where is the train station?*
  - *Hello, how are you?*
  - *Thank you very much*
  - *Can you help me?*
  - *How much does this cost?*
  - *Nice to meet you*

## Keyboard Shortcuts & Controls
- `Ctrl+Enter` (`Cmd+Enter` on macOS) — Translate the text in the input box.
- `Escape` — Close an open language dropdown menu, or close the History screen back to the Translator.
- **Input limit:** Up to 5,000 characters (`0 / 5,000` live counter).
- **History screen:** Opened from the **History** navigation tab (count pill shows saved items). Stores up to 10 unique translations under `localStorage` key `translation-tool-history-v1`.

## Design Tokens (from Figma)
- **Canvas:** `#0B1224`
- **Surface (console, plate, icon boxes):** `#141F36`
- **Inset surface (selectors, textareas, controls):** `#10192D`
- **Border / disabled button:** `#293855`
- **Primary accent:** `#3478F6` (button text `#0B1224`)
- **Text:** `#EDF3FF` (primary), `#A0AEC6` (secondary), `#8190AA` (muted/disabled)
- **Typography:** `Inter` (`400, 500, 600, 700`) with Japanese, Devanagari, Telugu, and Korean fallbacks
- **Assets:** 34 exported SVG icons and layered handheld translator illustration assets stored locally in `assets/`

## Project Docs
- [PRODUCT_BRIEF.md](PRODUCT_BRIEF.md) — Who the app is for, what it does, and what's on the screen.
- [PROMPT.md](PROMPT.md) — Original product prompt specification.
- [TASK_PLAN.md](TASK_PLAN.md) — Mini-Dora multi-agent task plan and outcomes.

## How to Run
No build step or installs needed. Either open [index.html](index.html) directly in a modern browser, or run a tiny local server:

```bash
python -m http.server 4173
```

Then visit `http://localhost:4173`.

## Files
- `index.html` — Home screen, Translator workspace (all states + searchable language popover), and History screen
- `styles.css` — Faithful Figma design tokens, layered device illustration styling, responsive desktop/mobile layouts, and reduced-motion rules
- `app.js` — View navigation, searchable dropdowns, auto-detect live translation + offline fallback, voice input, speech synthesis, copy, swap, and History persistence
- `assets/` — 34 SVG icons and layered handheld translator illustration exported from Figma
- `PRODUCT_BRIEF.md` — Short product brief
- `PROMPT.md` — Original build prompt
- `TASK_PLAN.md` — Multi-agent Mini-Dora task plan
- `README.md` — Project overview and usage guide
- `.gitignore` — Git ignore rules
