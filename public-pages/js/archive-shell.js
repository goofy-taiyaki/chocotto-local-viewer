/* Shared local archive navigation, theme preference and original element artwork. */
(() => {
  'use strict';
  const THEME_KEY = 'chocotto.archive.theme.v1';
  const RECENT_KEY = 'chocotto.archive.recent.v1';
  const root = document.documentElement;
  const publicSite = root.hasAttribute('data-public-site');
  const homeHref = publicSite ? './' : 'index.html';
  const pages = [
    { file: 'index.html', href: homeHref, label: publicSite ? 'トップ' : 'ホーム', icon: 'home' },
    { file: 'equipment.html', label: publicSite ? 'キャラクターシミュレーター' : '装備', icon: 'equipment' },
    { file: 'monsters.html', label: 'モンスター', icon: 'monsters' },
    { file: 'jobs.html', label: '職業・スキル', icon: 'jobs' },
    { file: 'special_cores.html', label: '特殊コア', icon: 'cores' },
    { file: 'bgm.html', label: 'サウンド', icon: 'sound' }
  ].filter(page => !publicSite ||
    page.file === 'index.html' || page.file === 'equipment.html');
  if (publicSite) pages.push({ file: 'guide.html', label: '説明書', icon: 'guide' });
  const icons = {
    home: '<path d="m3 10 9-7 9 7v11h-6v-7H9v7H3Z"/>',
    guide: '<path d="M5 3h14v18H5z M8 8h8 M8 12h8 M8 16h5"/>',
    equipment: '<path d="m15 3 6 0 0 6-11 11-6-6Z M3 21l5-5 M3 13l8 8"/>',
    monsters: '<path d="m5 10-2-5 6 3h6l6-3-2 5v8l-4 3H9l-4-3Z M9 12v3 M15 12v3 M10 18h4"/>',
    jobs: '<path d="m3 17 18 0-8-14-3 8-2 3Z M2 20h20 M10 12l6 1"/>',
    cores: '<path d="m12 2 9 6v8l-9 6-9-6V8Z M12 7l4 3v4l-4 3-4-3v-4Z"/>',
    sound: '<path d="M9 18V5l12-2v13 M9 8l12-2"/><ellipse cx="6" cy="18" rx="3" ry="3"/><ellipse cx="18" cy="16" rx="3" ry="3"/>'
  };
  const menuImages = { equipment: 'menu-equipment', monsters: 'menu-monsters', jobs: 'menu-skills', cores: 'menu-cores' };
  const icon = name => !publicSite && menuImages[name]
    ? '<img class="archive-nav-icon archive-pixel" data-local-asset="assets/images/ui/game/' + menuImages[name] + '.png" alt="" width="19" height="19">'
    : '<svg class="archive-nav-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + icons[name] + '</svg>';
  const defaultTheme = publicSite ? 'chocotto' : 'dark';
  const normalTheme = value => value === 'chocotto' || value === 'dark' ? value : defaultTheme;
  function readTheme() {
    try { return localStorage.getItem(THEME_KEY); } catch (_) { return null; }
  }
  root.dataset.theme = normalTheme(readTheme());
  function setTheme(value, persist = true) {
    const theme = normalTheme(value);
    root.dataset.theme = theme;
    if (persist) { try { localStorage.setItem(THEME_KEY, theme); } catch (_) {} }
    document.querySelectorAll('[data-archive-theme]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.archiveTheme === theme));
    });
    window.dispatchEvent(new CustomEvent('archive:themechange', { detail: { theme } }));
  }
  window.ArchiveTheme = Object.freeze({ set: setTheme, get: () => root.dataset.theme, key: THEME_KEY });
  window.addEventListener('storage', event => { if (event.key === THEME_KEY) setTheme(event.newValue, false); });
  window.addEventListener('pageshow', event => { if (publicSite && event.persisted) setTheme(readTheme(), false); });

  function getRecent() {
    try {
      const saved = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]');
      return Array.isArray(saved) ? [...new Set(saved)].filter(file => pages.some(p => p.file === file && file !== 'index.html')).slice(0, 4) : [];
    } catch (_) { return []; }
  }

  // Original glyphs visually matched with named Zokusei Sprites; not an executable enum binding.
  const elementIcons = {
    '火': 'assets/images/ui/game/element-fire.png',
    '水': 'assets/images/ui/game/element-water.png',
    '木': 'assets/images/ui/game/element-wood.png',
    '光': 'assets/images/ui/game/element-light.png',
    '闇': 'assets/images/ui/game/element-dark.png'
  };
  function enhanceElements(scope) {
    const nodes = [];
    if (scope.nodeType === 1 && scope.matches('[data-element]')) nodes.push(scope);
    if (scope.querySelectorAll) nodes.push(...scope.querySelectorAll('[data-element]'));
    nodes.forEach(node => {
      const value = String(node.dataset.element || '').replace(/属性/g, '').trim();
      const source = elementIcons[value];
      if (!source || node.querySelector('.game-element__icon')) return;
      const img = document.createElement('img');
      img.src = source;
      img.alt = '';
      img.width = 20;
      img.height = 20;
      img.className = 'game-element__icon';
      node.classList.add('game-element');
      node.prepend(img);
    });
  }

  async function copyFolderPath(button) {
    const path = document.getElementById(button.dataset.copyFolder);
    const status = button.parentElement.querySelector('[role="status"]');
    try {
      await navigator.clipboard.writeText(path.textContent);
      status.textContent = 'コピーしました。フォルダ選択画面のアドレス欄に貼り付けてください。';
    } catch (_) {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(path);
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = 'パスを選択しました。Ctrl+Cでコピーしてください。';
    }
  }

  function ready() {
    const file = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.site-nav').forEach(nav => {
      nav.setAttribute('aria-label', 'サイトナビゲーション');
      nav.innerHTML = '<a class="nav-brand" href="' + homeHref + '"><svg class="archive-brand-mark" aria-hidden="true" viewBox="0 0 36 42" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M18 2 33 8v17L18 40 3 25V8Z"/><path d="M18 10v21 M9 16l18 10 M27 16 9 26"/></svg><span class="archive-brand-copy">チョコットランド<small>ARCHIVE</small></span></a>' +
        '<div class="archive-theme-switch" role="group" aria-label="カラーテーマ"><button type="button" data-archive-theme="dark">ダーク</button><button type="button" data-archive-theme="chocotto">チョコット</button></div>' +
        '<div class="nav-links">' + pages.map(p => '<a href="' + (p.href || p.file) + '"' + (p.file === file ? ' class="active" aria-current="page"' : '') + '>' + icon(p.icon) + '<span>' + p.label + '</span></a>').join('') + '</div>';
      nav.querySelectorAll('[data-archive-theme]').forEach(button => button.addEventListener('click', () => setTheme(button.dataset.archiveTheme)));
    });
    setTheme(root.dataset.theme, false);
    if (publicSite) {
      document.querySelectorAll('[data-copy-folder]').forEach(button => {
        button.addEventListener('click', () => copyFolderPath(button));
      });
    }
    const main = document.querySelector('main, .main-layout, .main-grid, .page-main');
    if (main) {
      if (!main.id) main.id = 'archive-main';
      const skip = document.createElement('a');
      skip.className = 'archive-skip';
      skip.href = '#' + main.id;
      skip.textContent = '本文へ移動';
      document.body.prepend(skip);
    }
    if (file !== 'index.html' && pages.some(p => p.file === file)) {
      try { localStorage.setItem(RECENT_KEY, JSON.stringify([file, ...getRecent().filter(p => p !== file)].slice(0, 4))); } catch (_) {}
    }
    const recent = document.getElementById('archiveRecent');
    if (recent) {
      const history = getRecent();
      if (history.length) {
        recent.textContent = '';
        history.forEach(item => {
          const page = pages.find(p => p.file === item);
          const link = document.createElement('a');
          link.href = page.file;
          link.innerHTML = icon(page.icon) + '<span>' + page.label + '</span>';
          recent.append(link);
        });
      }
    }
    const search = document.getElementById('archivePageSearch');
    if (search) {
      const cards = [...document.querySelectorAll('[data-archive-search]')];
      const message = document.getElementById('archiveSearchStatus');
      search.addEventListener('input', () => {
        const query = search.value.trim().normalize('NFKC').toLocaleLowerCase('ja');
        let count = 0;
        cards.forEach(card => {
          const match = card.dataset.archiveSearch.normalize('NFKC').toLocaleLowerCase('ja').includes(query);
          card.hidden = !match;
          if (match) count++;
        });
        if (message) { message.textContent = query ? (count ? count + ' 件のページが見つかりました' : '該当するページがありません。別の言葉で検索してください。') : ''; }
      });
    }
    enhanceElements(document);
    new MutationObserver(records => {
      records.forEach(record => {
        if (record.type === 'attributes') {
          record.target.querySelector('.game-element__icon')?.remove();
          enhanceElements(record.target);
        } else record.addedNodes.forEach(node => { if (node.nodeType === 1) enhanceElements(node); });
      });
    }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-element'] });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready, { once: true }); else ready();
})();
