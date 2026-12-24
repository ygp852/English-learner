// 真随机洗牌引擎、防顺序记忆机制、本轮回马枪调度与英语朗读
window.LexiApp = window.LexiApp || {};

(function (App) {
  // 使用 Web Crypto API 生成高质量无偏随机数（降级到 Math.random）
  function secureRandomFloat() {
    if (window.crypto && window.crypto.getRandomValues) {
      const buf = new Uint32Array(1);
      window.crypto.getRandomValues(buf);
      return buf[0] / 4294967296;
    }
    return Math.random();
  }

  function randomInt(min, max) {
    return Math.floor(secureRandomFloat() * (max - min + 1)) + min;
  }

  // 标准 Fisher-Yates 真随机洗牌（不修改原数组）
  function fisherYatesShuffle(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(secureRandomFloat() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  // 加权真随机抽样（Efraimidis-Spirakis 算法）：
  // 顽固词/错词更容易靠前或被抽中，但每次依然完全随机，绝不固定顺序
  function weightedRandomOrder(words) {
    const keyed = words.map(w => {
      const p = App.Storage.getProgress(w.id);
      const stubborn = App.Storage.isStubborn(w.id);
      const due = App.Storage.isDue(w.id);
      let weight = 1.0;
      weight += p.miss * 2.2;
      weight += p.fuzzy * 1.1;
      if (stubborn) weight += 2.8;
      if (due) weight += 1.4;
      if (p.seen === 0) weight += 0.8;
      // 已连续掌握的词权重降低，但仍有机会被随机抽查
      if (p.streak >= 3) weight = Math.max(0.35, weight * 0.4);

      const u = Math.max(1e-9, secureRandomFloat());
      const score = Math.pow(u, 1 / weight);
      return { word: w, score };
    });

    keyed.sort((a, b) => b.score - a.score);
    return keyed.map(k => k.word);
  }

  function arraysEqual(a, b) {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) {
      if (a[i] !== b[i]) return false;
    }
    return true;
  }

  // 创建一轮全新的彻底乱序练习会话
  function createSession({ deckId, deckName, words, mode, strategy, roundSize }) {
    if (!words || words.length === 0) return null;

    const prevOrder = App.Storage.getLastSessionOrder(deckId);
    const limit = roundSize > 0 ? Math.min(roundSize, words.length) : words.length;

    let selected = [];
    for (let attempt = 0; attempt < 6; attempt++) {
      const ordered = strategy === 'weighted'
        ? weightedRandomOrder(words)
        : fisherYatesShuffle(words);
      selected = ordered.slice(0, limit);

      const ids = selected.map(w => w.id);
      // 只要词数 >= 3，尽量保证本轮开头词和整体顺序都与上一轮不同，彻底破除顺序记忆
      if (selected.length < 3) break;
      const sameFirst = prevOrder.length > 0 && ids[0] === prevOrder[0];
      const sameAll = arraysEqual(ids, prevOrder);
      if (!sameFirst && !sameAll) break;
    }

    const selectedIds = selected.map(w => w.id);
    App.Storage.setLastSessionOrder(deckId, selectedIds);

    const shuffleSeed = Math.floor(secureRandomFloat() * 0xFFFF)
      .toString(16)
      .toUpperCase()
      .padStart(4, '0');

    return {
      id: 'sess_' + Date.now(),
      deckId,
      deckName,
      mode: mode || 'flashcard', // 'flashcard' | 'quiz'
      strategy: strategy || 'pure',
      initialTotal: selected.length,
      queue: selected.map(w => ({
        wordId: w.id,
        isRetry: false,
        retryCount: 0
      })),
      currentIndex: 0,
      firstPassOutcomes: {}, // wordId -> 'known' | 'fuzzy' | 'miss'
      retryReinserts: {},    // wordId -> count of reinserts this session
      totalCompletedSteps: 0,
      startedAt: Date.now(),
      shuffleSeed,
      differentFromLast: prevOrder.length > 0 && !arraysEqual(selectedIds, prevOrder)
    };
  }

  function getCurrentItem(session) {
    if (!session || session.currentIndex >= session.queue.length) return null;
    const entry = session.queue[session.currentIndex];
    const word = App.Storage.getWordById(entry.wordId);
    if (!word) return null;
    return { entry, word };
  }

  // 提交一题的反馈，并自动调度“本轮回马枪”
  function submitAnswer(session, outcome) {
    const current = getCurrentItem(session);
    if (!current) return { finished: true };

    const { entry, word } = current;
    const isFirstPass = !session.firstPassOutcomes[word.id];

    if (isFirstPass) {
      session.firstPassOutcomes[word.id] = outcome;
      App.Storage.recordResult(word.id, outcome);
    } else if (outcome === 'miss') {
      // 回马枪又忘了，也记录一次失误强化顽固标记
      App.Storage.recordResult(word.id, 'miss');
    }

    let reinsertedIn = 0;
    const priorRetries = session.retryReinserts[word.id] || 0;

    if (outcome === 'miss' && priorRetries < 2) {
      // 忘了：随机在后面 2～4 题之后杀回马枪
      const remaining = session.queue.length - 1 - session.currentIndex;
      const offset = remaining >= 2 ? randomInt(2, Math.min(4, remaining + 1)) : remaining + 1;
      const insertPos = Math.min(session.queue.length, session.currentIndex + offset + 1);
      session.queue.splice(insertPos, 0, {
        wordId: word.id,
        isRetry: true,
        retryCount: priorRetries + 1
      });
      session.retryReinserts[word.id] = priorRetries + 1;
      reinsertedIn = insertPos - session.currentIndex;
    } else if (outcome === 'fuzzy' && priorRetries < 1) {
      // 模糊：随机在后面 3～6 题之后再考一次
      const remaining = session.queue.length - 1 - session.currentIndex;
      const offset = remaining >= 3 ? randomInt(3, Math.min(6, remaining + 1)) : remaining + 1;
      const insertPos = Math.min(session.queue.length, session.currentIndex + offset + 1);
      session.queue.splice(insertPos, 0, {
        wordId: word.id,
        isRetry: true,
        retryCount: priorRetries + 1
      });
      session.retryReinserts[word.id] = priorRetries + 1;
      reinsertedIn = insertPos - session.currentIndex;
    }

    session.totalCompletedSteps += 1;
    session.currentIndex += 1;

    const finished = session.currentIndex >= session.queue.length;
    if (finished) {
      const summary = summarizeSession(session);
      App.Storage.recordSessionHistory({
        mode: session.mode,
        deckName: session.deckName,
        total: summary.initialTotal,
        known: summary.known,
        fuzzy: summary.fuzzy,
        miss: summary.miss,
        durationSec: summary.durationSec
      });
    }

    return { finished, reinsertedIn };
  }

  function summarizeSession(session) {
    const outcomes = Object.values(session.firstPassOutcomes);
    const known = outcomes.filter(o => o === 'known').length;
    const fuzzy = outcomes.filter(o => o === 'fuzzy').length;
    const miss = outcomes.filter(o => o === 'miss').length;
    const missedIds = Object.keys(session.firstPassOutcomes).filter(
      id => session.firstPassOutcomes[id] === 'miss' || session.firstPassOutcomes[id] === 'fuzzy'
    );
    const durationSec = Math.max(1, Math.round((Date.now() - session.startedAt) / 1000));
    const accuracy = session.initialTotal > 0 ? Math.round((known / session.initialTotal) * 100) : 0;

    return {
      initialTotal: session.initialTotal,
      totalSteps: session.totalCompletedSteps,
      known,
      fuzzy,
      miss,
      accuracy,
      durationSec,
      missedWords: missedIds.map(id => App.Storage.getWordById(id)).filter(Boolean)
    };
  }

  // 生成防蒙混四选一选项（选项顺序每次真随机）
  function buildQuizOptions(targetWord, deckWords) {
    const pool = (deckWords && deckWords.length >= 4 ? deckWords : App.Storage.getAllWords())
      .filter(w => w.id !== targetWord.id && w.briefMeaning && w.briefMeaning !== targetWord.briefMeaning);

    const shuffledPool = fisherYatesShuffle(pool);
    const distractors = [];
    const seenMeanings = new Set([targetWord.briefMeaning]);

    for (const candidate of shuffledPool) {
      if (distractors.length >= 3) break;
      if (!seenMeanings.has(candidate.briefMeaning)) {
        seenMeanings.add(candidate.briefMeaning);
        distractors.push({
          wordId: candidate.id,
          label: candidate.briefMeaning,
          isCorrect: false
        });
      }
    }

    const options = [
      {
        wordId: targetWord.id,
        label: targetWord.briefMeaning,
        isCorrect: true
      },
      ...distractors
    ];

    return fisherYatesShuffle(options);
  }

  // 英语发音（Web Speech API）
  function speakWord(text, accentOverride) {
    if (!text || typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return false;
    }
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      const settings = App.Storage.getSettings();
      const lang = accentOverride || settings.accent || 'en-US';
      utter.lang = lang;
      utter.rate = 0.92;

      const voices = window.speechSynthesis.getVoices();
      if (voices && voices.length > 0) {
        const match = voices.find(v => v.lang === lang) || voices.find(v => v.lang.startsWith('en'));
        if (match) utter.voice = match;
      }
      window.speechSynthesis.speak(utter);
      return true;
    } catch (e) {
      console.warn('TTS error:', e);
      return false;
    }
  }

  App.StudyEngine = {
    fisherYatesShuffle,
    createSession,
    getCurrentItem,
    submitAnswer,
    summarizeSession,
    buildQuizOptions,
    speakWord
  };
})(window.LexiApp);
