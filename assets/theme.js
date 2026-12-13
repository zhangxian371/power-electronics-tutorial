// 在首屏绘制前恢复主题，沿用第二课的偏好设置。
(() => {
  const root = document.documentElement;
  const key = 'halfBridgeMode';
  function restore() {
    try {
      root.classList.toggle('dark', localStorage.getItem(key) === 'dark');
    } catch {}
  }
  restore();

  document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('theme');
    const icon = button.querySelector('path');
    const moon = icon.getAttribute('d');
    const sun = 'M12 7a5 5 0 1 0 .01 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4';

    function render() {
      const dark = root.classList.contains('dark');
      icon.setAttribute('d', dark ? sun : moon);
      button.title = dark ? '切换浅色模式' : '切换深色模式';
      button.setAttribute('aria-label', button.title);
    }

    render();
    window.addEventListener('pageshow', event => {
      if (event.persisted) {
        restore();
        render();
      }
    });
    button.addEventListener('click', () => {
      const dark = root.classList.toggle('dark');
      render();
      try { localStorage.setItem(key, dark ? 'dark' : 'light'); } catch {}
    });
  });
})();
