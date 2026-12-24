// 本地持久化与词库、进度、顽固词本管理
window.LexiApp = window.LexiApp || {};

(function (App) {
  const STORAGE_KEY = 'lexispark_state_v1';

  const DEFAULT_SETTINGS = {
    theme: 'light',
    accent: 'en-US',
    autoSpeak: true,
    defaultMode: 'flashcard', // 'flashcard' | 'quiz'
    shuffleStrategy: 'pure',  // 'pure' | 'weighted'
    roundSize: 15,            // 0 means all words
    aiProvider: 'deepseek',
    aiBaseUrl: 'https://api.deepseek.com/v1/chat/completions',
    aiModel: 'deepseek-chat',
    aiApiKey: ''
  };

  function createEmptyState() {
    return {
      decks: [],
      customWords: [],
      deepOverrides: {},
      wordOverrides: {},
      progress: {},
      history: [],
      lastSessionOrder: {},
      settings: { ...DEFAULT_SETTINGS }
    };
  }

  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createEmptyState();
      const parsed = JSON.parse(raw);
      return {
        decks: Array.isArray(parsed.decks) ? parsed.decks : [],
        customWords: Array.isArray(parsed.customWords) ? parsed.customWords : [],
        deepOverrides: parsed.deepOverrides && typeof parsed.deepOverrides === 'object' ? parsed.deepOverrides : {},
        wordOverrides: parsed.wordOverrides && typeof parsed.wordOverrides === 'object' ? parsed.wordOverrides : {},
        progress: parsed.progress && typeof parsed.progress === 'object' ? parsed.progress : {},
        history: Array.isArray(parsed.history) ? parsed.history : [],
        lastSessionOrder: parsed.lastSessionOrder && typeof parsed.lastSessionOrder === 'object' ? parsed.lastSessionOrder : {},
        settings: { ...DEFAULT_SETTINGS, ...(parsed.settings || {}) }
      };
    } catch (e) {
      console.warn('Failed to load state, using fresh state:', e);
      return createEmptyState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.error('Failed to save state:', e);
    }
  }

  function getSettings() {
    return { ...state.settings };
  }

  function updateSettings(patch) {
    state.settings = { ...state.settings, ...patch };
    saveState();
    return getSettings();
  }

  function getAllDecks() {
    const coreCount = (App.CORE_WORDS || []).length;
    const coreDeck = {
      ...App.CORE_DECK_META,
      name: `高频多义核心词（精选${coreCount}词）`
    };
    return [coreDeck, ...state.decks];
  }

  function enrichWord(rawWord) {
    if (!rawWord) return null;
    const wOver = state.wordOverrides[rawWord.id] || {};
    const dOver = state.deepOverrides[rawWord.id] || null;
    return {
      ...rawWord,
      ...wOver,
      deep: dOver ? { ...(rawWord.deep || {}), ...dOver } : (rawWord.deep || null)
    };
  }

  function getAllWords() {
    const builtins = (App.CORE_WORDS || []).map(enrichWord);
    const customs = state.customWords.map(enrichWord);
    return [...builtins, ...customs];
  }

  function getWordById(wordId) {
    const builtin = (App.CORE_WORDS || []).find(w => w.id === wordId);
    if (builtin) return enrichWord(builtin);
    const custom = state.customWords.find(w => w.id === wordId);
    if (custom) return enrichWord(custom);
    return null;
  }

  function getProgress(wordId) {
    const p = state.progress[wordId];
    if (!p) {
      return {
        seen: 0,
        known: 0,
        fuzzy: 0,
        miss: 0,
        streak: 0,
        intervalDays: 0,
        nextReviewAt: 0,
        lastReviewedAt: 0,
        stubbornPinned: false,
        userNote: ''
      };
    }
    return {
      seen: p.seen || 0,
      known: p.known || 0,
      fuzzy: p.fuzzy || 0,
      miss: p.miss || 0,
      streak: p.streak || 0,
      intervalDays: p.intervalDays || 0,
      nextReviewAt: p.nextReviewAt || 0,
      lastReviewedAt: p.lastReviewedAt || 0,
      stubbornPinned: !!p.stubbornPinned,
      userNote: p.userNote || ''
    };
  }

  function isStubborn(wordId) {
    const p = getProgress(wordId);
    if (p.stubbornPinned) return true;
    if (p.miss >= 2 && p.streak < 3) return true;
    if (p.seen >= 2 && p.streak < 2) {
      const failRate = (p.miss + p.fuzzy * 0.5) / p.seen;
      if (failRate >= 0.45) return true;
    }
    return false;
  }

  function isMastered(wordId) {
    const p = getProgress(wordId);
    return p.streak >= 3 && p.known >= 3;
  }

  function isDue(wordId) {
    const p = getProgress(wordId);
    if (p.seen === 0) return false;
    return p.nextReviewAt <= Date.now();
  }

  function getWordsByDeck(deckId) {
    const all = getAllWords();
    if (deckId === '__all__') return all;
    if (deckId === '__stubborn__') return all.filter(w => isStubborn(w.id));
    if (deckId === '__due__') return all.filter(w => isDue(w.id));
    return all.filter(w => w.deckId === deckId);
  }

  function recordResult(wordId, outcome) {
    const p = getProgress(wordId);
    const now = Date.now();
    p.seen += 1;
    p.lastReviewedAt = now;

    if (outcome === 'known') {
      p.known += 1;
      p.streak += 1;
      if (p.streak === 1) p.intervalDays = 1;
      else if (p.streak === 2) p.intervalDays = 3;
      else if (p.streak === 3) p.intervalDays = 7;
      else p.intervalDays = Math.min(60, Math.round((p.intervalDays || 7) * 2.1));
    } else if (outcome === 'fuzzy') {
      p.fuzzy += 1;
      p.streak = Math.max(0, p.streak - 1);
      p.intervalDays = 0.5; // 12 hours
    } else if (outcome === 'miss') {
      p.miss += 1;
      p.streak = 0;
      p.intervalDays = 0; // immediately due
    }

    p.nextReviewAt = now + p.intervalDays * 24 * 60 * 60 * 1000;
    state.progress[wordId] = p;
    saveState();
    return p;
  }

  function toggleStubbornPin(wordId) {
    const p = getProgress(wordId);
    p.stubbornPinned = !p.stubbornPinned;
    state.progress[wordId] = p;
    saveState();
    return p.stubbornPinned;
  }

  function saveUserNote(wordId, note) {
    const p = getProgress(wordId);
    p.userNote = (note || '').trim();
    state.progress[wordId] = p;
    saveState();
  }

  function saveDeepData(wordId, deepObj, basicPatch) {
    state.deepOverrides[wordId] = deepObj;
    if (basicPatch && typeof basicPatch === 'object') {
      const existing = state.wordOverrides[wordId] || {};
      const cleaned = {};
      if (basicPatch.phonetic) cleaned.phonetic = basicPatch.phonetic;
      if (basicPatch.briefMeaning) cleaned.briefMeaning = basicPatch.briefMeaning;
      if (Array.isArray(basicPatch.meanings) && basicPatch.meanings.length > 0) {
        cleaned.meanings = basicPatch.meanings;
      }
      state.wordOverrides[wordId] = { ...existing, ...cleaned };
    }
    saveState();
  }

  function createDeck(name, description) {
    const trimmed = (name || '').trim();
    if (!trimmed) throw new Error('词库名称不能为空');
    const deck = {
      id: 'deck_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      name: trimmed,
      description: (description || '').trim() || '自定义单词本',
      isBuiltin: false,
      createdAt: Date.now()
    };
    state.decks.push(deck);
    saveState();
    return deck;
  }

  function deleteDeck(deckId) {
    if (deckId === App.CORE_DECK_ID) return false;
    state.decks = state.decks.filter(d => d.id !== deckId);
    state.customWords = state.customWords.filter(w => w.deckId !== deckId);
    saveState();
    return true;
  }

  // 智能解析词库文本：
  // 优先支持【纯英文单词上传/粘贴】（每行一个、逗号分隔、编号列表、纯英文CSV/TXT），自动标记 needsLookup=true 由软件探索中文；
  // 同时也兼容用户已自带中文释义的格式（保留用户中文）。
  function parseBulkWords(rawText) {
    const lines = (rawText || '').replace(/^\uFEFF/, '').split(/\r?\n/);
    const parsed = [];
    const seen = new Set();

    function pushItem(word, phonetic, meaning, needsLookup) {
      const cleanWord = String(word || '').replace(/^["'“”‘’]+|["'“”‘’]+$/g, '').trim();
      if (!cleanWord || !/[A-Za-z]/.test(cleanWord)) return;
      if (cleanWord.length > 48) return;
      const key = cleanWord.toLowerCase();
      if (seen.has(key)) return;
      seen.add(key);
      parsed.push({
        word: cleanWord,
        phonetic: phonetic || '',
        briefMeaning: meaning || '',
        needsLookup: !!needsLookup
      });
    }

    for (let idx = 0; idx < lines.length; idx++) {
      const line = lines[idx].trim();
      if (!line) continue;

      // 跳过首行常见 CSV/表格表头（如 word / word,meaning / 单词,中文）
      if (parsed.length === 0 && /^(word|words|english|vocab|vocabulary|term|单词|英文)(\s*[,\t，：:|-].*)?$/i.test(line)) {
        continue;
      }

      const hasChinese = /[\u4e00-\u9fff]/.test(line);

      // 情况 A：纯英文行（没有中文）——最主要场景！只提供英文，中文交给软件自动探索
      if (!hasChinese) {
        // 先检查是否带音标的单行，如 resilient /rɪˈzɪliənt/
        const phoneMatch = line.match(/^[\d\.\)、\s-]*([A-Za-z][A-Za-z\s'-]{0,40}?)\s+(\/[^/]+\/|\[[^\]]+\])$/);
        if (phoneMatch) {
          pushItem(phoneMatch[1], phoneMatch[2], '', true);
          continue;
        }

        // 如果包含逗号/分号/Tab/竖线，按分隔符拆成多个英文单词或短语
        if (/[,，;；\t|｜]/.test(line)) {
          const tokens = line.split(/[,，;；\t|｜]+/);
          for (const tok of tokens) {
            const cleaned = tok.replace(/^"|"$/g, '').replace(/^\d+[\.\)、]\s*/, '').replace(/^[-•*]\s+/, '').trim();
            if (/^[A-Za-z][A-Za-z\s'-]{0,44}$/.test(cleaned)) {
              pushItem(cleaned, '', '', true);
            }
          }
          continue;
        }

        const cleaned = line
          .replace(/^"|"$/g, '')
          .replace(/^\d+[\.\)、]\s*/, '')
          .replace(/^[-•*]\s+/, '')
          .trim();

        // 一行里用空格连贴了 5 个以上单词，自动按空格拆分
        const spaceParts = cleaned.split(/\s+/).filter(Boolean);
        if (spaceParts.length >= 5 && spaceParts.every(p => /^[A-Za-z'-]+$/.test(p))) {
          for (const w of spaceParts) pushItem(w, '', '', true);
          continue;
        }

        if (/^[A-Za-z][A-Za-z\s'-]{0,44}$/.test(cleaned)) {
          pushItem(cleaned, '', '', true);
        }
        continue;
      }

      // 情况 B：行内自带中文（兼容用户已写好的双语表）
      const csvQuoted = line.match(/^"([^"]+)"\s*,\s*"([^"]*)"(?:\s*,\s*"([^"]*)")?/);
      if (csvQuoted) {
        const c1 = csvQuoted[1].trim();
        const c2 = csvQuoted[2].trim();
        const c3 = (csvQuoted[3] || '').trim();
        if (/^[A-Za-z][A-Za-z\s'-]{0,40}$/.test(c1)) {
          const isPhonetic = /^\/.*\/$|^\[.*\]$/.test(c2);
          const def = (isPhonetic ? c3 : c2).trim();
          pushItem(c1, isPhonetic ? c2 : '', def, !def);
          continue;
        }
      }

      const cleanLine = line
        .replace(/^"|"$/g, '')
        .replace(/^\d+[\.\)、]\s*/, '')
        .replace(/^[-•*]\s+/, '')
        .trim();
      if (!cleanLine) continue;

      let phonetic = '';
      let working = cleanLine;
      const phoneticMatch = cleanLine.match(/(\/[^/]+\/|\[[^\]]+\])/);
      if (phoneticMatch) {
        phonetic = phoneticMatch[1];
        working = cleanLine.replace(phoneticMatch[1], ' ').trim();
      }

      const sepMatch = working.match(/^([A-Za-z][A-Za-z\s'-]{0,40}?)(?:\s*[-–—:：,|｜\t]\s*|\s{2,})(.+)$/);
      if (sepMatch) {
        pushItem(sepMatch[1], phonetic, sepMatch[2].trim(), false);
      } else {
        const zhSplit = working.match(/^([A-Za-z][A-Za-z\s'-]{0,40}?)\s+([\u4e00-\u9fff].*)$/);
        if (zhSplit) {
          pushItem(zhSplit[1], phonetic, zhSplit[2].trim(), false);
        }
      }
    }
    return parsed;
  }

  function importEnrichedWords(deckId, enrichedItems) {
    if (!Array.isArray(enrichedItems) || enrichedItems.length === 0) {
      return { added: 0, skipped: 0, unresolved: 0 };
    }

    const existingInDeck = new Set(
      getWordsByDeck(deckId).map(w => w.word.toLowerCase())
    );

    let added = 0;
    let skipped = 0;
    let unresolved = 0;
    const now = Date.now();

    for (let i = 0; i < enrichedItems.length; i++) {
      const item = enrichedItems[i];
      const key = item.word.toLowerCase();
      if (existingInDeck.has(key)) {
        skipped++;
        continue;
      }
      existingInDeck.add(key);

      const hasMeaning = !!(item.briefMeaning && item.briefMeaning.trim());
      if (!hasMeaning) unresolved++;

      const brief = hasMeaning ? item.briefMeaning.trim() : '（暂未查到中文 · 可点右上角重试或进深度精学）';
      const meanings = Array.isArray(item.meanings) && item.meanings.length > 0
        ? item.meanings
        : brief.split(/[;；]/).map(s => s.trim()).filter(Boolean).map(def => ({ pos: '', def }));

      state.customWords.push({
        id: 'cw_' + now + '_' + i + '_' + Math.random().toString(36).slice(2, 5),
        deckId,
        word: item.word,
        phonetic: item.phonetic || '',
        briefMeaning: brief,
        meanings,
        deep: item.deep || null,
        needsLookup: !hasMeaning,
        isCustom: true,
        createdAt: now + i
      });
      added++;
    }

    saveState();
    return { added, skipped, unresolved };
  }

  function bulkImportWords(deckId, rawText) {
    const items = parseBulkWords(rawText);
    return importEnrichedWords(deckId, items);
  }

  function updateCustomWordLookup(wordId, patch) {
    const idx = state.customWords.findIndex(w => w.id === wordId);
    if (idx === -1) return false;
    const target = state.customWords[idx];
    const hasMeaning = !!(patch.briefMeaning && patch.briefMeaning.trim());
    state.customWords[idx] = {
      ...target,
      phonetic: patch.phonetic || target.phonetic || '',
      briefMeaning: hasMeaning ? patch.briefMeaning : target.briefMeaning,
      meanings: Array.isArray(patch.meanings) && patch.meanings.length > 0 ? patch.meanings : target.meanings,
      deep: patch.deep || target.deep || null,
      needsLookup: !hasMeaning
    };
    saveState();
    return true;
  }

  function deleteCustomWord(wordId) {
    const before = state.customWords.length;
    state.customWords = state.customWords.filter(w => w.id !== wordId);
    if (state.customWords.length !== before) {
      saveState();
      return true;
    }
    return false;
  }

  function updateCustomWord(wordId, patch) {
    const idx = state.customWords.findIndex(w => w.id === wordId);
    if (idx === -1) return false;
    const target = state.customWords[idx];
    const updated = { ...target, ...patch };
    if (patch.briefMeaning) {
      updated.meanings = patch.briefMeaning
        .split(/[;；]/)
        .map(s => s.trim())
        .filter(Boolean)
        .map(def => ({ pos: '', def }));
    }
    state.customWords[idx] = updated;
    saveState();
    return true;
  }

  function getLastSessionOrder(deckKey) {
    return state.lastSessionOrder[deckKey] || [];
  }

  function setLastSessionOrder(deckKey, wordIds) {
    state.lastSessionOrder[deckKey] = wordIds;
    saveState();
  }

  function recordSessionHistory(entry) {
    state.history.unshift({
      ...entry,
      timestamp: Date.now()
    });
    if (state.history.length > 60) {
      state.history = state.history.slice(0, 60);
    }
    saveState();
  }

  function getHistory() {
    return [...state.history];
  }

  function getSummaryStats() {
    const allWords = getAllWords();
    let seenCount = 0;
    let masteredCount = 0;
    let stubbornCount = 0;
    let dueCount = 0;
    let deepReadyCount = 0;

    for (const w of allWords) {
      const p = getProgress(w.id);
      if (p.seen > 0) seenCount++;
      if (isMastered(w.id)) masteredCount++;
      if (isStubborn(w.id)) stubbornCount++;
      if (isDue(w.id)) dueCount++;
      if (w.deep && w.deep.coreImage) deepReadyCount++;
    }

    const todayStr = new Date().toDateString();
    const todayReviews = state.history
      .filter(h => new Date(h.timestamp).toDateString() === todayStr)
      .reduce((acc, h) => acc + (h.total || 0), 0);

    return {
      totalWords: allWords.length,
      seenCount,
      masteredCount,
      stubbornCount,
      dueCount,
      deepReadyCount,
      todayReviews,
      totalSessions: state.history.length
    };
  }

  function exportBackupJSON() {
    return JSON.stringify({
      app: 'LexiSpark',
      version: 1,
      exportedAt: new Date().toISOString(),
      data: state
    }, null, 2);
  }

  function importBackupJSON(jsonString) {
    const parsed = JSON.parse(jsonString);
    const incoming = parsed.data || parsed;
    if (!incoming || typeof incoming !== 'object') {
      throw new Error('备份文件格式无效');
    }
    state = {
      decks: Array.isArray(incoming.decks) ? incoming.decks : [],
      customWords: Array.isArray(incoming.customWords) ? incoming.customWords : [],
      deepOverrides: incoming.deepOverrides || {},
      wordOverrides: incoming.wordOverrides || {},
      progress: incoming.progress || {},
      history: Array.isArray(incoming.history) ? incoming.history : [],
      lastSessionOrder: incoming.lastSessionOrder || {},
      settings: { ...DEFAULT_SETTINGS, ...(incoming.settings || {}) }
    };
    saveState();
    return true;
  }

  App.Storage = {
    getSettings,
    updateSettings,
    getAllDecks,
    getAllWords,
    getWordById,
    getWordsByDeck,
    getProgress,
    isStubborn,
    isMastered,
    isDue,
    recordResult,
    toggleStubbornPin,
    saveUserNote,
    saveDeepData,
    createDeck,
    deleteDeck,
    parseBulkWords,
    importEnrichedWords,
    bulkImportWords,
    deleteCustomWord,
    updateCustomWord,
    updateCustomWordLookup,
    getLastSessionOrder,
    setLastSessionOrder,
    recordSessionHistory,
    getHistory,
    getSummaryStats,
    exportBackupJSON,
    importBackupJSON
  };
})(window.LexiApp);
