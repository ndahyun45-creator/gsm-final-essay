/* Keep labels readable without forcing phrases outside their containers. */
(function () {
  function applyWrapping() {
    document.querySelectorAll('main span, main strong, main label, main button, main a, main p, main li, main td, main th').forEach(function (el) {
      if (el.classList.contains('formula-line')) return;
      el.style.maxWidth = '100%';
      el.style.overflowWrap = 'anywhere';
      el.style.wordBreak = 'keep-all';
      el.style.whiteSpace = 'normal';
    });
    document.querySelectorAll('main .flex').forEach(function (el) {
      el.style.minWidth = '0';
      if (el.classList.contains('items-start') || el.classList.contains('items-center')) {
        el.style.flexWrap = 'wrap';
        el.style.rowGap = el.style.rowGap || '4px';
      }
    });
  }

  var timer;
  function later() { clearTimeout(timer); timer = setTimeout(applyWrapping, 80); }
  window.addEventListener('load', later);
  window.addEventListener('resize', later);
  document.addEventListener('click', later, true);
  new MutationObserver(later).observe(document.body, {childList: true, subtree: true, characterData: true});
})();
