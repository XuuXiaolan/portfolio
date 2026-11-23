// Persistent light/dark mode for the homepage and individual project pages.
(function () {
  'use strict';
  var root = document.documentElement;
  var buttons = document.querySelectorAll('[data-theme-toggle]');
  var metaColor = document.querySelector('meta[name="theme-color"]');

  function refreshToggle() {
    var isDark = root.dataset.theme === 'dark';
    buttons.forEach(function (button) {
      button.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
      button.setAttribute('aria-pressed', isDark ? 'true' : 'false');
      var icon = button.querySelector('.theme-icon');
      var label = button.querySelector('.theme-label');
      if (icon) icon.textContent = isDark ? '☀' : '☾';
      if (label) label.textContent = isDark ? 'Light mode' : 'Dark mode';
    });
    if (metaColor) metaColor.setAttribute('content', isDark ? '#0e1020' : '#f7f7fd');
  }

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      var nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      root.dataset.theme = nextTheme;
      try { localStorage.setItem('portfolio-theme', nextTheme); } catch (e) {}
      refreshToggle();
    });
  });

  refreshToggle();
})();
