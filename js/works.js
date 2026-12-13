// Data karya + halaman detail (hash routing: #karya-1, #karya-2, #karya-3)
(function () {
  const WORKS = [
    {
      id: 1,
      tag: 'KARYA 01 · UTAMA',
      title: 'Website Yoga Ubud Bali',
      layanan: 'Yoga, Meditasi & Kesejahteraan Holistik',
      desc: 'Website Yoga Ubud Bali merupakan platform digital yang bergerak di bidang yoga dan holistic wellness. Website ini dikembangkan sebagai media informasi dan promosi untuk memperkenalkan berbagai layanan, seperti kelas yoga, meditasi, sound healing, dan wellness retreat kepada calon pelanggan.',
      tasks: ['Halaman Classes & Blog', 'Membuat SEO artikel'],
      tools: ['Wordpress Elementor', 'Artificial Intelligence'],
      photos: ['assets/karya-1a.jpg', 'assets/karya-1b.jpg'],
    },
    {
      id: 2,
      tag: 'KARYA 02',
      title: 'Content Design & Editing',
      layanan: 'SMM & Creation',
      desc: 'Kegiatan mempromosikan akun media sosial dan website klien melalui pembuatan video kreatif serta desain konten visual yang menarik. Konten dibuat dan diedit untuk memperkenalkan layanan, meningkatkan daya tarik audiens, serta memperluas jangkauan promosi secara digital.',
      tasks: ['Mengedit video', 'Mendesain postingan akun media sosial', 'Menggali ide kreatif'],
      tools: ['CapCut Pro', 'Canva Pro'],
      photos: ['assets/karya-2a.jpg', 'assets/karya-2b.jpg'],
    },
    {
      id: 3,
      tag: 'KARYA 03',
      title: 'Search Engine Optimization',
      layanan: 'SEO Article Writing & Optimization',
      desc: 'Kegiatan mengoptimalkan website melalui pembuatan artikel berkualitas dan penggunaan kata kunci (keywords) yang relevan agar website lebih mudah ditemukan di mesin pencari seperti Google. Tujuannya untuk meningkatkan visibilitas website, mendatangkan pengunjung organik, serta memperluas peluang mendapatkan calon pelanggan.',
      tasks: [
        'Mengoptimalkan judul halaman, meta description, heading, gambar, dan kata kunci.',
        'Membuat artikel dengan keyword yang sesuai',
      ],
      tools: ['Wordpress Posts', 'Artificial Intelligence'],
      photos: ['assets/karya-3a.jpg', 'assets/karya-3b.jpg'],
    },
  ];

  const overlay = document.getElementById('detail');
  const inner = overlay.querySelector('.detail__inner');

  function render(w) {
    const prev = WORKS[(w.id + WORKS.length - 2) % WORKS.length];
    const next = WORKS[w.id % WORKS.length];

    inner.innerHTML = `
      <div class="detail__bar">
        <a class="btn-back" href="#karya"><span>←</span> Kembali</a>
        <span>${w.tag}</span>
      </div>
      <article class="detail__grid">
        <div class="detail__photos">
          ${w.photos.map((p) => `
            <figure class="media" data-label="TEMPEL FOTO">
              <img src="${p}" alt="${w.title}" onerror="this.remove()">
            </figure>`).join('')}
        </div>
        <div class="detail__content">
          <h2 class="detail__title">${w.title}</h2>
          <p class="detail__service">Layanan: ${w.layanan}</p>
          <hr>
          <h3>DESKRIPSI KARYA</h3>
          <p>${w.desc}</p>
          <h3>YANG SAYA KERJAKAN</h3>
          <ul>${w.tasks.map((t) => `<li>${t}</li>`).join('')}</ul>
          <h3>TOOLS YANG DIPAKAI</h3>
          <div class="chips">${w.tools.map((t) => `<span class="chip">${t}</span>`).join('')}</div>
          <nav class="detail__nav">
            <a href="#karya-${prev.id}">← ${prev.title}</a>
            <a href="#karya-${next.id}">${next.title} →</a>
          </nav>
        </div>
      </article>`;

    // urutan animasi masuk
    inner.querySelectorAll('.detail__bar, .detail__photos .media, .detail__content > *')
      .forEach((el, i) => el.style.setProperty('--n', i));
  }

  function open(id) {
    const work = WORKS.find((x) => x.id === id);
    if (!work) return close();
    overlay.classList.remove('is-open');
    render(work);
    overlay.scrollTop = 0;
    void overlay.offsetWidth;
    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lock');
  }

  function close() {
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lock');
  }

  function route() {
    const m = location.hash.match(/^#karya-(\d+)$/);
    m ? open(Number(m[1])) : close();
  }

  window.addEventListener('hashchange', route);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('is-open')) location.hash = '#karya';
  });
  route();
})();