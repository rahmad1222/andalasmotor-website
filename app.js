(() => {
  const items = [...document.querySelectorAll('#gallery .g')];
  const lb = document.getElementById('lightbox');
  const img = document.getElementById('lbImg');
  const cap = document.getElementById('lbCap');
  let cur = 0, lastFocus = null;

  const show = (i) => {
    cur = (i + items.length) % items.length;
    const t = items[cur].querySelector('img');
    img.src = t.getAttribute('src').replace('-sm.webp', '.webp');
    img.alt = t.alt;
    cap.textContent = `${t.alt} · ${cur + 1}/${items.length}`;
  };
  const open = (i) => {
    lastFocus = document.activeElement;
    show(i);
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
    lb.querySelector('.lb-close').focus();
  };
  const close = () => {
    lb.hidden = true;
    document.body.style.overflow = '';
    lastFocus && lastFocus.focus();
  };

  items.forEach((b, i) => b.addEventListener('click', () => open(i)));
  lb.querySelector('.lb-close').addEventListener('click', close);
  lb.querySelector('.lb-prev').addEventListener('click', () => show(cur - 1));
  lb.querySelector('.lb-next').addEventListener('click', () => show(cur + 1));
  lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
  document.addEventListener('keydown', (e) => {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(cur - 1);
    if (e.key === 'ArrowRight') show(cur + 1);
  });
  let sx = null;
  lb.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', (e) => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1));
    sx = null;
  });

  // Status buka/tutup berdasarkan waktu WIB
  const el = document.getElementById('openStatus');
  if (el) {
    const now = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Jakarta' }));
    const d = now.getDay(), m = now.getHours() * 60 + now.getMinutes();
    const open = d !== 0 && m >= 510 && m < 1020;
    el.textContent = open ? 'Sedang buka sekarang · tutup pukul 17.00 WIB' : 'Sedang tutup · buka Senin–Sabtu pukul 08.30 WIB';
    el.classList.add(open ? 'is-open' : 'is-closed');
    const rows = document.querySelectorAll('.hours tbody tr');
    const idx = d === 0 ? 6 : d - 1;
    rows[idx] && rows[idx].classList.add('today');
  }

  // Bayangan navigasi saat scroll
  const nav = document.querySelector('.nav');
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
