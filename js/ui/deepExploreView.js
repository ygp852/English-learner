// 深度精学探索库 + 顽固词串词成文入口
window.LexiApp = window.LexiApp || {};

(function (App) {
  let searchQuery = '';
  let filterType = 'all'; // 'all' | 'stubborn' | 'deepReady' | 'needDeep'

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

    const allWords = App.Storage.getAllWords();
    const stubbornWords = allWords.filter(w => App.Storage.isStubborn(w.id));

    const q = searchQuery.trim().toLowerCase();
    const filtered = allWords.filter(w => {
      if (filterType === 'stubborn' && !App.Storage.isStubborn(w.id)) return false;
      if (filterType === 'deepReady' && !(w.deep && w.deep.coreImage)) return false;
      if (filterType === 'needDeep' && (w.deep && w.deep.coreImage)) return false;

      if (q) {
        const hay = `${w.word} ${w.briefMeaning} ${(w.deep && w.deep.coreImage) || ''}`.toLowerCase();
        return hay.includes(q);
      }
      return true;
    });

    main.innerHTML = `
      <div class="section-head">
        <div>
          <h2 class="section-title">🔍 单词深度语境精学库</h2>
          <p class="section-desc">点开任意单词，看透一词多义的底层核心意象、经典电影/小说原句与中国人秒懂的中文对标</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn btn-soft" id="storyFromStubbornBtn">
            📖 顽固词串词成文（${stubbornWords.length > 0 ? Math.min(8, stubbornWords.length) + '词' : '随机抽6词'}）
          </button>
        </div>
      </div>

      <div class="toolbar-row">
        <input
          type="search"
          id="deepSearchInput"
          class="input search-input"
          placeholder="搜索英文单词或中文意思（例如 run、compromise、妥协、电影...）"
          value="${esc(searchQuery)}"
        />
        <div class="pill-group" style="margin-bottom:0">
          <button class="pill-btn ${filterType === 'all' ? 'active' : ''}" data-filter="all">全部 (${allWords.length})</button>
          <button class="pill-btn ${filterType === 'stubborn' ? 'active' : ''}" data-filter="stubborn">🔥 顽固词 (${stubbornWords.length})</button>
          <button class="pill-btn ${filterType === 'deepReady' ? 'active' : ''}" data-filter="deepReady">✨ 已有精学卡片</button>
          <button class="pill-btn ${filterType === 'needDeep' ? 'active' : ''}" data-filter="needDeep">📝 待生成精学</button>
        </div>
      </div>

      ${filtered.length === 0 ? `
        <div class="card" style="text-align:center;padding:42px 20px;color:var(--text-secondary)">
          <div style="font-size:32px;margin-bottom:8px">🔎</div>
          <div style="font-weight:700;margin-bottom:6px">当前筛选下没有匹配的单词</div>
          <div style="font-size:13.5px">试试清空搜索词，或者切换到「全部」查看全部词条。</div>
        </div>
      ` : `
        <div class="word-cards-grid">
          ${filtered.map(w => {
            const p = App.Storage.getProgress(w.id);
            const stubborn = App.Storage.isStubborn(w.id);
            const hasDeep = !!(w.deep && w.deep.coreImage);
            const mediaCount = hasDeep && w.deep.mediaExamples ? w.deep.mediaExamples.length : 0;

            return `
              <div class="word-tile" data-open-deep="${esc(w.id)}">
                <div class="word-tile-head">
                  <span class="word-tile-word">${esc(w.word)}</span>
                  <div style="display:flex;gap:4px;flex-wrap:wrap">
                    ${stubborn ? '<span class="badge badge-danger" style="font-size:11px;padding:1px 7px">🔥 顽固</span>' : ''}
                    ${hasDeep ? '<span class="badge badge-primary" style="font-size:11px;padding:1px 7px">✨ 精学</span>' : '<span class="badge" style="font-size:11px;padding:1px 7px">待生成</span>'}
                  </div>
                </div>
                <div class="word-tile-meaning">${esc(w.briefMeaning)}</div>
                <div class="word-tile-foot">
                  <span>${hasDeep ? `🎬 ${mediaCount} 个经典影视/小说语境` : '点开可一键生成精学卡片'}</span>
                  <span>${p.seen > 0 ? `练 ${p.seen} 次` : '未练'}</span>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `}
    `;

    const searchInput = main.querySelector('#deepSearchInput');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        render();
        // 保持光标位置
        const nextInput = document.getElementById('deepSearchInput');
        if (nextInput) {
          nextInput.focus();
          nextInput.setSelectionRange(searchQuery.length, searchQuery.length);
        }
      });
    }

    main.querySelectorAll('[data-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        filterType = btn.getAttribute('data-filter');
        render();
      });
    });

    main.querySelectorAll('[data-open-deep]').forEach(tile => {
      tile.addEventListener('click', () => {
        App.DeepDrawer.open(tile.getAttribute('data-open-deep'), () => render());
      });
    });

    main.querySelector('#storyFromStubbornBtn').addEventListener('click', () => {
      const pool = stubbornWords.length > 0
        ? App.StudyEngine.fisherYatesShuffle(stubbornWords).slice(0, 8)
        : App.StudyEngine.fisherYatesShuffle(allWords).slice(0, 6);
      App.DeepDrawer.openStoryModal(pool);
    });
  }

  App.DeepExploreView = { render };
})(window.LexiApp);
