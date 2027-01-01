(() => {
  'use strict';

  const tabs = Array.from(document.querySelectorAll('.nav-tab'));
  const tablist = document.querySelector('.nav-tabs');
  const views = {
    dots: document.getElementById('view-five-dots'),
    riding: document.getElementById('view-endless-riding'),
  };
  const titles = {
    dots: 'Five Dots · Billy Games',
    riding: 'Endless Riding · Billy Games',
  };
  const hashes = {
    dots: '#five-dots',
    riding: '#endless-riding',
  };

  let current = null;

  const gameFor = (mode) => (mode === 'riding' ? window.EndlessRidingGame : window.FiveDotsGame);

  function modeFromHash() {
    const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
    return hash === 'riding' || hash === 'endless-riding' ? 'riding' : 'dots';
  }

  function paintChrome(mode) {
    for (const tab of tabs) {
      const active = tab.dataset.mode === mode;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
    }

    for (const [key, view] of Object.entries(views)) {
      view.hidden = key !== mode;
    }

    document.title = titles[mode];
  }

  function setMode(mode, { updateHash = true, blurFocus = true } = {}) {
    if (!views[mode]) mode = 'dots';
    if (mode === current) return;

    current = mode;

    // Every game module self-starts when it loads, so on the first switch
    // deactivate every mode except the one we're entering (setActive is
    // idempotent, so repeat calls on later switches are harmless).
    for (const key of Object.keys(views)) {
      if (key !== mode) gameFor(key)?.setActive(false);
    }

    paintChrome(mode);
    gameFor(mode)?.setActive(true);

    if (updateHash) {
      window.history.replaceState(null, '', hashes[mode]);
    }

    if (blurFocus && document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  }

  for (const tab of tabs) {
    tab.addEventListener('click', () => setMode(tab.dataset.mode));
  }

  tablist.addEventListener('keydown', (event) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;

    const index = tabs.indexOf(document.activeElement);
    if (index === -1) return;

    event.preventDefault();

    let next = index;
    if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
    if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = tabs.length - 1;

    setMode(tabs[next].dataset.mode);
  });

  window.addEventListener('hashchange', () => {
    setMode(modeFromHash(), { updateHash: false });
  });

  // Show the view for the current hash right away (no dependency on rAF, so
  // deep links still work if the page opens in a background tab).
  setMode(modeFromHash(), { updateHash: false, blurFocus: false });
})();
