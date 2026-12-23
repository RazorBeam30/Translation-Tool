# Translation Tool

**Gadget Name:** Translation Tool (inspired by Doraemon's Translation Konjac)

**Problem It Solves:** Communication barriers between people speaking different languages.

**How It Solves It:** After eating Translation Konjac, a person can understand and speak other languages instantly. This web app brings that gadget into the browser—type or speak a phrase, get an instant translation, and listen to how it sounds.

**Key Features:**
- Instant language translation across 10 languages (with live translation and an offline Konjac phrasebook fallback)
- Listen aloud via browser text-to-speech (`speechSynthesis`)
- Voice input when supported by the browser (Web Speech Recognition)
- One-tap language swap, copy-to-clipboard, and quick starter phrases
- Dedicated **History screen** (search/filter, timestamps, individual **Remove**, tap-to-restore, and **Clear all**) stored in `localStorage`

**Name:** P. Jayanth Kumar

## Languages & Offline Fallback
- **10 supported languages:** English, Japanese, Hindi, Telugu, Spanish, French, German, Korean, Chinese (Simplified), and Arabic (with automatic RTL text direction).
- **Live translation chain:** Requests Google Translate first, then falls back to **MyMemory** if the primary request fails, with a 9-second timeout (`AbortController`).
- **Offline Konjac phrasebook:** If both live APIs fail or time out, the app checks a built-in 6-phrase Konjac phrasebook (case-insensitive exact match across any of the 10 languages):
  - *Hello, how are you?*
  - *Thank you very much*
  - *Where is the train station?*
  - *Can you help me?*
  - *How much does this cost?*
  - *Nice to meet you*
- Phrases outside the offline phrasebook display an inline error with a **Try again** button.

## Keyboard Shortcuts & Controls
- `Ctrl+Enter` (`Cmd+Enter` on macOS) — Translate the text in the input box (hint hidden on narrow mobile screens).
- `Escape` — Close the History screen and return focus to the translator input.
- **Input limit:** Up to 500 characters with a live counter; **Clear** appears when input is non-empty.
- **History screen:** Opened from the header **History** button (shows a count pill and toggles to **Translator**; also includes **Back to translator**). Stores up to 10 unique translations under `localStorage` key `translation-tool-history-v1`. The search bar filters by source text, translation text, or language name (search bar and **Clear all** are hidden when history is empty).
- **Quick phrases:** 6 one-tap starter chips matching the offline phrasebook; switches source to English (and target to Japanese if English was selected) and translates right away.
- **Swap / Copy / Listen / Speak:** Swap also flips existing output back into the input; language changes auto-retranslate non-empty input; Listen toggles to **Stop**; Copy includes a fallback for non-secure contexts and briefly shows **Copied**; Speak appears only when the browser supports Web Speech Recognition.

## Color Palette & Accessibility
- **Canvas:** `#F4F8FB` (with `#E4F2FB` top-left radial tint)
- **Surfaces:** `#FFFFFF` (panes/cards), `#FBFDFF` (output pane), `#EEF4F8` (language bar / soft surfaces)
- **Text:** `#162130` (primary ink), `#55657A` (muted text)
- **Borders:** `#D6E2EC`, `#B8CAD9`
- **Primary accent (pocket blue):** `#0070B0` (`#005A8E` hover/dark; Konjac SVG mark uses `#0086C9` and `#C7D5E2`)
- **Bell gold (SVG emblem):** `#F2BE22`
- **Error / danger (collar red):** `#C2292B` (soft background `#FDF0F0`)
- **Typography & motion:** `Plus Jakarta Sans` with Japanese, Devanagari, Telugu, and Korean fallbacks; visible `:focus-visible` outlines, ARIA live status/alerts, and `prefers-reduced-motion` support.

## Project Docs
- [PRODUCT_BRIEF.md](PRODUCT_BRIEF.md) — Who the app is for, what it does, and what's on the screen.
- [PROMPT.md](PROMPT.md) — Detailed build prompt generated from the product brief, including button behaviors.
- [TASK_PLAN.md](TASK_PLAN.md) — Mini-Dora multi-agent task plan and tested outcomes.

## How to Run
No build step or installs needed. Either open [index.html](index.html) directly in a modern browser, or run a tiny local server:

```bash
python -m http.server 4173
```

Then visit `http://localhost:4173`.

## Files
- `index.html` — Semantic page markup, Konjac SVG mark, translator view, and dedicated History screen
- `styles.css` — Responsive daylight pocket-gadget styling, color tokens, custom pocket-blue dropdown/search controls, accessible contrast, and reduced-motion rules
- `app.js` — Live translation (Google + MyMemory), 6-phrase offline Konjac fallback, request cancellation, speech synthesis, voice input, shortcuts, and `localStorage` history
- `PRODUCT_BRIEF.md` — Short product brief
- `PROMPT.md` — Prompt used to specify the app
- `TASK_PLAN.md` — Multi-agent Mini-Dora task plan
- `README.md` — Project overview and usage guide
- `.gitignore` — Git ignore rules
