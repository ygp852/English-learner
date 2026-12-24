// 词库管理：只需提供英文单词，软件自动探索音标与地道中文释义！
window.LexiApp = window.LexiApp || {};

(function (App) {
  let viewingDeckId = null;

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function render() {
    const main = document.getElementById('appMain');
    if (!main) return;

    if (viewingDeckId) {
      renderDeckDetail(main, viewingDeckId);
    } else {
      renderOverview(main);
    }
  }

  function renderOverview(main) {
    const decks = App.Storage.getAllDecks();

    main.innerHTML = `
      <div class="section-head">
        <div>
          <h2 class="section-title">📚 我的词库管理</h2>
          <p class="section-desc">只需要提供英文单词！软件自动查出音标、词性和中文释义，导入后立刻就能彻底乱序刷词</p>
        </div>
      </div>

      <div class="card" style="margin-bottom:22px">
        <h3 style="margin:0 0 4px;font-size:18px">＋ 导入英文单词库（自动探索中文释义）</h3>
        <p style="margin:0 0 16px;font-size:13.5px;color:var(--text-secondary)">
          <strong>不需要你写任何中文！</strong>直接把英文单词贴进来，或者上传只含英文的 <code>.txt</code> / <code>.csv</code> 文件，软件会自动逐词联网探索音标和地道中文意思（如果文件里你本来就写过中文，也会自动保留）。
        </p>

        <div class="import-grid">
          <div>
            <div style="margin-bottom:12px">
              <label class="field-label" for="importTargetDeck">第 1 步：导入到哪个词库？</label>
              <select id="importTargetDeck" class="select">
                <option value="__new__">＋ 新建一个自定义词库</option>
                ${decks.filter(d => !d.isBuiltin).map(d => `<option value="${esc(d.id)}">追加到已有词库：${esc(d.name)}</option>`).join('')}
              </select>
            </div>

            <div id="newDeckFields" style="margin-bottom:12px">
              <label class="field-label" for="newDeckNameInput">给这个词库起个名字</label>
              <input id="newDeckNameInput" class="input" placeholder="例如：我的100词冲刺库 / 考研高频 / 美剧生词本" />
            </div>

            <div style="margin-bottom:12px;display:flex;gap:8px;flex-wrap:wrap;align-items:center">
              <label class="btn btn-soft" style="cursor:pointer">
                📁 上传英文单词文件 (.txt / .csv)
                <input type="file" id="uploadWordFileInput" accept=".txt,.csv,text/plain,text/csv" style="display:none" />
              </label>
              <button class="btn btn-sm" id="downloadTemplateBtn" type="button">⬇️ 下载纯英文示例 (.txt)</button>
            </div>

            <div style="margin-bottom:10px">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
                <label class="field-label" for="bulkWordsInput" style="margin:0">第 2 步：直接粘贴英文单词（或点上方上传文件）</label>
                <span id="parseCountBadge" class="badge">已识别 0 词</span>
              </div>
              <textarea id="bulkWordsInput" class="textarea" style="min-height:165px" placeholder="只粘英文单词就行！比如：
resilient
inevitable
leverage
pragmatic
nuance

或者用逗号隔开也行：ephemeral, ubiquitous, catalyst"></textarea>
            </div>

            <div id="importProgressWrap" class="hidden" style="margin-bottom:12px">
              <div style="display:flex;justify-content:space-between;font-size:12.5px;font-weight:600;color:var(--primary);margin-bottom:6px">
                <span id="importProgressText">🔍 正在自动探索中文释义与音标...</span>
                <span id="importProgressPct">0%</span>
              </div>
              <div class="progress-track" style="margin-bottom:0">
                <div id="importProgressFill" class="progress-fill" style="width:0%"></div>
              </div>
            </div>

            <button class="btn btn-primary" id="submitImportBtn">✨ 第 3 步：自动查中文并导入词库</button>
          </div>

          <div>
            <span class="field-label">怎么贴都行，只需给英文！</span>
            <div class="format-example">1. 每行一个英文单词（最推荐）
resilient
inevitable
leverage
nuance

2. 逗号 / 分号 / 空格隔开（一串直接贴）
ephemeral, ubiquitous, catalyst, pragmatic

3. 带序号的单词表（直接从网页或文档复制）
1. ambiguity
2. coherent
3. tangible

✅ 软件会自动为你查出：
• 国际音标（美音）
• 词性与多义中文释义
• 若命中内置核心多义词，还自动附带全套电影/小说深度精学卡片！</div>
          </div>
        </div>
      </div>

      <h3 style="margin:0 0 12px;font-size:16.5px;color:var(--text-secondary)">已有词库（${decks.length} 个）</h3>
      <div class="decks-grid">
        ${decks.map(d => {
          const words = App.Storage.getWordsByDeck(d.id);
          const mastered = words.filter(w => App.Storage.isMastered(w.id)).length;
          const pct = words.length > 0 ? Math.round((mastered / words.length) * 100) : 0;

          return `
            <div class="deck-card">
              <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:8px">
                <div>
                  <div style="font-weight:800;font-size:16px">${d.isBuiltin ? '📘 ' : '📁 '}${esc(d.name)}</div>
                  <div style="font-size:12.5px;color:var(--text-secondary);margin-top:4px">${esc(d.description)}</div>
                </div>
                <span class="badge badge-primary">${words.length} 词</span>
              </div>

              <div>
                <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--text-muted);margin-bottom:5px">
                  <span>稳固掌握进度</span>
                  <span>${mastered} / ${words.length} (${pct}%)</span>
                </div>
                <div class="progress-track" style="margin-bottom:0">
                  <div class="progress-fill" style="width:${pct}%"></div>
                </div>
              </div>

              <div class="deck-card-actions">
                <button class="btn btn-sm btn-primary" data-practice-deck="${esc(d.id)}" ${words.length === 0 ? 'disabled' : ''}>🎲 乱序刷词</button>
                <button class="btn btn-sm btn-soft" data-view-deck="${esc(d.id)}">查看词表</button>
                ${!d.isBuiltin ? `<button class="btn btn-sm btn-danger-soft" data-delete-deck="${esc(d.id)}">删除</button>` : ''}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;

    const targetSelect = main.querySelector('#importTargetDeck');
    const newDeckFields = main.querySelector('#newDeckFields');
    targetSelect.addEventListener('change', () => {
      if (targetSelect.value === '__new__') newDeckFields.classList.remove('hidden');
      else newDeckFields.classList.add('hidden');
    });

    const bulkInput = main.querySelector('#bulkWordsInput');
    const countBadge = main.querySelector('#parseCountBadge');
    const updateParseCount = () => {
      const parsed = App.Storage.parseBulkWords(bulkInput.value);
      const needLookupCount = parsed.filter(x => x.needsLookup).length;
      if (parsed.length === 0) {
        countBadge.textContent = '已识别 0 词';
        countBadge.className = 'badge';
      } else {
        countBadge.textContent = needLookupCount > 0
          ? `已识别 ${parsed.length} 词（将自动查 ${needLookupCount} 词中文）`
          : `已识别 ${parsed.length} 词`;
        countBadge.className = 'badge badge-success';
      }
    };
    bulkInput.addEventListener('input', updateParseCount);

    // 上传纯英文（或双语）.txt / .csv 文件（自动兼容 UTF-8 / GBK）
    main.querySelector('#uploadWordFileInput').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const buf = reader.result;
          let text = new TextDecoder('utf-8').decode(buf);
          if (text.includes('\uFFFD')) {
            try { text = new TextDecoder('gbk').decode(buf); } catch (_) {}
          }
          bulkInput.value = text.trim();
          updateParseCount();

          const nameInput = main.querySelector('#newDeckNameInput');
          if (targetSelect.value === '__new__' && nameInput && !nameInput.value.trim()) {
            nameInput.value = file.name.replace(/\.(txt|csv)$/i, '');
          }
          const count = App.Storage.parseBulkWords(bulkInput.value).length;
          App.showToast(`已读取「${file.name}」，识别到 ${count} 个英文词！点“自动查中文并导入”即可`);
        } catch (_) {
          App.showToast('读取文件失败，请确认是 .txt 或 .csv 文件');
        }
      };
      reader.readAsArrayBuffer(file);
      e.target.value = '';
    });

    main.querySelector('#downloadTemplateBtn').addEventListener('click', () => {
      const sample = 'resilient\ninevitable\nleverage\npragmatic\nnuance\nambiguity\ncatalyst\nephemeral\n';
      const blob = new Blob([sample], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = '我的英文单词示例.txt';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      App.showToast('已下载纯英文示例文件，填上你的英文词就能上传！');
    });

    const submitBtn = main.querySelector('#submitImportBtn');
    const progWrap = main.querySelector('#importProgressWrap');
    const progText = main.querySelector('#importProgressText');
    const progPct = main.querySelector('#importProgressPct');
    const progFill = main.querySelector('#importProgressFill');

    submitBtn.addEventListener('click', async () => {
      const rawText = bulkInput.value;
      const parsed = App.Storage.parseBulkWords(rawText);
      if (parsed.length === 0) {
        App.showToast('还没有识别到英文单词，请先粘贴英文词或上传文件');
        return;
      }

      let deckId = targetSelect.value;
      let newDeckName = '';
      if (deckId === '__new__') {
        newDeckName = main.querySelector('#newDeckNameInput').value.trim() || `我的单词本 (${new Date().toLocaleDateString()})`;
      }

      // 过滤掉目标词库里已经存在的词，避免重复查询浪费时间
      const existingSet = deckId === '__new__'
        ? new Set()
        : new Set(App.Storage.getWordsByDeck(deckId).map(w => w.word.toLowerCase()));
      const freshItems = parsed.filter(item => !existingSet.has(item.word.toLowerCase()));
      const preSkipped = parsed.length - freshItems.length;

      if (freshItems.length === 0) {
        App.showToast(`这 ${parsed.length} 个词都已经在目标词库里啦`);
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = '⏳ 正在自动探索中文释义与音标...';
      progWrap.classList.remove('hidden');

      try {
        const enriched = await App.DictLookup.enrichParsedWords(freshItems, (done, total) => {
          const pct = total > 0 ? Math.round((done / total) * 100) : 100;
          progText.textContent = `🔍 正在自动探索中文释义与音标（${done} / ${total} 词）...`;
          progPct.textContent = `${pct}%`;
          progFill.style.width = `${pct}%`;
        });

        if (deckId === '__new__') {
          const created = App.Storage.createDeck(newDeckName, '纯英文导入 · 已自动补全中文与音标');
          deckId = created.id;
        }

        const { added, skipped, unresolved } = App.Storage.importEnrichedWords(deckId, enriched);
        const totalSkipped = preSkipped + skipped;
        let msg = `🎉 成功导入 ${added} 个单词并自动补全中文释义！`;
        if (totalSkipped > 0) msg += `（跳过重复 ${totalSkipped} 个）`;
        if (unresolved > 0) msg += `（${unresolved} 词暂未查到，可在词表内一键重试）`;
        App.showToast(msg);

        viewingDeckId = deckId;
        render();
      } catch (err) {
        App.showToast('自动探索遇到网络波动，请稍后重试');
        submitBtn.disabled = false;
        submitBtn.textContent = '✨ 第 3 步：自动查中文并导入词库';
      }
    });

    main.querySelectorAll('[data-practice-deck]').forEach(btn => {
      btn.addEventListener('click', () => {
        App.PracticeView.startWithDeck(btn.getAttribute('data-practice-deck'));
      });
    });

    main.querySelectorAll('[data-view-deck]').forEach(btn => {
      btn.addEventListener('click', () => {
        viewingDeckId = btn.getAttribute('data-view-deck');
        render();
      });
    });

    main.querySelectorAll('[data-delete-deck]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-delete-deck');
        if (window.confirm('确定要删除这个自定义词库和里面的单词吗？')) {
          App.Storage.deleteDeck(id);
          App.showToast('词库已删除');
          render();
        }
      });
    });
  }

  function renderDeckDetail(main, deckId) {
    const deck = App.Storage.getAllDecks().find(d => d.id === deckId);
    if (!deck) {
      viewingDeckId = null;
      return renderOverview(main);
    }

    const words = App.Storage.getWordsByDeck(deckId);
    const missingWords = words.filter(w => w.isCustom && (w.needsLookup || !w.briefMeaning || w.briefMeaning.includes('待补充') || w.briefMeaning.includes('暂未查到')));

    main.innerHTML = `
      <div class="section-head">
        <div>
          <button class="btn btn-sm" id="backToDecksBtn" style="margin-bottom:10px">← 返回所有词库</button>
          <h2 class="section-title">${deck.isBuiltin ? '📘 ' : '📁 '}${esc(deck.name)}</h2>
          <p class="section-desc">共 ${words.length} 个单词 · 点击任意单词可打开深度语境精学</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          ${missingWords.length > 0 ? `<button class="btn btn-soft" id="retryLookupBtn">🔍 一键补全缺失中文 (${missingWords.length}词)</button>` : ''}
          <button class="btn btn-primary" id="deckDetailPracticeBtn" ${words.length === 0 ? 'disabled' : ''}>🎲 彻底乱序开刷本词库</button>
        </div>
      </div>

      ${words.length === 0 ? `
        <div class="card" style="text-align:center;padding:36px;color:var(--text-secondary)">
          这个词库里还没有单词，返回上一页即可导入英文单词。
        </div>
      ` : `
        <div class="card" style="padding:10px 14px">
          ${words.map((w, idx) => {
            const stubborn = App.Storage.isStubborn(w.id);
            const mastered = App.Storage.isMastered(w.id);
            return `
              <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 6px;border-bottom:${idx === words.length - 1 ? 'none' : '1px solid var(--border)'};flex-wrap:wrap">
                <div style="flex:1;min-width:210px">
                  <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                    <strong style="font-size:16.5px">${esc(w.word)}</strong>
                    ${w.phonetic ? `<span class="phonetic-text" style="font-size:12.5px">${esc(w.phonetic)}</span>` : ''}
                    ${stubborn ? '<span class="badge badge-danger" style="font-size:11px;padding:1px 6px">🔥 顽固</span>' : ''}
                    ${mastered ? '<span class="badge badge-success" style="font-size:11px;padding:1px 6px">✓ 已掌握</span>' : ''}
                  </div>
                  <div style="font-size:13.5px;color:var(--text-secondary);margin-top:2px">${esc(w.briefMeaning)}</div>
                </div>
                <div style="display:flex;gap:6px;align-items:center">
                  <button class="btn btn-sm" data-speak-w="${esc(w.word)}" title="朗读">🔊</button>
                  <button class="btn btn-sm btn-soft" data-deep-w="${esc(w.id)}">🔍 深度精学</button>
                  ${!deck.isBuiltin ? `<button class="btn btn-sm btn-danger-soft" data-del-w="${esc(w.id)}">删</button>` : ''}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `}
    `;

    main.querySelector('#backToDecksBtn').addEventListener('click', () => {
      viewingDeckId = null;
      render();
    });

    main.querySelector('#deckDetailPracticeBtn').addEventListener('click', () => {
      App.PracticeView.startWithDeck(deckId);
    });

    const retryBtn = main.querySelector('#retryLookupBtn');
    if (retryBtn) {
      retryBtn.addEventListener('click', async () => {
        retryBtn.disabled = true;
        retryBtn.textContent = '⏳ 正在补全中文...';
        const items = missingWords.map(w => ({ word: w.word, id: w.id, phonetic: w.phonetic, briefMeaning: '', needsLookup: true }));
        const enriched = await App.DictLookup.enrichParsedWords(items, (done, total) => {
          retryBtn.textContent = `⏳ 补全中 (${done}/${total})...`;
        });
        let fixed = 0;
        enriched.forEach(item => {
          if (item.briefMeaning) {
            App.Storage.updateCustomWordLookup(item.id, item);
            fixed++;
          }
        });
        App.showToast(`已成功补全 ${fixed} 个单词的中文释义！`);
        render();
      });
    }

    main.querySelectorAll('[data-speak-w]').forEach(btn => {
      btn.addEventListener('click', () => App.StudyEngine.speakWord(btn.getAttribute('data-speak-w')));
    });

    main.querySelectorAll('[data-deep-w]').forEach(btn => {
      btn.addEventListener('click', () => App.DeepDrawer.open(btn.getAttribute('data-deep-w'), () => render()));
    });

    main.querySelectorAll('[data-del-w]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-del-w');
        App.Storage.deleteCustomWord(id);
        App.showToast('已删除该单词');
        render();
      });
    });
  }

  App.DecksView = { render };
})(window.LexiApp);
