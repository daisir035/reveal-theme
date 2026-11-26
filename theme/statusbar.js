/*
 * Onshape 主题配套插件
 * 1. 每页右上角插入页码“07 / 15”，左上角不放任何文字
 * 2. 封面、章节页、全屏图、金句页隐藏进度线
 * 3. 把 return / if / import 等流程控制关键字标成 VS Code 的紫色
 * 用法：Reveal.initialize({ plugins: [ RevealHighlight, OnshapeTheme ] })
 */
(function () {
  const CONTROL = new Set(['return', 'if', 'else', 'for', 'while', 'do', 'switch', 'case', 'break',
    'continue', 'try', 'catch', 'finally', 'throw', 'await', 'yield', 'import', 'export', 'from',
    'default', 'as', 'with', 'raise', 'except', 'elif', 'pass', 'in', 'of']);
  const NO_CHROME = ['l-cover', 'l-section', 'l-full-image', 'l-statement'];
  const pad = n => String(n).padStart(2, '0');

  function markControl(root) {
    root.querySelectorAll('.vscode .hljs-keyword').forEach(k => {
      if (CONTROL.has(k.textContent.trim())) k.classList.add('is-control');
    });
  }

  function buildStatusbars(deck) {
    const slides = deck.getSlides();
    const total = slides.length;
    slides.forEach((s, i) => {
      if (s.querySelector(':scope > .statusbar')) return;
      const bar = document.createElement('div');
      bar.className = 'statusbar';
      bar.innerHTML = `<span class="page">${pad(i + 1)} / ${pad(total)}</span>`;
      s.prepend(bar);
    });
  }

  function syncChrome(deck) {
    const s = deck.getCurrentSlide();
    const off = s && NO_CHROME.some(c => s.classList.contains(c));
    deck.getRevealElement().classList.toggle('chrome-off', !!off);
  }

  window.OnshapeTheme = {
    id: 'onshape-theme',
    init(deck) {
      deck.on('ready', () => {
        buildStatusbars(deck);
        markControl(deck.getRevealElement());
        syncChrome(deck);
      });
      deck.on('slidechanged', () => syncChrome(deck));
    }
  };
})();
