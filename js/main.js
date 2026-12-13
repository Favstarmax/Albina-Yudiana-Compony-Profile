(function () {
  // Progress bar scroll
  const bar = document.querySelector('.progress');
  function onScroll() {
    const h = document.documentElement.scrollHeight - innerHeight;
    bar.style.scale = (h > 0 ? scrollY / h : 0) + ' 1';
  }
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Parallax halus untuk gambar hero mengikuti mouse
  const hero = document.getElementById('profil');
  const media = hero?.querySelector('.hero__media');
  if (hero && media && matchMedia('(pointer:fine)').matches) {
    hero.addEventListener('mousemove', (e) => {
      const x = (e.clientX / innerWidth - 0.5) * 24;
      const y = (e.clientY / innerHeight - 0.5) * 24;
      media.style.transform = `translate(${x}px, ${y}px)`;
    });
    hero.addEventListener('mouseleave', () => (media.style.transform = ''));
    media.style.transition = 'transform .4s ease-out';
  }
})();