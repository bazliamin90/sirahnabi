/* pwa.js: pendaftaran service worker dan butang "Pasang Aplikasi" */
(function () {
  'use strict';
  const jalan = location.protocol === 'http:' || location.protocol === 'https:';
  const btn = document.getElementById('btnPasang');
  const dlg = document.getElementById('dlgPasang');
  let tawaran = null; /* peristiwa beforeinstallprompt (Chrome, Edge, Android) */

  const mandiri = () => window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  const ios = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  /* Service worker (laluan relatif supaya sah dalam subfolder GitHub Pages) */
  if (jalan && 'serviceWorker' in navigator) {
    window.addEventListener('load', () => { navigator.serviceWorker.register('sw.js').catch(() => {}); });
  }

  function kemasKiniButang() {
    const tunjuk = jalan && !mandiri();
    document.querySelectorAll('[data-pasang]').forEach(b => { b.hidden = !tunjuk; });
    if (btn) btn.hidden = !tunjuk;
  }

  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); tawaran = e; kemasKiniButang(); });
  window.addEventListener('appinstalled', () => { tawaran = null; kemasKiniButang(); if (dlg && dlg.open) dlg.close(); });

  function buka(kelas) {
    if (!dlg) return;
    dlg.querySelectorAll('[data-panduan]').forEach(p => { p.hidden = p.dataset.panduan !== kelas; });
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
  }

  async function pasang() {
    if (tawaran) {
      tawaran.prompt();
      try { await tawaran.userChoice; } catch (e) { /* abaikan */ }
      tawaran = null; kemasKiniButang();
    } else if (ios()) buka('ios');
    else buka('lain');
  }

  document.addEventListener('click', e => {
    const t = e.target.closest('[data-pasang]');
    if (t) { e.preventDefault(); pasang(); }
    if (e.target.closest('[data-tutup-pasang]') && dlg) dlg.close();
  });

  kemasKiniButang();
  /* Butang pada halaman Tentang dibina kemudian oleh views.js, jadi semak semula apabila laluan bertukar */
  window.addEventListener('hashchange', () => setTimeout(kemasKiniButang, 50));
})();
