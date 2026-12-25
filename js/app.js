// 主应用控制器：路由切换、主题管理、PWA 安装与自动更新、Toast 提示与剪贴板工具
window.LexiApp = window.LexiApp || {};

(function (App) {
  const APP_VERSION = '1.3.1';
  let currentTab = 'practice';
  let deferredInstallPrompt = null;
  let swRegistration = null;
  let swControllerChanged = false;

  function isStandaloneMode() {
    return (
      window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true
    );
  }

  function applyTheme(theme) {
    const resolved = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', resolved);
    App.Storage.updateSettings({ theme: resolved });
    const btn = document.getElementById('themeToggleBtn');
    if (btn) btn.textContent = resolved === 'dark' ? '☀️' : '🌙';
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', resolved === 'dark' ? '#11151d' : '#faf8f4');
  }

  function showToast(message) {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.25s ease';
      setTimeout(() => el.remove(), 260);
    }, 2600);
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (_) {}
    // 兼容 file:// 降级复制方案
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
    } finally {
      ta.remove();
    }
    return true;
  }

  function switchTab(tab) {
    currentTab = tab;
    document.querySelectorAll('[data-tab]').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-tab') === tab);
    });

    if (tab === 'practice') App.PracticeView.render();
    else if (tab === 'listening') App.ListeningView.render();
    else if (tab === 'deep') App.DeepExploreView.render();
    else if (tab === 'decks') App.DecksView.render();
    else if (tab === 'settings') App.SettingsView.render();

    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function updateInstallButtonVisibility() {
    const btn = document.getElementById('pwaInstallBtn');
    if (!btn) return;
    if (deferredInstallPrompt && !isStandaloneMode()) {
      btn.classList.remove('hidden');
    } else {
      btn.classList.add('hidden');
    }
  }

  async function triggerInstall() {
    if (!deferredInstallPrompt) {
      showToast('请在手机浏览器菜单中点「添加到主屏幕 / 安装应用」');
      return false;
    }
    deferredInstallPrompt.prompt();
    const choice = await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    updateInstallButtonVisibility();
    if (choice && choice.outcome === 'accepted') {
      showToast('🎉 已开始安装「老杨背单词」到你的桌面！');
      return true;
    }
    return false;
  }

  function showUpdateBanner() {
    const banner = document.getElementById('pwaUpdateBanner');
    if (banner) banner.classList.remove('hidden');
  }

  async function checkForAppUpdate(manual) {
    if (!swRegistration) {
      if (manual) showToast('当前未启用离线服务（通过网址访问后会自动启用）');
      return;
    }
    try {
      await swRegistration.update();
      if (swRegistration.waiting) {
        swRegistration.waiting.postMessage({ type: 'SKIP_WAITING' });
        showUpdateBanner();
        if (manual) showToast('发现新版本，点顶部「立即升级」即可更新！');
      } else if (manual) {
        showToast('当前已经是最新版本 (v' + APP_VERSION + ')');
      }
    } catch (_) {
      if (manual) showToast('检查更新失败，请确认网络已连接');
    }
  }

  function initPWA() {
    // 监听安卓 Chrome / Edge 安装事件
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      updateInstallButtonVisibility();
      if (currentTab === 'settings') App.SettingsView.render();
    });

    window.addEventListener('appinstalled', () => {
      deferredInstallPrompt = null;
      updateInstallButtonVisibility();
      showToast('🎉 「老杨背单词」已安装到手机桌面！');
      if (currentTab === 'settings') App.SettingsView.render();
    });

    const installBtn = document.getElementById('pwaInstallBtn');
    if (installBtn) {
      installBtn.addEventListener('click', triggerInstall);
    }

    const reloadBtn = document.getElementById('pwaReloadBtn');
    if (reloadBtn) {
      reloadBtn.addEventListener('click', () => window.location.reload());
    }

    // 注册 Service Worker（仅在 http/https 环境下有效，file:// 自动跳过不报错）
    if ('serviceWorker' in navigator && (window.location.protocol === 'https:' || window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) {
      navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' })
        .then((reg) => {
          swRegistration = reg;

          // 如果刚进入时已有新版在等待，立即提示
          if (reg.waiting && navigator.serviceWorker.controller) {
            showUpdateBanner();
          }

          reg.addEventListener('updatefound', () => {
            const newWorker = reg.installing;
            if (!newWorker) return;
            newWorker.addEventListener('statechange', () => {
              if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                showUpdateBanner();
              }
            });
          });

          // 每次切回手机 App 前台时自动静默检查有没有新版本
          document.addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'visible') {
              reg.update().catch(() => {});
            }
          });
        })
        .catch(() => {});

      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (swControllerChanged) return;
        swControllerChanged = true;
        // 如果当前不在刷词中途，提示升级；避免刷词刷一半突然重载打断心流
        if (App.PracticeView && App.PracticeView.isInSession && App.PracticeView.isInSession()) {
          showUpdateBanner();
        } else {
          showToast('✨ 已自动同步到最新版本！');
        }
      });
    }
  }

  function init() {
    const settings = App.Storage.getSettings();
    applyTheme(settings.theme);

    document.querySelectorAll('[data-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        switchTab(btn.getAttribute('data-tab'));
      });
    });

    const brandHome = document.getElementById('brandHome');
    if (brandHome) {
      brandHome.addEventListener('click', () => switchTab('practice'));
    }

    const themeBtn = document.getElementById('themeToggleBtn');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const cur = App.Storage.getSettings().theme;
        applyTheme(cur === 'dark' ? 'light' : 'dark');
      });
    }

    // 预加载浏览器语音列表
    if ('speechSynthesis' in window && window.speechSynthesis.getVoices) {
      window.speechSynthesis.getVoices();
    }

    initPWA();
    switchTab('practice');
  }

  App.APP_VERSION = APP_VERSION;
  App.applyTheme = applyTheme;
  App.showToast = showToast;
  App.copyText = copyText;
  App.switchTab = switchTab;
  App.PWA = {
    isStandalone: isStandaloneMode,
    canInstall: () => !!deferredInstallPrompt && !isStandaloneMode(),
    triggerInstall,
    checkForUpdate: () => checkForAppUpdate(true)
  };

  document.addEventListener('DOMContentLoaded', init);
})(window.LexiApp);
