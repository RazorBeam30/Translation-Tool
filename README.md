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

## Project Docs
- [PRODUCT_BRIEF.md](PRODUCT_BRIEF.md) — Who the app is for, what it does, and what's on the screen.
- [PROMPT.md](PROMPT.md) — Detailed build prompt generated from the product brief, including button behaviors.

## How to Run
No build step or installs needed. Either open [index.html](index.html) directly in a modern browser, or run a tiny local server:

```bash
python -m http.server 4173
```

Then visit `http://localhost:4173`.

## Files
- `index.html` — Semantic page markup and layout structure
- `styles.css` — Responsive daylight pocket-gadget styling and accessible contrast
- `app.js` — Translation logic, offline Konjac phrasebook fallback, speech synthesis, voice input, and history persistence
- `PRODUCT_BRIEF.md` — Short product brief
- `PROMPT.md` — Prompt used to specify the app
