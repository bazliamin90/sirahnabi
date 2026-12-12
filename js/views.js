/* views.js: semua halaman aplikasi */
(function () {
  'use strict';
  const S = window.SIRAH;
  const esc = S.esc, hlm = S.hlm;
  const V = (S.views = {});
  V.tanda = (el, t) => S.tanda.halaman(el, t);

  function setFasa(id) { document.body.setAttribute('data-fasa', id || 'F1'); }
  function fasaCtx(id) { return `data-fasa="${esc(id)}"`; }

  /* ================= LAMAN UTAMA ================= */
  V.utama = function (el) {
    setFasa('F1');
    const ada = S.unitTersedia();
    const jumlah = S.index.unit.length;
    const dibaca = S.index.unit.filter(u => S.sudahBaca(u.id)).length;
    const peristiwa = S.semuaPeristiwa().filter(e => e.utama);
    let tl = '';
    S.index.fasa.forEach(f => {
      const ev = peristiwa.filter(e => e.fasa === f.id).sort((a, b) => (a.susun - b.susun) || (a.urutUnit - b.urutUnit) || (a.urutDalam - b.urutDalam));
      const unitFasa = S.index.unit.filter(u => u.fasa === f.id);
      const belum = unitFasa.filter(u => !S.units[u.id]);
      tl += `<section class="tl-phase" ${fasaCtx(f.id)}>
        <h3>${S.art.ikonFasa(f.id)}<span>${esc(f.nama)}</span></h3>
        <div class="small muted">${esc(f.ringkas)} · hlm. ${esc(f.hlm)}</div>
        <div class="timeline">
          ${ev.map(e => `<div class="tl-item utama"><a href="#/u/${e.unit}/${S.huraian[e.unit] ? 'huraian/m' + e.urutDalam : 'masa'}">
             <div class="tarikh">${esc(e.tarikh)}</div><div class="tl-title">${esc(e.peristiwa)}</div></a>
             <div class="small muted">${hlm(e.hlm)}</div></div>`).join('')}
          ${belum.length ? `<div class="tl-item tl-akan"><div class="tarikh">Akan datang</div><div>${belum.slice(0, 6).map(u => esc(u.tajuk)).join(' · ')}${belum.length > 6 ? ' …' : ''}</div><div class="small">Kelompok ${esc([...new Set(belum.map(u => u.kelompok))].join(', '))}</div></div>` : ''}
        </div></section>`;
    });
    el.innerHTML = `
      <div class="hero"><div class="hero-text">
        <div class="arab-besar" lang="ar" dir="rtl">الرحيق المختوم</div>
        <h1>Sirah Nabawiyah</h1>
        <p>Ulang kaji perjalanan hidup Rasulullah s.a.w. berdasarkan kitab <i>Ar-Raheeq Al-Makhtum (The Sealed Nectar)</i> karya Syeikh Safiur-Rahman al-Mubarakpuri.</p>
        <div class="kemajuan"><span>Kemajuan</span><span class="bar"><i style="width:${Math.round(dibaca / jumlah * 100)}%"></i></span><span>${dibaca}/${jumlah} bab</span></div>
      </div>${S.art.gurun()}</div>
      <div class="card" style="margin-top:14px">
        <div class="row"><b>Kemajuan bacaan anda</b><span class="spacer"></span><span class="small muted">${dibaca} / ${jumlah} bab ditanda sudah baca · ${ada.length} bab tersedia</span></div>
        <div class="row" style="margin-top:10px">
          <a class="btn primary" href="#/bab">Senarai bab</a><a class="btn" href="#/tanda">Tanda Buku</a><a class="btn" href="#/peta">Peta Besar</a><a class="btn" href="#/kuiz">Kuiz gabungan</a>
        </div>
      </div>
      ${S.tanda.kadUtama()}
      <h2>Garis Masa Sirah</h2>
      <p class="muted small">Peristiwa utama mengikut fasa. Klik satu peristiwa untuk membaca huraiannya dalam bab berkaitan. Garis masa ini akan bertambah apabila setiap kelompok bab ditambah.</p>
      ${tl}`;
  };

  /* ================= SENARAI BAB ================= */
  V.bab = function (el) {
    setFasa('F1');
    el.innerHTML = `<h1>Senarai Bab</h1><p class="muted">Bab disusun mengikut buku. Bab bertanda kelabu belum ditambah ke dalam aplikasi.</p>` +
      S.index.fasa.map(f => {
        const us = S.index.unit.filter(u => u.fasa === f.id);
        return `<section ${fasaCtx(f.id)}><h2 class="row">${S.art.ikonFasa(f.id).replace('class="ic"', 'class="ic" width="34" height="34"')} ${esc(f.nama)}</h2>
          <div class="grid">${us.map(u => {
            const ada = !!S.units[u.id];
            return `<div class="unit-wrap" ${fasaCtx(f.id)}>${ada ? S.tanda.butangBab(u.id, 'pita-kad') : ''}<a class="card unit-card ${ada ? '' : 'kunci'}" href="#/u/${u.id}" ${fasaCtx(f.id)}>
              <span class="num">${u.id.toUpperCase()} · hlm. ${esc(u.hlm)} · Kelompok ${esc(u.kelompok)}</span>
              <h3>${esc(u.tajuk)}</h3>
              <span class="small">${ada ? (S.sudahBaca(u.id) ? '<span class="tick">✓ Sudah baca</span>' : '<span class="muted">Belum dibaca</span>') : '<span class="muted">Akan datang</span>'}</span></a></div>`;
          }).join('')}</div></section>`;
      }).join('');
  };

  /* ================= HALAMAN UNIT ================= */
  const TAB = [
    ['huraian', 'Huraian Penuh'], ['ringkasan', 'Ringkasan'], ['isi', 'Isi Penting'], ['masa', 'Garis Masa'], ['minda', 'Peta Minda'],
    ['lokasi', 'Lokasi'], ['tokoh', 'Tokoh'], ['rujukan', 'Ayat & Hadis'], ['pengajaran', 'Pengajaran'],
    ['perang', 'Kad Peperangan'], ['kuiz', 'Kuiz'], ['kad', 'Kad Imbas'], ['semak', 'Catatan Semakan']
  ];

  V.unit = function (el, id, tab, sasaran) {
    const u = S.units[id];
    if (!u) {
      const info = S.unitInfo(id);
      el.innerHTML = `<div class="card"><h1>${info ? esc(info.tajuk) : 'Bab tidak dijumpai'}</h1><p class="muted">${info ? `Bab ini (hlm. ${esc(info.hlm)}) akan ditambah dalam Kelompok ${esc(info.kelompok)}.` : ''}</p><a class="btn" href="#/bab">← Senarai bab</a></div>`;
      return;
    }
    setFasa(u.fasa);
    const f = S.fasa(u.fasa);
    const tabs = TAB.filter(([k]) => k !== 'perang' || (u.peperangan && u.peperangan.length)).filter(([k]) => k !== 'semak' || (u.nota && u.nota.length)).filter(([k]) => k !== 'huraian' || S.huraian[u.id]);
    tab = tabs.find(t => t[0] === tab) ? tab : tabs[0][0];
    const idx = S.index.unit.findIndex(x => x.id === id);
    const sebelum = S.index.unit.slice(0, idx).reverse().find(x => S.units[x.id]);
    const selepas = S.index.unit.slice(idx + 1).find(x => S.units[x.id]);
    const baca = S.sudahBaca(id);
    el.innerHTML = `
      <div class="unit-head">
        <div class="crumbs">${esc(f.nama)} · ${esc(u.bab)} · ${id.toUpperCase()}</div>
        <h1>${esc(u.tajuk)}</h1>
        <div class="row"><span class="pill">Halaman ${esc(u.hlm[0])}–${esc(u.hlm[1])}</span><span class="spacer"></span>
          ${S.tanda.butangBab(id, 'pita-kepala')}<button class="btn ${baca ? 'done' : 'primary'}" id="btnBaca">${baca ? '✓ Sudah baca' : 'Tandakan sudah baca'}</button></div>
        <div class="deco">${S.art.ikonFasa(u.fasa).replace('class="ic"', 'class="ic" width="150" height="150"')}</div>
      </div>
      <div class="tabs" role="tablist">${tabs.map(([k, n]) => `<button role="tab" data-tab="${k}" aria-selected="${k === tab}">${n}</button>`).join('')}</div>
      <div id="panel" class="panel"></div>
      <div class="unit-nav">
        ${sebelum ? `<a class="btn" href="#/u/${sebelum.id}">← ${esc(sebelum.tajuk)}</a>` : '<span></span>'}
        ${selepas ? `<a class="btn" href="#/u/${selepas.id}">${esc(selepas.tajuk)} →</a>` : ''}
      </div>`;
    el.querySelector('#btnBaca').onclick = () => { S.tandaBaca(id, !S.sudahBaca(id)); V.unit(el, id, tab); };
    el.querySelectorAll('.tabs button').forEach(b => b.onclick = () => { history.replaceState(null, '', `#/u/${id}/${b.dataset.tab}`); V.unit(el, id, b.dataset.tab); });
    const aktif = el.querySelector('.tabs button[aria-selected="true"]');
    if (aktif && aktif.scrollIntoView) aktif.scrollIntoView({ block: 'nearest', inline: 'center' });
    renderPanel(el.querySelector('#panel'), u, tab, sasaran);
  };

  function renderPanel(p, u, tab, sasaran) {
    S.buangPeta();
    switch (tab) {
      case 'ringkasan':
        p.innerHTML = `<div class="card ringkasan"><h2 style="margin-top:0">Ringkasan</h2>${u.ringkasan.map(r => `<p>${esc(r.teks)} ${hlm(r.hlm)}</p>`).join('')}</div>`;
        break;
      case 'huraian': {
        const h = S.huraian[u.id];
        p.innerHTML = `<div class="card huraian"><h2 style="margin-top:0">Huraian Penuh</h2>
          <p class="small muted">Penceritaan semula isi bab ini dalam Bahasa Melayu, mengikut susunan buku. Ia bukan terjemahan perkataan demi perkataan; semak halaman yang dinyatakan untuk teks asal.</p>
          <nav class="huraian-toc">${h.map((b, i) => `<a href="#" data-i="${i}">${esc(b.tajuk)}</a>`).join('')}</nav>
          ${h.map((b, i) => `<section id="hr-${i}"><h3>${esc(b.tajuk)} <span class="hlm">hlm. ${esc(b.hlm)}</span></h3>${b.perenggan.map((x, j) => `<p data-pid="${esc(S.tanda.pid(u.id, x.teks))}" data-i="${i}" data-j="${j}" data-hlm="${esc(x.hlm)}"><span class="teks-p">${esc(x.teks)}</span> ${hlm(x.hlm)}${S.tanda.butangPara(u.id, i, j, x.teks, x.hlm)}</p>`).join('')}</section>`).join('')}</div>`;
        S.tanda.jejak(u.id, p);
        p.querySelectorAll('.huraian-toc a').forEach(a => a.onclick = e => { e.preventDefault(); p.querySelector('#hr-' + a.dataset.i).scrollIntoView({ behavior: 'smooth', block: 'start' }); });
        if (sasaran && /^p:/.test(sasaran)) {
          const ps = p.querySelectorAll('p[data-pid]'); let sas = null;
          ps.forEach(q => { if (q.dataset.pid === sasaran.slice(2)) sas = q; });
          if (sas) { sas.classList.add('sorot'); setTimeout(() => sas.scrollIntoView({ block: 'center' }), 60); }
        } else if (sasaran) {
          /* Dari garis masa laman utama: lompat ke perenggan yang paling sepadan dengan peristiwa itu */
          const julat = t => { const m = String(t).match(/\d+/g) || []; return [+m[0], +(m[m.length - 1] || m[0])]; };
          const ev = /^m\d+$/.test(sasaran) ? (u.garisMasa || [])[+sasaran.slice(1)] : null;
          const [h1, h2] = ev ? julat(ev.hlm) : [parseInt(sasaran, 10), parseInt(sasaran, 10)];
          const akar = k => k.replace(/^(meng|mem|men|me|peng|pem|pen|pe|ber|ter|di|ke)/, '').replace(/(kan|an|nya)$/, '');
          const kata = ev ? S.normal(ev.peristiwa).split(/[^a-z0-9]+/).filter(k => k.length > 3).map(k => akar(k).length >= 4 ? akar(k) : k) : [];
          let sas = null, terbaik = -1;
          h.forEach((b, i) => b.perenggan.forEach((x, j) => {
            const [a1, a2] = julat(x.hlm);
            if (a2 < h1 || a1 > h2) return;
            const teks = S.normal(x.teks);
            const skor = kata.filter(k => teks.includes(k)).length + (a1 === h1 ? 0.5 : 0);
            if (skor > terbaik) { terbaik = skor; sas = p.querySelector('#hr-' + i).querySelectorAll('p')[j]; }
          }));
          if (!sas) sas = p.querySelector('.huraian section p');
          if (sas) { sas.classList.add('sorot'); setTimeout(() => sas.scrollIntoView({ block: 'center' }), 60); }
        }
        break;
      }
      case 'isi':
        p.innerHTML = `<div class="card"><h2 style="margin-top:0">Isi Penting</h2>${(u.isiPenting || []).map(g => `
          <h3>${esc(g.tajuk)}</h3><ul class="points">${g.isi.map(i => `<li>${esc(i.teks)} ${hlm(i.hlm)}</li>`).join('')}</ul>`).join('')}</div>`;
        break;
      case 'minda':
        p.innerHTML = `<div class="mindmap-wrap">${S.mindmap(u.petaMinda, window.innerWidth)}</div><p class="small muted">Peta minda meringkaskan bab ini. Rujuk Isi Penting untuk nombor halaman.</p>`;
        break;
      case 'masa':
        p.innerHTML = `<div class="card"><h2 style="margin-top:0">Garis Masa</h2><p class="small muted">Tarikh ditulis seperti dalam buku.</p><div class="timeline">${(u.garisMasa || []).map(e => `
          <div class="tl-item ${e.utama ? 'utama' : ''}"><div class="tarikh">${esc(e.tarikh)}</div><div class="tl-title">${esc(e.peristiwa)}</div>
          ${e.catatan ? `<div class="small">${esc(e.catatan)}</div>` : ''}<div class="small">${hlm(e.hlm)}</div></div>`).join('')}</div></div>`;
        break;
      case 'lokasi': {
        p.innerHTML = `<div class="mapbox" id="petaUnit"></div>
          <div class="tambahan" style="margin-top:8px"><b>Maklumat tambahan:</b> kedudukan pada peta ialah anggaran lokasi moden dan bukan daripada buku. Peranan setiap tempat diambil daripada buku.</div>
          <div class="card lokasi-list"><ul class="points">${u.lokasi.map(l => `<li><b>${esc(l.nama)}</b>: ${esc(l.peranan)} ${hlm(l.hlm)}</li>`).join('')}</ul></div>`;
        const lok = u.lokasi.map(l => Object.assign({}, l, { entri: [{ unit: u.id, tajuk: u.tajuk, fasa: u.fasa, peranan: l.peranan, hlm: l.hlm }] }));
        S.lukisPeta(p.querySelector('#petaUnit'), lok, (u.laluan || []).map(r => Object.assign({ fasa: u.fasa }, r)), { fasa: u.fasa });
        break;
      }
      case 'tokoh':
        p.innerHTML = `<h2>Tokoh Penting</h2><div class="tokoh-list">${u.tokoh.map(t => `
          <div class="card tokoh-card"><div class="badge">${esc((t.nama.replace(/^(Bani|al-|Nabi)\s*/i, '')[0] || '?'))}</div>
          <div><b>${esc(t.nama)}</b><div class="small muted">${esc(t.jenis || '')}</div><div>${esc(t.peranan)} ${hlm(t.hlm)}</div></div></div>`).join('')}</div>`;
        break;
      case 'rujukan':
        p.innerHTML = `<div class="card"><h2 style="margin-top:0">Ayat Al-Quran &amp; Hadis Berkaitan</h2>
          <p class="small muted">Rujukan disalin seperti dalam buku. Teks ayat tidak dipaparkan; sila rujuk mushaf.</p>
          <ul class="ref-list">${u.rujukan.map(r => `<li><div class="jenis">${r.jenis === 'ayat' ? 'Al-Quran' : r.jenis === 'hadis' ? 'Hadis' : 'Sumber'}</div><b>${esc(r.ref)}</b>: ${esc(r.konteks)} ${hlm(r.hlm)}</li>`).join('')}</ul></div>`;
        break;
      case 'pengajaran':
        p.innerHTML = `<div class="card"><h2 style="margin-top:0">Pengajaran &amp; Iktibar</h2><ul class="points">${u.pengajaran.map(x => `<li>${esc(x.teks)} ${hlm(x.hlm)}</li>`).join('')}</ul></div>`;
        break;
      case 'perang':
        p.innerHTML = u.peperangan.map(kadPerang).join('');
        break;
      case 'kuiz':
        S.kuiz(p, u.kuiz.map(q => Object.assign({ unit: u.id }, q)), { kunci: 'kuiz-' + u.id, tajuk: 'Kuiz: ' + u.tajuk });
        break;
      case 'kad':
        kadImbas(p, u.kad);
        break;
      case 'semak':
        p.innerHTML = `<div class="card nota-semak"><h2 style="margin-top:0">Catatan Semakan</h2><p class="small">Perkara di bawah dicatat semasa membaca imbasan buku supaya anda boleh menyemaknya sendiri.</p><ul>${u.nota.map(n => `<li>${esc(n.teks)} ${hlm(n.hlm)}</li>`).join('')}</ul></div>`;
        break;
    }
  }

  function kadPerang(b) {
    const baris = [['Tarikh', b.tarikh], ['Tempat', b.tempat], ['Sebab', b.sebab], ['Tentera Islam', b.tenteraIslam], ['Tentera musuh', b.tenteraMusuh],
      ['Panglima', b.panglima], ['Keputusan', b.keputusan], ['Korban', b.korban], ['Kesan', b.kesan]].filter(r => r[1]);
    return `<div class="card battle" style="margin-bottom:14px"><h2 style="margin-top:0">${esc(b.nama)}</h2>
      <dl>${baris.map(([k, v]) => `<dt>${k}</dt><dd>${esc(v.teks || v)} ${hlm(v.hlm)}</dd>`).join('')}</dl>
      ${b.jalan ? `<h3>Jalan peristiwa</h3><ol>${b.jalan.map(j => `<li>${esc(j.teks)} ${hlm(j.hlm)}</li>`).join('')}</ol>` : ''}
      ${b.rajah ? `<div class="battle-map">${S.rajahPerang(b.rajah)}</div>` : ''}</div>`;
  }

  function kadImbas(p, kad) {
    let i = 0, urutan = kad.slice();
    function lukis() {
      const k = urutan[i];
      p.innerHTML = `<div class="flash-wrap">
        <div class="small muted">Kad ${i + 1} / ${urutan.length}: ketik kad untuk melihat jawapan</div>
        <div class="flash" id="flash" tabindex="0" role="button" aria-label="Terbalikkan kad"><div class="flash-inner">
          <div class="flash-face depan">${esc(k.d)}<span class="hint">Ketik untuk terbalik</span></div>
          <div class="flash-face belakang"><div>${esc(k.b)}</div><div style="margin-top:8px">${hlm(k.hlm)}</div></div>
        </div></div>
        <div class="row"><button class="btn" id="kPrev">← Sebelum</button><button class="btn" id="kAcak">Kocok</button><button class="btn primary" id="kNext">Seterusnya →</button></div></div>`;
      const fl = p.querySelector('#flash');
      fl.onclick = () => fl.classList.toggle('flip');
      fl.onkeydown = e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); fl.classList.toggle('flip'); } };
      p.querySelector('#kPrev').onclick = () => { i = (i - 1 + urutan.length) % urutan.length; lukis(); };
      p.querySelector('#kNext').onclick = () => { i = (i + 1) % urutan.length; lukis(); };
      p.querySelector('#kAcak').onclick = () => { urutan = S.acak(kad); i = 0; lukis(); };
    }
    lukis();
  }

  /* Komponen kuiz (digunakan oleh bab dan kuiz gabungan) */
  S.kuiz = function (p, soalan, opt) {
    opt = opt || {};
    const qs = soalan.map(q => {
      const susunan = S.acak(q.p.map((t, i) => ({ t, i })));
      return Object.assign({}, q, { susunan });
    });
    let dijawab = 0, betul = 0;
    const terbaik = S.store.get('skor', {})[opt.kunci];
    p.innerHTML = `<div class="card"><h2 style="margin-top:0">${esc(opt.tajuk || 'Kuiz')}</h2>
      <p class="small muted">${qs.length} soalan. Pilih satu jawapan bagi setiap soalan.${terbaik != null ? ` Skor terbaik anda: ${terbaik}/${qs.length}.` : ''}</p>
      ${qs.map((q, n) => `<div class="quiz-q" data-n="${n}"><b>${n + 1}. ${esc(q.s)}</b>${q.unitTajuk ? `<div class="small muted">${esc(q.unitTajuk)}</div>` : ''}
        <div class="opts">${q.susunan.map(o => `<button class="opt" data-i="${o.i}">${esc(o.t)}</button>`).join('')}</div><div class="ulasan" hidden></div></div>`).join('')}
      <div class="skor" id="skor" aria-live="polite"></div>
      <div class="row" style="margin-top:8px"><button class="btn" id="ulang">Ulang kuiz</button></div></div>`;
    p.querySelectorAll('.quiz-q').forEach(box => {
      const q = qs[+box.dataset.n];
      box.querySelectorAll('button.opt').forEach(b => b.onclick = () => {
        if (box.dataset.siap) return;
        box.dataset.siap = '1'; dijawab++;
        const pilih = +b.dataset.i;
        box.querySelectorAll('button.opt').forEach(x => { if (+x.dataset.i === q.j) x.classList.add('betul'); });
        if (pilih === q.j) betul++; else b.classList.add('salah');
        const ul = box.querySelector('.ulasan');
        ul.hidden = false;
        ul.innerHTML = `${pilih === q.j ? '✓ Betul.' : '✗ Kurang tepat.'} ${esc(q.ulasan || '')} ${hlm(q.hlm)}`;
        const sk = p.querySelector('#skor');
        sk.textContent = `Skor: ${betul} / ${qs.length}` + (dijawab === qs.length ? ' (selesai)' : '');
        if (dijawab === qs.length && opt.kunci) {
          const sko = S.store.get('skor', {});
          sko[opt.kunci] = Math.max(sko[opt.kunci] || 0, betul); S.store.set('skor', sko);
        }
      });
    });
    p.querySelector('#ulang').onclick = () => S.kuiz(p, soalan, opt);
  };

  /* ================= PETA BESAR ================= */
  V.peta = function (el) {
    setFasa('F1');
    const lok = S.semuaLokasi();
    el.innerHTML = `<h1>Peta Besar</h1>
      <p class="muted">Semua lokasi yang disebut dalam bab yang sudah ditambah. Warna penanda mengikut fasa sirah. Gunakan butang lapisan (kanan atas) untuk menapis mengikut fasa.</p>
      <div class="mapbox besar" id="petaBesar"></div>
      <div class="tambahan" style="margin-top:8px"><b>Maklumat tambahan:</b> kedudukan penanda dan garisan laluan ialah anggaran geografi moden, bukan daripada buku. Garisan putus-putus = laluan anggaran.</div>
      <h2>Senarai lokasi (${lok.length})</h2>
      <div class="card"><ul class="points">${lok.sort((a, b) => a.nama.localeCompare(b.nama)).map(l => `<li><b>${esc(l.nama)}</b>${l.entri.map(e => `<br><span class="small">${esc(e.peranan)} ${hlm(e.hlm)} <a href="#/u/${e.unit}/lokasi">${esc(e.tajuk)}</a></span>`).join('')}</li>`).join('')}</ul></div>`;
    S.lukisPeta(el.querySelector('#petaBesar'), lok, S.semuaLaluan(), { kawalanFasa: true, pautan: true });
  };

  /* ================= JADUAL GHAZWAH ================= */
  V.ghazwah = function (el) {
    setFasa('F5');
    const semua = S.semuaPeperangan();
    el.innerHTML = `<h1>Jadual Ghazwah &amp; Sariyyah</h1>
      <p class="muted">Senarai peperangan dan ekspedisi seperti yang dihuraikan dalam buku. Jadual ini bertambah apabila bab Zaman Madinah ditambah.</p>
      <div class="filters"><input type="search" id="fCari" placeholder="Tapis nama atau tempat…">
        <select id="fJenis"><option value="">Semua jenis</option><option value="ghazwah">Ghazwah</option><option value="sariyyah">Sariyyah</option></select>
        <select id="fKeputusan"><option value="">Semua keputusan</option></select></div>
      <div class="table-wrap"><table><thead><tr><th>Nama</th><th>Jenis</th><th>Tarikh</th><th>Tempat</th><th>Tentera Islam</th><th>Tentera musuh</th><th>Keputusan</th></tr></thead><tbody id="tb"></tbody></table></div>`;
    const kep = [...new Set(semua.map(b => b.keputusanRingkas).filter(Boolean))];
    el.querySelector('#fKeputusan').innerHTML += kep.map(k => `<option>${esc(k)}</option>`).join('');
    const tb = el.querySelector('#tb');
    function lukis() {
      const q = S.normal(el.querySelector('#fCari').value), j = el.querySelector('#fJenis').value, k = el.querySelector('#fKeputusan').value;
      const rows = semua.filter(b => (!q || S.normal(b.nama + ' ' + (b.tempat && (b.tempat.teks || b.tempat))).includes(q)) && (!j || b.jenis === j) && (!k || b.keputusanRingkas === k));
      const t = v => v ? esc(v.teks || v) : '–';
      tb.innerHTML = rows.length ? rows.map(b => `<tr><td><a href="#/u/${b.unit}/perang">${esc(b.nama)}</a></td><td>${esc(b.jenis || '')}</td><td>${t(b.tarikh)}</td><td>${t(b.tempat)}</td><td>${t(b.tenteraIslam)}</td><td>${t(b.tenteraMusuh)}</td><td>${t(b.keputusanRingkas)}</td></tr>`).join('')
        : `<tr><td colspan="7" class="kosong">${semua.length ? 'Tiada padanan.' : 'Belum ada peperangan dalam bab yang sudah ditambah. Ghazwah pertama akan muncul dalam Kelompok 5 (Zaman Madinah).'}</td></tr>`;
    }
    el.querySelectorAll('.filters input, .filters select').forEach(x => x.oninput = lukis);
    lukis();
  };

  /* ================= DIREKTORI TOKOH ================= */
  V.tokoh = function (el) {
    setFasa('F1');
    const semua = S.semuaTokoh();
    const jenis = [...new Set(semua.map(t => t.jenis).filter(Boolean))].sort();
    el.innerHTML = `<h1>Direktori Tokoh</h1><p class="muted">${semua.length} tokoh, kabilah dan raja daripada bab yang sudah ditambah.</p>
      <div class="filters"><input type="search" id="tCari" placeholder="Cari nama…" style="flex:1;min-width:200px">
      <select id="tJenis"><option value="">Semua kategori</option>${jenis.map(j => `<option>${esc(j)}</option>`).join('')}</select></div>
      <div id="tList" class="tokoh-list"></div>`;
    const list = el.querySelector('#tList');
    function lukis() {
      const q = S.normal(el.querySelector('#tCari').value), j = el.querySelector('#tJenis').value;
      const rows = semua.filter(t => (!q || S.normal(t.nama).includes(q)) && (!j || t.jenis === j));
      list.innerHTML = rows.map(t => `<div class="card"><b>${esc(t.nama)}</b> <span class="small muted">${esc(t.jenis || '')}</span>
        ${t.entri.map(e => `<div class="small" style="margin-top:4px">${esc(e.peranan)} ${hlm(e.hlm)}<br><a href="#/u/${e.unit}/tokoh">${esc(e.tajuk)}</a></div>`).join('')}</div>`).join('') || '<div class="kosong">Tiada padanan.</div>';
    }
    el.querySelectorAll('.filters input, .filters select').forEach(x => x.oninput = lukis);
    lukis();
  };

  /* ================= SALASILAH ================= */
  V.salasilah = function (el) {
    setFasa('F1');
    const nod = S.semuaSalasilah();
    const anak = {};
    Object.values(nod).forEach(n => { if (n.induk) (anak[n.induk] = anak[n.induk] || []).push(n); });
    Object.values(anak).forEach(a => a.sort((x, y) => (x.urut || 0) - (y.urut || 0)));
    const akar = Object.values(nod).filter(n => !n.induk || !nod[n.induk]).sort((x, y) => (x.urut || 0) - (y.urut || 0));
    const label = n => `<span class="node ${n.nabi ? 'nabi' : ''}">${esc(n.nama)}${n.catatan ? ` <small>${esc(n.catatan)}</small>` : ''} ${n.hlm ? `<small>(hlm. ${esc(n.hlm)})</small>` : ''}</span>`;
    function cabang(n) {
      const c = anak[n.id] || [];
      const bukanRantai = c.filter(x => !x.rantai);
      return `<li>${label(n)}${bukanRantai.length ? `<ul>${bukanRantai.map(cabang).join('')}</ul>` : ''}</li>`;
    }
    function rantai(n) {
      let html = '';
      let cur = n;
      while (cur) {
        const c = anak[cur.id] || [];
        const sisi = c.filter(x => !x.rantai);
        html += `<div>${label(cur)}${sisi.length ? `<details class="lipat"><summary>${esc(cur.labelAnak || (c.some(x => x.rantai) ? 'Anak-anak lain' : 'Anak-anak'))} (${sisi.length})</summary><ul class="tree">${sisi.map(cabang).join('')}</ul></details>` : ''}</div>`;
        cur = c.find(x => x.rantai);
        if (cur) html += '<div class="link"></div>';
      }
      return `<div class="chain">${html}</div>`;
    }
    const nota = S.unitTersedia().filter(u => u.salasilahNota).map(u => u.salasilahNota.map(x => `<details class="lipat card"><summary>${esc(x.tajuk)}</summary><p>${esc(x.teks)} ${hlm(x.hlm)}</p></details>`).join('')).join('');
    el.innerHTML = `<h1>Salasilah Rasulullah s.a.w.</h1>
      <p class="muted">Nasab dan keluarga seperti yang diberikan dalam buku. Rantai menegak ialah garis keturunan dari Adnan hingga Rasulullah s.a.w.; tekan "Anak-anak lain" untuk melihat adik-beradik dan keluarga. Isteri dan anak-anak baginda akan ditambah dalam bab-bab kemudian.</p>
      <div class="card">${akar.length ? akar.map(rantai).join('<hr>') : '<div class="kosong">Belum ada data.</div>'}</div>${nota}`;
  };

  /* ================= GLOSARI ================= */
  V.glosari = function (el) {
    setFasa('F1');
    const g = S.semuaGlosari();
    el.innerHTML = `<h1>Glosari</h1><p class="muted">${g.length} istilah daripada bab yang sudah ditambah.</p>
      <div class="filters"><input type="search" id="gCari" placeholder="Cari istilah…" style="flex:1"></div><dl id="gList" class="card"></dl>`;
    const list = el.querySelector('#gList');
    function lukis() {
      const q = S.normal(el.querySelector('#gCari').value);
      list.innerHTML = g.filter(x => !q || S.normal(x.istilah + ' ' + x.maksud).includes(q)).map(x => `<div class="gl-item"><dt>${esc(x.istilah)}</dt><dd>${esc(x.maksud)} ${x.unit.map(u => `${hlm(u.hlm)} <a class="small" href="#/u/${u.id}">${esc(u.tajuk)}</a>`).join(' ')}${x.tambahan ? ' <span class="small" style="color:var(--warn)">(Maklumat tambahan)</span>' : ''}</dd></div>`).join('') || '<div class="kosong">Tiada padanan.</div>';
    }
    el.querySelector('#gCari').oninput = lukis; lukis();
  };

  /* ================= KUIZ GABUNGAN ================= */
  V.kuizGabungan = function (el) {
    setFasa('F1');
    const us = S.unitTersedia();
    el.innerHTML = `<h1>Kuiz Gabungan</h1><p class="muted">Pilih bab, kemudian mulakan kuiz rawak.</p>
      <div class="card"><div class="row"><button class="btn" id="semua">Pilih semua</button><button class="btn" id="tiada">Kosongkan</button></div>
      <div style="margin:10px 0;display:grid;gap:6px">${us.map(u => `<label><input type="checkbox" value="${u.id}" checked> ${u.id.toUpperCase()}: ${esc(u.tajuk)} <span class="small muted">(${u.kuiz.length} soalan)</span></label>`).join('')}</div>
      <div class="row"><label>Bilangan soalan <select id="bil"><option>10</option><option selected>20</option><option value="0">Semua</option></select></label>
      <button class="btn primary" id="mula">Mulakan kuiz</button></div></div><div id="ruangKuiz" style="margin-top:14px"></div>`;
    const cb = () => [...el.querySelectorAll('input[type=checkbox]')];
    el.querySelector('#semua').onclick = () => cb().forEach(c => c.checked = true);
    el.querySelector('#tiada').onclick = () => cb().forEach(c => c.checked = false);
    el.querySelector('#mula').onclick = () => {
      const pilih = cb().filter(c => c.checked).map(c => c.value);
      let pool = [];
      pilih.forEach(id => S.units[id].kuiz.forEach(q => pool.push(Object.assign({ unit: id, unitTajuk: S.units[id].tajuk }, q))));
      const n = +el.querySelector('#bil').value;
      pool = S.acak(pool); if (n) pool = pool.slice(0, n);
      const r = el.querySelector('#ruangKuiz');
      if (!pool.length) { r.innerHTML = '<div class="kosong">Sila pilih sekurang-kurangnya satu bab.</div>'; return; }
      S.kuiz(r, pool, { tajuk: `Kuiz gabungan (${pool.length} soalan)` });
      r.scrollIntoView({ behavior: 'smooth' });
    };
  };

  /* ================= CARIAN ================= */
  V.cari = function (el, q) {
    setFasa('F1');
    const nq = S.normal(q);
    const hasil = [];
    if (nq.length >= 2) {
      S.unitTersedia().forEach(u => {
        const tempat = [];
        const uji = (teks, label, tab, h) => { if (S.normal(teks).includes(nq)) tempat.push({ teks, label, tab, h }); };
        uji(u.tajuk, 'Tajuk', 'ringkasan');
        u.ringkasan.forEach(r => uji(r.teks, 'Ringkasan', 'ringkasan', r.hlm));
        (u.isiPenting || []).forEach(g => g.isi.forEach(i => uji(i.teks, 'Isi Penting', 'isi', i.hlm)));
        (u.tokoh || []).forEach(t => uji(t.nama + ': ' + t.peranan, 'Tokoh', 'tokoh', t.hlm));
        (u.garisMasa || []).forEach(e => uji(e.tarikh + ': ' + e.peristiwa, 'Garis Masa', 'masa', e.hlm));
        (u.glosari || []).forEach(g => uji(g.istilah + ': ' + g.maksud, 'Glosari', 'ringkasan', g.hlm));
        (u.lokasi || []).forEach(l => uji(l.nama + ': ' + l.peranan, 'Lokasi', 'lokasi', l.hlm));
        if (tempat.length) hasil.push({ u, tempat });
      });
    }
    const tanda = t => { const s = esc(t); const i = S.normal(t).indexOf(nq); return i < 0 ? s : esc(t.slice(0, i)) + '<mark>' + esc(t.slice(i, i + q.length)) + '</mark>' + esc(t.slice(i + q.length)); };
    el.innerHTML = `<h1>Carian</h1><form id="cariLagi" class="filters"><input type="search" id="q2" value="${esc(q)}" style="flex:1" placeholder="Taip sekurang-kurangnya 2 huruf"><button class="btn primary">Cari</button></form>
      <p class="muted">${nq.length < 2 ? 'Taip sekurang-kurangnya 2 huruf.' : `${hasil.reduce((s, h) => s + h.tempat.length, 0)} padanan dalam ${hasil.length} bab.`}</p>
      ${hasil.map(h => `<div class="card hasil" style="margin-bottom:10px" ${fasaCtx(h.u.fasa)}><a href="#/u/${h.u.id}">${esc(h.u.tajuk)}</a>
        <ul class="points">${h.tempat.slice(0, 8).map(t => `<li><span class="sub">${t.label}</span><a style="font-weight:400;color:inherit;text-decoration:none" href="#/u/${h.u.id}/${t.tab}">${tanda(t.teks)}</a> ${hlm(t.h)}</li>`).join('')}</ul>
        ${h.tempat.length > 8 ? `<div class="small muted">+${h.tempat.length - 8} lagi</div>` : ''}</div>`).join('')}`;
    el.querySelector('#cariLagi').onsubmit = e => { e.preventDefault(); location.hash = '#/cari/' + encodeURIComponent(el.querySelector('#q2').value); };
  };

  /* ================= TENTANG ================= */
  V.tentang = function (el) {
    setFasa('F1');
    el.innerHTML = `<h1>Tentang aplikasi ini</h1>
      <div class="card"><h3 style="margin-top:0">Sumber</h3>
      <p><i>Ar-Raheeq Al-Makhtum (The Sealed Nectar)</i>, Safiur-Rahman al-Mubarakpuri. Edisi Inggeris, Dar-us-Salam Publications, 1996. Isi buku bernombor halaman 15–496. Buku ini memenangi tempat pertama dalam peraduan penulisan sirah anjuran Rabitah Alam Islami (Publisher's Note).</p>
      <h3>Disusun oleh</h3><p><b>Bazli Aminuddin</b>: pemilihan buku, susunan dan penyemakan bahan ulang kaji ini. Aplikasi dan huraian dalam Bahasa Melayu dibina dengan bantuan Claude (Anthropic).</p>
      <h3>Cara menyemak</h3>
      <ul><li>Setiap isi penting diberi <b>nombor halaman bercetak</b> buku (contoh ${hlm('57')}), bukan nombor halaman PDF.</li>
      <li>Tarikh, bilangan dan perbezaan pendapat ditulis seperti dalam buku. Jika penulis memilih satu pendapat, ia dinyatakan.</li>
      <li>Rujukan ayat Al-Quran dan hadis disalin seperti dalam buku. Teks Arab tidak dipaparkan.</li>
      <li>Apa-apa yang bukan daripada buku (contohnya kedudukan pada peta) dilabel <b>Maklumat tambahan</b>.</li>
      <li>Tab <b>Catatan Semakan</b> dalam setiap bab menyenaraikan perkara dalam cetakan buku yang wajar disemak.</li></ul>
      <h3>Adab visual</h3><p>Aplikasi ini tidak melukis Rasulullah s.a.w., para nabi, ahli keluarga baginda atau para sahabat dalam apa-apa bentuk. Rajah hanya menggunakan peta, landskap, objek dan penanda abstrak.</p>
      <h3>Kredit</h3><ul><li>Peta: © penyumbang OpenStreetMap, dipaparkan dengan Leaflet.</li><li>Fon: Amiri, Nunito, Pixelify Sans dan Press Start 2P (Google Fonts, lesen OFL).</li><li>Semua ilustrasi dan ikon ialah seni piksel SVG yang dilukis khas untuk aplikasi ini; tiada gambar manusia.</li></ul>
      <h3>Pasang pada peranti anda</h3>
      <p>Aplikasi ini boleh dipasang pada skrin utama telefon, tablet atau komputer dan dibaca tanpa talian. <button class="btn" type="button" data-pasang hidden>Pasang Aplikasi</button></p>
      <p class="small muted">Jika butang tiada, aplikasi mungkin sudah dipasang, atau pelayar anda tidak menyokongnya. Pada iPhone dan iPad, gunakan Safari: Kongsi › Tambah ke Skrin Utama.</p>
      <h3>Kunci potret</h3>
      <p><button class="btn" type="button" data-kunci aria-pressed="false" hidden><span class="label-kunci">Kunci potret: mati</span></button></p>
      <p class="small muted" data-kunci-info>Menetapkan skrin kekal dalam mod potret (menegak) semasa membaca. Pada pelayar yang belum dipasang, kunci ini memerlukan mod skrin penuh. Pilihan anda disimpan pada peranti ini.</p>
      <p class="small muted" data-petunjuk-ios hidden>Pelayar atau peranti anda (contohnya iPhone dan iPad) tidak membenarkan aplikasi mengunci orientasi. Gunakan <b>Kunci Orientasi Potret</b> (<i>Portrait Orientation Lock</i>) pada Pusat Kawalan peranti anda.</p>
      <h3>Kemajuan kandungan</h3>
      <ul>${S.index.kelompok.map(k => `<li>${k.siap ? '✅' : '⬜'} Kelompok ${esc(k.id)}: hlm. ${esc(k.hlm)}</li>`).join('')}</ul>
      <h3>Data anda</h3><p>Tanda "sudah baca" dan skor kuiz disimpan dalam pelayar anda sahaja. <button class="btn" id="reset">Padam data kemajuan</button></p></div>`;
    if (S.segarPwa) S.segarPwa();
    el.querySelector('#reset').onclick = () => { if (confirm('Padam semua tanda sudah baca dan skor kuiz?')) { S.store.set('baca', {}); S.store.set('skor', {}); V.tentang(el); } };
  };
})();
