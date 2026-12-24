// 设置、AI 接口配置（可选）、学习记录与本地 JSON 数据备份恢复
window.LexiApp = window.LexiApp || {};

(function (App) {
  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatDateTime(ts) {
    const d = new Date(ts);
    const pad = n => String(n).padStart(2, '0');
    return `${d.getMonth() + 1}月${d.getDate()}日 ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function render() {
    const main = document.getElementById('appMain');
    if (!main) return;

    const settings = App.Storage.getSettings();
    const history = App.Storage.getHistory().slice(0, 10);
    const presets = App.AIHelper.PROVIDER_PRESETS;

    main.innerHTML = `
      <div class="section-head">
        <div>
          <h2 class="section-title">⚙️ 偏好设置、AI 扩展与数据备份</h2>
          <p class="section-desc">所有词库、刷词记录、助记笔记与生成的深度精学卡片均安全保存在你本地浏览器中</p>
        </div>
      </div>

      <div class="card" style="margin-bottom:18px">
        <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-wrap:wrap">
          <div>
            <h3 style="margin:0 0 6px;font-size:17px">📱 手机桌面 App 与自动更新</h3>
            <p style="margin:0;font-size:13.5px;color:var(--text-secondary)">
              ${App.PWA && App.PWA.isStandalone()
                ? '✅ 当前已作为独立桌面 App 运行！每次发布新版代码后，打开图标会自动同步最新功能，无需重装。'
                : '支持一键安装到安卓手机桌面（独立图标、全屏无地址栏、支持离线刷词，代码更新后自动升级）。'}
            </p>
          </div>
          <span class="badge badge-primary">版本 v${esc(App.APP_VERSION || '1.1.0')}</span>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px">
          ${App.PWA && App.PWA.canInstall()
            ? `<button class="btn btn-primary" id="settingsInstallPwaBtn">📲 立即安装到手机桌面</button>`
            : ''}
          <button class="btn btn-soft" id="settingsCheckUpdateBtn">🔄 检查最新版本</button>
        </div>
        ${!(App.PWA && App.PWA.isStandalone()) ? `
          <div style="margin-top:12px;font-size:12.5px;color:var(--text-muted);line-height:1.6">
            安卓手动安装方法：用手机 Chrome / Edge 打开本网址 → 点右上角「⋮」菜单 → 选择<strong>「安装应用」</strong>或<strong>「添加到主屏幕」</strong>即可。
          </div>
        ` : ''}
      </div>

      <div class="launcher-grid" style="grid-template-columns:1fr 1fr">
        <div class="card">
          <h3 style="margin:0 0 14px;font-size:17px">🎨 外观与发音偏好</h3>

          <span class="field-label">界面主题</span>
          <div class="pill-group">
            <button class="pill-btn ${settings.theme === 'light' ? 'active' : ''}" data-theme-set="light">☀️ 浅色纸感（护眼）</button>
            <button class="pill-btn ${settings.theme === 'dark' ? 'active' : ''}" data-theme-set="dark">🌙 深色夜间模式</button>
          </div>

          <span class="field-label">默认英语口音</span>
          <div class="pill-group">
            <button class="pill-btn ${settings.accent === 'en-US' ? 'active' : ''}" data-accent-set="en-US">🇺🇸 美式英语 (en-US)</button>
            <button class="pill-btn ${settings.accent === 'en-GB' ? 'active' : ''}" data-accent-set="en-GB">🇬🇧 英式英语 (en-GB)</button>
          </div>

          <h3 style="margin:22px 0 8px;font-size:17px">💾 本地数据备份与恢复</h3>
          <p style="margin:0 0 14px;font-size:13px;color:var(--text-secondary)">
            换电脑或清理浏览器缓存前，点一下「导出备份」存成一个 JSON 文件，随时可以一键恢复全部词库和进度。
          </p>
          <div style="display:flex;gap:10px;flex-wrap:wrap">
            <button class="btn btn-soft" id="exportBackupBtn">⬇️ 导出备份文件 (.json)</button>
            <label class="btn" style="cursor:pointer">
              ⬆️ 从备份文件恢复
              <input type="file" id="importBackupInput" accept=".json,application/json" style="display:none" />
            </label>
          </div>
        </div>

        <div class="card">
          <h3 style="margin:0 0 6px;font-size:17px">🤖 AI 一键深度解析配置（可选）</h3>
          <p style="margin:0 0 14px;font-size:13px;color:var(--text-secondary)">
            <strong>完全不填也能正常使用！</strong>内置核心词自带全套精学内容，自定义词也能用“免配置复制粘贴法”0 成本生成。如果你有 DeepSeek / 通义千问 / Kimi / OpenAI 的 API Key，填在这里即可解锁“点一下直接生成”。
          </p>

          <div style="margin-bottom:12px">
            <label class="field-label" for="aiProviderSelect">选择 AI 服务商</label>
            <select id="aiProviderSelect" class="select">
              ${Object.keys(presets).map(k => `
                <option value="${k}" ${settings.aiProvider === k ? 'selected' : ''}>${esc(presets[k].name)}</option>
              `).join('')}
            </select>
          </div>

          <div style="margin-bottom:12px">
            <label class="field-label" for="aiApiKeyInput">API Key（仅保存在你本机浏览器，不上传第三方）</label>
            <input id="aiApiKeyInput" type="password" class="input" placeholder="sk-..." value="${esc(settings.aiApiKey)}" />
          </div>

          <details style="margin-bottom:14px">
            <summary style="cursor:pointer;font-size:12.5px;color:var(--text-secondary);font-weight:600">高级选项：接口地址与模型名称（通常保持默认即可）</summary>
            <div style="margin-top:10px;display:flex;flex-direction:column;gap:10px">
              <div>
                <label class="field-label" for="aiBaseUrlInput">接口地址 (Base URL)</label>
                <input id="aiBaseUrlInput" class="input" value="${esc(settings.aiBaseUrl)}" />
              </div>
              <div>
                <label class="field-label" for="aiModelInput">模型名称 (Model)</label>
                <input id="aiModelInput" class="input" value="${esc(settings.aiModel)}" />
              </div>
            </div>
          </details>

          <button class="btn btn-primary" id="saveAiConfigBtn">💾 保存 AI 配置</button>
        </div>
      </div>

      <div class="card" style="margin-top:18px">
        <h3 style="margin:0 0 12px;font-size:17px">📈 最近刷词记录</h3>
        ${history.length === 0 ? `
          <p style="margin:0;font-size:13.5px;color:var(--text-muted)">还没有完成的练习记录，去「⚡ 乱序刷词」完成第一轮吧！</p>
        ` : `
          <div style="display:flex;flex-direction:column;gap:8px">
            ${history.map(h => {
              const acc = h.total > 0 ? Math.round((h.known / h.total) * 100) : 0;
              return `
                <div class="missed-row">
                  <div>
                    <strong>${esc(h.deckName)}</strong>
                    <span class="badge" style="margin-left:6px">${h.mode === 'quiz' ? '🎯 四选一' : '⚡ 翻卡'}</span>
                    <div style="font-size:12px;color:var(--text-muted);margin-top:2px">${formatDateTime(h.timestamp)} · 用时 ${h.durationSec || 0} 秒</div>
                  </div>
                  <div style="text-align:right">
                    <strong style="color:var(--primary)">${acc}% 秒懂</strong>
                    <div style="font-size:12px;color:var(--text-secondary)">对 ${h.known} / 模糊 ${h.fuzzy} / 忘 ${h.miss}</div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        `}
      </div>
    `;

    const settingsInstallBtn = main.querySelector('#settingsInstallPwaBtn');
    if (settingsInstallBtn && App.PWA) {
      settingsInstallBtn.addEventListener('click', () => App.PWA.triggerInstall());
    }

    const checkUpdateBtn = main.querySelector('#settingsCheckUpdateBtn');
    if (checkUpdateBtn && App.PWA) {
      checkUpdateBtn.addEventListener('click', () => App.PWA.checkForUpdate());
    }

    main.querySelectorAll('[data-theme-set]').forEach(btn => {
      btn.addEventListener('click', () => {
        const theme = btn.getAttribute('data-theme-set');
        App.applyTheme(theme);
        render();
      });
    });

    main.querySelectorAll('[data-accent-set]').forEach(btn => {
      btn.addEventListener('click', () => {
        const accent = btn.getAttribute('data-accent-set');
        App.Storage.updateSettings({ accent });
        App.StudyEngine.speakWord('excellent', accent);
        render();
      });
    });

    const providerSelect = main.querySelector('#aiProviderSelect');
    const baseUrlInput = main.querySelector('#aiBaseUrlInput');
    const modelInput = main.querySelector('#aiModelInput');
    providerSelect.addEventListener('change', () => {
      const p = presets[providerSelect.value];
      if (p && providerSelect.value !== 'custom') {
        baseUrlInput.value = p.baseUrl;
        modelInput.value = p.model;
      }
    });

    main.querySelector('#saveAiConfigBtn').addEventListener('click', () => {
      App.Storage.updateSettings({
        aiProvider: providerSelect.value,
        aiBaseUrl: baseUrlInput.value.trim(),
        aiModel: modelInput.value.trim(),
        aiApiKey: main.querySelector('#aiApiKeyInput').value.trim()
      });
      App.showToast('AI 配置已保存到本地！');
    });

    main.querySelector('#exportBackupBtn').addEventListener('click', () => {
      const json = App.Storage.exportBackupJSON();
      const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      const dateStr = new Date().toISOString().slice(0, 10);
      a.href = url;
      a.download = `lexispark-backup-${dateStr}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      App.showToast('备份文件已导出！');
    });

    main.querySelector('#importBackupInput').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          App.Storage.importBackupJSON(String(reader.result || ''));
          App.applyTheme(App.Storage.getSettings().theme);
          App.showToast('数据备份已成功恢复！');
          render();
        } catch (err) {
          App.showToast('恢复失败：' + (err.message || '文件格式错误'));
        }
      };
      reader.readAsText(file, 'utf-8');
    });
  }

  App.SettingsView = { render };
})(window.LexiApp);
