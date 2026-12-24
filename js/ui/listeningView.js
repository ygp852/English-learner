// 「🎧 磨耳朵」三层完整听力训练界面：
// 1. 单句盲听反应（彻底乱序 + 慢速 + 连读提示 + 本轮回马枪 + 点词秒收生词本）
// 2. 四步剥洋葱精听台（6篇混合主题拟真对话 + 导入本地 MP3/SRT 切片精听）
// 3. 通勤随身磨耳电台（熟悉内容科学泛听 + 慢英停顿中文原英跟练 + 定时关闭）
window.LexiApp = window.LexiApp || {};

(function (App) {
  let subTab = 'intensive'; // 'blind' | 'intensive' | 'radio'

  // --- Layer 1: 单句盲听状态 ---
  let blindCategory = 'all';
  let blindQueue = [];
  let blindIdx = 0;
  let blindRevealed = false;
  let blindShowLinking = false;
  let blindTip = '';
  let blindReinserts = {};
  let blindStats = { known: 0, fuzzy: 0, miss: 0, initialTotal: 0 };
  let blindFinished = false;

  // --- Layer 2: 四步精听台状态 ---
  let activeLesson = null;
  let customLessons = []; // 本次会话导入的 MP3+SRT 课程
  let intensiveStep = 1;  // 1=盲听抓大意, 2=逐句拆连读, 3=关键空位轻听写, 4=脱稿验收
  let activePlayingLineIdx = -1;
  let loopLineIdx = -1;
  let revealedLines = {}; // idx -> boolean
  let hintLines = {};     // idx -> boolean
  let step1Confidence = null;
  let clozeAnswers = {};  // idx -> { chosen, correct }
  let clozeTyped = {};    // idx -> string
  let clozeUseTyping = false;

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // 把英文句子渲染成“每个词都能点一下收进生词本/打开深度精学”的可点击文本
  function renderClickableSentence(sentence) {
    const tokens = String(sentence || '').split(/([A-Za-z]+(?:['-][A-Za-z]+)*)/);
    return tokens.map(tok => {
      if (/^[A-Za-z]+(?:['-][A-Za-z]+)*$/.test(tok)) {
        return `<span class="tap-word" data-tap-word="${esc(tok)}" data-tap-ctx="${esc(sentence)}" title="点击查词或加入生词本">${esc(tok)}</span>`;
      }
      return esc(tok);
    }).join('');
  }

  function bindClickableWords(container) {
    container.querySelectorAll('[data-tap-word]').forEach(el => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        const w = el.getAttribute('data-tap-word');
        const ctx = el.getAttribute('data-tap-ctx');
        App.ListeningEngine.saveWordFromListening(w, ctx);
      });
    });
  }

  function render() {
    const main = document.getElementById('appMain');
    if (!main) return;

    const summary = App.ListeningEngine.getListeningSummary();
    const radioSnap = App.ListeningEngine.getRadioSnapshot();

    main.innerHTML = `
      <div class="section-head" style="margin-bottom:14px">
        <div>
          <h2 class="section-title">🎧 磨耳朵 · 三阶听力练功房</h2>
          <p class="section-desc">
            真人级男女对话配音 · 专治“听词慢半拍、连读糊成一片、关字幕变聋”
            ${summary.completedCount > 0 ? ` · 已通关 ${summary.completedCount}/${summary.totalLessons} 课` : ''}
          </p>
        </div>
        ${radioSnap.playing ? `<span class="badge badge-success">📻 电台播放中</span>` : ''}
      </div>

      <div class="listen-tabs">
        <button class="listen-tab-card ${subTab === 'blind' ? 'active' : ''}" data-lsub="blind">
          <div class="listen-tab-title">🎯 1. 单句盲听反应</div>
          <div class="listen-tab-desc">乱序盲听短句 · 慢速+连读拆解+回马枪</div>
        </button>
        <button class="listen-tab-card ${subTab === 'intensive' ? 'active' : ''}" data-lsub="intensive">
          <div class="listen-tab-title">🧅 2. 四步精听台</div>
          <div class="listen-tab-desc">混合主题对话 · 逐句磨耳+轻听写+传MP3</div>
        </button>
        <button class="listen-tab-card ${subTab === 'radio' ? 'active' : ''}" data-lsub="radio">
          <div class="listen-tab-title">📻 3. 随身磨耳电台</div>
          <div class="listen-tab-desc">通勤/睡前连播 · 熟悉内容科学泛听</div>
        </button>
      </div>

      <div id="listenStage"></div>
    `;

    main.querySelectorAll('[data-lsub]').forEach(btn => {
      btn.addEventListener('click', () => {
        const next = btn.getAttribute('data-lsub');
        if (next !== subTab) {
          if (subTab !== 'radio') App.ListeningEngine.stopAll();
          loopLineIdx = -1;
          activePlayingLineIdx = -1;
          subTab = next;
          render();
        }
      });
    });

    const stage = main.querySelector('#listenStage');
    if (subTab === 'blind') renderBlindMode(stage);
    else if (subTab === 'intensive') renderIntensiveMode(stage);
    else renderRadioMode(stage);
  }

  // ========================================================================
  // Layer 1: 单句盲听反应（彻底乱序 + 本轮回马枪）
  // ========================================================================
  function startBlindSession() {
    const allLines = App.ListeningEngine.getAllBuiltInLines();
    let pool = allLines;
    if (blindCategory !== 'all') {
      pool = allLines.filter(l => l.category === blindCategory);
    }
    if (pool.length === 0) pool = allLines;

    const shuffled = App.StudyEngine.fisherYatesShuffle(pool).slice(0, Math.min(10, pool.length));
    blindQueue = shuffled.map(line => ({ line, isRetry: false, retryCount: 0 }));
    blindIdx = 0;
    blindRevealed = false;
    blindShowLinking = false;
    blindTip = '';
    blindReinserts = {};
    blindStats = { known: 0, fuzzy: 0, miss: 0, initialTotal: shuffled.length };
    blindFinished = false;
    render();
    if (blindQueue[0]) {
      App.ListeningEngine.playLine(blindQueue[0].line);
    }
  }

  function handleBlindRate(outcome) {
    const item = blindQueue[blindIdx];
    if (!item) return;

    if (!item.isRetry) {
      blindStats[outcome] += 1;
    }
    App.ListeningEngine.recordLineOutcome(item.line.id, outcome);

    const prior = blindReinserts[item.line.id] || 0;
    let reinsertedIn = 0;
    if (outcome === 'miss' && prior < 2) {
      const rem = blindQueue.length - 1 - blindIdx;
      const offset = rem >= 2 ? (2 + Math.floor(Math.random() * Math.min(3, rem))) : rem + 1;
      const pos = Math.min(blindQueue.length, blindIdx + offset + 1);
      blindQueue.splice(pos, 0, { line: item.line, isRetry: true, retryCount: prior + 1 });
      blindReinserts[item.line.id] = prior + 1;
      reinsertedIn = pos - blindIdx;
    } else if (outcome === 'fuzzy' && prior < 1) {
      const rem = blindQueue.length - 1 - blindIdx;
      const offset = rem >= 2 ? (2 + Math.floor(Math.random() * Math.min(4, rem))) : rem + 1;
      const pos = Math.min(blindQueue.length, blindIdx + offset + 1);
      blindQueue.splice(pos, 0, { line: item.line, isRetry: true, retryCount: prior + 1 });
      blindReinserts[item.line.id] = prior + 1;
      reinsertedIn = pos - blindIdx;
    }

    blindTip = reinsertedIn > 0 ? `🔁 刚才那句听糊了，已安排在 ${reinsertedIn} 句后随机杀回马枪` : '';
    blindIdx += 1;
    blindRevealed = false;
    blindShowLinking = false;

    if (blindIdx >= blindQueue.length) {
      blindFinished = true;
      App.ListeningEngine.stopAll();
      render();
    } else {
      render();
      App.ListeningEngine.playLine(blindQueue[blindIdx].line);
    }
  }

  function renderBlindMode(stage) {
    const allLines = App.ListeningEngine.getAllBuiltInLines();
    const categories = ['all', ...Array.from(new Set(allLines.map(l => l.category)))];

    if (blindQueue.length === 0) {
      stage.innerHTML = `
        <div class="card">
          <h3 style="margin:0 0 6px;font-size:18px">🎯 单句盲听反应训练（彻底乱序）</h3>
          <p style="margin:0 0 16px;font-size:13.5px;color:var(--text-secondary)">
            每句默认<strong>不显示英文字幕</strong>，直接放真人级自然语速音频。先靠耳朵反应意思，听糊了点慢速或看连读拆解，没听懂的句子本轮会随机再考一遍！
          </p>

          <span class="field-label">选择题材范围</span>
          <div class="pill-group">
            ${categories.map(c => `
              <button class="pill-btn ${blindCategory === c ? 'active' : ''}" data-bcat="${esc(c)}">
                ${c === 'all' ? '🌐 全部混合乱序（推荐）' : esc(c)}
              </button>
            `).join('')}
          </div>

          <span class="field-label">默认语速</span>
          <div class="pill-group">
            ${[0.75, 0.9, 1.0, 1.15].map(r => `
              <button class="pill-btn ${App.ListeningEngine.getRate() === r ? 'active' : ''}" data-brate="${r}">${r}x${r === 1.0 ? ' 原速' : ''}</button>
            `).join('')}
          </div>

          <button class="btn btn-primary btn-lg" id="startBlindBtn" style="width:100%">
            🎲 随机抽取 10 句 · 开始盲听磨耳
          </button>
        </div>
      `;

      stage.querySelectorAll('[data-bcat]').forEach(btn => {
        btn.addEventListener('click', () => {
          blindCategory = btn.getAttribute('data-bcat');
          render();
        });
      });
      stage.querySelectorAll('[data-brate]').forEach(btn => {
        btn.addEventListener('click', () => {
          App.ListeningEngine.setRate(Number(btn.getAttribute('data-brate')));
          render();
        });
      });
      stage.querySelector('#startBlindBtn').addEventListener('click', startBlindSession);
      return;
    }

    if (blindFinished) {
      const acc = blindStats.initialTotal > 0 ? Math.round((blindStats.known / blindStats.initialTotal) * 100) : 0;
      stage.innerHTML = `
        <div class="arena-shell">
          <div class="card">
            <div class="summary-hero">
              <span class="badge badge-success" style="margin-bottom:8px">🎉 本轮单句盲听完成</span>
              <div class="summary-score">${acc}%</div>
              <p style="margin:6px 0 0;color:var(--text-secondary);font-size:14px">首遍秒听懂率（共 ${blindStats.initialTotal} 句）</p>
            </div>
            <div class="summary-stats-row" style="grid-template-columns:repeat(3,1fr)">
              <div class="summary-mini"><strong style="color:var(--success)">${blindStats.known}</strong><span>秒听懂</span></div>
              <div class="summary-mini"><strong style="color:var(--warning)">${blindStats.fuzzy}</strong><span>半懂</span></div>
              <div class="summary-mini"><strong style="color:var(--danger)">${blindStats.miss}</strong><span>听糊了</span></div>
            </div>
            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
              <button class="btn btn-primary btn-lg" id="blindReplayBtn">🎲 再随机抽 10 句</button>
              <button class="btn btn-lg" id="blindExitBtn">返回设置</button>
            </div>
          </div>
        </div>
      `;
      stage.querySelector('#blindReplayBtn').addEventListener('click', startBlindSession);
      stage.querySelector('#blindExitBtn').addEventListener('click', () => {
        blindQueue = [];
        blindFinished = false;
        render();
      });
      return;
    }

    const item = blindQueue[blindIdx];
    const line = item.line;
    const pct = Math.round((blindIdx / blindQueue.length) * 100);

    stage.innerHTML = `
      <div class="arena-shell">
        <div class="arena-topbar">
          <button class="btn btn-sm" id="blindStopBtn">← 退出本轮</button>
          <div class="arena-meta">
            <span class="badge badge-primary">${esc(line.category)}</span>
            <span class="badge">${esc(line.accent)}</span>
            <span class="badge">${blindIdx + 1} / ${blindQueue.length}</span>
          </div>
        </div>

        <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>

        ${blindTip ? `<div style="text-align:center;margin-bottom:10px"><span class="badge badge-warning">${esc(blindTip)}</span></div>` : ''}

        <div class="study-card">
          <div class="card-badges-row">
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              ${item.isRetry ? `<span class="badge badge-warning">🔁 回马枪复查</span>` : `<span class="badge">🎧 ${esc(line.lessonTitle)}</span>`}
            </div>
            <span style="font-size:12px;color:var(--text-muted)">语速 ${App.ListeningEngine.getRate()}x</span>
          </div>

          <div style="text-align:center;padding:18px 8px">
            <div class="audio-wave-badge">🔊 ${esc(line.speaker)} 正在说一句话...</div>
            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:16px">
              <button class="btn btn-primary" id="blindPlayNormalBtn">▶ 原速再听 (${App.ListeningEngine.getRate()}x)</button>
              <button class="btn btn-soft" id="blindPlaySlowBtn">🐢 0.75x 慢速细听</button>
              ${!blindRevealed && line.linking && line.linking.length ? `<button class="btn" id="blindHintBtn">💡 连读提示</button>` : ''}
            </div>
          </div>

          ${!blindRevealed && blindShowLinking && line.linking && line.linking.length ? `
            <div class="linking-box" style="margin-top:10px">
              <div style="font-weight:750;font-size:13px;color:var(--accent-warm);margin-bottom:6px">💡 听不清？注意这几个连读/吞音：</div>
              ${line.linking.map(lk => `
                <div class="linking-item">
                  <span class="linking-sound">🔊 ${esc(lk.sound)}</span>
                  <span style="font-size:12.5px;color:var(--text-secondary)">（${esc(lk.tip)}）</span>
                </div>
              `).join('')}
            </div>
          ` : ''}

          ${!blindRevealed ? `
            <div class="recall-prompt-area">
              <p class="recall-hint">先别看字幕，试着靠耳朵抓出整句话的意思！</p>
              <button class="btn btn-primary btn-lg" id="blindRevealBtn" style="min-width:220px">👁 揭晓英文字幕与连读</button>
            </div>
          ` : `
            <div class="answer-reveal">
              <div class="sentence-reveal-en">${renderClickableSentence(line.en)}</div>
              <div class="sentence-reveal-zh">${esc(line.zh)}</div>
              <div style="font-size:12px;color:var(--text-muted);margin-bottom:12px">👆 点击句子里任意英文单词，可秒查中文并一键收进「🎧 听力生词本」</div>

              ${line.linking && line.linking.length ? `
                <div class="linking-box" style="margin-bottom:14px">
                  <div style="font-weight:750;font-size:13px;color:var(--accent-warm);margin-bottom:6px">🔗 连读与弱读拆解</div>
                  ${line.linking.map(lk => `
                    <div class="linking-item">
                      <strong>${esc(lk.raw)}</strong> → <span class="linking-sound">${esc(lk.sound)}</span>
                      <div style="font-size:12.5px;color:var(--text-secondary)">${esc(lk.tip)}</div>
                    </div>
                  `).join('')}
                </div>
              ` : ''}

              ${line.keyWords && line.keyWords.length ? `
                <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-bottom:14px">
                  <span style="font-size:12.5px;color:var(--text-secondary);font-weight:600">关联多义词精学：</span>
                  ${line.keyWords.map(kw => `<button class="btn btn-sm btn-soft" data-open-kw="${esc(kw)}">🔍 ${esc(kw)}</button>`).join('')}
                </div>
              ` : ''}

              <div class="rating-bar">
                <button class="rate-btn rate-miss" data-brate-ans="miss">
                  <span class="rate-title">😵 听糊了</span>
                  <span class="rate-sub">待会杀回马枪</span>
                </button>
                <button class="rate-btn rate-fuzzy" data-brate-ans="fuzzy">
                  <span class="rate-title">🤔 半懂</span>
                  <span class="rate-sub">稍后再听一次</span>
                </button>
                <button class="rate-btn rate-known" data-brate-ans="known">
                  <span class="rate-title">⚡ 秒听懂</span>
                  <span class="rate-sub">耳朵已打通</span>
                </button>
              </div>
            </div>
          `}
        </div>
      </div>
    `;

    bindClickableWords(stage);

    stage.querySelector('#blindStopBtn').addEventListener('click', () => {
      App.ListeningEngine.stopAll();
      blindQueue = [];
      render();
    });
    stage.querySelector('#blindPlayNormalBtn').addEventListener('click', () => App.ListeningEngine.playLine(line));
    stage.querySelector('#blindPlaySlowBtn').addEventListener('click', () => App.ListeningEngine.playLine(line, { rate: 0.75 }));

    const hintBtn = stage.querySelector('#blindHintBtn');
    if (hintBtn) {
      hintBtn.addEventListener('click', () => {
        blindShowLinking = true;
        render();
      });
    }
    const revBtn = stage.querySelector('#blindRevealBtn');
    if (revBtn) {
      revBtn.addEventListener('click', () => {
        blindRevealed = true;
        render();
      });
    }
    stage.querySelectorAll('[data-brate-ans]').forEach(btn => {
      btn.addEventListener('click', () => handleBlindRate(btn.getAttribute('data-brate-ans')));
    });
    stage.querySelectorAll('[data-open-kw]').forEach(btn => {
      btn.addEventListener('click', () => {
        const kw = btn.getAttribute('data-open-kw');
        const hit = App.Storage.getAllWords().find(w => w.word.toLowerCase() === kw.toLowerCase());
        if (hit) App.DeepDrawer.open(hit.id);
      });
    });
  }

  // ========================================================================
  // Layer 2: 四步剥洋葱精听台（内置 6 篇混合主题 + 导入本地 MP3/SRT）
  // ========================================================================
  function openLesson(lesson) {
    App.ListeningEngine.stopAll();
    activeLesson = lesson;
    intensiveStep = 1;
    activePlayingLineIdx = -1;
    loopLineIdx = -1;
    revealedLines = {};
    hintLines = {};
    step1Confidence = null;
    clozeAnswers = {};
    clozeTyped = {};
    render();
  }

  function renderIntensiveMode(stage) {
    if (activeLesson) {
      renderLessonWorkspace(stage, activeLesson);
      return;
    }

    const lessons = [...customLessons, ...(App.LISTENING_LESSONS || [])];

    stage.innerHTML = `
      <div class="lesson-grid">
        ${lessons.map(l => {
          const done = App.ListeningEngine.isLessonCompleted(l.id);
          return `
            <div class="lesson-card" data-open-lesson="${esc(l.id)}">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
                <span class="badge badge-primary">${esc(l.category)}</span>
                <div style="display:flex;gap:6px">
                  <span class="badge">${esc(l.accent)}</span>
                  ${done ? '<span class="badge badge-success">✓ 已通关</span>' : `<span class="badge">${esc(l.level)}</span>`}
                </div>
              </div>
              <div class="lesson-card-title">${esc(l.title)}</div>
              <div class="lesson-card-en">${esc(l.enTitle)} · ${l.lines.length} 句 · ${esc(l.durationHint)}</div>
              <p class="lesson-card-desc">${esc(l.summary)}</p>
              <div style="margin-top:auto;padding-top:6px">
                <span class="btn btn-sm btn-soft">🧅 进入四步精听 →</span>
              </div>
            </div>
          `;
        }).join('')}
      </div>

      <div class="card" style="margin-top:20px">
        <h3 style="margin:0 0 6px;font-size:17px">🎬 导入你自己的美剧 / 播客音频做精听</h3>
        <p style="margin:0 0 14px;font-size:13.5px;color:var(--text-secondary)">
          选一个本地 <code>.mp3 / .m4a / .wav</code> 音频文件，再配一个对应的 <code>.srt</code> 字幕文件，软件会自动按时间轴切分成单句精听课（全程在手机本地运行，不上传文件）！
        </p>
        <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">
          <label class="btn btn-soft" style="cursor:pointer">
            🎵 1. 选择音频文件 (.mp3/.m4a)
            <input type="file" id="customAudioInput" accept="audio/*" style="display:none" />
          </label>
          <label class="btn btn-soft" style="cursor:pointer">
            📄 2. 选择字幕文件 (.srt)
            <input type="file" id="customSrtInput" accept=".srt,text/plain" style="display:none" />
          </label>
          <button class="btn btn-primary" id="buildCustomLessonBtn">✨ 生成专属精听课</button>
        </div>
        <div id="customImportStatus" style="margin-top:10px;font-size:12.5px;color:var(--text-muted)">
          提示：也可以只传 <code>.srt</code> 字幕（不传音频时会自动用语音朗读），适合快速精听台词！
        </div>
      </div>
    `;

    stage.querySelectorAll('[data-open-lesson]').forEach(card => {
      card.addEventListener('click', () => {
        const id = card.getAttribute('data-open-lesson');
        const hit = lessons.find(l => l.id === id);
        if (hit) openLesson(hit);
      });
    });

    let pickedAudioFile = null;
    let pickedSrtFile = null;
    const statusEl = stage.querySelector('#customImportStatus');

    const updateStatus = () => {
      const parts = [];
      if (pickedAudioFile) parts.push(`🎵 已选音频：${pickedAudioFile.name}`);
      if (pickedSrtFile) parts.push(`📄 已选字幕：${pickedSrtFile.name}`);
      if (parts.length) statusEl.textContent = parts.join('  |  ');
    };

    stage.querySelector('#customAudioInput').addEventListener('change', (e) => {
      pickedAudioFile = e.target.files && e.target.files[0];
      updateStatus();
    });
    stage.querySelector('#customSrtInput').addEventListener('change', (e) => {
      pickedSrtFile = e.target.files && e.target.files[0];
      updateStatus();
    });
    stage.querySelector('#buildCustomLessonBtn').addEventListener('click', () => {
      if (!pickedSrtFile) {
        App.showToast('请先选择一个 .srt 字幕文件');
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        const buf = reader.result;
        let text = new TextDecoder('utf-8').decode(buf);
        if (text.includes('\uFFFD')) {
          try { text = new TextDecoder('gbk').decode(buf); } catch (_) {}
        }
        const blobUrl = pickedAudioFile ? URL.createObjectURL(pickedAudioFile) : '';
        const title = pickedSrtFile.name.replace(/\.srt$/i, '');
        const customLesson = App.ListeningEngine.parseSRT(text, blobUrl, title);
        if (!customLesson.lines.length) {
          App.showToast('字幕文件里没有识别到有效时间轴，请检查 .srt 格式');
          return;
        }
        customLessons.unshift(customLesson);
        App.showToast(`已切分出 ${customLesson.lines.length} 句，马上开始精听！`);
        openLesson(customLesson);
      };
      reader.readAsArrayBuffer(pickedSrtFile);
    });
  }

  function renderLessonWorkspace(stage, lesson) {
    const rate = App.ListeningEngine.getRate();
    const steps = [
      { n: 1, label: '1. 全盲听抓大意' },
      { n: 2, label: '2. 逐句拆连读' },
      { n: 3, label: '3. 关键空位听写' },
      { n: 4, label: '4. 脱稿原速验收' }
    ];

    let stepBody = '';

    // -------- Step 1: 全盲听抓大意 --------
    if (intensiveStep === 1) {
      stepBody = `
        <div class="card" style="text-align:center;padding:28px 20px">
          <div style="font-size:36px;margin-bottom:8px">🎧</div>
          <h3 style="margin:0 0 6px;font-size:19px">第 1 步：不看字幕，完整听一遍抓大意</h3>
          <p style="margin:0 auto 18px;max-width:480px;font-size:13.5px;color:var(--text-secondary)">
            千万别紧张！第一遍哪怕只听懂 30%～50% 也完全正常，重点听语气、谁在聊什么、发生了什么事。
          </p>

          ${activePlayingLineIdx >= 0 ? `
            <div style="margin-bottom:14px">
              <span class="badge badge-primary">🔊 正在播放第 ${activePlayingLineIdx + 1} / ${lesson.lines.length} 句（${esc(lesson.lines[activePlayingLineIdx].speaker)}）</span>
            </div>
          ` : ''}

          <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-bottom:18px">
            <button class="btn btn-primary btn-lg" id="step1PlayFullBtn">
              ${activePlayingLineIdx >= 0 ? '⏹ 停止播放' : '▶ 盲听完整片段'}
            </button>
          </div>

          <div style="margin-bottom:20px">
            <span style="font-size:12.5px;color:var(--text-muted);margin-right:8px">倍速：</span>
            ${[0.75, 0.9, 1.0, 1.15].map(r => `
              <button class="pill-btn ${rate === r ? 'active' : ''}" data-lrate="${r}">${r}x</button>
            `).join('')}
          </div>

          <div style="border-top:1px dashed var(--border);padding-top:16px">
            <div style="font-size:13px;font-weight:700;color:var(--text-secondary);margin-bottom:10px">第一遍盲听，你大概听懂了多少？</div>
            <div class="pill-group" style="justify-content:center;margin-bottom:16px">
              ${['听糊了 (<30%)', '抓到一点 (50%)', '懂了七八成 (80%)', '几乎全懂!'].map(label => `
                <button class="pill-btn ${step1Confidence === label ? 'active' : ''}" data-conf="${esc(label)}">${label}</button>
              `).join('')}
            </div>
            <button class="btn btn-primary" id="goStep2Btn">进入第 2 步：逐句磨耳拆连读 →</button>
          </div>
        </div>
      `;
    }
    // -------- Step 2: 逐句磨耳拆连读 --------
    else if (intensiveStep === 2) {
      stepBody = `
        <div class="card" style="margin-bottom:14px;padding:14px 18px;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap">
          <div style="font-size:13.5px;color:var(--text-secondary)">
            <strong>🧅 核心提分步：</strong>每句默认藏着字幕！先点 <strong>▶</strong> 或 <strong>🔁 单句循环</strong> 反复听，卡壳看 <strong>💡 连读提示</strong>，最后 <strong>👁 揭晓</strong> 对上号。
          </div>
          <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
            ${[0.75, 0.9, 1.0, 1.15].map(r => `
              <button class="pill-btn ${rate === r ? 'active' : ''}" data-lrate="${r}" style="padding:4px 10px;font-size:12px">${r}x</button>
            `).join('')}
            <button class="btn btn-sm" id="revealAllLinesBtn">👁 全部显示字幕</button>
          </div>
        </div>

        <div class="sentence-list">
          ${lesson.lines.map((line, idx) => {
            const isRev = !!revealedLines[idx];
            const isHint = !!hintLines[idx];
            const isLoop = loopLineIdx === idx;
            const isPlaying = activePlayingLineIdx === idx;
            return `
              <div class="sentence-item ${isPlaying ? 'playing' : ''}">
                <div class="sentence-item-head">
                  <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                    <span class="badge ${isPlaying ? 'badge-primary' : ''}">#${idx + 1} ${esc(line.speaker)}</span>
                    ${isLoop ? '<span class="badge badge-warning">🔁 单句循环中</span>' : ''}
                  </div>
                  <div style="display:flex;gap:6px;flex-wrap:wrap">
                    <button class="btn btn-sm btn-primary" data-s2-play="${idx}">▶ 播这句</button>
                    <button class="btn btn-sm ${isLoop ? 'btn-danger-soft' : ''}" data-s2-loop="${idx}">${isLoop ? '⏹ 停循环' : '🔁 循环'}</button>
                    <button class="btn btn-sm" data-s2-slow="${idx}">🐢 0.75x</button>
                    ${line.linking && line.linking.length ? `<button class="btn btn-sm" data-s2-hint="${idx}">💡 连读</button>` : ''}
                    <button class="btn btn-sm btn-soft" data-s2-reveal="${idx}">${isRev ? '🙈 遮住' : '👁 揭晓'}</button>
                  </div>
                </div>

                ${!isRev ? `
                  <div class="sentence-blind-mask" data-s2-play="${idx}">
                    🎧 盲听遮罩中 — 点击播放仔细听，听清再点右侧「👁 揭晓」核对
                  </div>
                ` : `
                  <div style="margin-top:10px">
                    <div class="sentence-reveal-en" style="font-size:16.5px">${renderClickableSentence(line.en)}</div>
                    <div class="sentence-reveal-zh" style="margin-bottom:4px">${esc(line.zh)}</div>
                    <div style="font-size:11.5px;color:var(--text-muted)">👆 点句中任意生词可自动查中文并收进生词本</div>
                  </div>
                `}

                ${(isHint || isRev) && line.linking && line.linking.length ? `
                  <div class="linking-box" style="margin-top:10px">
                    ${line.linking.map(lk => `
                      <div class="linking-item">
                        ${isRev ? `<strong>${esc(lk.raw)}</strong> → ` : ''}
                        <span class="linking-sound">🔊 ${esc(lk.sound)}</span>
                        <span style="font-size:12.5px;color:var(--text-secondary)"> · ${esc(lk.tip)}</span>
                      </div>
                    `).join('')}
                  </div>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>

        <div style="display:flex;justify-content:flex-end;margin-top:18px">
          <button class="btn btn-primary btn-lg" id="goStep3Btn">进入第 3 步：关键空位轻听写 →</button>
        </div>
      `;
    }
    // -------- Step 3: 关键空位轻听写 --------
    else if (intensiveStep === 3) {
      const clozeItems = lesson.lines
        .map((line, idx) => ({ line, idx }))
        .filter(x => x.line.cloze && x.line.cloze.word);

      const answeredCount = Object.keys(clozeAnswers).length;
      const correctCount = Object.values(clozeAnswers).filter(a => a.correct).length;

      stepBody = `
        <div class="card" style="margin-bottom:14px;padding:14px 18px;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap">
          <div style="font-size:13.5px;color:var(--text-secondary)">
            <strong>✍️ 轻度挖空听写：</strong>不折磨整句手打，只挖掉最容易听漏的核心词！已答 ${answeredCount}/${clozeItems.length}（对 ${correctCount}）
          </div>
          <button class="btn btn-sm btn-soft" id="toggleClozeInputModeBtn">
            ${clozeUseTyping ? '🎯 切回点选模式（轻松）' : '⌨️ 切换手打拼写（硬核）'}
          </button>
        </div>

        <div class="sentence-list">
          ${clozeItems.map(({ line, idx }) => {
            const target = line.cloze.word;
            const ans = clozeAnswers[idx];
            const maskedEn = line.en.replace(
              new RegExp('\\b' + target.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i'),
              ans
                ? `<span class="cloze-filled ${ans.correct ? 'ok' : 'bad'}">${esc(target)}</span>`
                : `<span class="cloze-blank">______</span>`
            );
            const hasOpts = !clozeUseTyping && Array.isArray(line.cloze.options) && line.cloze.options.length >= 2;
            // 稳定打乱选项（用句子 id 简单做伪随机排序避免每次重渲染跳动）
            const opts = hasOpts
              ? line.cloze.options.slice().sort((a, b) => ((a.charCodeAt(0) * 13 + idx * 7) % 17) - ((b.charCodeAt(0) * 13 + idx * 7) % 17))
              : [];

            return `
              <div class="sentence-item">
                <div class="sentence-item-head">
                  <span class="badge">#${idx + 1} ${esc(line.speaker)}</span>
                  <div style="display:flex;gap:6px">
                    <button class="btn btn-sm btn-primary" data-s3-play="${idx}">🔊 听这句</button>
                    <button class="btn btn-sm" data-s3-slow="${idx}">🐢 0.75x</button>
                  </div>
                </div>
                <div class="sentence-reveal-en" style="margin-top:10px;font-size:16px">${maskedEn}</div>
                <div class="sentence-reveal-zh" style="margin-bottom:10px">${esc(line.zh)}</div>

                ${hasOpts ? `
                  <div style="display:flex;gap:8px;flex-wrap:wrap">
                    ${opts.map(opt => {
                      let cls = 'btn btn-sm';
                      if (ans) {
                        if (opt.toLowerCase() === target.toLowerCase()) cls += ' cloze-opt-ok';
                        else if (opt.toLowerCase() === ans.chosen.toLowerCase()) cls += ' cloze-opt-bad';
                      }
                      return `<button class="${cls}" data-cloze-pick="${idx}" data-cloze-val="${esc(opt)}" ${ans ? 'disabled' : ''}>${esc(opt)}</button>`;
                    }).join('')}
                  </div>
                ` : `
                  <div style="display:flex;gap:8px;align-items:center;max-width:360px">
                    <input class="input" data-cloze-input="${idx}" placeholder="输入你听到的英文词..." value="${esc(clozeTyped[idx] || '')}" ${ans ? 'disabled' : ''} />
                    <button class="btn btn-sm btn-primary" data-cloze-check="${idx}" ${ans ? 'disabled' : ''}>核对</button>
                  </div>
                  ${ans ? `<div style="margin-top:6px;font-size:13px;color:${ans.correct ? 'var(--success)' : 'var(--danger)'}">${ans.correct ? '✅ 听得太准了！' : `❌ 正确答案是：${esc(target)}`}</div>` : ''}
                `}
              </div>
            `;
          }).join('')}
        </div>

        <div style="display:flex;justify-content:flex-end;margin-top:18px">
          <button class="btn btn-primary btn-lg" id="goStep4Btn">进入第 4 步：脱稿原速验收 →</button>
        </div>
      `;
    }
    // -------- Step 4: 脱稿原速验收 --------
    else {
      const done = App.ListeningEngine.isLessonCompleted(lesson.id);
      stepBody = `
        <div class="card" style="text-align:center;padding:30px 20px">
          <div style="font-size:40px;margin-bottom:8px">🏆</div>
          <h3 style="margin:0 0 6px;font-size:20px">第 4 步：关掉字幕，原速回听验收！</h3>
          <p style="margin:0 auto 20px;max-width:480px;font-size:13.5px;color:var(--text-secondary)">
            现在把字幕彻底忘掉，用 <strong>1.0x 原速</strong> 完整再听一遍——感受那种“刚才还糊成一片，现在字字清晰入耳”的突破感！
          </p>

          ${activePlayingLineIdx >= 0 ? `
            <div style="margin-bottom:14px">
              <span class="badge badge-success">🔊 原速验收播放中：第 ${activePlayingLineIdx + 1} / ${lesson.lines.length} 句</span>
            </div>
          ` : ''}

          <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-bottom:22px">
            <button class="btn btn-soft btn-lg" id="step4PlayFullBtn">
              ${activePlayingLineIdx >= 0 ? '⏹ 停止播放' : '▶ 1.0x 脱稿原速重听'}
            </button>
            <button class="btn btn-primary btn-lg" id="completeLessonBtn">
              ${done ? '✅ 已通关（再打一次卡）' : '🎉 听清了！打卡通关并加入磨耳电台'}
            </button>
          </div>

          <button class="btn btn-sm" id="backLessonsListBtn">← 返回选择其他精听课</button>
        </div>
      `;
    }

    stage.innerHTML = `
      <div style="margin-bottom:14px;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap">
        <button class="btn btn-sm" id="exitLessonBtn">← 返回精听课列表</button>
        <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
          <span class="badge badge-primary">${esc(lesson.category)}</span>
          <strong style="font-size:15px">${esc(lesson.title)}</strong>
        </div>
      </div>

      <div class="step-stepper">
        ${steps.map(s => `
          <button class="step-pill ${intensiveStep === s.n ? 'active' : (intensiveStep > s.n ? 'done' : '')}" data-jump-step="${s.n}">
            ${s.label}
          </button>
        `).join('')}
      </div>

      ${stepBody}
    `;

    bindClickableWords(stage);

    stage.querySelector('#exitLessonBtn').addEventListener('click', () => {
      App.ListeningEngine.stopAll();
      loopLineIdx = -1;
      activePlayingLineIdx = -1;
      activeLesson = null;
      render();
    });

    stage.querySelectorAll('[data-jump-step]').forEach(btn => {
      btn.addEventListener('click', () => {
        App.ListeningEngine.stopAll();
        loopLineIdx = -1;
        activePlayingLineIdx = -1;
        intensiveStep = Number(btn.getAttribute('data-jump-step'));
        render();
      });
    });

    stage.querySelectorAll('[data-lrate]').forEach(btn => {
      btn.addEventListener('click', () => {
        App.ListeningEngine.setRate(Number(btn.getAttribute('data-lrate')));
        render();
      });
    });

    // Step 1 events
    const s1Play = stage.querySelector('#step1PlayFullBtn');
    if (s1Play) {
      s1Play.addEventListener('click', () => {
        if (activePlayingLineIdx >= 0) {
          App.ListeningEngine.stopAll();
          activePlayingLineIdx = -1;
          render();
          return;
        }
        App.ListeningEngine.playLessonSequence(lesson.lines, {
          rate: App.ListeningEngine.getRate(),
          onIndex: (i) => { activePlayingLineIdx = i; render(); },
          onDone: () => { activePlayingLineIdx = -1; render(); }
        });
      });
    }
    stage.querySelectorAll('[data-conf]').forEach(btn => {
      btn.addEventListener('click', () => {
        step1Confidence = btn.getAttribute('data-conf');
        render();
      });
    });
    const go2 = stage.querySelector('#goStep2Btn');
    if (go2) go2.addEventListener('click', () => { App.ListeningEngine.stopAll(); activePlayingLineIdx = -1; intensiveStep = 2; render(); });

    // Step 2 events
    const revAll = stage.querySelector('#revealAllLinesBtn');
    if (revAll) {
      revAll.addEventListener('click', () => {
        lesson.lines.forEach((_, idx) => { revealedLines[idx] = true; });
        render();
      });
    }
    stage.querySelectorAll('[data-s2-play]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-s2-play'));
        loopLineIdx = -1;
        activePlayingLineIdx = idx;
        render();
        App.ListeningEngine.playLine(lesson.lines[idx]).then(() => {
          if (activePlayingLineIdx === idx && loopLineIdx === -1) {
            activePlayingLineIdx = -1;
            render();
          }
        });
      });
    });
    stage.querySelectorAll('[data-s2-slow]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-s2-slow'));
        loopLineIdx = -1;
        activePlayingLineIdx = idx;
        render();
        App.ListeningEngine.playLine(lesson.lines[idx], { rate: 0.75 }).then(() => {
          if (activePlayingLineIdx === idx && loopLineIdx === -1) {
            activePlayingLineIdx = -1;
            render();
          }
        });
      });
    });
    stage.querySelectorAll('[data-s2-loop]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-s2-loop'));
        if (loopLineIdx === idx) {
          loopLineIdx = -1;
          activePlayingLineIdx = -1;
          App.ListeningEngine.stopAll();
          render();
          return;
        }
        loopLineIdx = idx;
        activePlayingLineIdx = idx;
        render();
        const runLoop = async () => {
          while (loopLineIdx === idx && activeLesson && activeLesson.id === lesson.id && intensiveStep === 2) {
            const ok = await App.ListeningEngine.playLine(lesson.lines[idx]);
            if (!ok || loopLineIdx !== idx) break;
            await new Promise(r => setTimeout(r, 450));
          }
        };
        runLoop();
      });
    });
    stage.querySelectorAll('[data-s2-hint]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-s2-hint'));
        hintLines[idx] = !hintLines[idx];
        render();
      });
    });
    stage.querySelectorAll('[data-s2-reveal]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-s2-reveal'));
        revealedLines[idx] = !revealedLines[idx];
        render();
      });
    });
    const go3 = stage.querySelector('#goStep3Btn');
    if (go3) go3.addEventListener('click', () => { App.ListeningEngine.stopAll(); loopLineIdx = -1; activePlayingLineIdx = -1; intensiveStep = 3; render(); });

    // Step 3 events
    const toggleCloze = stage.querySelector('#toggleClozeInputModeBtn');
    if (toggleCloze) {
      toggleCloze.addEventListener('click', () => {
        clozeUseTyping = !clozeUseTyping;
        render();
      });
    }
    stage.querySelectorAll('[data-s3-play]').forEach(btn => {
      btn.addEventListener('click', () => App.ListeningEngine.playLine(lesson.lines[Number(btn.getAttribute('data-s3-play'))]));
    });
    stage.querySelectorAll('[data-s3-slow]').forEach(btn => {
      btn.addEventListener('click', () => App.ListeningEngine.playLine(lesson.lines[Number(btn.getAttribute('data-s3-slow'))], { rate: 0.75 }));
    });
    stage.querySelectorAll('[data-cloze-pick]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-cloze-pick'));
        const val = btn.getAttribute('data-cloze-val');
        const target = lesson.lines[idx].cloze.word;
        const ok = val.toLowerCase() === target.toLowerCase();
        clozeAnswers[idx] = { chosen: val, correct: ok };
        if (ok) App.showToast('✅ 听得真准！');
        else App.showToast(`再听一遍试试，原词是「${target}」`);
        render();
      });
    });
    stage.querySelectorAll('[data-cloze-input]').forEach(inp => {
      inp.addEventListener('input', (e) => {
        clozeTyped[Number(inp.getAttribute('data-cloze-input'))] = e.target.value;
      });
    });
    stage.querySelectorAll('[data-cloze-check]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-cloze-check'));
        const val = (clozeTyped[idx] || '').trim();
        if (!val) return;
        const target = lesson.lines[idx].cloze.word;
        clozeAnswers[idx] = { chosen: val, correct: val.toLowerCase() === target.toLowerCase() };
        render();
      });
    });
    const go4 = stage.querySelector('#goStep4Btn');
    if (go4) go4.addEventListener('click', () => { App.ListeningEngine.stopAll(); intensiveStep = 4; render(); });

    // Step 4 events
    const s4Play = stage.querySelector('#step4PlayFullBtn');
    if (s4Play) {
      s4Play.addEventListener('click', () => {
        if (activePlayingLineIdx >= 0) {
          App.ListeningEngine.stopAll();
          activePlayingLineIdx = -1;
          render();
          return;
        }
        App.ListeningEngine.playLessonSequence(lesson.lines, {
          rate: 1.0,
          onIndex: (i) => { activePlayingLineIdx = i; render(); },
          onDone: () => { activePlayingLineIdx = -1; render(); }
        });
      });
    }
    const compBtn = stage.querySelector('#completeLessonBtn');
    if (compBtn) {
      compBtn.addEventListener('click', () => {
        App.ListeningEngine.markLessonCompleted(lesson.id);
        App.showToast(`🎉 「${lesson.title}」精听通关！已加入随身磨耳电台`);
        render();
      });
    }
    const backList = stage.querySelector('#backLessonsListBtn');
    if (backList) {
      backList.addEventListener('click', () => {
        App.ListeningEngine.stopAll();
        activePlayingLineIdx = -1;
        activeLesson = null;
        render();
      });
    }
  }

  // ========================================================================
  // Layer 3: 通勤随身磨耳电台（熟悉内容科学泛听）
  // ========================================================================
  function renderRadioMode(stage) {
    App.ListeningEngine.setRadioListener(() => {
      if (subTab === 'radio') {
        const el = document.getElementById('listenStage');
        if (el) drawRadioStage(el);
      }
    });
    drawRadioStage(stage);
  }

  function drawRadioStage(stage) {
    const snap = App.ListeningEngine.getRadioSnapshot();
    const cur = snap.currentItem;
    const remainMin = snap.sleepRemainSec > 0 ? Math.ceil(snap.sleepRemainSec / 60) : 0;

    stage.innerHTML = `
      <div class="arena-shell">
        <div class="radio-deck-card">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:14px">
            <span class="badge ${snap.playing ? 'badge-success' : 'badge-primary'}">
              ${snap.playing ? '🟢 正在播报' : '📻 磨耳电台待机'} · ${esc(snap.phaseLabel)}
            </span>
            <span class="badge">
              ${snap.total > 0 ? `${snap.index + 1} / ${snap.total}` : '未加载'}
              ${remainMin > 0 ? ` · ⏰ 剩 ${remainMin} 分钟休眠` : ''}
            </span>
          </div>

          <div class="radio-now-playing">
            ${cur ? `
              <div style="font-size:12px;color:var(--text-muted);margin-bottom:6px">${esc(cur.tag || '')}</div>
              <div class="radio-now-en">${esc(cur.title)}</div>
              ${cur.phonetic ? `<div class="phonetic-text" style="margin-top:4px">${esc(cur.phonetic)}</div>` : ''}
              <div class="radio-now-zh">${esc(cur.subtitle || '')}</div>
            ` : `
              <div style="font-size:16px;font-weight:700;color:var(--text-secondary)">点击下方大按钮，立刻开始通勤磨耳朵</div>
              <div style="font-size:13px;color:var(--text-muted);margin-top:6px">只循环播放你熟悉和正在学的词句，开车、走路、睡前都能无痛吸收！</div>
            `}
          </div>

          <div class="radio-controls">
            <button class="btn btn-lg" id="radioPrevBtn" title="上一条">⏮</button>
            <button class="btn btn-primary btn-lg radio-play-btn" id="radioToggleBtn">
              ${snap.playing ? '⏸ 暂停磨耳' : '▶ 开始连播'}
            </button>
            <button class="btn btn-lg" id="radioNextBtn" title="下一条">⏭</button>
          </div>
        </div>

        <div class="card" style="margin-top:16px">
          <span class="field-label">1. 听什么内容？（坚持“只泛听熟悉内容”才有效）</span>
          <div class="pill-group">
            <button class="pill-btn ${snap.source === 'sentences' ? 'active' : ''}" data-rsrc="sentences">🎬 真人拟真精选/已精听句子（推荐）</button>
            <button class="pill-btn ${snap.source === 'stubborn' ? 'active' : ''}" data-rsrc="stubborn">🔥 我的顽固词电台</button>
            <button class="pill-btn ${snap.source === 'allWords' ? 'active' : ''}" data-rsrc="allWords">📘 全部词库混播</button>
          </div>

          <span class="field-label">2. 播报节奏</span>
          <div class="pill-group">
            <button class="pill-btn ${snap.rhythm === 'bilingual' ? 'active' : ''}" data-rrhythm="bilingual">🧠 跟练模式：慢英 → 停2秒 → 中文 → 原英</button>
            <button class="pill-btn ${snap.rhythm === 'englishOnly' ? 'active' : ''}" data-rrhythm="englishOnly">🎧 纯英沉浸连播</button>
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px">
            <div>
              <span class="field-label">3. 语速与顺序</span>
              <div class="pill-group" style="margin-bottom:0">
                ${[0.85, 1.0, 1.15].map(r => `
                  <button class="pill-btn ${snap.rate === r ? 'active' : ''}" data-rrate="${r}">${r}x</button>
                `).join('')}
                <button class="pill-btn ${snap.shuffle ? 'active' : ''}" id="radioShuffleBtn">🎲 ${snap.shuffle ? '乱序' : '顺序'}</button>
              </div>
            </div>
            <div>
              <span class="field-label">4. 睡前定时关闭</span>
              <div class="pill-group" style="margin-bottom:0">
                ${[0, 10, 20, 30].map(m => `
                  <button class="pill-btn ${snap.sleepMinutes === m ? 'active' : ''}" data-rsleep="${m}">${m === 0 ? '不限' : m + '分'}</button>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    stage.querySelector('#radioToggleBtn').addEventListener('click', () => {
      if (snap.playing) App.ListeningEngine.pauseRadio();
      else App.ListeningEngine.startRadio();
    });
    stage.querySelector('#radioPrevBtn').addEventListener('click', () => App.ListeningEngine.radioPrev());
    stage.querySelector('#radioNextBtn').addEventListener('click', () => App.ListeningEngine.radioNext());

    stage.querySelectorAll('[data-rsrc]').forEach(btn => {
      btn.addEventListener('click', () => App.ListeningEngine.configureRadio({ source: btn.getAttribute('data-rsrc') }));
    });
    stage.querySelectorAll('[data-rrhythm]').forEach(btn => {
      btn.addEventListener('click', () => App.ListeningEngine.configureRadio({ rhythm: btn.getAttribute('data-rrhythm') }));
    });
    stage.querySelectorAll('[data-rrate]').forEach(btn => {
      btn.addEventListener('click', () => App.ListeningEngine.configureRadio({ rate: Number(btn.getAttribute('data-rrate')) }));
    });
    stage.querySelector('#radioShuffleBtn').addEventListener('click', () => {
      App.ListeningEngine.configureRadio({ shuffle: !snap.shuffle });
    });
    stage.querySelectorAll('[data-rsleep]').forEach(btn => {
      btn.addEventListener('click', () => App.ListeningEngine.configureRadio({ sleepMinutes: Number(btn.getAttribute('data-rsleep')) }));
    });
  }

  App.ListeningView = { render };
})(window.LexiApp);
