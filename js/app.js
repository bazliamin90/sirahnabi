/* app.js: penghala (router), tema, menu */
(function () {
  'use strict';
  const S = window.SIRAH;
  const main = document.getElementById('utama');

  /* Tema terang/gelap */
  function tetapTema(t) { document.documentElement.setAttribute('data-tema', t); S.store.set('tema', t); }
  const temaAsal = S.store.get('tema', 'terang');
  tetapTema(temaAsal);
  document.getElementById('btnTema').onclick = () => {
    tetapTema(document.documentElement.getAttribute('data-tema') === 'gelap' ? 'terang' : 'gelap');
  };

  /* Menu mudah alih */
  const nav = document.getElementById('mainnav'), btnMenu = document.getElementById('btnMenu');
  btnMenu.onclick = () => { const b = nav.classList.toggle('buka'); btnMenu.setAttribute('aria-expanded', b); };

  /* Butang kembali ke atas */
  const btnAtas = document.getElementById('btnKeAtas');
  const semakAtas = () => { btnAtas.hidden = window.scrollY < 400; };
  window.addEventListener('scroll', semakAtas, { passive: true });
  btnAtas.onclick = () => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  semakAtas();

  /* Carian */
  document.getElementById('formCari').onsubmit = e => {
    e.preventDefault();
    location.hash = '#/cari/' + encodeURIComponent(document.getElementById('inputCari').value.trim());
  };

  function route() {
    const h = decodeURIComponent(location.hash.replace(/^#\/?/, ''));
    const [a, b, c, d] = h.split('/');
    nav.classList.remove('buka'); btnMenu.setAttribute('aria-expanded', 'false');
    nav.querySelectorAll('a').forEach(x => x.classList.toggle('aktif', x.getAttribute('href') === '#/' + (a || '')));
    S.buangPeta();
    try {
      switch (a) {
        case 'u': S.views.unit(main, b, c, d); break;
        case 'bab': S.views.bab(main); break;
        case 'peta': S.views.peta(main); break;
        case 'ghazwah': S.views.ghazwah(main); break;
        case 'tokoh': S.views.tokoh(main); break;
        case 'salasilah': S.views.salasilah(main); break;
        case 'glosari': S.views.glosari(main); break;
        case 'kuiz': S.views.kuizGabungan(main); break;
        case 'cari': S.views.cari(main, b || ''); break;
        case 'tanda': S.views.tanda(main, b); break;
        case 'tentang': S.views.tentang(main); break;
        default: S.views.utama(main);
      }
    } catch (err) {
      console.error(err);
      main.innerHTML = `<div class="card"><h2>Maaf, berlaku ralat.</h2><p class="muted">${S.esc(err.message)}</p><a class="btn" href="#/">Kembali ke laman utama</a></div>`;
    }
    if (a !== 'u' || !c || d) window.scrollTo(0, 0);
  }

  S.muatSemua().then(() => {
    window.addEventListener('hashchange', route);
    route();
  });
})();
