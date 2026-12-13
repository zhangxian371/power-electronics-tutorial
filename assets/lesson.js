// 目录跟随正文，窄屏只展开当前需要的导航。
(() => {
  const menu = document.querySelector('.outline');
  const toggle = document.getElementById('outline-toggle');
  const list = document.getElementById('outline-links');
  const label = document.getElementById('location-label');
  const links = [...list.querySelectorAll('a')];
  const targets = links.map(link => document.querySelector(link.hash));
  let active;

  function reveal(link) {
    const bounds = list.getBoundingClientRect();
    const item = link.getBoundingClientRect();
    if (item.top < bounds.top) list.scrollTop -= bounds.top - item.top + 8;
    if (item.bottom > bounds.bottom) list.scrollTop += item.bottom - bounds.bottom + 8;
  }

  function update(event) {
    const top = toggle.offsetHeight + 45;
    const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    let current = 0;
    targets.forEach((target, index) => {
      if (target.getBoundingClientRect().top <= top) current = index;
    });
    // 小结和自测可能同时出现在最后一屏，优先保留刚跳转的目标。
    if (atEnd) {
      const index = links.findIndex(link => link.hash === location.hash);
      current = index >= 0 && targets[index].getBoundingClientRect().top >= toggle.offsetHeight
        ? index : links.length - 1;
    }
    const link = links[current];
    const changed = link !== active;
    if (changed) {
      active?.removeAttribute('aria-current');
      active = link;
      active.setAttribute('aria-current', 'location');
      label.textContent = link.lastChild.textContent;
    }
    // 窗口变矮或切换到侧栏时，同一目录项也可能被裁掉。
    if ((changed || event?.type === 'resize') && list.clientHeight) reveal(link);
  }

  function close() {
    toggle.setAttribute('aria-expanded', 'false');
  }

  toggle.addEventListener('click', () => {
    if (toggle.getAttribute('aria-expanded') === 'true') return close();
    toggle.setAttribute('aria-expanded', 'true');
    reveal(active);
  });
  list.addEventListener('click', event => {
    if (event.target.closest('a')) close();
  });
  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) close();
  });
  menu.addEventListener('focusout', event => {
    if (event.relatedTarget && !menu.contains(event.relatedTarget)) close();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      close();
      toggle.focus();
    }
  });
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  window.addEventListener('hashchange', update);
  window.addEventListener('pageshow', update);
  update();
})();
