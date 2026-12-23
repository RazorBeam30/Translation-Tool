# Build Prompt: Translation Tool

Build a clean, single-page web app for Doraemon's **Translation Tool** (Translation Konjac) using plain HTML, CSS, and JavaScript so it runs directly in any modern browser with no build step.

## Visual Style & Layout
- Daylight, friendly pocket-gadget look using a cool sky-washed porcelain background (`#F4F8FB`), crisp white panes (`#FFFFFF`), deep slate-navy text (`#162130`), cobalt pocket blue (`#0070B0`) for primary actions (high contrast for accessibility), subtle bell yellow (`#F2BE22`) on the small Konjac SVG mark, and red (`#C2292B`) only for errors or clearing history.
- Use `Plus Jakarta Sans` with multilingual system fallbacks for Japanese, Devanagari, Telugu, and Korean.
- Centered container (`max-width: 960px`), starting immediately inside the translator with no marketing banner or filler.
- Desktop shows the input and output panes side by side; mobile (`< 720px`) stacks them vertically with the language swap bar in between.
- Keep visible keyboard focus outlines and respect `prefers-reduced-motion`.

## Core Features
1. **Instant Translation:** Translates text between 10 languages (English, Japanese, Hindi, Telugu, Spanish, French, German, Korean, Mandarin Chinese, Arabic) via live translation APIs (Google Translate endpoint with MyMemory as backup). If both network requests fail or time out, check a built-in offline Konjac phrasebook and clearly show the source or an actionable error with a Retry button.
2. **Listen Aloud (Text-to-Speech):** Uses the browser's `speechSynthesis` API to speak the translated phrase in the target language.
3. **Swap Languages & Copy Result:** Switches source/target languages (and swaps the text when a translation exists) and copies the translated text to the clipboard.
4. **Quick Phrases:** One-tap chips for common greetings, directions, food, and campus questions that fill the input and translate right away.
5. **Dedicated History Screen (`localStorage`):** Clicking the header **History** button switches to a full History screen with the last 10 unique translations, relative timestamps, a search box to filter by text or language, per-item **Remove**, tap-to-restore, **Back to translator**, and **Clear all**.
6. **Voice Input (progressive enhancement):** Shows a microphone button only when the browser supports Web Speech Recognition.

## What Happens When Someone Taps Each Button
- **Translate** (or `Ctrl+Enter` / `Cmd+Enter`): Validates that the input is non-empty, disables the button with a "Translating..." label, calls the translation API, displays the result, logs whether it used live translation or the offline phrasebook, and saves the entry to history.
- **Swap (`⇄`):** Swaps the selected source and target languages. If a translation is already displayed, it also moves the output back into the input and clears the old error.
- **Clear (`×`):** Clears the input text, resets the output area and status message, and returns focus to the text box.
- **Microphone (`Mic`):** Starts listening in the source language, transcribes speech into the input box, and automatically triggers translation when speaking finishes. Shows an inline error if mic permission is denied.
- **Listen:** Speaks the current translated text in the target language voice; toggles to "Stop" while speaking so tapping again cancels playback. Shows a gentle notice if no voice is available.
- **Copy:** Copies the translated text to the clipboard and briefly changes the button label to "Copied" for 1.8 seconds.
- **Quick phrase chip:** Sets the input language to English (if needed), fills the chip's text into the input box, and runs translation immediately.
- **History (header button):** Switches from the translator view to the dedicated History screen (press `Escape` or tap **Translator** / **Back to translator** to return).
- **Search saved translations:** Filters visible history rows immediately by source text, translation text, or language name.
- **History item:** Restores the saved languages, source text, and translation into the main panes and switches back to the translator view.
- **Remove (history row):** Deletes only that saved entry from `localStorage` and updates the count badge.
- **Clear all:** Removes all saved translations from `localStorage` and displays the empty-state hint.
