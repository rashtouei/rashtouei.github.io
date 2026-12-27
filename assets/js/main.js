(function () {
  'use strict';
  var root = document.documentElement;
  var button = document.getElementById('theme-toggle');
  var label = document.getElementById('theme-text');
  var print = document.getElementById('print');
  var media = window.matchMedia('(prefers-color-scheme: dark)');
  function dark() { return root.dataset.theme ? root.dataset.theme === 'dark' : media.matches; }
  function update() {
    var isDark = dark();
    var nextLabel = isDark ? button.dataset.light : button.dataset.dark;
    button.setAttribute('aria-label', nextLabel);
    button.setAttribute('title', nextLabel);
    label.textContent = nextLabel;
  }
  if (button) {
    button.hidden = false;
    update();
    button.addEventListener('click', function () {
      root.dataset.theme = dark() ? 'light' : 'dark';
      try { localStorage.setItem('resume-theme', root.dataset.theme); } catch (e) {}
      update();
    });
    if (media.addEventListener) media.addEventListener('change', update);
  }
  if (print) {
    print.hidden = false;
    print.addEventListener('click', function () { window.print(); });
  }
})();
