/* diagrams.js: Peta Minda (SVG) dan rajah medan perang (penanda abstrak sahaja) */
(function () {
  'use strict';
  const S = window.SIRAH;
  const esc = s => S.esc(s);

  function wrap(text, max) {
    const words = String(text).split(/\s+/); const lines = []; let cur = '';
    words.forEach(w => {
      if ((cur + ' ' + w).trim().length > max && cur) { lines.push(cur); cur = w; }
      else cur = (cur + ' ' + w).trim();
    });
    if (cur) lines.push(cur);
    return lines;
  }

  /* data: {pusat:'...', cabang:[{tajuk:'...', butiran:['...']}]} */
  S.mindmap = function (data, lebarSkrin) {
    const sempit = (lebarSkrin || 1000) < 640;
    return sempit ? mmSempit(data) : mmLebar(data);
  };

  function blokCabang(c, maxChars) {
    const baris = [];
    c.butiran.forEach(b => wrap(b, maxChars).forEach((l, i) => baris.push({ t: l, mula: i === 0 })));
    return baris;
  }

  function mmLebar(d) {
    const W = 1040, BW = 330, LH = 17, PAD = 12, GAP = 16;
    const kiri = [], kanan = [];
    d.cabang.forEach((c, i) => (i % 2 === 0 ? kanan : kiri).push(c));
    const ukur = arr => arr.map(c => { const b = blokCabang(c, 44); return { c, b, h: PAD * 2 + 20 + b.length * LH }; });
    const K = ukur(kiri), N = ukur(kanan);
    const tinggiSisi = a => a.reduce((s, x) => s + x.h + GAP, -GAP);
    const H = Math.max(tinggiSisi(K), tinggiSisi(N), 260) + 40;
    const cx = W / 2, cy = H / 2;
    let out = `<svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:${W}px" role="img" aria-label="Peta minda: ${esc(d.pusat)}">`;
    const lukis = (arr, x0, sisi) => {
      let y = (H - tinggiSisi(arr)) / 2;
      arr.forEach(o => {
        const bx = x0, by = y, ex = sisi === 'kanan' ? bx : bx + BW, ey = by + o.h / 2;
        const sx = cx + (sisi === 'kanan' ? 90 : -90);
        out += `<path class="mm-link" d="M${sx} ${cy} C${(sx + ex) / 2} ${cy}, ${(sx + ex) / 2} ${ey}, ${ex} ${ey}"/>`;
        out += `<rect class="mm-branch" x="${bx}" y="${by}" width="${BW}" height="${o.h}"/>`;
        out += `<text class="mm-branch-title" x="${bx + PAD}" y="${by + PAD + 14}">${esc(o.c.tajuk)}</text>`;
        let ty = by + PAD + 20 + LH - 3;
        o.b.forEach(l => { out += `<text class="mm-item" x="${bx + PAD + (l.mula ? 0 : 10)}" y="${ty}">${l.mula ? '• ' : ''}${esc(l.t)}</text>`; ty += LH; });
        y += o.h + GAP;
      });
    };
    lukis(N, W - BW - 8, 'kanan');
    lukis(K, 8, 'kiri');
    const pl = wrap(d.pusat, 18);
    const ch = 30 + pl.length * 20;
    out += `<rect class="mm-centre" x="${cx - 95}" y="${cy - ch / 2}" width="190" height="${ch}"/>`;
    pl.forEach((l, i) => { out += `<text class="mm-centre-text" text-anchor="middle" x="${cx}" y="${cy - ch / 2 + 26 + i * 20}" font-size="16">${esc(l)}</text>`; });
    return out + '</svg>';
  }

  function mmSempit(d) {
    const W = 360, BW = 318, LH = 17, PAD = 10, GAP = 12, X = 32;
    const pl = wrap(d.pusat, 26);
    let y = 14; const ch = 22 + pl.length * 20;
    let body = `<rect class="mm-centre" x="20" y="${y}" width="${W - 40}" height="${ch}"/>`;
    pl.forEach((l, i) => { body += `<text class="mm-centre-text" text-anchor="middle" x="${W / 2}" y="${y + 24 + i * 20}" font-size="16">${esc(l)}</text>`; });
    y += ch + GAP;
    const spineTop = y - GAP;
    let lastMid = y;
    d.cabang.forEach(c => {
      const b = blokCabang(c, 40); const h = PAD * 2 + 20 + b.length * LH;
      body += `<path class="mm-link" d="M18 ${y + 18} H${X}"/>`;
      body += `<rect class="mm-branch" x="${X}" y="${y}" width="${BW}" height="${h}"/>`;
      body += `<text class="mm-branch-title" x="${X + PAD}" y="${y + PAD + 13}">${esc(c.tajuk)}</text>`;
      let ty = y + PAD + 20 + LH - 3;
      b.forEach(l => { body += `<text class="mm-item" x="${X + PAD + (l.mula ? 0 : 10)}" y="${ty}">${l.mula ? '• ' : ''}${esc(l.t)}</text>`; ty += LH; });
      lastMid = y + 18; y += h + GAP;
    });
    body = `<path class="mm-link" d="M18 ${spineTop} V${lastMid}"/>` + body;
    return `<svg viewBox="0 0 ${W} ${y}" width="100%" role="img" aria-label="Peta minda: ${esc(d.pusat)}">${body}</svg>`;
  }

  /* Rajah medan perang: hanya bentuk, anak panah dan bendera. Tiada figura manusia.
     data: {tinggi:60, ciri:[{jenis:'bukit'|'telaga'|'parit'|'kem'|'teks', x,y, ...}],
            pasukan:[{pihak:'muslim'|'musuh', x,y,w,h,label}], gerakan:[{pihak, dari:[x,y], ke:[x,y], label}], nota:'' } */
  S.rajahPerang = function (d) {
    const W = 100, H = d.tinggi || 60, warna = { muslim: '#1f7a5a', musuh: '#a83a32', lain: '#6d6252' };
    let s = `<svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:640px;background:#f3e6cc;border:3px solid #2b2218" role="img" aria-label="Rajah kedudukan dan pergerakan">
      <defs>${Object.keys(warna).map(k => `<marker id="ah-${k}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="${warna[k]}"/></marker>`).join('')}</defs>`;
    (d.ciri || []).forEach(c => {
      if (c.jenis === 'bukit') s += `<path d="M${c.x - (c.w || 10)} ${c.y} L${c.x} ${c.y - (c.h || 8)} L${c.x + (c.w || 10)} ${c.y}Z" fill="#9b7a4c" opacity=".8"/><text x="${c.x}" y="${c.y + 3.5}" font-size="2.8" text-anchor="middle" fill="#3d2f1a">${esc(c.label || '')}</text>`;
      if (c.jenis === 'telaga') s += `<circle cx="${c.x}" cy="${c.y}" r="${c.r || 1.8}" fill="#3b82c4"/><text x="${c.x}" y="${c.y + 4.5}" font-size="2.6" text-anchor="middle" fill="#1e3a5f">${esc(c.label || '')}</text>`;
      if (c.jenis === 'parit') s += `<path d="${c.d}" stroke="#5a4024" stroke-width="1.2" stroke-dasharray="2 1.2" fill="none"/><text x="${c.lx || 0}" y="${c.ly || 0}" font-size="2.6" fill="#3d2f1a">${esc(c.label || '')}</text>`;
      if (c.jenis === 'kem') s += `<path d="M${c.x - 3} ${c.y} L${c.x} ${c.y - 4} L${c.x + 3} ${c.y}Z" fill="#6d6252"/><text x="${c.x}" y="${c.y + 3.5}" font-size="2.6" text-anchor="middle">${esc(c.label || '')}</text>`;
      if (c.jenis === 'teks') s += `<text x="${c.x}" y="${c.y}" font-size="${c.saiz || 3}" text-anchor="middle" fill="#3d2f1a">${esc(c.label || '')}</text>`;
    });
    (d.pasukan || []).forEach(p => {
      const col = warna[p.pihak] || warna.lain;
      s += `<rect x="${p.x}" y="${p.y}" width="${p.w || 14}" height="${p.h || 5}" rx="1" fill="${col}" opacity=".85"/>
            <path d="M${p.x + 1} ${p.y} V${p.y - 5} L${p.x + 5} ${p.y - 4} L${p.x + 1} ${p.y - 3}" stroke="${col}" stroke-width=".6" fill="${col}"/>
            <text x="${p.x + (p.w || 14) / 2}" y="${p.y + (p.h || 5) / 2 + 1.1}" font-size="2.7" text-anchor="middle" fill="#fff" font-weight="700">${esc(p.label || '')}</text>`;
    });
    (d.gerakan || []).forEach(g => {
      const col = warna[g.pihak] || warna.lain;
      s += `<path d="M${g.dari[0]} ${g.dari[1]} Q${(g.dari[0] + g.ke[0]) / 2 + (g.lengkung || 0)} ${(g.dari[1] + g.ke[1]) / 2 - (g.lengkung || 0)} ${g.ke[0]} ${g.ke[1]}" stroke="${col}" stroke-width=".9" fill="none" marker-end="url(#ah-${g.pihak in warna ? g.pihak : 'lain'})" stroke-dasharray="${g.putus ? '2 1' : ''}"/>`;
      if (g.label) s += `<text x="${(g.dari[0] + g.ke[0]) / 2}" y="${(g.dari[1] + g.ke[1]) / 2 - 1.5}" font-size="2.5" text-anchor="middle" fill="${col}">${esc(g.label)}</text>`;
    });
    s += `</svg><div class="small muted">■ <span style="color:${warna.muslim}">Tentera Islam</span> · ■ <span style="color:${warna.musuh}">Pihak musuh</span> · ▲ bukit · ● telaga. Rajah ringkas, bukan berskala.</div>`;
    return s;
  };
})();
