// 深度语境精学抽屉 + 顽固词串词成文（微阅读）弹窗
window.LexiApp = window.LexiApp || {};

(function (App) {
  let currentWordId = null;
  let onChangeCallback = null;

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function open(wordId, onChange) {
    const word = App.Storage.getWordById(wordId);
    if (!word) return;
    currentWordId = wordId;
    onChangeCallback = typeof onChange === 'function' ? onChange : null;

    document.getElementById('deepDrawerBackdrop').classList.remove('hidden');
    document.getElementById('deepDrawer').classList.remove('hidden');
    document.body.style.overflow = 'hidden';

    renderDrawer();
  }

  function close() {
    currentWordId = null;
    document.getElementById('deepDrawerBackdrop').classList.add('hidden');
    document.getElementById('deepDrawer').classList.add('hidden');
    document.body.style.overflow = '';
  }

  function isOpen() {
    return currentWordId !== null;
  }

  function renderDrawer() {
    const container = document.getElementById('deepDrawerContent');
    if (!container || !currentWordId) return;

    const word = App.Storage.getWordById(currentWordId);
    if (!word) return close();

    const p = App.Storage.getProgress(word.id);
    const stubborn = App.Storage.isStubborn(word.id);
    const deep = word.deep;
    const settings = App.Storage.getSettings();
    const hasApiKey = !!(settings.aiApiKey && settings.aiApiKey.trim());

    const meaningsHtml = (word.meanings && word.meanings.length > 0)
      ? word.meanings.map(m => `
          <div class="meaning-row" style="font-size:14.5px">
            ${m.pos ? `<span class="pos-tag">${esc(m.pos)}</span>` : ''}
            <span>${esc(m.def)}</span>
          </div>
        `).join('')
      : `<div class="meaning-row" style="font-size:14.5px">${esc(word.briefMeaning)}</div>`;

    let deepContentHtml = '';
    if (deep && (deep.coreImage || (deep.mediaExamples && deep.mediaExamples.length))) {
      deepContentHtml = `
        ${deep.coreImage ? `
          <div class="deep-core-box">
            <h4 class="deep-block-title">🧭 一词多义 · 底层核心意象</h4>
            <p class="deep-core-text">${esc(deep.coreImage)}</p>
          </div>
        ` : ''}

        ${deep.mediaExamples && deep.mediaExamples.length ? `
          <div class="deep-block">
            <h4 class="deep-block-title">🎬 经典影视 / 小说语境记忆</h4>
            ${deep.mediaExamples.map((ex, idx) => `
              <div class="media-quote-card">
                <div class="media-source-row">
                  <span class="media-source">${esc(ex.source)}</span>
                  <button class="audio-btn" data-speak-quote="${idx}" style="padding:3px 9px;font-size:12px">🔊 听例句</button>
                </div>
                <p class="media-en">${esc(ex.quote)}</p>
                <p class="media-zh">${esc(ex.translation)}</p>
                ${ex.note ? `<p class="media-note">💡 ${esc(ex.note)}</p>` : ''}
              </div>
            `).join('')}
          </div>
        ` : ''}

        ${deep.chineseMapping ? `
          <div class="deep-block" style="background:var(--accent-warm-bg);border-color:var(--warning-border)">
            <h4 class="deep-block-title" style="color:var(--accent-warm)">🇨🇳 中国人秒懂的对标表达</h4>
            <p style="margin:0;font-size:14px;line-height:1.65">${esc(deep.chineseMapping)}</p>
          </div>
        ` : ''}

        ${deep.collocations && deep.collocations.length ? `
          <div class="deep-block">
            <h4 class="deep-block-title">🧩 高频地道搭配</h4>
            <div class="collocation-grid">
              ${deep.collocations.map(c => `
                <div class="collocation-item">
                  <div class="collocation-en">${esc(c.en)}</div>
                  <div class="collocation-zh">${esc(c.zh)}</div>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}

        ${deep.confusables && deep.confusables.length ? `
          <div class="deep-block">
            <h4 class="deep-block-title">⚖️ 易混词避坑对比</h4>
            ${deep.confusables.map(c => `
              <div class="confusable-item">
                <strong>vs. ${esc(c.word)}</strong>：${esc(c.diff)}
              </div>
            `).join('')}
          </div>
        ` : ''}
      `;
    } else {
      deepContentHtml = `
        <div class="deep-block" style="text-align:center;padding:24px 18px">
          <div style="font-size:28px;margin-bottom:6px">✨</div>
          <div style="font-weight:750;font-size:15px;margin-bottom:6px">这个词还没有深度精学卡片</div>
          <p style="margin:0;font-size:13.5px;color:var(--text-secondary)">
            用下方「零成本复制提问」或「AI 一键生成」，几秒钟就能得到它的电影/小说台词、底层核心意象和中文对标，生成一次永久保存在本地！
          </p>
        </div>
      `;
    }

    container.innerHTML = `
      <div class="drawer-header">
        <div>
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
            <h2 class="drawer-word">${esc(word.word)}</h2>
            ${stubborn ? '<span class="badge badge-danger">🔥 顽固词</span>' : ''}
            ${p.seen > 0 ? `<span class="badge">练过 ${p.seen} 次 · 错 ${p.miss} 次</span>` : '<span class="badge">尚未练习</span>'}
          </div>
          <div class="word-phonetic-row" style="justify-content:flex-start;margin-top:8px">
            ${word.phonetic ? `<span class="phonetic-text">${esc(word.phonetic)}</span>` : ''}
            <button class="audio-btn" id="drawerSpeakUS">🔊 美音</button>
            <button class="audio-btn" id="drawerSpeakGB">🔊 英音</button>
            <button class="audio-btn" id="drawerToggleStubborn">
              ${p.stubbornPinned ? '★ 已固定为顽固词' : '☆ 加入顽固词本'}
            </button>
          </div>
        </div>
        <button class="icon-btn" id="drawerCloseBtn" aria-label="关闭">✕</button>
      </div>

      <div class="deep-block">
        <h4 class="deep-block-title">📖 词性与多义清单</h4>
        <div class="meaning-list" style="margin-bottom:0">${meaningsHtml}</div>
      </div>

      ${deepContentHtml}

      <div class="deep-block">
        <h4 class="deep-block-title">📝 我的专属助记笔记（刷词时会自动提醒）</h4>
        <textarea id="drawerNoteInput" class="textarea" style="min-height:76px" placeholder="写一句你自己的联想口诀、谐音或踩坑提醒...">${esc(p.userNote)}</textarea>
        <div style="display:flex;justify-content:flex-end;margin-top:8px">
          <button class="btn btn-sm btn-soft" id="drawerSaveNoteBtn">💾 保存笔记</button>
        </div>
      </div>

      <div class="ai-panel">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:10px">
          <div>
            <div style="font-weight:750;font-size:14.5px">🤖 ${deep ? '更新 / 补充' : '生成'}专属深度精学内容</div>
            <div style="font-size:12px;color:var(--text-secondary)">支持 0 成本复制给豆包/DeepSeek/ChatGPT，或配好 Key 一键直出</div>
          </div>
          <button class="btn btn-sm btn-primary" id="drawerAiDirectBtn">
            ⚡ ${hasApiKey ? 'AI 一键生成' : '用 API 一键生成'}
          </button>
        </div>

        <details ${deep ? '' : 'open'}>
          <summary style="cursor:pointer;font-size:13px;font-weight:700;color:var(--primary);margin-bottom:10px">
            📋 免配置零成本法（推荐小白：复制提问 → 粘回解析）
          </summary>
          <div style="font-size:12.5px;color:var(--text-secondary);line-height:1.6;margin-bottom:10px">
            <strong>第 1 步：</strong>点下方按钮复制专属提示词；<br/>
            <strong>第 2 步：</strong>发给你平时用的任意 AI（豆包 / DeepSeek / Kimi / ChatGPT）；<br/>
            <strong>第 3 步：</strong>把 AI 回复完整粘贴到下面输入框，点「解析并保存」即可永久入库！
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px">
            <button class="btn btn-sm btn-soft" id="drawerCopyPromptBtn">📋 复制「${esc(word.word)}」的精学提问</button>
          </div>
          <textarea id="drawerPasteJson" class="textarea" style="min-height:92px;font-size:12.5px" placeholder="把 AI 返回的 JSON 内容粘贴到这里..."></textarea>
          <div style="display:flex;justify-content:flex-end;margin-top:8px">
            <button class="btn btn-sm btn-primary" id="drawerParseJsonBtn">✨ 解析并保存精学卡片</button>
          </div>
        </details>
      </div>
    `;

    // 绑定事件
    container.querySelector('#drawerCloseBtn').addEventListener('click', close);
    container.querySelector('#drawerSpeakUS').addEventListener('click', () => App.StudyEngine.speakWord(word.word, 'en-US'));
    container.querySelector('#drawerSpeakGB').addEventListener('click', () => App.StudyEngine.speakWord(word.word, 'en-GB'));

    container.querySelectorAll('[data-speak-quote]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-speak-quote'));
        const q = deep && deep.mediaExamples && deep.mediaExamples[idx];
        if (q) App.StudyEngine.speakWord(q.quote);
      });
    });

    container.querySelector('#drawerToggleStubborn').addEventListener('click', () => {
      const pinned = App.Storage.toggleStubbornPin(word.id);
      App.showToast(pinned ? `已将「${word.word}」固定到顽固词本` : `已取消固定「${word.word}」`);
      renderDrawer();
      if (onChangeCallback) onChangeCallback();
    });

    container.querySelector('#drawerSaveNoteBtn').addEventListener('click', () => {
      const val = container.querySelector('#drawerNoteInput').value;
      App.Storage.saveUserNote(word.id, val);
      App.showToast('专属助记笔记已保存！');
      if (onChangeCallback) onChangeCallback();
    });

    container.querySelector('#drawerCopyPromptBtn').addEventListener('click', async () => {
      const prompt = App.AIHelper.buildDeepStudyPrompt(word);
      await App.copyText(prompt);
      App.showToast('已复制提问！去粘贴给豆包 / DeepSeek / ChatGPT 吧');
    });

    container.querySelector('#drawerParseJsonBtn').addEventListener('click', () => {
      const raw = container.querySelector('#drawerPasteJson').value;
      try {
        const { deep: parsedDeep, basicPatch } = App.AIHelper.parseDeepStudyResponse(raw);
        App.Storage.saveDeepData(word.id, parsedDeep, basicPatch);
        App.showToast(`「${word.word}」深度精学卡片已永久保存！`);
        renderDrawer();
        if (onChangeCallback) onChangeCallback();
      } catch (err) {
        App.showToast(err.message || '解析失败');
      }
    });

    container.querySelector('#drawerAiDirectBtn').addEventListener('click', async (e) => {
      const btn = e.currentTarget;
      const orig = btn.textContent;
      btn.disabled = true;
      btn.textContent = '⏳ 正在生成深度精学...';
      try {
        const { deep: parsedDeep, basicPatch } = await App.AIHelper.generateDeepStudyViaAPI(word);
        App.Storage.saveDeepData(word.id, parsedDeep, basicPatch);
        App.showToast(`「${word.word}」深度精学已生成并保存！`);
        renderDrawer();
        if (onChangeCallback) onChangeCallback();
      } catch (err) {
        App.showToast(err.message || '生成失败');
        btn.disabled = false;
        btn.textContent = orig;
      }
    });
  }

  // 顽固词串词成文（微阅读）弹窗
  function openStoryModal(wordsList) {
    const words = (wordsList || []).slice(0, 10);
    if (words.length === 0) {
      App.showToast('还没有选中的单词，先挑几个顽固词吧');
      return;
    }

    const backdrop = document.getElementById('modalBackdrop');
    const dialog = document.getElementById('modalDialog');
    backdrop.classList.remove('hidden');

    const settings = App.Storage.getSettings();
    const hasApiKey = !!(settings.aiApiKey && settings.aiApiKey.trim());

    dialog.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:12px">
        <div>
          <h3 style="margin:0;font-size:19px">📖 顽固词串词成文（微阅读）</h3>
          <p style="margin:4px 0 0;font-size:13px;color:var(--text-secondary)">把下面 ${words.length} 个词编成一段有趣的美剧风双语小故事，在语境里一次盘活！</p>
        </div>
        <button class="icon-btn" id="storyCloseBtn">✕</button>
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:16px">
        ${words.map(w => `<span class="badge badge-primary">${esc(w.word)}</span>`).join('')}
      </div>

      <div style="display:flex;gap:10px;flex-wrap:wrap">
        <button class="btn btn-soft" id="storyCopyPromptBtn">📋 零成本：复制串词提问去问 AI</button>
        <button class="btn btn-primary" id="storyGenApiBtn">⚡ ${hasApiKey ? 'AI 一键生成故事' : '用 API 生成故事'}</button>
      </div>

      <div id="storyResultBox" class="hidden"></div>
    `;

    const closeModal = () => {
      backdrop.classList.add('hidden');
    };

    dialog.querySelector('#storyCloseBtn').addEventListener('click', closeModal);
    dialog.querySelector('#storyCopyPromptBtn').addEventListener('click', async () => {
      const prompt = App.AIHelper.buildStoryPrompt(words);
      await App.copyText(prompt);
      App.showToast('已复制串词提问！去粘给任意 AI 就能得到专属故事');
    });

    dialog.querySelector('#storyGenApiBtn').addEventListener('click', async (e) => {
      const btn = e.currentTarget;
      const resultBox = dialog.querySelector('#storyResultBox');
      btn.disabled = true;
      btn.textContent = '⏳ 正在为你编织故事...';
      try {
        const story = await App.AIHelper.generateStoryViaAPI(words);
        resultBox.classList.remove('hidden');
        resultBox.innerHTML = `<div class="story-output">${esc(story).replace(/\*\*([^*]+)\*\*/g, '<strong style="color:var(--primary)">$1</strong>')}</div>`;
      } catch (err) {
        App.showToast(err.message || '生成失败');
      } finally {
        btn.disabled = false;
        btn.textContent = '⚡ 重新生成一篇';
      }
    });
  }

  // 点击背景关闭抽屉/弹窗
  document.addEventListener('DOMContentLoaded', () => {
    const drawerBg = document.getElementById('deepDrawerBackdrop');
    if (drawerBg) drawerBg.addEventListener('click', close);

    const modalBg = document.getElementById('modalBackdrop');
    if (modalBg) {
      modalBg.addEventListener('click', (e) => {
        if (e.target === modalBg) modalBg.classList.add('hidden');
      });
    }
  });

  App.DeepDrawer = {
    open,
    close,
    isOpen,
    openStoryModal
  };
})(window.LexiApp);
