// 听力磨耳朵引擎：MP3/TTS 统一播放、变速、单句循环、SRT 解析、随身磨耳电台与进度持久化
window.LexiApp = window.LexiApp || {};

(function (App) {
  const LISTEN_STORAGE_KEY = 'lexispark_listen_v1';

  let audioEl = null;
  let activeClipTimer = null;
  let playToken = 0;

  let listenState = loadListenState();

  function loadListenState() {
    try {
      const raw = localStorage.getItem(LISTEN_STORAGE_KEY);
      if (!raw) return { completedLessons: {}, lineStats: {}, totalListens: 0, rate: 1.0 };
      const p = JSON.parse(raw);
      return {
        completedLessons: p.completedLessons || {},
        lineStats: p.lineStats || {},
        totalListens: p.totalListens || 0,
        rate: typeof p.rate === 'number' ? p.rate : 1.0
      };
    } catch (_) {
      return { completedLessons: {}, lineStats: {}, totalListens: 0, rate: 1.0 };
    }
  }

  function saveListenState() {
    try {
      localStorage.setItem(LISTEN_STORAGE_KEY, JSON.stringify(listenState));
    } catch (_) {}
  }

  function getRate() {
    return listenState.rate || 1.0;
  }

  function setRate(r) {
    listenState.rate = r;
    if (audioEl) audioEl.playbackRate = r;
    saveListenState();
  }

  function markLessonCompleted(lessonId) {
    listenState.completedLessons[lessonId] = Date.now();
    saveListenState();
  }

  function isLessonCompleted(lessonId) {
    return !!listenState.completedLessons[lessonId];
  }

  function recordLineOutcome(lineId, outcome) {
    const cur = listenState.lineStats[lineId] || { seen: 0, ok: 0, miss: 0 };
    cur.seen += 1;
    if (outcome === 'known') cur.ok += 1;
    else cur.miss += 1;
    listenState.lineStats[lineId] = cur;
    listenState.totalListens += 1;
    saveListenState();
  }

  function getListeningSummary() {
    const lessons = App.LISTENING_LESSONS || [];
    const completedCount = lessons.filter(l => isLessonCompleted(l.id)).length;
    return {
      totalLessons: lessons.length,
      completedCount,
      totalListens: listenState.totalListens || 0
    };
  }

  function ensureAudio() {
    if (!audioEl) {
      audioEl = new Audio();
      audioEl.preload = 'auto';
    }
    return audioEl;
  }

  function stopAll() {
    playToken += 1;
    if (activeClipTimer) {
      clearTimeout(activeClipTimer);
      activeClipTimer = null;
    }
    if (audioEl) {
      audioEl.onended = null;
      audioEl.onerror = null;
      audioEl.ontimeupdate = null;
      try { audioEl.pause(); } catch (_) {}
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch (_) {}
    }
  }

  // 使用浏览器 TTS 朗读（支持指定语言与语速，返回 Promise）
  function speakTTS(text, lang, rate) {
    return new Promise((resolve) => {
      const myToken = playToken;
      if (!text || typeof window === 'undefined' || !('speechSynthesis' in window)) {
        return resolve(false);
      }
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = lang || 'en-US';
        utter.rate = Math.max(0.55, Math.min(1.5, rate || 1.0));
        const voices = window.speechSynthesis.getVoices() || [];
        const match = voices.find(v => v.lang === utter.lang) ||
          voices.find(v => v.lang && v.lang.startsWith(utter.lang.slice(0, 2)));
        if (match) utter.voice = match;
        utter.onend = () => resolve(myToken === playToken);
        utter.onerror = () => resolve(false);
        window.speechSynthesis.speak(utter);
      } catch (_) {
        resolve(false);
      }
    });
  }

  // 播放单句：优先播放真实 MP3（含自定义上传音频片段 startSec/endSec），失败自动降级 TTS
  function playLine(line, options) {
    const opts = options || {};
    const rate = opts.rate || getRate();
    stopAll();
    const myToken = playToken;

    return new Promise((resolve) => {
      if (!line) return resolve(false);

      const fallbackToTTS = () => {
        if (myToken !== playToken) return resolve(false);
        const lang = (line.voice && line.voice.startsWith('en-GB')) ? 'en-GB' : 'en-US';
        speakTTS(line.en, lang, rate).then(resolve);
      };

      if (!line.audio) {
        return fallbackToTTS();
      }

      const audio = ensureAudio();
      const targetSrc = line.audio;

      const startPlayback = () => {
        if (myToken !== playToken) return resolve(false);
        audio.playbackRate = rate;
        if (typeof line.startSec === 'number') {
          try { audio.currentTime = Math.max(0, line.startSec); } catch (_) {}
        } else {
          try { audio.currentTime = 0; } catch (_) {}
        }

        if (typeof line.endSec === 'number' && line.endSec > (line.startSec || 0)) {
          audio.ontimeupdate = () => {
            if (myToken !== playToken) {
              audio.ontimeupdate = null;
              return;
            }
            if (audio.currentTime >= line.endSec) {
              audio.ontimeupdate = null;
              audio.pause();
              resolve(true);
            }
          };
        }

        audio.onended = () => {
          audio.ontimeupdate = null;
          resolve(myToken === playToken);
        };
        audio.onerror = () => {
          audio.ontimeupdate = null;
          fallbackToTTS();
        };

        const p = audio.play();
        if (p && typeof p.catch === 'function') {
          p.catch(() => fallbackToTTS());
        }
      };

      // 如果是同一个 blob/本地音频文件（用于导入长音频切片），无需重载 src
      if (audio.dataset && audio.dataset.rawSrc === targetSrc && audio.readyState >= 1) {
        startPlayback();
      } else {
        if (audio.dataset) audio.dataset.rawSrc = targetSrc;
        audio.src = targetSrc;
        audio.onerror = () => fallbackToTTS();
        audio.onloadedmetadata = () => {
          audio.onloadedmetadata = null;
          startPlayback();
        };
        // 若浏览器直接可播
        if (audio.readyState >= 1) {
          audio.onloadedmetadata = null;
          startPlayback();
        }
      }
    });
  }

  function waitMs(ms, token) {
    return new Promise((resolve) => {
      activeClipTimer = setTimeout(() => {
        activeClipTimer = null;
        resolve(token === playToken);
      }, ms);
    });
  }

  // 按顺序连播一整课（支持高亮当前正在播的句子）
  async function playLessonSequence(lines, options) {
    const opts = options || {};
    const rate = opts.rate || getRate();
    const startIdx = opts.startIndex || 0;
    const onIndex = opts.onIndex || (() => {});
    const onDone = opts.onDone || (() => {});

    stopAll();
    const seqToken = playToken;

    for (let i = startIdx; i < lines.length; i++) {
      if (seqToken !== playToken) return;
      onIndex(i);
      const ok = await playLineInternal(lines[i], rate, seqToken);
      if (!ok || seqToken !== playToken) return;
      if (i < lines.length - 1) {
        const cont = await waitMs(380, seqToken);
        if (!cont) return;
      }
    }
    if (seqToken === playToken) onDone();
  }

  // 内部使用，不重置 playToken 的单句播放器
  function playLineInternal(line, rate, expectedToken) {
    return new Promise((resolve) => {
      if (expectedToken !== playToken) return resolve(false);

      const fallbackToTTS = () => {
        if (expectedToken !== playToken) return resolve(false);
        const lang = (line.voice && line.voice.startsWith('en-GB')) ? 'en-GB' : 'en-US';
        speakTTS(line.en, lang, rate).then(resolve);
      };

      if (!line.audio) return fallbackToTTS();

      const audio = ensureAudio();
      const targetSrc = line.audio;

      const go = () => {
        if (expectedToken !== playToken) return resolve(false);
        audio.playbackRate = rate;
        try { audio.currentTime = typeof line.startSec === 'number' ? Math.max(0, line.startSec) : 0; } catch (_) {}

        if (typeof line.endSec === 'number' && line.endSec > (line.startSec || 0)) {
          audio.ontimeupdate = () => {
            if (expectedToken !== playToken) { audio.ontimeupdate = null; return; }
            if (audio.currentTime >= line.endSec) {
              audio.ontimeupdate = null;
              audio.pause();
              resolve(true);
            }
          };
        }
        audio.onended = () => { audio.ontimeupdate = null; resolve(expectedToken === playToken); };
        audio.onerror = () => { audio.ontimeupdate = null; fallbackToTTS(); };
        const p = audio.play();
        if (p && typeof p.catch === 'function') p.catch(() => fallbackToTTS());
      };

      if (audio.dataset && audio.dataset.rawSrc === targetSrc && audio.readyState >= 1) {
        go();
      } else {
        if (audio.dataset) audio.dataset.rawSrc = targetSrc;
        audio.src = targetSrc;
        audio.onerror = () => fallbackToTTS();
        audio.onloadedmetadata = () => { audio.onloadedmetadata = null; go(); };
        if (audio.readyState >= 1) { audio.onloadedmetadata = null; go(); }
      }
    });
  }

  // 获取全部内置听句子（附所属课程信息，供第1层单句盲听和第3层随身电台使用）
  function getAllBuiltInLines() {
    const out = [];
    for (const lesson of (App.LISTENING_LESSONS || [])) {
      for (const line of lesson.lines) {
        out.push({
          ...line,
          lessonId: lesson.id,
          lessonTitle: lesson.title,
          category: lesson.category,
          accent: lesson.accent
        });
      }
    }
    return out;
  }

  // 解析 .srt 字幕文件，自动切分成精听单句（支持常见中英双语字幕自动拆分）
  function parseSRT(srtText, audioBlobUrl, title) {
    const blocks = (srtText || '').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').split(/\n\s*\n/);
    const lines = [];

    function toSec(ts) {
      const m = ts.trim().match(/(\d+):(\d+):(\d+)[,.](\d+)/);
      if (!m) return 0;
      return Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]) + Number(m[4]) / 1000;
    }

    for (let i = 0; i < blocks.length; i++) {
      const rawLines = blocks[i].split('\n').map(s => s.trim()).filter(Boolean);
      const timeIdx = rawLines.findIndex(l => l.includes('-->'));
      if (timeIdx === -1) continue;

      const timeParts = rawLines[timeIdx].split('-->');
      if (timeParts.length < 2) continue;
      const startSec = toSec(timeParts[0]);
      const endSec = toSec(timeParts[1]);

      const textLines = rawLines
        .slice(timeIdx + 1)
        .map(l => l.replace(/<[^>]+>/g, '').replace(/\{[^}]+\}/g, '').trim())
        .filter(Boolean);

      if (textLines.length === 0) continue;

      let en = '';
      let zh = '';
      for (const tl of textLines) {
        if (/[\u4e00-\u9fff]/.test(tl)) {
          zh = zh ? zh + ' ' + tl : tl;
        } else {
          en = en ? en + ' ' + tl : tl;
        }
      }
      if (!en) en = textLines[0];

      // 自动生成一个轻量挖空题（挑句子里一个 >=4 字母的英文单词）
      const words = (en.match(/[A-Za-z]{4,}/g) || []);
      const pick = words.length ? words[Math.floor(words.length / 2)] : '';

      lines.push({
        id: 'srt_' + Date.now() + '_' + lines.length,
        speaker: `句 ${lines.length + 1}`,
        audio: audioBlobUrl || '',
        startSec,
        endSec,
        en,
        zh: zh || '（纯英文字幕 · 点句子里任意生词可直接查中文）',
        linking: [],
        cloze: pick ? { word: pick, options: [] } : null,
        keyWords: []
      });
    }

    return {
      id: 'custom_srt_' + Date.now(),
      title: title || '我导入的精听片段',
      enTitle: 'Custom Audio & Subtitle',
      category: '🎧 自导入素材',
      accent: '🎵 原声导入',
      level: `共 ${lines.length} 句`,
      durationHint: lines.length ? `约 ${Math.max(1, Math.round(lines[lines.length - 1].endSec))} 秒` : '',
      summary: '由你本地导入的音频与字幕自动切片，完全在手机本地运行，不上传任何隐私文件。',
      isCustomImport: true,
      lines
    };
  }

  // ==================== 通勤随身磨耳电台 ====================
  let radioState = {
    playing: false,
    source: 'sentences', // 'sentences' | 'stubborn' | 'allWords'
    rhythm: 'bilingual', // 'bilingual' (慢英->停2.5秒->中文->原英) | 'englishOnly'
    shuffle: true,
    rate: 1.0,
    sleepMinutes: 0,     // 0=不限, 10, 20, 30
    sleepEndsAt: 0,
    queue: [],
    index: 0,
    phaseLabel: '准备就绪',
    onUpdate: null
  };

  function buildRadioQueue(source, shuffle) {
    let items = [];
    if (source === 'sentences') {
      const allLines = getAllBuiltInLines();
      // 优先已精听过的课程，如果还没完成过课程就播全部精选拟真句子
      const completed = allLines.filter(l => isLessonCompleted(l.lessonId));
      const pool = completed.length >= 6 ? completed : allLines;
      items = pool.map(l => ({
        kind: 'sentence',
        id: l.id,
        title: l.en,
        subtitle: l.zh,
        tag: `${l.category} · ${l.lessonTitle}`,
        audio: l.audio,
        voice: l.voice
      }));
    } else {
      const words = source === 'stubborn'
        ? App.Storage.getWordsByDeck('__stubborn__')
        : App.Storage.getAllWords();
      const pool = words.length > 0 ? words : App.Storage.getAllWords();
      items = pool.map(w => ({
        kind: 'word',
        id: w.id,
        title: w.word,
        subtitle: w.briefMeaning,
        tag: App.Storage.isStubborn(w.id) ? '🔥 顽固词电台' : '📘 核心词库电台',
        phonetic: w.phonetic || '',
        audio: ''
      }));
    }
    return shuffle ? App.StudyEngine.fisherYatesShuffle(items) : items;
  }

  function updateMediaSession(item) {
    if (typeof navigator === 'undefined' || !('mediaSession' in navigator) || !item) return;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: item.title,
        artist: '老杨背单词 · 随身磨耳电台',
        album: item.tag || '磨耳朵',
        artwork: [
          { src: './icons/icon-192.png?v=1.2.0', sizes: '192x192', type: 'image/png' },
          { src: './icons/icon-512.png?v=1.2.0', sizes: '512x512', type: 'image/png' }
        ]
      });
      navigator.mediaSession.setActionHandler('play', () => startRadio());
      navigator.mediaSession.setActionHandler('pause', () => pauseRadio());
      navigator.mediaSession.setActionHandler('nexttrack', () => radioNext());
      navigator.mediaSession.setActionHandler('previoustrack', () => radioPrev());
    } catch (_) {}
  }

  function notifyRadioUI() {
    if (typeof radioState.onUpdate === 'function') {
      radioState.onUpdate(getRadioSnapshot());
    }
  }

  function getRadioSnapshot() {
    const cur = radioState.queue[radioState.index] || null;
    const remainSec = radioState.sleepEndsAt > 0
      ? Math.max(0, Math.round((radioState.sleepEndsAt - Date.now()) / 1000))
      : 0;
    return {
      playing: radioState.playing,
      source: radioState.source,
      rhythm: radioState.rhythm,
      shuffle: radioState.shuffle,
      rate: radioState.rate,
      sleepMinutes: radioState.sleepMinutes,
      sleepRemainSec: remainSec,
      index: radioState.index,
      total: radioState.queue.length,
      currentItem: cur,
      phaseLabel: radioState.phaseLabel
    };
  }

  function configureRadio(patch) {
    const needRebuild =
      (patch.source && patch.source !== radioState.source) ||
      (typeof patch.shuffle === 'boolean' && patch.shuffle !== radioState.shuffle);

    Object.assign(radioState, patch);
    if (typeof patch.sleepMinutes === 'number') {
      radioState.sleepEndsAt = patch.sleepMinutes > 0
        ? Date.now() + patch.sleepMinutes * 60 * 1000
        : 0;
    }
    if (needRebuild || radioState.queue.length === 0) {
      radioState.queue = buildRadioQueue(radioState.source, radioState.shuffle);
      radioState.index = 0;
    }
    if (radioState.playing && needRebuild) {
      startRadio();
    } else {
      notifyRadioUI();
    }
  }

  function pauseRadio() {
    radioState.playing = false;
    radioState.phaseLabel = '已暂停';
    stopAll();
    notifyRadioUI();
  }

  function radioNext() {
    if (radioState.queue.length === 0) return;
    radioState.index = (radioState.index + 1) % radioState.queue.length;
    if (radioState.playing) runRadioLoop();
    else notifyRadioUI();
  }

  function radioPrev() {
    if (radioState.queue.length === 0) return;
    radioState.index = (radioState.index - 1 + radioState.queue.length) % radioState.queue.length;
    if (radioState.playing) runRadioLoop();
    else notifyRadioUI();
  }

  function startRadio() {
    if (radioState.queue.length === 0) {
      radioState.queue = buildRadioQueue(radioState.source, radioState.shuffle);
      radioState.index = 0;
    }
    if (radioState.queue.length === 0) {
      App.showToast('当前电台音源里还没有内容');
      return;
    }
    if (radioState.sleepMinutes > 0 && radioState.sleepEndsAt <= Date.now()) {
      radioState.sleepEndsAt = Date.now() + radioState.sleepMinutes * 60 * 1000;
    }
    radioState.playing = true;
    runRadioLoop();
  }

  async function runRadioLoop() {
    stopAll();
    const myToken = playToken;

    while (radioState.playing && myToken === playToken) {
      if (radioState.sleepEndsAt > 0 && Date.now() >= radioState.sleepEndsAt) {
        radioState.playing = false;
        radioState.sleepEndsAt = 0;
        radioState.phaseLabel = '⏰ 定时休眠已到，晚安！';
        notifyRadioUI();
        return;
      }

      const item = radioState.queue[radioState.index];
      if (!item) break;
      updateMediaSession(item);

      if (radioState.rhythm === 'bilingual') {
        // 1. 慢速英文（0.82x）
        radioState.phaseLabel = '🐢 第 1 遍：慢速英文听辨';
        notifyRadioUI();
        const slowRate = Math.max(0.7, Number((radioState.rate * 0.82).toFixed(2)));
        const ok1 = await playLineInternal({ en: item.title, audio: item.audio, voice: item.voice }, slowRate, myToken);
        if (!ok1 || !radioState.playing || myToken !== playToken) return;

        // 2. 留白 2.2 秒让大脑自主反应中文意思
        radioState.phaseLabel = '🧠 停顿 2 秒：脑中反应中文意思...';
        notifyRadioUI();
        if (!(await waitMs(2200, myToken))) return;

        // 3. 播报中文意思
        radioState.phaseLabel = '🇨🇳 核对中文意思';
        notifyRadioUI();
        await speakTTS(item.subtitle, 'zh-CN', 1.05);
        if (!radioState.playing || myToken !== playToken) return;
        if (!(await waitMs(450, myToken))) return;

        // 4. 原速英文加深声音印记
        radioState.phaseLabel = '⚡ 第 2 遍：常速英文巩固';
        notifyRadioUI();
        const ok2 = await playLineInternal({ en: item.title, audio: item.audio, voice: item.voice }, radioState.rate, myToken);
        if (!ok2 || !radioState.playing || myToken !== playToken) return;
        if (!(await waitMs(900, myToken))) return;
      } else {
        // 纯英文沉浸连播
        radioState.phaseLabel = '🎧 纯英文沉浸磨耳中...';
        notifyRadioUI();
        const ok = await playLineInternal({ en: item.title, audio: item.audio, voice: item.voice }, radioState.rate, myToken);
        if (!ok || !radioState.playing || myToken !== playToken) return;
        if (!(await waitMs(900, myToken))) return;
      }

      radioState.index += 1;
      if (radioState.index >= radioState.queue.length) {
        // 播完一轮重新洗牌继续循环
        if (radioState.shuffle) {
          radioState.queue = App.StudyEngine.fisherYatesShuffle(radioState.queue);
        }
        radioState.index = 0;
      }
    }
  }

  function setRadioListener(fn) {
    radioState.onUpdate = fn;
  }

  // 一键将精听里点到的生词自动查中文并收进「🎧 听力生词本」
  async function saveWordFromListening(rawWord, contextSentence) {
    const clean = String(rawWord || '').replace(/[^A-Za-z'-]/g, '').trim();
    if (!clean) return;

    // 1. 先检查是否已经在总词库中
    const all = App.Storage.getAllWords();
    const existing = all.find(w => w.word.toLowerCase() === clean.toLowerCase());
    if (existing) {
      App.DeepDrawer.open(existing.id);
      App.showToast(`「${existing.word}」已在你的词库中，已为你打开详情`);
      return existing;
    }

    // 2. 自动创建或复用「🎧 听力生词本」
    const decks = App.Storage.getAllDecks();
    let deck = decks.find(d => d.name === '🎧 听力生词本');
    if (!deck) {
      deck = App.Storage.createDeck('🎧 听力生词本', '在「磨耳朵」精听与盲听中随手收藏的生词');
    }

    App.showToast(`🔍 正在自动查「${clean}」的中文释义...`);
    const enriched = await App.DictLookup.enrichParsedWords([
      { word: clean, phonetic: '', briefMeaning: '', needsLookup: true }
    ]);
    App.Storage.importEnrichedWords(deck.id, enriched);

    const addedWord = App.Storage.getWordsByDeck(deck.id).find(w => w.word.toLowerCase() === clean.toLowerCase());
    if (addedWord && contextSentence) {
      App.Storage.saveUserNote(addedWord.id, `🎧 听力原句：${contextSentence}`);
    }
    if (addedWord) {
      App.showToast(`✅ 已将「${addedWord.word}」（${addedWord.briefMeaning}）收进「🎧 听力生词本」！`);
    }
    return addedWord;
  }

  App.ListeningEngine = {
    getRate,
    setRate,
    markLessonCompleted,
    isLessonCompleted,
    recordLineOutcome,
    getListeningSummary,
    playLine,
    playLessonSequence,
    stopAll,
    getAllBuiltInLines,
    parseSRT,
    configureRadio,
    startRadio,
    pauseRadio,
    radioNext,
    radioPrev,
    getRadioSnapshot,
    setRadioListener,
    saveWordFromListening
  };
})(window.LexiApp);
