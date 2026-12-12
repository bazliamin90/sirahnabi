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

  /* ---------- Kunci potret ---------- */
  const so = window.screen && window.screen.orientation;
  const sokong = !!(so && typeof so.lock === 'function') && !ios();
  const nota = document.getElementById('notaKunci');
  let diKunci = false, masukSkrinPenuh = false;
  const mahu = () => !!window.SIRAH.store.get('kunciPotret', false);

  function beritahu(t) {
    if (!nota) return;
    nota.textContent = t; nota.hidden = false;
    clearTimeout(beritahu.m); beritahu.m = setTimeout(() => { nota.hidden = true; }, 6000);
  }

  function segarKunci() {
    document.querySelectorAll('[data-kunci]').forEach(b => {
      b.hidden = !sokong;
      b.setAttribute('aria-pressed', diKunci);
      const l = b.querySelector('.label-kunci'); if (l) l.textContent = diKunci ? 'Kunci potret: hidup' : 'Kunci potret: mati';
      b.title = diKunci ? 'Matikan kunci potret' : 'Kunci skrin kepada mod potret';
    });
    document.querySelectorAll('[data-petunjuk-ios]').forEach(h => { h.hidden = sokong; });
  }

  async function kunci() {
    try {
      if (!mandiri() && !document.fullscreenElement) {
        if (!document.documentElement.requestFullscreen) throw new Error('fs');
        await document.documentElement.requestFullscreen();
        masukSkrinPenuh = true;
      }
      await so.lock('portrait');
      diKunci = true; window.SIRAH.store.set('kunciPotret', true);
    } catch (e) {
      diKunci = false; window.SIRAH.store.set('kunciPotret', false);
      if (masukSkrinPenuh && document.fullscreenElement) { try { await document.exitFullscreen(); } catch (x) { /* abaikan */ } }
      masukSkrinPenuh = false;
      beritahu('Pelayar anda tidak membenarkan kunci potret. Cuba pasang aplikasi ini dahulu, atau gunakan kunci putaran pada peranti anda.');
    }
    segarKunci();
  }

  async function bukaKunci() {
    try { so.unlock(); } catch (e) { /* abaikan */ }
    diKunci = false; window.SIRAH.store.set('kunciPotret', false);
    if (masukSkrinPenuh && document.fullscreenElement) { try { await document.exitFullscreen(); } catch (e) { /* abaikan */ } }
    masukSkrinPenuh = false; segarKunci();
  }

  document.addEventListener('click', e => {
    if (!e.target.closest('[data-kunci]') || !sokong) return;
    e.preventDefault(); diKunci ? bukaKunci() : kunci();
  });

  /* Keluar skrin penuh secara manual melepaskan kunci pada pelayar bukan terpasang */
  document.addEventListener('fullscreenchange', () => {
    if (!document.fullscreenElement && diKunci && !mandiri()) {
      diKunci = false; window.SIRAH.store.set('kunciPotret', false); masukSkrinPenuh = false; segarKunci();
      beritahu('Kunci potret dimatikan kerana skrin penuh ditutup.');
    }
  });

  /* Pilihan tersimpan: guna semula pada ketukan pertama (skrin penuh memerlukan gerak isyarat pengguna); dalam aplikasi terpasang cuba terus */
  if (sokong && mahu()) {
    if (mandiri()) { so.lock('portrait').then(() => { diKunci = true; segarKunci(); }).catch(() => {}); }
    else document.addEventListener('click', function sekali(e) { document.removeEventListener('click', sekali, true); if (!e.target.closest('[data-kunci]') && mahu() && !diKunci) kunci(); }, true);
  }

  segarKunci();
  window.SIRAH.segarPwa = () => { kemasKiniButang(); segarKunci(); };
  window.addEventListener('hashchange', () => setTimeout(segarKunci, 50));
})();
