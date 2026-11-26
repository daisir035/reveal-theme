/*
 * Onshape 主题配套插件
 * 1. 右上角页码：分章 deck 显示章内页码“02 · 3 / 8”，细节页加“细节”角标；
 *    不分章的 deck 只数主线页“07 / 15”。左上角不放任何文字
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

  // 页码两种模式：
  // 1. 分章 deck：章节页（l-section）开头的垂直堆叠是一章，章内页显示“02 · 3 / 8”（章节页本身不计），
  //    带 is-detail 的细节页前面加“细节”角标；不属于任何章的页不显示页码。
  // 2. 不分章的 deck：只数水平方向的主线页，显示“07 / 15”；垂直堆叠里第一页之后的细节页不显示页码。
  function bar(html) {
    const el = document.createElement('div');
    el.className = 'statusbar';
    el.innerHTML = html;
    return el;
  }

  function buildStatusbars(deck) {
    const stacks = Array.from(deck.getRevealElement().querySelectorAll('.slides > section'));
    const chapters = stacks.filter(s => {
      const first = s.querySelector(':scope > section');
      return first && first.classList.contains('l-section');
    });

    if (chapters.length) {
      chapters.forEach(stack => {
        const pages = Array.from(stack.querySelectorAll(':scope > section'));
        const num = pages[0].dataset.num || '';
        const total = pages.length - 1;
        pages.slice(1).forEach((s, i) => {
          if (s.querySelector(':scope > .statusbar')) return;
          const tag = s.classList.contains('is-detail') ? '<span class="tag">细节</span>' : '';
          s.prepend(bar(`${tag}<span class="page">${num} · ${i + 1} / ${total}</span>`));
        });
      });
      return;
    }

    const total = stacks.length;
    stacks.forEach((stack, i) => {
      const main = stack.querySelector(':scope > section') || stack;
      if (main.querySelector(':scope > .statusbar')) return;
      main.prepend(bar(`<span class="page">${pad(i + 1)} / ${pad(total)}</span>`));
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
