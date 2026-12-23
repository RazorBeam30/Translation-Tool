(() => {
  const LANGUAGES = [
    { code: "en", label: "English", speech: "en-US", rtl: false },
    { code: "es", label: "Spanish", speech: "es-ES", rtl: false },
    { code: "fr", label: "French", speech: "fr-FR", rtl: false },
    { code: "de", label: "German", speech: "de-DE", rtl: false },
    { code: "ja", label: "Japanese", speech: "ja-JP", rtl: false },
    { code: "pt", label: "Portuguese", speech: "pt-BR", rtl: false },
    { code: "hi", label: "Hindi", speech: "hi-IN", rtl: false },
    { code: "te", label: "Telugu", speech: "te-IN", rtl: false },
    { code: "ko", label: "Korean", speech: "ko-KR", rtl: false },
    { code: "zh-CN", label: "Chinese (Simplified)", speech: "zh-CN", rtl: false },
    { code: "ar", label: "Arabic", speech: "ar-SA", rtl: true },
  ];

  // Offline Konjac phrasebook for instant demos and network fallback.
  const PHRASEBOOK = {
    "where is the train station?": {
      en: "Where is the train station?",
      es: "¿Dónde está la estación de tren?",
      fr: "Où est la gare ?",
      de: "Wo ist der Bahnhof?",
      ja: "駅はどこですか？",
      pt: "Onde fica a estação de trem?",
      hi: "रेलवे स्टेशन कहाँ है?",
      te: "రైల్వే స్టేషన్ ఎక్కడ ఉంది?",
      ko: "기차역이 어디에 있나요?",
      "zh-CN": "火车站在哪里？",
      ar: "أين محطة القطار؟",
    },
    "hello, how are you?": {
      en: "Hello, how are you?",
      es: "Hola, ¿cómo estás?",
      fr: "Bonjour, comment allez-vous ?",
      de: "Hallo, wie geht es dir?",
      ja: "こんにちは、お元気ですか？",
      pt: "Olá, como você está?",
      hi: "नमस्ते, आप कैसे हैं?",
      te: "నమస్కారం, మీరు ఎలా ఉన్నారు?",
      ko: "안녕하세요, 잘 지내세요?",
      "zh-CN": "你好，你好吗？",
      ar: "مرحباً، كيف حالك؟",
    },
    "thank you very much": {
      en: "Thank you very much",
      es: "Muchas gracias",
      fr: "Merci beaucoup",
      de: "Vielen Dank",
      ja: "どうもありがとうございます",
      pt: "Muito obrigado",
      hi: "आपका बहुत धन्यवाद",
      te: "చాలా ధన్యవాదాలు",
      ko: "정말 감사합니다",
      "zh-CN": "非常感谢",
      ar: "شكراً جزيلاً",
    },
    "can you help me?": {
      en: "Can you help me?",
      es: "¿Puedes ayudarme?",
      fr: "Pouvez-vous m'aider ?",
      de: "Kannst du mir helfen?",
      ja: "手伝ってもらえますか？",
      pt: "Você pode me ajudar?",
      hi: "क्या आप मेरी मदद कर सकते हैं?",
      te: "మీరు నాకు సహాయం చేయగలరా?",
      ko: "도와주실 수 있나요?",
      "zh-CN": "你能帮我吗？",
      ar: "هل يمكنك مساعدتي؟",
    },
    "how much does this cost?": {
      en: "How much does this cost?",
      es: "¿Cuánto cuesta esto?",
      fr: "Combien ça coûte ?",
      de: "Wie viel kostet das?",
      ja: "これはいくらですか？",
      pt: "Quanto custa isso?",
      hi: "इसकी कीमत कितनी है?",
      te: "దీని ధర ఎంత?",
      ko: "이것은 얼마인가요?",
      "zh-CN": "这个多少钱？",
      ar: "كم سعر هذا؟",
    },
    "nice to meet you": {
      en: "Nice to meet you",
      es: "Mucho gusto",
      fr: "Enchanté",
      de: "Freut mich, dich kennenzulernen",
      ja: "はじめまして",
      pt: "Prazer em conhecê-lo",
      hi: "आपसे मिलकर खुशी हुई",
      te: "మిమ్మల్ని కలవడం చాలా ఆనందంగా ఉంది",
      ko: "만나서 반갑습니다",
      "zh-CN": "很高兴认识你",
      ar: "تشرفت بمعرفتك",
    },
  };

  const EXAMPLE_PHRASES = [
    "Where is the train station?",
    "Hello, how are you?",
    "Thank you very much",
    "Can you help me?",
    "How much does this cost?",
    "Nice to meet you",
  ];

  const HISTORY_KEY = "translation-tool-history-v1";
  const MAX_HISTORY = 10;
  const MAX_CHARS = 5000;

  // Navigation & Views
  const brandHomeBtn = document.getElementById("brand-home-btn");
  const navHome = document.getElementById("nav-home");
  const navTranslator = document.getElementById("nav-translator");
  const navHistory = document.getElementById("nav-history");
  const startTranslatingBtn = document.getElementById("start-translating-btn");
  const homeView = document.getElementById("home-view");
  const translatorView = document.getElementById("translator-view");
  const historyView = document.getElementById("history-view");

  // Translator DOM
  const sourceSelector = document.getElementById("source-selector");
  const targetSelector = document.getElementById("target-selector");
  const sourceSelectedText = document.getElementById("source-selected-text");
  const targetSelectedText = document.getElementById("target-selected-text");
  const sourceChevron = document.getElementById("source-chevron");
  const targetChevron = document.getElementById("target-chevron");
  const sourceBox = document.getElementById("source-box");
  const sourceText = document.getElementById("source-text");
  const listeningOverlay = document.getElementById("listening-overlay");
  const listeningTitle = document.getElementById("listening-title");
  const listeningDetail = document.getElementById("listening-detail");
  const validationRow = document.getElementById("validation-row");
  const validationMessage = document.getElementById("validation-message");
  const micBtn = document.getElementById("mic-btn");
  const micIcon = document.getElementById("mic-icon");
  const micLabel = document.getElementById("mic-label");
  const clearBtn = document.getElementById("clear-btn");
  const clearIcon = document.getElementById("clear-icon");
  const charCount = document.getElementById("char-count");
  const swapBtn = document.getElementById("swap-btn");

  const outputPlaceholder = document.getElementById("output-placeholder");
  const outputText = document.getElementById("output-text");
  const translatingBlock = document.getElementById("translating-block");
  const translatingLabel = document.getElementById("translating-label");
  const errorBlock = document.getElementById("error-block");
  const errorTitle = document.getElementById("error-title");
  const errorDetail = document.getElementById("error-detail");
  const listenBtn = document.getElementById("listen-btn");
  const listenIcon = document.getElementById("listen-icon");
  const listenLabel = document.getElementById("listen-label");
  const copyBtn = document.getElementById("copy-btn");
  const copyIcon = document.getElementById("copy-icon");
  const copyLabel = document.getElementById("copy-label");
  const statusIndicator = document.getElementById("status-indicator");
  const statusIcon = document.getElementById("status-icon");
  const statusText = document.getElementById("status-text");

  const exampleBtn = document.getElementById("example-btn");
  const translateBtn = document.getElementById("translate-btn");
  const translateBtnLabel = document.getElementById("translate-btn-label");
  const translateBtnIcon = document.getElementById("translate-btn-icon");

  // Searchable Language Popover
  const langMenu = document.getElementById("lang-menu");
  const langSearch = document.getElementById("lang-search");
  const langOptionsEl = document.getElementById("lang-options");

  // History DOM
  const backToTranslatorBtn = document.getElementById("back-to-translator-btn");
  const clearHistoryBtn = document.getElementById("clear-history-btn");
  const historySummaryEl = document.getElementById("history-summary");
  const historySearchWrap = document.getElementById("history-search-wrap");
  const historySearchInput = document.getElementById("history-search");
  const historyListEl = document.getElementById("history-list");
  const emptyHistoryEl = document.getElementById("empty-history");
  const historyCountEl = document.getElementById("history-count");

  // App State
  let currentView = "home";
  let sourceCode = "auto";
  let detectedSourceCode = null;
  let targetCode = "es";
  let openMenuSide = null; // "source" | "target" | null
  let currentTranslation = "";
  let exampleIndex = 0;
  let copyTimer = null;
  let activeRequest = null;
  let recognition = null;
  let isListening = false;
  let isSpeaking = false;
  let currentAudio = null;
  let speechSessionId = 0;
  let cachedVoices = [];
  let speechTranscriptBuffer = "";
  let stoppedManually = false;

  const langByCode = (code) => LANGUAGES.find((lang) => lang.code === code) || null;
  const labelForCode = (code) => {
    if (code === "auto") return "Detect Language";
    const found = langByCode(code);
    return found ? found.label : code;
  };

  // --- Navigation ---
  function setView(view) {
    currentView = view;
    closeLangMenu();

    homeView.hidden = view !== "home";
    translatorView.hidden = view !== "translator";
    historyView.hidden = view !== "history";

    [
      [navHome, "home"],
      [navTranslator, "translator"],
      [navHistory, "history"],
    ].forEach(([btn, name]) => {
      const active = name === view;
      btn.classList.toggle("is-active", active);
      if (active) {
        btn.setAttribute("aria-current", "page");
      } else {
        btn.removeAttribute("aria-current");
      }
    });

    if (view === "history") {
      renderHistory();
      if (!historySearchWrap.hidden) {
        historySearchInput.focus();
      }
    } else if (view === "translator") {
      sourceText.focus();
    }

    window.scrollTo({ top: 0, behavior: "auto" });
  }

  // --- Language Sync & Searchable Dropdown ---
  function syncLanguageUI() {
    if (sourceCode === "auto") {
      if (detectedSourceCode) {
        sourceSelectedText.textContent = `${labelForCode(detectedSourceCode)} · Detected`;
      } else {
        sourceSelectedText.textContent = "Detect Language";
      }
    } else {
      sourceSelectedText.textContent = labelForCode(sourceCode);
    }

    targetSelectedText.textContent = labelForCode(targetCode);

    const effectiveSrc = langByCode(sourceCode === "auto" ? detectedSourceCode || "en" : sourceCode);
    const effectiveTgt = langByCode(targetCode);
    sourceText.dir = effectiveSrc && effectiveSrc.rtl ? "rtl" : "ltr";
    outputText.dir = effectiveTgt && effectiveTgt.rtl ? "rtl" : "ltr";
  }

  function openLangMenu(side) {
    if (openMenuSide === side) {
      closeLangMenu();
      return;
    }

    openMenuSide = side;
    const isSource = side === "source";
    langMenu.classList.toggle("is-source", isSource);
    langMenu.classList.toggle("is-target", !isSource);
    langMenu.hidden = false;

    sourceSelector.setAttribute("aria-expanded", String(isSource));
    targetSelector.setAttribute("aria-expanded", String(!isSource));
    sourceChevron.src = isSource ? "assets/chevron-up.svg" : "assets/chevron-down.svg";
    targetChevron.src = !isSource ? "assets/chevron-up.svg" : "assets/chevron-down.svg";

    langSearch.value = "";
    renderLangOptions();
    langSearch.focus();
  }

  function closeLangMenu() {
    if (!openMenuSide) return;
    openMenuSide = null;
    langMenu.hidden = true;
    sourceSelector.setAttribute("aria-expanded", "false");
    targetSelector.setAttribute("aria-expanded", "false");
    sourceChevron.src = "assets/chevron-down.svg";
    targetChevron.src = "assets/chevron-down.svg";
  }

  function renderLangOptions() {
    const query = langSearch.value.trim().toLowerCase();
    const isSource = openMenuSide === "source";
    const selected = isSource ? sourceCode : targetCode;

    const pool = isSource
      ? [{ code: "auto", label: "Detect Language" }, ...LANGUAGES]
      : LANGUAGES;

    const filtered = query
      ? pool.filter((item) => item.label.toLowerCase().includes(query))
      : pool;

    langOptionsEl.innerHTML = "";

    if (filtered.length === 0) {
      const empty = document.createElement("p");
      empty.className = "lang-empty";
      empty.textContent = `No languages match "${langSearch.value.trim()}".`;
      langOptionsEl.appendChild(empty);
      return;
    }

    filtered.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "lang-option";
      btn.setAttribute("role", "option");
      const isSelected = item.code === selected;
      btn.setAttribute("aria-selected", String(isSelected));

      const name = document.createElement("span");
      name.textContent = item.label;
      btn.appendChild(name);

      if (isSelected) {
        const check = document.createElement("img");
        check.src = "assets/icon-check.svg";
        check.width = 16;
        check.height = 16;
        check.alt = "";
        check.setAttribute("aria-hidden", "true");
        btn.appendChild(check);
      }

      btn.addEventListener("click", () => {
        if (isSource) {
          sourceCode = item.code;
          detectedSourceCode = null;
        } else {
          targetCode = item.code;
        }
        syncLanguageUI();
        closeLangMenu();

        if (sourceText.value.trim()) {
          translateText();
        }
      });

      langOptionsEl.appendChild(btn);
    });
  }

  // --- UI State Helpers ---
  function updateInputControls() {
    const len = sourceText.value.length;
    charCount.textContent = `${len.toLocaleString()} / ${MAX_CHARS.toLocaleString()}`;
    const hasText = len > 0;
    clearBtn.disabled = !hasText && validationRow.hidden;
    clearIcon.src = clearBtn.disabled ? "assets/icon-clear-muted.svg" : "assets/icon-clear-active.svg";
  }

  function clearValidation() {
    sourceBox.classList.remove("is-invalid");
    validationRow.hidden = true;
    updateInputControls();
  }

  function showValidation(message) {
    sourceBox.classList.add("is-invalid");
    validationMessage.textContent = message;
    validationRow.hidden = false;
    updateInputControls();
  }

  function setOutputActionsEnabled(enabled) {
    listenBtn.disabled = !enabled;
    copyBtn.disabled = !enabled;
    listenIcon.src = enabled ? "assets/icon-listen-active.svg" : "assets/icon-listen-muted.svg";
    copyIcon.src = enabled ? "assets/icon-copy-active.svg" : "assets/icon-copy-muted.svg";
  }

  function resetCopyState() {
    clearTimeout(copyTimer);
    copyLabel.textContent = "Copy translation";
  }

  function setPrimaryButtonMode(mode) {
    // mode: "ready" | "busy" | "retry" | "disabled"
    translateBtn.classList.remove("is-busy");
    translateBtn.disabled = false;
    translateBtnIcon.classList.remove("spin-icon");
    translateBtnIcon.hidden = false;

    if (mode === "busy") {
      translateBtn.disabled = true;
      translateBtn.classList.add("is-busy");
      translateBtnLabel.textContent = "Translating…";
      translateBtnIcon.src = "assets/icon-spinner-btn.svg";
      translateBtnIcon.classList.add("spin-icon");
    } else if (mode === "retry") {
      translateBtnLabel.textContent = "Try again";
      translateBtnIcon.src = "assets/arrow-right.svg";
    } else if (mode === "disabled") {
      translateBtn.disabled = true;
      translateBtnLabel.textContent = "Translate";
      translateBtnIcon.hidden = true;
    } else {
      translateBtnLabel.textContent = "Translate";
      translateBtnIcon.src = "assets/arrow-right.svg";
    }
  }

  function setStatusIndicator(text, showCheck = true) {
    if (!text) {
      statusIndicator.hidden = true;
      return;
    }
    statusText.textContent = text;
    statusIcon.hidden = !showCheck;
    statusIndicator.hidden = false;
  }

  function showTranslating() {
    stopSpeech();
    resetCopyState();
    currentTranslation = "";
    outputPlaceholder.hidden = true;
    outputText.hidden = true;
    errorBlock.hidden = true;
    translatingLabel.textContent = `Translating to ${labelForCode(targetCode)}…`;
    translatingBlock.hidden = false;
    setOutputActionsEnabled(false);
    setStatusIndicator("");
    setPrimaryButtonMode("busy");
  }

  function showOutput(text, statusLabel = "Translated") {
    resetCopyState();
    currentTranslation = text;
    translatingBlock.hidden = true;
    errorBlock.hidden = true;
    outputPlaceholder.hidden = true;
    outputText.textContent = text;
    outputText.hidden = false;
    setOutputActionsEnabled(true);
    setStatusIndicator(statusLabel, true);
    setPrimaryButtonMode("ready");
  }

  function showError(title, detail) {
    resetCopyState();
    currentTranslation = "";
    translatingBlock.hidden = true;
    outputPlaceholder.hidden = true;
    outputText.hidden = true;
    errorTitle.textContent = title;
    errorDetail.textContent = detail;
    errorBlock.hidden = false;
    setOutputActionsEnabled(false);
    setStatusIndicator("");
    setPrimaryButtonMode("retry");
  }

  function cancelActiveRequest() {
    if (activeRequest) {
      const stale = activeRequest;
      activeRequest = null;
      stale.abort();
    }
    if (!isListening) {
      setPrimaryButtonMode("ready");
    }
  }

  function resetOutput() {
    cancelActiveRequest();
    stopSpeech();
    resetCopyState();
    currentTranslation = "";
    translatingBlock.hidden = true;
    errorBlock.hidden = true;
    outputText.hidden = true;
    outputText.textContent = "";
    outputPlaceholder.hidden = false;
    setOutputActionsEnabled(false);
    setStatusIndicator("");
    if (!isListening) {
      setPrimaryButtonMode("ready");
    }
  }

  // --- Translation Logic (Preserved + Auto-Detect) ---
  function guessScriptLang(text) {
    if (/[\u3040-\u30ff]/.test(text)) return "ja";
    if (/[\u0900-\u097f]/.test(text)) return "hi";
    if (/[\u0c00-\u0c7f]/.test(text)) return "te";
    if (/[\uac00-\ud7af]/.test(text)) return "ko";
    if (/[\u4e00-\u9fff]/.test(text)) return "zh-CN";
    if (/[\u0600-\u06ff]/.test(text)) return "ar";
    return "en";
  }

  function lookupPhrasebook(text, srcCode, tgtCode) {
    const normalized = text.trim().toLowerCase();
    for (const entries of Object.values(PHRASEBOOK)) {
      if (srcCode === "auto") {
        for (const [code, value] of Object.entries(entries)) {
          if (value.toLowerCase() === normalized && entries[tgtCode]) {
            return { text: entries[tgtCode], detected: code };
          }
        }
      } else {
        const srcVal = entries[srcCode];
        if (srcVal && srcVal.toLowerCase() === normalized && entries[tgtCode]) {
          return { text: entries[tgtCode], detected: srcCode };
        }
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

    const detected = typeof data[2] === "string" ? data[2] : null;
    return { text: translated, detected };
  }

  async function fetchMyMemoryTranslation(text, srcCode, tgtCode, signal) {
    const effectiveSrc = srcCode === "auto" ? guessScriptLang(text) : srcCode;
    const url = new URL("https://api.mymemory.translated.net/get");
    url.searchParams.set("q", text);
    url.searchParams.set("langpair", `${effectiveSrc}|${tgtCode}`);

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

    return { text: decodeHtmlEntities(translated).trim(), detected: effectiveSrc };
  }

  async function translateText() {
    cancelActiveRequest();
    closeLangMenu();

    const raw = sourceText.value.trim();
    if (!raw) {
      showValidation("Enter text or use the microphone to continue.");
      sourceText.focus();
      return;
    }

    clearValidation();
    stopSpeech();

    if (sourceCode !== "auto" && sourceCode === targetCode) {
      showOutput(raw, "Same language");
      return;
    }

    const controller = new AbortController();
    activeRequest = controller;
    const timeoutId = setTimeout(() => controller.abort(), 9000);

    showTranslating();

    try {
      let result;
      try {
        result = await fetchGoogleTranslation(raw, sourceCode, targetCode, controller.signal);
      } catch (primaryErr) {
        if (primaryErr.name === "AbortError") {
          throw primaryErr;
        }
        result = await fetchMyMemoryTranslation(raw, sourceCode, targetCode, controller.signal);
      }

      if (sourceCode === "auto" && result.detected && langByCode(result.detected)) {
        detectedSourceCode = result.detected;
        syncLanguageUI();
      }

      const historySrc = sourceCode === "auto" ? result.detected || guessScriptLang(raw) : sourceCode;
      showOutput(result.text, "Translated");
      saveHistoryEntry({ src: historySrc, tgt: targetCode, input: raw, output: result.text });
    } catch (err) {
      if (err.name === "AbortError" && activeRequest !== controller) {
        return;
      }

      const offlineMatch = lookupPhrasebook(raw, sourceCode, targetCode);
      if (offlineMatch) {
        if (sourceCode === "auto" && offlineMatch.detected && langByCode(offlineMatch.detected)) {
          detectedSourceCode = offlineMatch.detected;
          syncLanguageUI();
        }
        const historySrc = sourceCode === "auto" ? offlineMatch.detected : sourceCode;
        showOutput(offlineMatch.text, "Offline phrasebook");
        saveHistoryEntry({ src: historySrc, tgt: targetCode, input: raw, output: offlineMatch.text });
      } else if (err.name === "AbortError") {
        showError("Couldn’t translate", "The request timed out. Check your connection and try again.");
      } else {
        showError("Couldn’t translate", "Check your connection and try again.");
      }
    } finally {
      clearTimeout(timeoutId);
      if (activeRequest === controller) {
        activeRequest = null;
      }
    }
  }

  function swapLanguages() {
    cancelActiveRequest();
    stopSpeech();
    closeLangMenu();
    clearValidation();

    const effectiveSrc = sourceCode === "auto" ? detectedSourceCode || "en" : sourceCode;
    const prevTarget = targetCode;

    sourceCode = prevTarget;
    targetCode = effectiveSrc;
    detectedSourceCode = null;
    syncLanguageUI();

    if (currentTranslation) {
      const prevInput = sourceText.value.trim();
      sourceText.value = currentTranslation.slice(0, MAX_CHARS);
      updateInputControls();
      showOutput(prevInput, "Swapped");
    } else {
      resetOutput();
    }
  }

  // --- Speech Output (Listen / Stop) ---
  // --- Speech Output (High-Clarity Neural TTS + Smart Browser Voice Fallback) ---
  function refreshVoices() {
    if ("speechSynthesis" in window) {
      const list = window.speechSynthesis.getVoices();
      if (list && list.length > 0) {
        cachedVoices = list;
      }
    }
  }

  if ("speechSynthesis" in window) {
    refreshVoices();
    if (typeof window.speechSynthesis.addEventListener === "function") {
      window.speechSynthesis.addEventListener("voiceschanged", refreshVoices);
    } else {
      window.speechSynthesis.onvoiceschanged = refreshVoices;
    }
  }

  function pickBestVoice(langCode, speechLocale) {
    refreshVoices();
    const base = langCode.split("-")[0].toLowerCase();
    const exactLocale = (speechLocale || langCode).toLowerCase();

    const matching = cachedVoices.filter((voice) => {
      const vLang = (voice.lang || "").toLowerCase();
      return vLang === exactLocale || vLang === base || vLang.startsWith(`${base}-`);
    });
    if (matching.length === 0) return null;

    const scoreVoice = (voice) => {
      let score = 0;
      const vLang = (voice.lang || "").toLowerCase();
      const vName = (voice.name || "").toLowerCase();
      if (vLang === exactLocale) score += 30;
      else if (vLang === base) score += 20;
      else score += 10;
      if (!voice.localService) score += 25;
      if (/natural|neural|online|premium|enhanced/.test(vName)) score += 35;
      if (/google/.test(vName)) score += 28;
      if (/microsoft/.test(vName) && /natural|online/.test(vName)) score += 12;
      return score;
    };

    return matching.sort((a, b) => scoreVoice(b) - scoreVoice(a))[0];
  }

  function splitTextForTts(text, maxLen = 170) {
    const clean = text.replace(/\s+/g, " ").trim();
    if (!clean) return [];
    if (clean.length <= maxLen) return [clean];

    const sentences = clean.match(/[^.!?\u3002\uff01\uff1f\u0964]+[.!?\u3002\uff01\uff1f\u0964]*/g) || [clean];
    const chunks = [];
    let current = "";

    for (const part of sentences) {
      const trimmed = part.trim();
      if (!trimmed) continue;
      if (trimmed.length > maxLen) {
        const words = trimmed.split(" ");
        for (const word of words) {
          if ((current + " " + word).trim().length > maxLen && current) {
            chunks.push(current.trim());
            current = word;
          } else {
            current = (current + " " + word).trim();
          }
        }
      } else if ((current + " " + trimmed).trim().length > maxLen && current) {
        chunks.push(current.trim());
        current = trimmed;
      } else {
        current = (current + " " + trimmed).trim();
      }
    }
    if (current.trim()) chunks.push(current.trim());
    return chunks;
  }

  function setSpeakingUI(active) {
    isSpeaking = active;
    listenBtn.setAttribute("aria-pressed", String(active));
    listenLabel.textContent = active ? "Stop" : "Listen";
  }

  function stopSpeech() {
    speechSessionId += 1;
    if (currentAudio) {
      currentAudio.onended = null;
      currentAudio.onerror = null;
      currentAudio.pause();
      currentAudio.src = "";
      currentAudio = null;
    }
    if ("speechSynthesis" in window && (window.speechSynthesis.speaking || window.speechSynthesis.pending)) {
      window.speechSynthesis.cancel();
    }
    setSpeakingUI(false);
  }

  function speakWithBrowserSynthesis(text, targetLang, sessionId, voiceOverride) {
    if (!("speechSynthesis" in window)) {
      setSpeakingUI(false);
      setStatusIndicator("Speech not supported", false);
      return false;
    }

    const voice = voiceOverride || pickBestVoice(targetCode, targetLang ? targetLang.speech : targetCode);
    const utterance = new SpeechSynthesisUtterance(text);
    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang;
    } else {
      utterance.lang = targetLang ? targetLang.speech : targetCode;
    }
    utterance.rate = 0.92;
    utterance.pitch = 1.0;
    utterance.volume = 1.0;

    utterance.onstart = () => {
      if (sessionId === speechSessionId) setSpeakingUI(true);
    };
    utterance.onend = () => {
      if (sessionId === speechSessionId) setSpeakingUI(false);
    };
    utterance.onerror = (event) => {
      if (sessionId === speechSessionId) {
        setSpeakingUI(false);
        const reason = event && event.error ? ` (${event.error})` : "";
        if (event && event.error === "canceled") return;
        setStatusIndicator(`Audio unavailable${reason}`, false);
      }
    };

    try {
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
      setSpeakingUI(true);
      window.speechSynthesis.speak(utterance);
      return true;
    } catch {
      setSpeakingUI(false);
      setStatusIndicator("Audio unavailable", false);
      return false;
    }
  }

  function playTtsChunks(chunks, langCode, targetLang, sessionId) {
    let idx = 0;

    const playNext = () => {
      if (sessionId !== speechSessionId) return;
      if (idx >= chunks.length) {
        currentAudio = null;
        setSpeakingUI(false);
        return;
      }

      const url = new URL("https://translate.googleapis.com/translate_tts");
      url.searchParams.set("ie", "UTF-8");
      url.searchParams.set("client", "tw-ob");
      url.searchParams.set("tl", langCode);
      url.searchParams.set("q", chunks[idx]);

      const audio = new Audio(url.toString());
      audio.referrerPolicy = "no-referrer";
      audio.preload = "auto";
      audio.volume = 1.0;
      currentAudio = audio;

      audio.onended = () => {
        idx += 1;
        playNext();
      };

      audio.onerror = () => {
        if (sessionId !== speechSessionId) return;
        currentAudio = null;
        if (!speakWithBrowserSynthesis(chunks.slice(idx).join(" "), targetLang, sessionId, null)) {
          setStatusIndicator("No audio voice available", false);
        }
      };

      setSpeakingUI(true);
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          if (sessionId !== speechSessionId) return;
          currentAudio = null;
          if (!speakWithBrowserSynthesis(chunks.slice(idx).join(" "), targetLang, sessionId, null)) {
            setStatusIndicator("Playback blocked by browser", false);
          }
        });
      }
    };

    playNext();
  }

  function toggleSpeech() {
    if (!currentTranslation) return;

    if (isSpeaking) {
      stopSpeech();
      return;
    }

    stopSpeech();
    const sessionId = speechSessionId;
    const targetLang = langByCode(targetCode);
    const bestVoice = pickBestVoice(targetCode, targetLang ? targetLang.speech : targetCode);

    // Call speechSynthesis synchronously inside the user click whenever the browser has a matching voice.
    if (bestVoice || !navigator.onLine) {
      speakWithBrowserSynthesis(currentTranslation, targetLang, sessionId, bestVoice);
      return;
    }

    // Only use MP3 TTS directly when the browser has no installed voice for this language.
    const chunks = splitTextForTts(currentTranslation);
    if (chunks.length === 0) return;
    playTtsChunks(chunks, targetCode, targetLang, sessionId);
  }

  // --- Copy Translation ---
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
        copyLabel.textContent = "Copy translation";
      }, 1800);
    } else {
      setStatusIndicator("Copy failed", false);
    }
  }

  // --- Voice Input (Screen 09 Listening State) ---
  function setListeningUI(active) {
    isListening = active;
    sourceBox.classList.toggle("is-listening", active);
    listeningOverlay.hidden = !active;
    micBtn.setAttribute("aria-pressed", String(active));
    micIcon.src = active ? "assets/icon-stop-listening.svg" : "assets/icon-voice.svg";
    micLabel.textContent = active ? "Stop listening" : "Voice input";

    if (active) {
      setPrimaryButtonMode("disabled");
    } else if (!activeRequest) {
      setPrimaryButtonMode(errorBlock.hidden ? "ready" : "retry");
    }
  }

  function resolveRecognitionLang() {
    const code = sourceCode === "auto" ? detectedSourceCode || "en" : sourceCode;
    if (code === "en" && navigator.language && navigator.language.toLowerCase().startsWith("en-")) {
      return { code, locale: navigator.language, isAutoFallback: sourceCode === "auto" && !detectedSourceCode };
    }
    const langObj = langByCode(code);
    return {
      code,
      locale: langObj ? langObj.speech : "en-US",
      isAutoFallback: sourceCode === "auto" && !detectedSourceCode,
    };
  }

  function setupVoiceInput() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      micBtn.addEventListener("click", () => {
        showValidation("Voice input is not supported in this browser. Open in Chrome or Edge.");
      });
      return;
    }

    micBtn.addEventListener("click", () => {
      if (isListening && recognition) {
        stoppedManually = true;
        try {
          recognition.stop();
        } catch {
          setListeningUI(false);
        }
        return;
      }

      cancelActiveRequest();
      stopSpeech();
      closeLangMenu();
      clearValidation();

      // Create a fresh SpeechRecognition instance each session to avoid Chrome's stale-instance bug.
      const instance = new SpeechRecognition();
      const recLang = resolveRecognitionLang();
      instance.lang = recLang.locale;
      instance.interimResults = true;
      instance.continuous = false;
      instance.maxAlternatives = 1;
      recognition = instance;

      speechTranscriptBuffer = "";
      stoppedManually = false;

      instance.onstart = () => {
        if (recognition !== instance) return;
        listeningTitle.textContent = `Listening in ${labelForCode(recLang.code)}…`;
        listeningDetail.textContent = recLang.isAutoFallback
          ? "Starting microphone… Pick your spoken language above for non-English speech."
          : "Starting microphone… Speak clearly.";
        setListeningUI(true);
      };

      instance.onaudiostart = () => {
        if (recognition !== instance || speechTranscriptBuffer) return;
        listeningDetail.textContent = recLang.isAutoFallback
          ? "Microphone active — speak now (pick your language above for non-English)."
          : "Microphone active — speak now.";
      };

      instance.onresult = (event) => {
        if (recognition !== instance) return;
        let finalText = "";
        let interimText = "";
        for (let i = 0; i < event.results.length; i += 1) {
          const chunk = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalText += chunk + " ";
          } else {
            interimText += chunk;
          }
        }
        const combined = (finalText + interimText).replace(/\s+/g, " ").trim();
        speechTranscriptBuffer = combined;
        if (combined) {
          listeningDetail.textContent = combined;
          sourceText.value = combined.slice(0, MAX_CHARS);
          updateInputControls();
        }
      };

      instance.onerror = (event) => {
        if (recognition !== instance) return;
        speechTranscriptBuffer = "";
        stoppedManually = false;
        setListeningUI(false);

        const code = event && event.error;
        if (code === "not-allowed" || code === "service-not-allowed") {
          showValidation("Microphone permission blocked. Allow mic access in your browser address bar.");
        } else if (code === "no-speech") {
          showValidation("No speech detected. Check your selected microphone and speak closer.");
        } else if (code === "audio-capture") {
          showValidation("No microphone found. Check your mic connection and system settings.");
        } else if (code === "network") {
          const isBrave = Boolean(navigator.brave);
          showValidation(
            isBrave
              ? "Brave blocks built-in browser voice input. Click the text box and press Win+H, or open in Chrome/Edge."
              : "Speech recognition service unreachable. Try Chrome or Edge with internet access, or press Win+H."
          );
        } else if (code === "language-not-supported") {
          showValidation(`Voice input isn't supported for ${labelForCode(recLang.code)} in this browser.`);
        } else if (code && code !== "aborted") {
          showValidation(`Voice input error (${code}). Please try again.`);
        }
      };

      instance.onend = () => {
        if (recognition !== instance) return;
        const heard = speechTranscriptBuffer.trim();
        const wasActive = isListening || stoppedManually;
        speechTranscriptBuffer = "";
        stoppedManually = false;
        recognition = null;
        if (isListening) {
          setListeningUI(false);
        }
        if (wasActive && heard) {
          sourceText.value = heard.slice(0, MAX_CHARS);
          updateInputControls();
          translateText();
        }
      };

      try {
        listeningTitle.textContent = `Listening in ${labelForCode(recLang.code)}…`;
        listeningDetail.textContent = "Requesting microphone access…";
        setListeningUI(true);
        instance.start();
      } catch (err) {
        recognition = null;
        setListeningUI(false);
        showValidation("Could not start microphone. Allow mic access and try again.");
      }
    });
  }

  // --- History (Preserved in localStorage) ---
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

  function removeHistoryEntry(entryKey) {
    const updated = loadHistory().filter((item) => (item.id || String(item.savedAt)) !== entryKey);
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

  function renderHistory(items = loadHistory()) {
    if (items.length === 0) {
      historySearchInput.value = "";
    }
    const query = historySearchInput.value.trim().toLowerCase();
    const filtered = query
      ? items.filter((item) => {
          const srcName = labelForCode(item.src).toLowerCase();
          const tgtName = labelForCode(item.tgt).toLowerCase();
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
    historySearchWrap.hidden = items.length === 0;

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
      const pairLabel = `${labelForCode(item.src)} to ${labelForCode(item.tgt)}`;
      metaSpan.textContent = timeLabel ? `${pairLabel}, ${timeLabel}` : pairLabel;

      openBtn.append(srcSpan, tgtSpan, metaSpan);
      openBtn.addEventListener("click", () => {
        cancelActiveRequest();
        clearValidation();
        sourceCode = item.src;
        detectedSourceCode = null;
        targetCode = item.tgt;
        syncLanguageUI();
        sourceText.value = item.input;
        updateInputControls();
        showOutput(item.output, "Restored");
        setView("translator");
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

  // --- Event Wiring ---
  brandHomeBtn.addEventListener("click", () => setView("home"));
  navHome.addEventListener("click", () => setView("home"));
  navTranslator.addEventListener("click", () => setView("translator"));
  navHistory.addEventListener("click", () => setView("history"));
  startTranslatingBtn.addEventListener("click", () => setView("translator"));
  backToTranslatorBtn.addEventListener("click", () => setView("translator"));

  sourceSelector.addEventListener("click", () => openLangMenu("source"));
  targetSelector.addEventListener("click", () => openLangMenu("target"));
  langSearch.addEventListener("input", renderLangOptions);

  document.addEventListener("click", (event) => {
    if (!openMenuSide) return;
    const insideMenu = langMenu.contains(event.target);
    const insideTrigger = sourceSelector.contains(event.target) || targetSelector.contains(event.target);
    if (!insideMenu && !insideTrigger) {
      closeLangMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (openMenuSide) {
      closeLangMenu();
    } else if (currentView === "history") {
      setView("translator");
    }
  });

  sourceText.addEventListener("input", () => {
    if (validationRow.hidden === false && sourceText.value.trim()) {
      clearValidation();
    }
    if (sourceCode === "auto" && detectedSourceCode && !sourceText.value.trim()) {
      detectedSourceCode = null;
      syncLanguageUI();
    }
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
  swapBtn.addEventListener("click", swapLanguages);

  clearBtn.addEventListener("click", () => {
    sourceText.value = "";
    detectedSourceCode = null;
    syncLanguageUI();
    clearValidation();
    updateInputControls();
    resetOutput();
    sourceText.focus();
  });

  exampleBtn.addEventListener("click", () => {
    const phrase = EXAMPLE_PHRASES[exampleIndex % EXAMPLE_PHRASES.length];
    exampleIndex += 1;
    clearValidation();
    sourceText.value = phrase;
    if (sourceCode !== "auto" && sourceCode !== "en") {
      sourceCode = "auto";
      detectedSourceCode = null;
      syncLanguageUI();
    }
    updateInputControls();
    translateText();
  });

  listenBtn.addEventListener("click", toggleSpeech);
  copyBtn.addEventListener("click", copyTranslation);

  historySearchInput.addEventListener("input", () => renderHistory());
  clearHistoryBtn.addEventListener("click", () => {
    historySearchInput.value = "";
    persistHistory([]);
    renderHistory([]);
  });

  // --- Initialize ---
  syncLanguageUI();
  updateInputControls();
  renderHistory();
  setupVoiceInput();
})();
