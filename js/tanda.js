/* tanda.js: Tanda Buku (bookmark) untuk bab dan perenggan Huraian Penuh, "Sambung bacaan", eksport/import.
   Storan: localStorage (kunci sama dengan S.store), medan "tanda" = { bab:{uNN:{t}}, para:{id:{u,i,j,teks,hlm,t}}, sambung:{...} }.
   ID perenggan stabil = uNN + cincang (hash) 60 aksara pertama teks perenggan, supaya tanda kekal walaupun susunan huraian berubah. */
(function () {
  'use strict';
  const S = window.SIRAH, esc = S.esc, hlm = S.hlm;

  const PITA = on => `<svg viewBox="0 0 16 20" width="16" height="20" aria-hidden="true" shape-rendering="crispEdges"><path d="M2 1h12v18l-6-5-6 5z" fill="${on ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"/></svg>`;

  function cincang(s) { let h = 5381; s = S.normal(s).replace(/\s+/g, ' ').slice(0, 60); for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(36); }
  const pid = (u, teks) => u + '.' + cincang(teks);
  const data = () => { const d = S.store.get('tanda', null) || {}; d.bab = d.bab || {}; d.para = d.para || {}; return d; };
  const simpan = d => S.store.set('tanda', d);
  const potong = (t, n) => { t = String(t || '').replace(/\s+/g, ' ').trim(); return t.length > n ? t.slice(0, n - 1).trimEnd() + '…' : t; };

  const T = (S.tanda = { PITA, pid });
  T.adaBab = u => !!data().bab[u];
  T.adaPara = id => !!data().para[id];
  T.togolBab = u => { const d = data(); if (d.bab[u]) delete d.bab[u]; else d.bab[u] = { t: Date.now() }; simpan(d); return !!d.bab[u]; };
  T.togolPara = (info) => {
    const d = data();
    if (d.para[info.id]) delete d.para[info.id];
    else d.para[info.id] = { u: info.u, i: info.i, j: info.j, teks: potong(info.teks, 140), hlm: info.hlm || '', t: Date.now() };
    simpan(d); return !!d.para[info.id];
  };
  T.buang = id => { const d = data(); delete d.para[id]; simpan(d); };
  T.buangBab = u => { const d = data(); delete d.bab[u]; simpan(d); };
  T.kosongkan = () => { simpan({ bab: {}, para: {}, sambung: data().sambung }); };
  T.jumlah = () => { const d = data(); return Object.keys(d.bab).length + Object.keys(d.para).length; };
  T.sambung = () => data().sambung || null;
  T.catatSambung = s => { const d = data(); d.sambung = s; simpan(d); };

  /* Butang pita untuk satu bab (pengepala unit dan kad bab) */
  T.butangBab = (u, kelas) => { const on = T.adaBab(u); return `<button type="button" class="pita ${kelas || ''}" data-pita-bab="${esc(u)}" aria-pressed="${on}" aria-label="${on ? 'Buang tanda buku bab ini' : 'Tanda buku bab ini'}" title="${on ? 'Buang tanda buku' : 'Tanda buku bab ini'}">${PITA(on)}</button>`; };
  T.butangPara = (u, i, j, teks, h) => { const id = pid(u, teks), on = T.adaPara(id); return `<button type="button" class="pita pita-para" data-pita-para="${esc(id)}" data-u="${esc(u)}" data-i="${i}" data-j="${j}" data-hlm="${esc(h || '')}" aria-pressed="${on}" aria-label="${on ? 'Buang tanda buku perenggan ini' : 'Tanda buku perenggan ini'}" title="${on ? 'Buang tanda buku' : 'Tanda buku perenggan ini'}">${PITA(on)}</button>`; };

  /* Klik pada mana-mana butang pita (delegasi) */
  document.addEventListener('click', e => {
    const b = e.target.closest('.pita'); if (!b) return;
    e.preventDefault(); e.stopPropagation();
    let on;
    if (b.dataset.pitaBab) on = T.togolBab(b.dataset.pitaBab);
    else if (b.dataset.pitaPara) {
      const p = b.closest('p');
      const teks = p ? (p.querySelector('.teks-p') || p).textContent : '';
      on = T.togolPara({ id: b.dataset.pitaPara, u: b.dataset.u, i: +b.dataset.i, j: +b.dataset.j, teks, hlm: b.dataset.hlm });
    } else return;
    b.setAttribute('aria-pressed', on); b.innerHTML = PITA(on);
    b.title = on ? 'Buang tanda buku' : 'Tanda buku';
    const l = document.getElementById('lencanaTanda'); if (l) segarLencana(l);
  });

  function segarLencana(l) { const n = T.jumlah(); l.textContent = n; l.hidden = !n; }
  T.segarLencana = () => { const l = document.getElementById('lencanaTanda'); if (l) segarLencana(l); };

  /* Cari perenggan huraian mengikut id (cincang), dengan sandaran indeks asal */
  T.cari = (u, id, i, j) => {
    const h = S.huraian[u]; if (!h) return null;
    for (let a = 0; a < h.length; a++) for (let b = 0; b < h[a].perenggan.length; b++) if (pid(u, h[a].perenggan[b].teks) === id) return { i: a, j: b };
    return (h[i] && h[i].perenggan[j]) ? { i, j } : null;
  };

  /* Jejak bacaan: perenggan huraian yang paling dekat dengan tengah skrin */
  let pemasa = null;
  T.jejak = (u, panel) => {
    const semak = () => {
      const ps = [...panel.querySelectorAll('p[data-pid]')]; if (!ps.length) return;
      const tengah = window.innerHeight * 0.4; let terbaik = null, jarak = 1e9;
      ps.forEach(p => { const r = p.getBoundingClientRect(); const d = Math.abs(r.top - tengah); if (r.bottom > 0 && r.top < window.innerHeight && d < jarak) { jarak = d; terbaik = p; } });
      if (!terbaik || window.scrollY < 120) return;
      T.catatSambung({ u, id: terbaik.dataset.pid, i: +terbaik.dataset.i, j: +terbaik.dataset.j, hlm: terbaik.dataset.hlm || '', teks: potong(terbaik.textContent, 110), t: Date.now() });
    };
    const pendengar = () => { clearTimeout(pemasa); pemasa = setTimeout(semak, 600); };
    window.addEventListener('scroll', pendengar, { passive: true });
    const bersih = () => { window.removeEventListener('scroll', pendengar); clearTimeout(pemasa); window.removeEventListener('hashchange', bersih); };
    window.addEventListener('hashchange', bersih);
  };

  /* ---------- Halaman Tanda Buku ---------- */
  T.halaman = function (el, tab) {
    document.body.setAttribute('data-fasa', 'F1');
    tab = tab === 'perenggan' ? 'perenggan' : 'bab';
    const d = data();
    const nama = u => { const x = S.index.unit.find(y => y.id === u); return x ? x.tajuk : u; };
    const urut = u => S.index.unit.findIndex(y => y.id === u);
    const babList = Object.keys(d.bab).sort((a, b) => urut(a) - urut(b));
    const paraIds = Object.keys(d.para);
    const kumpul = {};
    paraIds.forEach(id => { const x = d.para[id]; (kumpul[x.u] = kumpul[x.u] || []).push(Object.assign({ id }, x)); });
    const unitKumpul = Object.keys(kumpul).sort((a, b) => urut(a) - urut(b));

    let isi;
    if (tab === 'bab') {
      isi = babList.length ? `<div class="grid">${babList.map(u => {
        const x = S.index.unit.find(y => y.id === u) || { id: u, tajuk: u, hlm: '', fasa: 'F1' };
        return `<div class="unit-wrap" data-fasa="${esc(x.fasa)}"><a class="card unit-card" href="#/u/${esc(u)}/huraian"><span class="num">${esc(u.toUpperCase())} · hlm. ${esc(x.hlm)}</span><h3>${esc(x.tajuk)}</h3></a>${T.butangBab(u, 'pita-kad')}</div>`;
      }).join('')}</div>` : '<div class="kosong card">Belum ada bab bertanda. Tekan ikon pita pada pengepala bab atau pada Senarai Bab.</div>';
    } else {
      isi = unitKumpul.length ? unitKumpul.map(u => `<section class="card" style="margin-bottom:12px"><h3 style="margin-top:0"><a href="#/u/${esc(u)}/huraian">${esc(u.toUpperCase())}: ${esc(nama(u))}</a></h3>
        <ul class="tanda-senarai">${kumpul[u].sort((a, b) => (a.i - b.i) || (a.j - b.j)).map(x => `<li><a class="tanda-teks" href="#/u/${esc(u)}/huraian/${esc('p:' + x.id)}">${esc(x.teks)}</a> ${hlm(x.hlm)}
          <button type="button" class="btn kecil" data-buang="${esc(x.id)}" aria-label="Buang tanda buku ini">Buang</button></li>`).join('')}</ul></section>`).join('')
        : '<div class="kosong card">Belum ada perenggan bertanda. Dalam tab Huraian Penuh, tekan ikon pita di tepi perenggan.</div>';
    }
    el.innerHTML = `<h1>Tanda Buku</h1>
      <p class="muted">Tanda buku disimpan dalam pelayar pada peranti ini sahaja. Gunakan Eksport untuk menyimpan salinan atau memindahkannya ke peranti lain.</p>
      <div class="tabs" role="tablist"><button role="tab" data-t="bab" aria-selected="${tab === 'bab'}">Bab (${babList.length})</button><button role="tab" data-t="perenggan" aria-selected="${tab === 'perenggan'}">Perenggan (${paraIds.length})</button></div>
      <div class="panel" style="margin-top:12px">${isi}</div>
      <div class="row" style="margin-top:16px;gap:10px;flex-wrap:wrap">
        <button class="btn" type="button" id="tEksport">Eksport (fail .json)</button>
        <button class="btn" type="button" id="tImport">Import</button><input type="file" id="tFail" accept="application/json,.json" hidden>
        <span class="spacer"></span>
        <button class="btn" type="button" id="tKosong">Padam semua tanda buku</button>
      </div><p class="small muted" id="tMesej" role="status"></p>`;
    const segar = t => T.halaman(el, t || tab);
    el.querySelectorAll('.tabs button').forEach(b => b.onclick = () => { history.replaceState(null, '', '#/tanda/' + b.dataset.t); segar(b.dataset.t); });
    el.querySelectorAll('[data-buang]').forEach(b => b.onclick = () => { T.buang(b.dataset.buang); T.segarLencana(); segar(); });
    el.querySelectorAll('[data-pita-bab]').forEach(b => b.addEventListener('click', () => setTimeout(() => { T.segarLencana(); segar(); }, 0)));
    const mesej = t => { el.querySelector('#tMesej').textContent = t; };
    el.querySelector('#tKosong').onclick = () => { if (T.jumlah() && confirm('Padam semua tanda buku (bab dan perenggan)? Tindakan ini tidak boleh dibatalkan.')) { T.kosongkan(); T.segarLencana(); segar(); } };
    el.querySelector('#tEksport').onclick = () => {
      const d2 = data(); const keluar = { format: 'sirah-tanda-buku', versi: 1, dieksport: new Date().toISOString(), bab: d2.bab, para: d2.para };
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(keluar, null, 2)], { type: 'application/json' }));
      a.download = 'tanda-buku-sirah.json'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      mesej('Fail tanda-buku-sirah.json telah dieksport.');
    };
    el.querySelector('#tImport').onclick = () => el.querySelector('#tFail').click();
    el.querySelector('#tFail').onchange = ev => {
      const f = ev.target.files[0]; if (!f) return;
      const r = new FileReader();
      r.onload = () => {
        try {
          const j = JSON.parse(r.result);
          if (!j || j.format !== 'sirah-tanda-buku' || typeof j.bab !== 'object' || typeof j.para !== 'object') throw new Error('format');
          const idOk = /^u\d{2}(\.[a-z0-9]+)?$/; const d3 = data(); let b = 0, p = 0;
          Object.keys(j.bab).forEach(u => { if (idOk.test(u) && !d3.bab[u]) { d3.bab[u] = { t: +j.bab[u].t || Date.now() }; b++; } });
          Object.keys(j.para).forEach(id => { const x = j.para[id]; if (idOk.test(id) && x && /^u\d{2}$/.test(x.u) && !d3.para[id]) { d3.para[id] = { u: x.u, i: +x.i || 0, j: +x.j || 0, teks: potong(x.teks, 140), hlm: String(x.hlm || '').slice(0, 20), t: +x.t || Date.now() }; p++; } });
          simpan(d3); T.segarLencana(); segar(); el.querySelector('#tMesej').textContent = `Import berjaya: ${b} bab dan ${p} perenggan baharu ditambah.`;
        } catch (err) { mesej('Fail tidak sah. Pilih fail .json yang dieksport daripada aplikasi ini.'); }
      };
      r.readAsText(f);
    };
  };

  /* Kad "Sambung bacaan" dan bab bertanda untuk laman utama */
  T.kadUtama = () => {
    const s = T.sambung(); const d = data();
    const babList = Object.keys(d.bab).filter(u => S.units[u]);
    let h = '';
    if (s && S.units[s.u]) {
      const x = S.index.unit.find(y => y.id === s.u);
      h += `<div class="card sambung" style="margin-top:14px"><div class="row"><b>Sambung bacaan</b><span class="spacer"></span>${hlm(s.hlm)}</div>
        <div class="small muted">${esc(x ? x.tajuk : s.u)}</div><p style="margin:6px 0">“${esc(s.teks)}”</p>
        <a class="btn primary" href="#/u/${esc(s.u)}/huraian/${esc('p:' + s.id)}">Sambung dari sini</a></div>`;
    }
    if (babList.length) {
      h += `<div class="card" style="margin-top:14px"><div class="row"><b>Bab bertanda</b><span class="spacer"></span><a href="#/tanda">Lihat semua tanda buku</a></div>
        <div class="grid" style="margin-top:8px">${babList.slice(0, 4).map(u => { const x = S.index.unit.find(y => y.id === u); return `<div class="unit-wrap" data-fasa="${esc(x.fasa)}"><a class="card unit-card" href="#/u/${esc(u)}/huraian"><span class="num">${esc(u.toUpperCase())} · hlm. ${esc(x.hlm)}</span><h3>${esc(x.tajuk)}</h3></a>${T.butangBab(u, 'pita-kad')}</div>`; }).join('')}</div></div>`;
    }
    return h;
  };

  document.addEventListener('DOMContentLoaded', T.segarLencana);
  window.addEventListener('load', T.segarLencana);
})();
