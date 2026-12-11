/* core.js: pendaftaran data, storan pelayar, fungsi bantu */
(function () {
  'use strict';
  const S = (window.SIRAH = window.SIRAH || {});
  S.units = {};          // id -> data unit yang dimuatkan
  S.index = window.SIRAH_INDEX;

  /* Setiap fail data/uXX-*.js memanggil SIRAH.daftar({...}) */
  S.daftar = function (unit) {
    if (!unit || !unit.id) { console.error('Unit tanpa id', unit); return; }
    S.units[unit.id] = unit;
  };

  /* Huraian (penceritaan semula dalam Bahasa Melayu) disimpan dalam fail berasingan: data/huraian/hNN-*.js */
  S.huraian = {};
  S.daftarHuraian = function (id, bahagian) { S.huraian[id] = bahagian; };

  /* Muat semua fail data unit yang tersenarai dalam index (tanpa fetch: berfungsi juga dari file://) */
  S.muatSemua = function () {
    const senarai = [];
    S.index.unit.forEach(u => { if (u.fail) senarai.push(u.fail); if (u.huraian) senarai.push('huraian/' + u.huraian); });
    return Promise.all(senarai.map(f => new Promise(res => {
      const s = document.createElement('script');
      s.src = 'data/' + f;
      s.onload = () => res(true);
      s.onerror = () => { console.error('Gagal memuat', f); res(false); };
      document.head.appendChild(s);
    })));
  };

  /* ---------- Storan ---------- */
  const KEY = 'sirah-rahiq-v1';
  function baca() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function simpan(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) { /* abaikan */ } }
  S.store = {
    get(k, def) { const d = baca(); return k in d ? d[k] : def; },
    set(k, v) { const d = baca(); d[k] = v; simpan(d); }
  };
  S.sudahBaca = id => !!S.store.get('baca', {})[id];
  S.tandaBaca = (id, nilai) => { const b = S.store.get('baca', {}); if (nilai) b[id] = Date.now(); else delete b[id]; S.store.set('baca', b); };

  /* ---------- Bantu ---------- */
  S.esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  S.hlm = h => h ? `<span class="hlm" title="Halaman bercetak buku">hlm. ${S.esc(h)}</span>` : '';
  S.fasa = id => S.index.fasa.find(f => f.id === id) || S.index.fasa[0];
  S.unitInfo = id => S.index.unit.find(u => u.id === id);
  S.unitTersedia = () => S.index.unit.filter(u => S.units[u.id]).map(u => S.units[u.id]);
  S.acak = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  S.normal = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’'`ʿʾ]/g, '');

  /* ---------- Himpunan merentas unit ---------- */
  S.semuaTokoh = function () {
    const peta = {};
    S.unitTersedia().forEach(u => (u.tokoh || []).forEach(t => {
      const key = t.id || S.normal(t.nama);
      if (!peta[key]) peta[key] = { id: key, nama: t.nama, jenis: t.jenis, entri: [] };
      peta[key].entri.push({ unit: u.id, tajuk: u.tajuk, peranan: t.peranan, hlm: t.hlm });
    }));
    return Object.values(peta).sort((a, b) => S.normal(a.nama).localeCompare(S.normal(b.nama)));
  };
  S.semuaLokasi = function () {
    const peta = {};
    S.unitTersedia().forEach(u => (u.lokasi || []).forEach(l => {
      if (!peta[l.id]) peta[l.id] = Object.assign({}, l, { entri: [] });
      peta[l.id].entri.push({ unit: u.id, tajuk: u.tajuk, fasa: u.fasa, peranan: l.peranan, hlm: l.hlm });
    }));
    return Object.values(peta);
  };
  S.semuaLaluan = function () {
    const out = [];
    S.unitTersedia().forEach(u => (u.laluan || []).forEach(r => out.push(Object.assign({ unit: u.id, fasa: u.fasa }, r))));
    return out;
  };
  S.semuaGlosari = function () {
    const peta = {};
    S.unitTersedia().forEach(u => (u.glosari || []).forEach(g => {
      const k = S.normal(g.istilah);
      if (!peta[k]) peta[k] = Object.assign({ unit: [] }, g);
      peta[k].unit.push({ id: u.id, tajuk: u.tajuk, hlm: g.hlm });
    }));
    return Object.values(peta).sort((a, b) => S.normal(a.istilah).localeCompare(S.normal(b.istilah)));
  };
  S.semuaPeperangan = function () {
    const out = [];
    S.unitTersedia().forEach(u => (u.peperangan || []).forEach(p => out.push(Object.assign({ unit: u.id, unitTajuk: u.tajuk }, p))));
    return out.sort((a, b) => (a.susun || 0) - (b.susun || 0));
  };
  S.semuaPeristiwa = function () {
    const out = [];
    S.unitTersedia().forEach(u => (u.garisMasa || []).forEach((e, i) => out.push(Object.assign({ unit: u.id, fasa: e.fasa || u.fasa, urutUnit: S.index.unit.findIndex(x => x.id === u.id), urutDalam: i }, e))));
    return out;
  };
  S.semuaSalasilah = function () {
    const peta = {};
    S.unitTersedia().forEach(u => (u.salasilah || []).forEach(n => {
      peta[n.id] = Object.assign({}, peta[n.id] || {}, n, { unit: u.id });
    }));
    return peta;
  };
})();
