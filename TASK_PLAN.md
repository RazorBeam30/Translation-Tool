# Mini-Dora Task Plan — Translation Tool

**Commander:** Main Agent (reviews all findings, applies only verified changes, runs browser tests, and pushes to GitHub)

| Agent | Role | Job | Outcome Applied |
| --- | --- | --- | --- |
| **Mini-Dora Frontend** | How it looks | Audit `index.html` and `styles.css` for the single highest-impact visual polish mismatch across both screens. | Restyled `#source-lang` and `#target-lang` `<select>` dropdowns in `styles.css` with custom `#0070B0` inline SVG chevrons, `1.5px` borders, subtle shadow, soft blue `:focus-visible` halo, 420px spacing, and reduced-motion reset. |
| **Mini-Dora Tester** | Finds problems | Audit `index.html`, `styles.css`, and `app.js` for real bugs, race conditions, and edge cases. | Fixed all 3 reported bugs in `app.js`: (1) added `cancelActiveRequest()` so in-flight requests abort on Clear, Swap, empty/same-language submit, and History restore; (2) called `resetOutput()` when swapping after an error so the output pane isn't blank; (3) cleared `#history-search` when history becomes empty. |
| **Mini-Dora Docs** | Writes the README | Compare `README.md`, `PRODUCT_BRIEF.md`, and `PROMPT.md` against the real code and draft an accurate `README.md`. | Updated `README.md` with the 10 supported languages, live Google → MyMemory fallback + 6-phrase offline Konjac phrasebook, `Ctrl+Enter` and `Escape` shortcuts, History details, and exact color palette; fixed `#D9383A` → `#C2292B` in `PROMPT.md`. |
