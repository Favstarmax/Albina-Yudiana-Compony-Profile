// Membuat deretan bulat-bulat di bawah setiap section.
// s = kecil, l = besar (pola sama dengan desain Figma).
(function () {
  const pattern = ['s', 'l', 's', 's', 'l', 's', 'l', 's'];

  document.querySelectorAll('.dots').forEach((wrap) => {
    pattern.forEach((type, i) => {
      const dot = document.createElement('button');
      dot.className = 'dot' + (type === 'l' ? ' dot--lg' : '');
      dot.style.setProperty('--i', i);
      dot.setAttribute('aria-label', 'Ke bagian berikutnya');
      dot.addEventListener('click', () => {
        const next = wrap.closest('.sec')?.nextElementSibling;
        if (next) next.scrollIntoView({ behavior: 'smooth' });
        else window.scrollTo({ top: 0, behavior: 'smooth' });
      });
      wrap.appendChild(dot);
    });
  });
})();