// 核心视图：彻底乱序「看英译中」训练（极速翻卡主动回忆 + 防蒙混四选一 + 本轮回马枪）
window.LexiApp = window.LexiApp || {};

(function (App) {
  let selectedDeckId = App.CORE_DECK_ID;
  let activeSession = null;
  let cardRevealed = false;
  let blindListenMode = false;
  let quizOptions = [];
  let quizAnsweredIndex = null; // null | 0..3 | -1 (不认识)
  let lastReinsertTip = '';
  let sessionSummary = null;

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function startWithDeck(deckId) {
    selectedDeckId = deckId || App.CORE_DECK_ID;
    activeSession = null;
    sessionSummary = null;
    App.switchTab('practice');
  }

  function launchSession(customWordsOverride, customNameOverride) {
    const settings = App.Storage.getSettings();
    const deckWords = customWordsOverride || App.Storage.getWordsByDeck(selectedDeckId);

    if (!deckWords || deckWords.length === 0) {
      App.showToast('当前词库还没有单词，先换一个词库或导入单词吧');
      return;
    }

    const mode = settings.defaultMode || 'flashcard';
    if (mode === 'quiz' && App.Storage.getAllWords().length < 4) {
      App.showToast('四选一模式至少需要总词库有 4 个单词');
      return;
    }

    let deckName = customNameOverride || getDeckDisplayName(selectedDeckId);
    activeSession = App.StudyEngine.createSession({
      deckId: customWordsOverride ? '__retry_missed__' : selectedDeckId,
      deckName,
      words: deckWords,
      mode,
      strategy: settings.shuffleStrategy || 'pure',
      roundSize: customWordsOverride ? 0 : (settings.roundSize || 0)
    });

    sessionSummary = null;
    prepareCurrentCard();
    render();
  }

  function getDeckDisplayName(deckId) {
    if (deckId === '__stubborn__') return '🔥 顽固词本';
    if (deckId === '__due__') return '⏰ 今日待复习';
    if (deckId === '__all__') return '🌐 全部词库混刷';
    const d = App.Storage.getAllDecks().find(item => item.id === deckId);
    return d ? d.name : '单词库';
  }

  function prepareCurrentCard() {
    cardRevealed = false;
    quizAnsweredIndex = null;
    quizOptions = [];

    const cur = App.StudyEngine.getCurrentItem(activeSession);
    if (!cur) return;

    if (activeSession.mode === 'quiz') {
      const deckWords = App.Storage.getWordsByDeck(activeSession.deckId);
      quizOptions = App.StudyEngine.buildQuizOptions(cur.word, deckWords);
    }

    const settings = App.Storage.getSettings();
    if (settings.autoSpeak || blindListenMode) {
      App.StudyEngine.speakWord(cur.word.word);
    }
  }

  function handleRate(outcome) {
    if (!activeSession) return;
    const { finished, reinsertedIn } = App.StudyEngine.submitAnswer(activeSession, outcome);

    if (reinsertedIn > 0) {
      lastReinsertTip = outcome === 'miss'
        ? `🔁 刚才那词会在 ${reinsertedIn} 题后随机杀回马枪`
        : `🔁 模糊词已安排在 ${reinsertedIn} 题后复查`;
    } else {
      lastReinsertTip = '';
    }

    if (finished) {
      sessionSummary = App.StudyEngine.summarizeSession(activeSession);
      render();
    } else {
      prepareCurrentCard();
      render();
    }
  }

  function handleQuizChoice(index) {
    if (!activeSession || quizAnsweredIndex !== null) return;
    quizAnsweredIndex = index;
    render();
  }

  function handleQuizNext() {
    if (!activeSession || quizAnsweredIndex === null) return;
    if (quizAnsweredIndex === -1) {
      handleRate('miss');
    } else {
      const chosen = quizOptions[quizAnsweredIndex];
      handleRate(chosen && chosen.isCorrect ? 'known' : 'miss');
    }
  }

  function render() {
    const main = document.getElementById('appMain');
    if (!main) return;

    if (activeSession && sessionSummary) {
      renderSummary(main);
    } else if (activeSession) {
      renderArena(main);
    } else {
      renderLauncher(main);
    }
  }

  function renderLauncher(main) {
    const stats = App.Storage.getSummaryStats();
    const settings = App.Storage.getSettings();
    const decks = App.Storage.getAllDecks();

    const specialDecks = [
      {
        id: '__stubborn__',
        name: '🔥 顽固词本（自动汇总）',
        desc: '自动收集反复出错或你手动标星的难词，集中攻克',
        count: stats.stubbornCount
      },
      {
        id: '__due__',
        name: '⏰ 今日待复习（遗忘曲线）',
        desc: '按间隔重复算法到期需要巩固的词',
        count: stats.dueCount
      },
      {
        id: '__all__',
        name: '🌐 全部词库大乱斗',
        desc: '把所有词库合并后彻底打乱混刷',
        count: stats.totalWords
      }
    ];

    const deckChoices = [
      ...decks.map(d => ({
        id: d.id,
        name: (d.isBuiltin ? '📘 ' : '📁 ') + d.name,
        desc: d.description,
        count: App.Storage.getWordsByDeck(d.id).length
      })),
      ...specialDecks
    ];

    // 如果上次选中的自定义词库被删了，自动回到核心词库
    if (!deckChoices.some(d => d.id === selectedDeckId)) {
      selectedDeckId = App.CORE_DECK_ID;
    }

    const activeDeck = deckChoices.find(d => d.id === selectedDeckId) || deckChoices[0];
    const roundSizes = [
      { val: 10, label: '10词速刷' },
      { val: 15, label: '15词标准' },
      { val: 25, label: '25词强化' },
      { val: 0, label: `全部乱序 (${activeDeck.count}词)` }
    ];

    main.innerHTML = `
      <div class="stats-grid">
        <div class="stat-card">
          <span class="stat-label">词库总词量</span>
          <span class="stat-value">${stats.totalWords}</span>
          <span class="stat-sub">含精学卡片 ${stats.deepReadyCount} 词</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">已稳固掌握</span>
          <span class="stat-value" style="color:var(--success)">${stats.masteredCount}</span>
          <span class="stat-sub">已接触 ${stats.seenCount} 词</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">顽固难词</span>
          <span class="stat-value" style="color:var(--danger)">${stats.stubbornCount}</span>
          <span class="stat-sub">建议点进深度精学</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">今日已刷词次</span>
          <span class="stat-value" style="color:var(--primary)">${stats.todayReviews}</span>
          <span class="stat-sub">累计完成 ${stats.totalSessions} 轮</span>
        </div>
      </div>

      <div class="launcher-grid">
        <div class="card">
          <div class="section-head" style="margin-bottom:14px">
            <div>
              <h2 class="section-title">1. 选择要乱序刷的词库</h2>
              <p class="section-desc">每次开练都会彻底重新洗牌，杜绝背下“单词位置顺序”</p>
            </div>
            <button class="btn btn-sm btn-soft" id="goImportDecksBtn">＋ 导入我的单词</button>
          </div>

          <div class="deck-picker-list">
            ${deckChoices.map(d => `
              <button class="deck-option ${d.id === selectedDeckId ? 'selected' : ''}" data-pick-deck="${esc(d.id)}">
                <div>
                  <div class="deck-option-name">${esc(d.name)}</div>
                  <div class="deck-option-desc">${esc(d.desc)}</div>
                </div>
                <span class="badge ${d.id === selectedDeckId ? 'badge-primary' : ''}">${d.count} 词</span>
              </button>
            `).join('')}
          </div>
        </div>

        <div class="card">
          <h2 class="section-title" style="margin-bottom:4px">2. 记忆模式与随机策略</h2>
          <p class="section-desc" style="margin-bottom:16px">看英文 → 瞬间反应中文意思</p>

          <span class="field-label">刷词交互模式</span>
          <div class="mode-cards">
            <button class="mode-card ${settings.defaultMode === 'flashcard' ? 'selected' : ''}" data-set-mode="flashcard">
              <div class="mode-card-title">⚡ 极速翻卡 <span class="badge badge-success" style="font-size:10.5px;padding:1px 6px">推荐</span></div>
              <div class="mode-card-desc">先看英文在脑中想中文，再翻开核对。科学证实长期记忆留存率最高！</div>
            </button>
            <button class="mode-card ${settings.defaultMode === 'quiz' ? 'selected' : ''}" data-set-mode="quiz">
              <div class="mode-card-title">🎯 防蒙混四选一</div>
              <div class="mode-card-desc">选项每次乱序重排，附“不认识直接看答案”按钮，适合新词热身。</div>
            </button>
          </div>

          <span class="field-label">打乱算法</span>
          <div class="pill-group">
            <button class="pill-btn ${settings.shuffleStrategy === 'pure' ? 'active' : ''}" data-set-strategy="pure">🎲 纯均匀真随机</button>
            <button class="pill-btn ${settings.shuffleStrategy === 'weighted' ? 'active' : ''}" data-set-strategy="weighted">🔥 错词加权随机</button>
          </div>

          <span class="field-label">本轮词数</span>
          <div class="pill-group">
            ${roundSizes.map(r => `
              <button class="pill-btn ${settings.roundSize === r.val ? 'active' : ''}" data-set-size="${r.val}">${r.label}</button>
            `).join('')}
          </div>

          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:18px;font-size:13.5px">
            <label style="display:flex;align-items:center;gap:8px;cursor:pointer;font-weight:600">
              <input type="checkbox" id="autoSpeakToggle" ${settings.autoSpeak ? 'checked' : ''} />
              🔊 出词时自动朗读英语发音
            </label>
            <button class="btn btn-sm" id="accentSwitchBtn">${settings.accent === 'en-GB' ? '🇬🇧 英音' : '🇺🇸 美音'}</button>
          </div>

          <button class="btn btn-primary btn-lg" id="startPracticeBtn" style="width:100%" ${activeDeck.count === 0 ? 'disabled' : ''}>
            🎲 彻底打乱顺序 · 开始练习
          </button>

          <div class="science-tip">
            <strong>💡 防顺序依赖 + 即时回马枪：</strong>
            每次点击都会通过加密级 Fisher-Yates 洗牌生成全新序列（保证与上次顺序不同）；刷词中点“忘了/模糊”的词，会在本轮隔几个随机词后<strong>杀回马枪再考你一次</strong>！
          </div>
        </div>
      </div>
    `;

    main.querySelectorAll('[data-pick-deck]').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedDeckId = btn.getAttribute('data-pick-deck');
        render();
      });
    });

    main.querySelectorAll('[data-set-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        App.Storage.updateSettings({ defaultMode: btn.getAttribute('data-set-mode') });
        render();
      });
    });

    main.querySelectorAll('[data-set-strategy]').forEach(btn => {
      btn.addEventListener('click', () => {
        App.Storage.updateSettings({ shuffleStrategy: btn.getAttribute('data-set-strategy') });
        render();
      });
    });

    main.querySelectorAll('[data-set-size]').forEach(btn => {
      btn.addEventListener('click', () => {
        App.Storage.updateSettings({ roundSize: Number(btn.getAttribute('data-set-size')) });
        render();
      });
    });

    main.querySelector('#autoSpeakToggle').addEventListener('change', (e) => {
      App.Storage.updateSettings({ autoSpeak: e.target.checked });
    });

    main.querySelector('#accentSwitchBtn').addEventListener('click', () => {
      const next = settings.accent === 'en-GB' ? 'en-US' : 'en-GB';
      App.Storage.updateSettings({ accent: next });
      App.StudyEngine.speakWord('hello', next);
      render();
    });

    main.querySelector('#goImportDecksBtn').addEventListener('click', () => {
      App.switchTab('decks');
    });

    main.querySelector('#startPracticeBtn').addEventListener('click', () => {
      launchSession();
    });
  }

  function renderArena(main) {
    const cur = App.StudyEngine.getCurrentItem(activeSession);
    if (!cur) {
      sessionSummary = App.StudyEngine.summarizeSession(activeSession);
      return renderSummary(main);
    }

    const { entry, word } = cur;
    const p = App.Storage.getProgress(word.id);
    const stubborn = App.Storage.isStubborn(word.id);
    const totalQueue = activeSession.queue.length;
    const currentStep = activeSession.currentIndex + 1;
    const pct = Math.min(100, Math.round((activeSession.currentIndex / totalQueue) * 100));

    const meaningsHtml = (word.meanings && word.meanings.length > 0)
      ? word.meanings.map(m => `
          <div class="meaning-row">
            ${m.pos ? `<span class="pos-tag">${esc(m.pos)}</span>` : ''}
            <span>${esc(m.def)}</span>
          </div>
        `).join('')
      : `<div class="meaning-row"><span>${esc(word.briefMeaning)}</span></div>`;

    const showWordText = !blindListenMode || cardRevealed || quizAnsweredIndex !== null;

    let bodyHtml = '';
    if (activeSession.mode === 'flashcard') {
      if (!cardRevealed) {
        bodyHtml = `
          <div class="recall-prompt-area">
            <p class="recall-hint">先在脑中用 1～3 秒反应出它的中文意思，再揭晓核对</p>
            <button class="btn btn-primary btn-lg" id="revealBtn" style="min-width:220px">
              👁 显示中文释义
            </button>
          </div>
        `;
      } else {
        bodyHtml = `
          <div class="answer-reveal">
            <div class="meaning-list">${meaningsHtml}</div>
            ${word.deep && word.deep.coreImage ? `
              <div class="core-teaser">
                <span class="core-teaser-label">🧭 核心意象：</span>${esc(word.deep.coreImage)}
              </div>
            ` : ''}
            ${p.userNote ? `
              <div class="user-note-banner">📝 <strong>我的助记：</strong>${esc(p.userNote)}</div>
            ` : ''}
            <div class="reveal-tools">
              <button class="btn btn-sm btn-soft" id="openDeepBtn">🔍 深度精学（电影/小说/多义）</button>
              <button class="btn btn-sm" id="pinStubbornBtn">${p.stubbornPinned ? '★ 已在顽固词本' : '☆ 标记顽固词'}</button>
            </div>
            <div class="rating-bar">
              <button class="rate-btn rate-miss" data-rate="miss">
                <span class="rate-title">😵 忘了</span>
                <span class="rate-sub">待会杀回马枪 [1]</span>
              </button>
              <button class="rate-btn rate-fuzzy" data-rate="fuzzy">
                <span class="rate-title">🤔 模糊</span>
                <span class="rate-sub">稍后再考一次 [2]</span>
              </button>
              <button class="rate-btn rate-known" data-rate="known">
                <span class="rate-title">⚡ 秒懂</span>
                <span class="rate-sub">直接过关 [3]</span>
              </button>
            </div>
          </div>
        `;
      }
    } else {
      // 防蒙混四选一模式
      const answered = quizAnsweredIndex !== null;
      const letters = ['A', 'B', 'C', 'D'];
      bodyHtml = `
        <div class="quiz-options">
          ${quizOptions.map((opt, idx) => {
            let cls = '';
            if (answered) {
              if (opt.isCorrect) cls = 'is-correct';
              else if (idx === quizAnsweredIndex) cls = 'is-wrong';
            }
            return `
              <button class="quiz-opt-btn ${cls}" data-quiz-idx="${idx}" ${answered ? 'disabled' : ''}>
                <span class="quiz-opt-key">${letters[idx]}</span>
                <span>${esc(opt.label)}</span>
              </button>
            `;
          }).join('')}
        </div>

        ${!answered ? `
          <div class="quiz-giveup-row">
            <button class="btn btn-sm" id="quizGiveUpBtn">🙈 不认识，不硬蒙（直接看答案）</button>
          </div>
        ` : `
          <div class="answer-reveal" style="margin-top:16px">
            ${word.deep && word.deep.coreImage ? `
              <div class="core-teaser">
                <span class="core-teaser-label">🧭 核心意象：</span>${esc(word.deep.coreImage)}
              </div>
            ` : ''}
            ${p.userNote ? `<div class="user-note-banner">📝 <strong>我的助记：</strong>${esc(p.userNote)}</div>` : ''}
            <div class="reveal-tools" style="margin-bottom:0">
              <div style="display:flex;gap:8px;flex-wrap:wrap">
                <button class="btn btn-sm btn-soft" id="openDeepBtn">🔍 深度精学（电影/小说）</button>
                <button class="btn btn-sm" id="pinStubbornBtn">${p.stubbornPinned ? '★ 顽固词' : '☆ 标顽固'}</button>
              </div>
              <button class="btn btn-primary" id="quizNextBtn">下一题 →</button>
            </div>
          </div>
        `}
      `;
    }

    main.innerHTML = `
      <div class="arena-shell">
        <div class="arena-topbar">
          <button class="btn btn-sm" id="exitSessionBtn">← 结束本轮</button>
          <div class="arena-meta">
            <span class="badge badge-primary">🎲 真随机 #${activeSession.shuffleSeed}${activeSession.differentFromLast ? ' · 顺序全新' : ''}</span>
            <span class="badge">${currentStep} / ${totalQueue}</span>
            <button class="btn btn-sm ${blindListenMode ? 'btn-soft' : ''}" id="toggleBlindBtn" title="隐藏英文拼写，只听发音反应中文">
              🎧 ${blindListenMode ? '盲听中' : '盲听模式'}
            </button>
          </div>
        </div>

        <div class="progress-track">
          <div class="progress-fill" style="width:${pct}%"></div>
        </div>

        ${lastReinsertTip ? `
          <div style="text-align:center;margin-bottom:10px">
            <span class="badge badge-warning">${esc(lastReinsertTip)}</span>
          </div>
        ` : ''}

        <div class="study-card">
          <div class="card-badges-row">
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              ${entry.isRetry ? `<span class="badge badge-warning">🔁 回马枪复查（第 ${entry.retryCount} 次）</span>` : `<span class="badge">${esc(activeSession.deckName)}</span>`}
              ${stubborn ? `<span class="badge badge-danger">🔥 顽固词</span>` : ''}
            </div>
            <span style="font-size:12px;color:var(--text-muted)">
              ${p.seen > 0 ? `历史：对${p.known} / 错${p.miss}` : '新词'}
            </span>
          </div>

          <div class="word-hero">
            ${showWordText
              ? `<h2 class="word-display">${esc(word.word)}</h2>`
              : `<div class="word-masked">🎧 听发音反应中文（揭晓后显示拼写）</div>`
            }
            <div class="word-phonetic-row">
              ${showWordText && word.phonetic ? `<span class="phonetic-text">${esc(word.phonetic)}</span>` : ''}
              <button class="audio-btn" id="speakWordBtn">🔊 朗读发音</button>
            </div>
          </div>

          ${bodyHtml}
        </div>

        <div class="kbd-hint">
          ${activeSession.mode === 'flashcard'
            ? '⌨️ 快捷键：空格键揭晓 · 1 忘了 · 2 模糊 · 3 秒懂 · D 深度精学 · R 重读发音'
            : '⌨️ 快捷键：1~4 选择答案 · 0 不认识 · 空格/回车 下一题 · D 深度精学 · R 重读发音'}
        </div>
      </div>
    `;

    // 绑定事件
    main.querySelector('#exitSessionBtn').addEventListener('click', () => {
      activeSession = null;
      sessionSummary = null;
      lastReinsertTip = '';
      render();
    });

    main.querySelector('#toggleBlindBtn').addEventListener('click', () => {
      blindListenMode = !blindListenMode;
      if (blindListenMode) App.StudyEngine.speakWord(word.word);
      render();
    });

    main.querySelector('#speakWordBtn').addEventListener('click', () => {
      App.StudyEngine.speakWord(word.word);
    });

    const revealBtn = main.querySelector('#revealBtn');
    if (revealBtn) {
      revealBtn.addEventListener('click', () => {
        cardRevealed = true;
        render();
      });
    }

    main.querySelectorAll('[data-rate]').forEach(btn => {
      btn.addEventListener('click', () => handleRate(btn.getAttribute('data-rate')));
    });

    main.querySelectorAll('[data-quiz-idx]').forEach(btn => {
      btn.addEventListener('click', () => handleQuizChoice(Number(btn.getAttribute('data-quiz-idx'))));
    });

    const giveUpBtn = main.querySelector('#quizGiveUpBtn');
    if (giveUpBtn) {
      giveUpBtn.addEventListener('click', () => handleQuizChoice(-1));
    }

    const nextBtn = main.querySelector('#quizNextBtn');
    if (nextBtn) {
      nextBtn.addEventListener('click', handleQuizNext);
    }

    const openDeepBtn = main.querySelector('#openDeepBtn');
    if (openDeepBtn) {
      openDeepBtn.addEventListener('click', () => {
        App.DeepDrawer.open(word.id, () => render());
      });
    }

    const pinBtn = main.querySelector('#pinStubbornBtn');
    if (pinBtn) {
      pinBtn.addEventListener('click', () => {
        const pinned = App.Storage.toggleStubbornPin(word.id);
        App.showToast(pinned ? `已将「${word.word}」固定到顽固词本` : `已取消固定`);
        render();
      });
    }
  }

  function renderSummary(main) {
    const s = sessionSummary;
    const min = Math.floor(s.durationSec / 60);
    const sec = s.durationSec % 60;
    const timeLabel = min > 0 ? `${min}分${sec}秒` : `${sec}秒`;

    main.innerHTML = `
      <div class="arena-shell">
        <div class="card">
          <div class="summary-hero">
            <span class="badge badge-success" style="margin-bottom:8px">🎉 本轮乱序练习完成</span>
            <div class="summary-score">${s.accuracy}%</div>
            <p style="margin:6px 0 0;color:var(--text-secondary);font-size:14px">
              首遍直接秒懂率 · 词库：${esc(activeSession.deckName)}
            </p>
          </div>

          <div class="summary-stats-row">
            <div class="summary-mini">
              <strong style="color:var(--success)">${s.known}</strong>
              <span>首遍秒懂</span>
            </div>
            <div class="summary-mini">
              <strong style="color:var(--warning)">${s.fuzzy}</strong>
              <span>略显模糊</span>
            </div>
            <div class="summary-mini">
              <strong style="color:var(--danger)">${s.miss}</strong>
              <span>没反应过来</span>
            </div>
            <div class="summary-mini">
              <strong>${timeLabel}</strong>
              <span>本轮用时</span>
            </div>
          </div>

          ${s.missedWords.length > 0 ? `
            <div>
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
                <h3 style="margin:0;font-size:16px">🔥 本轮卡壳的词（${s.missedWords.length} 个 · 强烈建议点深度精学）</h3>
                <button class="btn btn-sm btn-soft" id="summaryStoryBtn">📖 把这些词串成一个故事</button>
              </div>
              <div class="missed-list">
                ${s.missedWords.map(w => `
                  <div class="missed-row">
                    <div>
                      <strong style="font-size:16px">${esc(w.word)}</strong>
                      <span style="font-size:13px;color:var(--text-secondary);margin-left:8px">${esc(w.briefMeaning)}</span>
                    </div>
                    <button class="btn btn-sm btn-soft" data-summary-deep="${esc(w.id)}">🔍 深度精学</button>
                  </div>
                `).join('')}
              </div>
            </div>
          ` : `
            <div class="deep-core-box" style="text-align:center;margin-bottom:20px">
              🏆 太强了！本轮所有单词全部一次秒懂！再来一轮全新乱序检验一下吧！
            </div>
          `}

          <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center">
            <button class="btn btn-primary btn-lg" id="replayFreshBtn">🎲 再次彻底打乱重刷</button>
            ${s.missedWords.length > 0 ? `<button class="btn btn-soft btn-lg" id="replayMissedBtn">🔥 只打乱重刷这 ${s.missedWords.length} 个错词</button>` : ''}
            <button class="btn btn-lg" id="backLauncherBtn">返回词库选择</button>
          </div>
        </div>
      </div>
    `;

    main.querySelectorAll('[data-summary-deep]').forEach(btn => {
      btn.addEventListener('click', () => {
        App.DeepDrawer.open(btn.getAttribute('data-summary-deep'));
      });
    });

    const storyBtn = main.querySelector('#summaryStoryBtn');
    if (storyBtn) {
      storyBtn.addEventListener('click', () => App.DeepDrawer.openStoryModal(s.missedWords));
    }

    main.querySelector('#replayFreshBtn').addEventListener('click', () => {
      launchSession();
    });

    const retryMissedBtn = main.querySelector('#replayMissedBtn');
    if (retryMissedBtn) {
      retryMissedBtn.addEventListener('click', () => {
        launchSession(s.missedWords, '🔥 本轮错词突击');
      });
    }

    main.querySelector('#backLauncherBtn').addEventListener('click', () => {
      activeSession = null;
      sessionSummary = null;
      lastReinsertTip = '';
      render();
    });
  }

  // 全局键盘快捷键支持（仅在刷词界面且未打开弹窗/输入框时生效）
  document.addEventListener('keydown', (e) => {
    if (!activeSession || sessionSummary) return;
    if (App.DeepDrawer.isOpen()) {
      if (e.key === 'Escape') App.DeepDrawer.close();
      return;
    }
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

    const cur = App.StudyEngine.getCurrentItem(activeSession);
    if (!cur) return;

    const key = e.key.toLowerCase();
    if (key === 'r') {
      e.preventDefault();
      App.StudyEngine.speakWord(cur.word.word);
      return;
    }
    if (key === 'd' && (cardRevealed || quizAnsweredIndex !== null)) {
      e.preventDefault();
      App.DeepDrawer.open(cur.word.id, () => render());
      return;
    }

    if (activeSession.mode === 'flashcard') {
      if (!cardRevealed && (e.code === 'Space' || e.key === 'Enter')) {
        e.preventDefault();
        cardRevealed = true;
        render();
      } else if (cardRevealed) {
        if (key === '1') { e.preventDefault(); handleRate('miss'); }
        else if (key === '2') { e.preventDefault(); handleRate('fuzzy'); }
        else if (key === '3' || e.code === 'Space') { e.preventDefault(); handleRate('known'); }
      }
    } else if (activeSession.mode === 'quiz') {
      if (quizAnsweredIndex === null) {
        if (['1', '2', '3', '4'].includes(key)) {
          const idx = Number(key) - 1;
          if (idx < quizOptions.length) {
            e.preventDefault();
            handleQuizChoice(idx);
          }
        } else if (key === '0') {
          e.preventDefault();
          handleQuizChoice(-1);
        }
      } else if (e.code === 'Space' || e.key === 'Enter') {
        e.preventDefault();
        handleQuizNext();
      }
    }
  });

  App.PracticeView = {
    render,
    startWithDeck,
    isInSession: () => !!activeSession
  };
})(window.LexiApp);
