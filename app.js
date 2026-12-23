(() => {
  const LANGUAGES = [
    { code: "en", label: "English", speech: "en-US", rtl: false },
    { code: "ja", label: "Japanese", speech: "ja-JP", rtl: false },
    { code: "hi", label: "Hindi", speech: "hi-IN", rtl: false },
    { code: "te", label: "Telugu", speech: "te-IN", rtl: false },
    { code: "es", label: "Spanish", speech: "es-ES", rtl: false },
    { code: "fr", label: "French", speech: "fr-FR", rtl: false },
    { code: "de", label: "German", speech: "de-DE", rtl: false },
    { code: "ko", label: "Korean", speech: "ko-KR", rtl: false },
    { code: "zh-CN", label: "Chinese (Simplified)", speech: "zh-CN", rtl: false },
    { code: "ar", label: "Arabic", speech: "ar-SA", rtl: true },
  ];

  // Offline Konjac phrasebook for instant demos and network fallback.
  const PHRASEBOOK = {
    "hello, how are you?": {
      en: "Hello, how are you?",
      ja: "こんにちは、お元気ですか？",
      hi: "नमस्ते, आप कैसे हैं?",
      te: "నమస్కారం, మీరు ఎలా ఉన్నారు?",
      es: "Hola, ¿cómo estás?",
      fr: "Bonjour, comment allez-vous ?",
      de: "Hallo, wie geht es dir?",
      ko: "안녕하세요, 잘 지내세요?",
      "zh-CN": "你好，你好吗？",
      ar: "مرحباً، كيف حالك؟",
    },
    "thank you very much": {
      en: "Thank you very much",
      ja: "どうもありがとうございます",
      hi: "आपका बहुत धन्यवाद",
      te: "చాలా ధన్యవాదాలు",
      es: "Muchas gracias",
      fr: "Merci beaucoup",
      de: "Vielen Dank",
      ko: "정말 감사합니다",
      "zh-CN": "非常感谢",
      ar: "شكراً جزيلاً",
    },
    "where is the train station?": {
      en: "Where is the train station?",
      ja: "駅はどこですか？",
      hi: "रेलवे स्टेशन कहाँ है?",
      te: "రైల్వే స్టేషన్ ఎక్కడ ఉంది?",
      es: "¿Dónde está la estación de tren?",
      fr: "Où est la gare ?",
      de: "Wo ist der Bahnhof?",
      ko: "기차역이 어디에 있나요?",
      "zh-CN": "火车站在哪里？",
      ar: "أين محطة القطار؟",
    },
    "can you help me?": {
      en: "Can you help me?",
      ja: "手伝ってもらえますか？",
      hi: "क्या आप मेरी मदद कर सकते हैं?",
      te: "మీరు నాకు సహాయం చేయగలరా?",
      es: "¿Puedes ayudarme?",
      fr: "Pouvez-vous m'aider ?",
      de: "Kannst du mir helfen?",
      ko: "도와주실 수 있나요?",
      "zh-CN": "你能帮我吗？",
      ar: "هل يمكنك مساعدتي؟",
    },
    "how much does this cost?": {
      en: "How much does this cost?",
      ja: "これはいくらですか？",
      hi: "इसकी कीमत कितनी है?",
      te: "దీని ధర ఎంత?",
      es: "¿Cuánto cuesta esto?",
      fr: "Combien ça coûte ?",
      de: "Wie viel kostet das?",
      ko: "이것은 얼마인가요?",
      "zh-CN": "这个多少钱？",
      ar: "كم سعر هذا؟",
    },
    "nice to meet you": {
      en: "Nice to meet you",
      ja: "はじめまして",
      hi: "आपसे मिलकर खुशी हुई",
      te: "మిమ్మల్ని కలవడం చాలా ఆనందంగా ఉంది",
      es: "Mucho gusto",
      fr: "Enchanté",
      de: "Freut mich, dich kennenzulernen",
      ko: "만나서 반갑습니다",
      "zh-CN": "很高兴认识你",
      ar: "تشرفت بمعرفتك",
    },
  };

  const QUICK_PHRASES = [
    "Hello, how are you?",
    "Thank you very much",
    "Where is the train station?",
    "Can you help me?",
    "How much does this cost?",
    "Nice to meet you",
  ];

  const HISTORY_KEY = "translation-tool-history-v1";
  const MAX_HISTORY = 10;

  // DOM references
  const sourceSelect = document.getElementById("source-lang");
  const targetSelect = document.getElementById("target-lang");
  const sourceLabel = document.getElementById("source-label");
  const targetLabel = document.getElementById("target-label");
  const sourceText = document.getElementById("source-text");
  const outputPlaceholder = document.getElementById("output-placeholder");
  const outputText = document.getElementById("output-text");
  const statusText = document.getElementById("status-text");
  const errorBox = document.getElementById("error-box");
  const errorMessage = document.getElementById("error-message");
  const retryBtn = document.getElementById("retry-btn");
  const translateBtn = document.getElementById("translate-btn");
  const swapBtn = document.getElementById("swap-btn");
  const clearBtn = document.getElementById("clear-btn");
  const micBtn = document.getElementById("mic-btn");
  const micLabel = document.getElementById("mic-label");
  const listenBtn = document.getElementById("listen-btn");
  const listenLabel = document.getElementById("listen-label");
  const copyBtn = document.getElementById("copy-btn");
  const copyLabel = document.getElementById("copy-label");
  const charCount = document.getElementById("char-count");
  const quickPhrasesEl = document.getElementById("quick-phrases");
  const translatorView = document.getElementById("translator-view");
  const historyView = document.getElementById("history-view");
  const historyToggleBtn = document.getElementById("history-toggle-btn");
  const historyToggleLabel = document.getElementById("history-toggle-label");
  const backToTranslatorBtn = document.getElementById("back-to-translator-btn");
  const historySearchInput = document.getElementById("history-search");
  const historySummaryEl = document.getElementById("history-summary");
  const historyListEl = document.getElementById("history-list");
  const emptyHistoryEl = document.getElementById("empty-history");
  const clearHistoryBtn = document.getElementById("clear-history-btn");
  const historyCountEl = document.getElementById("history-count");
  const konjacMark = document.getElementById("konjac-mark");

  let isHistoryOpen = false;

  let currentTranslation = "";
  let copyTimer = null;
  let activeRequest = null;
  let recognition = null;
  let isListening = false;
  let isSpeaking = false;

  const langByCode = (code) => LANGUAGES.find((lang) => lang.code === code) || LANGUAGES[0];

  function populateSelects() {
    LANGUAGES.forEach((lang) => {
      const srcOpt = new Option(lang.label, lang.code);
      const tgtOpt = new Option(lang.label, lang.code);
      sourceSelect.add(srcOpt);
      targetSelect.add(tgtOpt);
    });
    sourceSelect.value = "en";
    targetSelect.value = "ja";
    syncLanguageMeta();
  }

  function syncLanguageMeta() {
    const src = langByCode(sourceSelect.value);
    const tgt = langByCode(targetSelect.value);
    sourceLabel.textContent = src.label;
    targetLabel.textContent = tgt.label;
    sourceText.dir = src.rtl ? "rtl" : "ltr";
    outputText.dir = tgt.rtl ? "rtl" : "ltr";
  }

  function updateInputControls() {
    const len = sourceText.value.length;
    charCount.textContent = `${len} / 500`;
    clearBtn.hidden = len === 0;
  }

  function setBusy(busy) {
    translateBtn.disabled = busy;
    translateBtn.textContent = busy ? "Translating..." : "Translate";
    konjacMark.classList.toggle("is-working", busy);
  }

  function showError(message) {
    errorMessage.textContent = message;
    errorBox.hidden = false;
    outputText.hidden = true;
    outputPlaceholder.hidden = true;
    currentTranslation = "";
    listenBtn.disabled = true;
    copyBtn.disabled = true;
    statusText.textContent = "";
  }

  function showOutput(text, status) {
    clearTimeout(copyTimer);
    copyLabel.textContent = "Copy";
    currentTranslation = text;
    errorBox.hidden = true;
    outputPlaceholder.hidden = true;
    outputText.textContent = text;
    outputText.hidden = false;
    statusText.textContent = status;
    listenBtn.disabled = false;
    copyBtn.disabled = false;
  }

  function cancelActiveRequest() {
    if (activeRequest) {
      const stale = activeRequest;
      activeRequest = null;
      stale.abort();
    }
    setBusy(false);
  }

  function resetOutput() {
    cancelActiveRequest();
    stopSpeech();
    clearTimeout(copyTimer);
    copyLabel.textContent = "Copy";
    currentTranslation = "";
    errorBox.hidden = true;
    outputText.hidden = true;
    outputText.textContent = "";
    outputPlaceholder.hidden = false;
    statusText.textContent = "";
    listenBtn.disabled = true;
    copyBtn.disabled = true;
  }

  function lookupPhrasebook(text, srcCode, tgtCode) {
    const normalized = text.trim().toLowerCase();
    for (const entries of Object.values(PHRASEBOOK)) {
      const srcVal = entries[srcCode];
      if (srcVal && srcVal.toLowerCase() === normalized && entries[tgtCode]) {
        return entries[tgtCode];
      }
    }
    return null;
  }

  function decodeHtmlEntities(value) {
    const parser = new DOMParser();
    const doc = parser.parseFromString(value, "text/html");
    return doc.documentElement.textContent || value;
  }

  async function fetchGoogleTranslation(text, srcCode, tgtCode, signal) {
    const url = new URL("https://translate.googleapis.com/translate_a/single");
    url.searchParams.set("client", "gtx");
    url.searchParams.set("sl", srcCode);
    url.searchParams.set("tl", tgtCode);
    url.searchParams.set("dt", "t");
    url.searchParams.set("q", text);

    const response = await fetch(url.toString(), { signal });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    if (!Array.isArray(data) || !Array.isArray(data[0])) {
      throw new Error("Unexpected translation response format.");
    }

    const translated = data[0]
      .map((part) => (Array.isArray(part) && part[0] ? part[0] : ""))
      .join("")
      .trim();

    if (!translated) {
      throw new Error("No translation came back from the service.");
    }
    return translated;
  }

  async function fetchMyMemoryTranslation(text, srcCode, tgtCode, signal) {
    const url = new URL("https://api.mymemory.translated.net/get");
    url.searchParams.set("q", text);
    url.searchParams.set("langpair", `${srcCode}|${tgtCode}`);

    const response = await fetch(url.toString(), { signal });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    if (data.responseStatus && Number(data.responseStatus) >= 400) {
      throw new Error(data.responseDetails || "Translation service returned an error.");
    }

    const translated = data.responseData && data.responseData.translatedText;
    if (!translated) {
      throw new Error("No translation came back from the service.");
    }
    return decodeHtmlEntities(translated).trim();
  }

  async function translateText() {
    cancelActiveRequest();

    const raw = sourceText.value.trim();
    if (!raw) {
      showError("Type a word or sentence first, then press Translate.");
      sourceText.focus();
      return;
    }

    const srcCode = sourceSelect.value;
    const tgtCode = targetSelect.value;

    stopSpeech();

    if (srcCode === tgtCode) {
      showOutput(raw, "Same language selected");
      return;
    }

    const controller = new AbortController();
    activeRequest = controller;
    const timeoutId = setTimeout(() => controller.abort(), 9000);

    setBusy(true);
    statusText.textContent = "Translating...";
    errorBox.hidden = true;

    try {
      let cleanText;
      try {
        cleanText = await fetchGoogleTranslation(raw, srcCode, tgtCode, controller.signal);
      } catch (primaryErr) {
        if (primaryErr.name === "AbortError") {
          throw primaryErr;
        }
        cleanText = await fetchMyMemoryTranslation(raw, srcCode, tgtCode, controller.signal);
      }

      showOutput(cleanText, "Translated live");
      saveHistoryEntry({ src: srcCode, tgt: tgtCode, input: raw, output: cleanText });
    } catch (err) {
      if (err.name === "AbortError" && activeRequest !== controller) {
        return;
      }

      const offlineMatch = lookupPhrasebook(raw, srcCode, tgtCode);
      if (offlineMatch) {
        showOutput(offlineMatch, "Offline phrasebook");
        saveHistoryEntry({ src: srcCode, tgt: tgtCode, input: raw, output: offlineMatch });
      } else if (err.name === "AbortError") {
        showError("Translation timed out. Check your internet connection and try again.");
      } else {
        showError("Could not reach the translation service. Check your connection or try a quick phrase below.");
      }
    } finally {
      clearTimeout(timeoutId);
      if (activeRequest === controller) {
        activeRequest = null;
        setBusy(false);
      }
    }
  }

  function swapLanguages() {
    cancelActiveRequest();
    stopSpeech();
    const prevSrc = sourceSelect.value;
    sourceSelect.value = targetSelect.value;
    targetSelect.value = prevSrc;
    syncLanguageMeta();

    if (currentTranslation) {
      const prevInput = sourceText.value.trim();
      sourceText.value = currentTranslation;
      updateInputControls();
      showOutput(prevInput, "Swapped");
    } else {
      resetOutput();
    }
  }

  function stopSpeech() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    isSpeaking = false;
    listenBtn.setAttribute("aria-pressed", "false");
    listenLabel.textContent = "Listen";
  }

  function toggleSpeech() {
    if (!currentTranslation) return;

    if (!("speechSynthesis" in window)) {
      statusText.textContent = "Speech playback is not supported in this browser.";
      return;
    }

    if (isSpeaking) {
      stopSpeech();
      return;
    }

    stopSpeech();
    const utterance = new SpeechSynthesisUtterance(currentTranslation);
    const targetLang = langByCode(targetSelect.value);
    utterance.lang = targetLang.speech;

    const voices = window.speechSynthesis.getVoices();
    const exactVoice = voices.find((voice) => voice.lang.toLowerCase() === targetLang.speech.toLowerCase());
    const prefixVoice = voices.find((voice) => voice.lang.toLowerCase().startsWith(targetLang.code.split("-")[0]));
    if (exactVoice || prefixVoice) {
      utterance.voice = exactVoice || prefixVoice;
    }

    utterance.onstart = () => {
      isSpeaking = true;
      listenBtn.setAttribute("aria-pressed", "true");
      listenLabel.textContent = "Stop";
    };
    utterance.onend = () => stopSpeech();
    utterance.onerror = () => {
      stopSpeech();
      statusText.textContent = "Could not play audio for this language.";
    };

    window.speechSynthesis.speak(utterance);
  }

  async function copyTranslation() {
    if (!currentTranslation) return;
    let copied = false;

    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(currentTranslation);
        copied = true;
      } catch {
        copied = false;
      }
    }

    if (!copied) {
      const helper = document.createElement("textarea");
      helper.value = currentTranslation;
      helper.setAttribute("readonly", "");
      helper.style.position = "fixed";
      helper.style.opacity = "0";
      document.body.appendChild(helper);
      helper.select();
      try {
        copied = document.execCommand("copy");
      } catch {
        copied = false;
      }
      document.body.removeChild(helper);
    }

    clearTimeout(copyTimer);
    if (copied) {
      copyLabel.textContent = "Copied";
      copyTimer = setTimeout(() => {
        copyLabel.textContent = "Copy";
      }, 1800);
    } else {
      statusText.textContent = "Copy failed. Select the text manually.";
    }
  }

  function setupVoiceInput() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    micBtn.hidden = false;
    recognition = new SpeechRecognition();
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      isListening = true;
      micBtn.setAttribute("aria-pressed", "true");
      micLabel.textContent = "Listening...";
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      sourceText.value = transcript.slice(0, 500);
      updateInputControls();
      translateText();
    };

    recognition.onerror = (event) => {
      if (event.error === "not-allowed") {
        showError("Microphone access was blocked. Allow microphone permission in your browser and try again.");
      } else if (event.error !== "aborted") {
        statusText.textContent = "Could not hear clearly. Try speaking again.";
      }
    };

    recognition.onend = () => {
      isListening = false;
      micBtn.setAttribute("aria-pressed", "false");
      micLabel.textContent = "Speak";
    };

    micBtn.addEventListener("click", () => {
      if (isListening) {
        recognition.stop();
        return;
      }
      stopSpeech();
      recognition.lang = langByCode(sourceSelect.value).speech;
      try {
        recognition.start();
      } catch {
        statusText.textContent = "Microphone is busy. Wait a moment and try again.";
      }
    });
  }

  function renderQuickPhrases() {
    QUICK_PHRASES.forEach((phrase) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "phrase-chip";
      btn.textContent = phrase;
      btn.addEventListener("click", () => {
        if (sourceSelect.value !== "en") {
          sourceSelect.value = "en";
          if (targetSelect.value === "en") {
            targetSelect.value = "ja";
          }
          syncLanguageMeta();
        }
        sourceText.value = phrase;
        updateInputControls();
        if (window.matchMedia("(max-width: 720px)").matches) {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
        translateText();
      });
      quickPhrasesEl.appendChild(btn);
    });
  }

  function loadHistory() {
    try {
      const raw = localStorage.getItem(HISTORY_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function persistHistory(items) {
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota or private-browsing errors.
    }
  }

  function saveHistoryEntry(entry) {
    const existing = loadHistory().filter(
      (item) =>
        !(
          item.src === entry.src &&
          item.tgt === entry.tgt &&
          item.input.toLowerCase() === entry.input.toLowerCase()
        )
    );
    const entryId = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const updated = [{ ...entry, id: entryId, savedAt: Date.now() }, ...existing].slice(0, MAX_HISTORY);
    persistHistory(updated);
    renderHistory(updated);
  }

  function formatSavedTime(timestamp) {
    if (!timestamp) return "";
    const diffSec = Math.max(0, Math.floor((Date.now() - timestamp) / 1000));
    if (diffSec < 60) return "Just now";
    const diffMin = Math.floor(diffSec / 60);
    if (diffMin < 60) return `${diffMin}m ago`;
    const diffHr = Math.floor(diffMin / 60);
    if (diffHr < 24) return `${diffHr}h ago`;
    return new Date(timestamp).toLocaleDateString();
  }

  function setHistoryOpen(open) {
    isHistoryOpen = open;
    translatorView.hidden = open;
    historyView.hidden = !open;
    historyToggleBtn.setAttribute("aria-expanded", String(open));
    historyToggleLabel.textContent = open ? "Translator" : "History";
    if (open) {
      renderHistory();
      window.scrollTo({ top: 0, behavior: "smooth" });
      historySearchInput.focus();
    } else {
      sourceText.focus();
    }
  }

  function removeHistoryEntry(entryKey) {
    const updated = loadHistory().filter((item) => (item.id || String(item.savedAt)) !== entryKey);
    persistHistory(updated);
    renderHistory(updated);
  }

  function renderHistory(items = loadHistory()) {
    if (items.length === 0) {
      historySearchInput.value = "";
    }
    const query = historySearchInput.value.trim().toLowerCase();
    const filtered = query
      ? items.filter((item) => {
          const srcName = langByCode(item.src).label.toLowerCase();
          const tgtName = langByCode(item.tgt).label.toLowerCase();
          return (
            item.input.toLowerCase().includes(query) ||
            item.output.toLowerCase().includes(query) ||
            srcName.includes(query) ||
            tgtName.includes(query)
          );
        })
      : items;

    historyListEl.innerHTML = "";
    historyCountEl.textContent = String(items.length);
    clearHistoryBtn.hidden = items.length === 0;
    historySearchInput.hidden = items.length === 0;

    if (items.length === 0) {
      historySummaryEl.textContent = "No saved translations yet.";
      emptyHistoryEl.textContent = "Translations you run are saved here for quick replay.";
      emptyHistoryEl.hidden = false;
      return;
    }

    historySummaryEl.textContent = query
      ? `Showing ${filtered.length} of ${items.length} saved translation${items.length === 1 ? "" : "s"}.`
      : `${items.length} saved translation${items.length === 1 ? "" : "s"} stored on this device.`;

    if (filtered.length === 0) {
      emptyHistoryEl.textContent = `No saved translations match "${historySearchInput.value.trim()}".`;
      emptyHistoryEl.hidden = false;
      return;
    }

    emptyHistoryEl.hidden = true;

    filtered.forEach((item) => {
      const row = document.createElement("div");
      row.className = "history-row";

      const openBtn = document.createElement("button");
      openBtn.type = "button";
      openBtn.className = "history-item";

      const srcSpan = document.createElement("span");
      srcSpan.className = "history-src";
      srcSpan.textContent = item.input;

      const tgtSpan = document.createElement("span");
      tgtSpan.className = "history-tgt";
      tgtSpan.textContent = item.output;

      const metaSpan = document.createElement("span");
      metaSpan.className = "history-meta";
      const timeLabel = formatSavedTime(item.savedAt);
      const pairLabel = `${langByCode(item.src).label} to ${langByCode(item.tgt).label}`;
      metaSpan.textContent = timeLabel ? `${pairLabel}, ${timeLabel}` : pairLabel;

      openBtn.append(srcSpan, tgtSpan, metaSpan);
      openBtn.addEventListener("click", () => {
        cancelActiveRequest();
        sourceSelect.value = item.src;
        targetSelect.value = item.tgt;
        syncLanguageMeta();
        sourceText.value = item.input;
        updateInputControls();
        showOutput(item.output, "Restored from history");
        setHistoryOpen(false);
      });

      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "history-remove-btn";
      removeBtn.textContent = "Remove";
      removeBtn.setAttribute("aria-label", `Remove "${item.input}" from history`);
      removeBtn.addEventListener("click", () => removeHistoryEntry(item.id || String(item.savedAt)));

      row.append(openBtn, removeBtn);
      historyListEl.appendChild(row);
    });
  }

  // Event wiring
  sourceSelect.addEventListener("change", () => {
    syncLanguageMeta();
    if (sourceText.value.trim()) {
      translateText();
    }
  });

  targetSelect.addEventListener("change", () => {
    syncLanguageMeta();
    if (sourceText.value.trim()) {
      translateText();
    }
  });

  sourceText.addEventListener("input", () => {
    updateInputControls();
    if (!sourceText.value.trim()) {
      resetOutput();
    }
  });

  sourceText.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
      event.preventDefault();
      translateText();
    }
  });

  translateBtn.addEventListener("click", translateText);
  retryBtn.addEventListener("click", translateText);
  swapBtn.addEventListener("click", swapLanguages);

  clearBtn.addEventListener("click", () => {
    sourceText.value = "";
    updateInputControls();
    resetOutput();
    sourceText.focus();
  });

  listenBtn.addEventListener("click", toggleSpeech);
  copyBtn.addEventListener("click", copyTranslation);

  clearHistoryBtn.addEventListener("click", () => {
    historySearchInput.value = "";
    persistHistory([]);
    renderHistory([]);
  });

  historyToggleBtn.addEventListener("click", () => setHistoryOpen(!isHistoryOpen));
  backToTranslatorBtn.addEventListener("click", () => setHistoryOpen(false));
  historySearchInput.addEventListener("input", () => renderHistory());

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isHistoryOpen) {
      setHistoryOpen(false);
    }
  });

  // Initialize
  populateSelects();
  updateInputControls();
  renderQuickPhrases();
  renderHistory();
  setupVoiceInput();
})();
