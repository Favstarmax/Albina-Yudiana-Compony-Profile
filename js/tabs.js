// Toggle "Visi & Misi" <-> "Sejarah"
(function () {
  const toggle = document.querySelector('.toggle');
  if (!toggle) return;

  const tabs = [...toggle.querySelectorAll('[role="tab"]')];
  const pill = toggle.querySelector('.toggle__pill');
  const title = document.getElementById('about-title');
  const panels = {
    visi: document.getElementById('panel-visi'),
    sejarah: document.getElementById('panel-sejarah'),
  };
  const titles = { visi: 'Visi & Misi', sejarah: 'Sejarah Perusahaan & Industri' };

  function movePill(btn) {
    pill.style.width = btn.offsetWidth + 'px';
    pill.style.translate = btn.offsetLeft + 'px 0';
  }

  function activate(key, btn) {
    tabs.forEach((t) => t.setAttribute('aria-selected', String(t === btn)));
    movePill(btn);

    Object.entries(panels).forEach(([k, el]) => { el.hidden = k !== key; });

    title.classList.remove('swap');
    void title.offsetWidth;               // restart animasi
    title.textContent = titles[key];
    title.classList.add('swap');

    // putar ulang animasi isi panel
    const items = panels[key].querySelectorAll('[data-reveal], [data-split]');
    items.forEach((el) => el.classList.remove('in'));
    requestAnimationFrame(() =>
      requestAnimationFrame(() => items.forEach((el) => el.classList.add('in')))
    );
  }

  tabs.forEach((btn, i) => {
    btn.addEventListener('click', () => activate(btn.dataset.tab, btn));
    btn.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
      next.focus();
      activate(next.dataset.tab, next);
    });
  });

  const current = () => toggle.querySelector('[aria-selected="true"]');
  window.addEventListener('resize', () => movePill(current()));
  (document.fonts?.ready || Promise.resolve()).then(() => movePill(current()));
  movePill(current());
})();