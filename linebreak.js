/* Keep labels readable without forcing phrases outside their containers. */
(function () {
  function applyWrapping() {
    document.querySelectorAll('.formula-line').forEach(function (el) {
      el.style.fontSize = '14px';
      var available = el.clientWidth;
      if (available && el.scrollWidth > available) {
        el.style.fontSize = Math.max(10, 14 * available / el.scrollWidth - 0.2) + 'px';
      }
    });
  }

  var timer;
  function later() { clearTimeout(timer); timer = setTimeout(applyWrapping, 80); }
  window.addEventListener('load', later);
  if (document.fonts) document.fonts.ready.then(later);
  window.addEventListener('resize', later);
  document.addEventListener('click', later, true);
  new MutationObserver(later).observe(document.body, {childList: true, subtree: true, characterData: true});
})();
