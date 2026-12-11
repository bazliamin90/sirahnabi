/* maps.js: peta Leaflet + OpenStreetMap, dengan sandaran senarai jika tiada internet */
(function () {
  'use strict';
  const S = window.SIRAH;
  let petaAktif = [];

  S.buangPeta = function () { petaAktif.forEach(m => { try { m.remove(); } catch (e) { } }); petaAktif = []; };

  function warnaFasa(id) { return (S.fasa(id) || {}).warna || '#7a5a2f'; }

  function ikon(warna) {
    return L.divIcon({
      className: 'penanda-piksel', iconSize: [20, 20], iconAnchor: [10, 10], popupAnchor: [0, -12],
      html: `<span style="background:${warna}"></span>`
    });
  }

  /* lokasi: [{id,nama,lat,lng,anggaran?, entri:[{unit,tajuk,fasa,peranan,hlm}]}] ; laluan: [{nama, titik:[[lat,lng]...], fasa, tambahan, hlm}] */
  S.lukisPeta = function (el, lokasi, laluan, opsyen) {
    opsyen = opsyen || {};
    if (!window.L) {
      el.innerHTML = `<div class="map-fallback"><b>Peta tidak dapat dimuatkan</b> (tiada sambungan internet). Senarai lokasi:<ul>${lokasi.map(l => `<li><b>${S.esc(l.nama)}</b>: ${S.esc((l.entri || [l]).map(e => e.peranan).join('; '))}</li>`).join('')}</ul></div>`;
      return null;
    }
    const m = L.map(el, { scrollWheelZoom: false, tap: true });
    petaAktif.push(m);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18, attribution: '© penyumbang <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(m);
    const kumpulan = {};
    const bounds = [];
    lokasi.forEach(l => {
      if (l.lat == null) return;
      const entri = l.entri || [];
      const fasaUtama = opsyen.fasa || (entri[0] && entri[0].fasa) || 'F1';
      const html = `<b>${S.esc(l.nama)}</b>${l.anggaran ? ' <span class="small muted">(kedudukan anggaran)</span>' : ''}<br>` +
        (entri.length ? entri.map(e => `${S.esc(e.peranan)} ${S.hlm(e.hlm)}${opsyen.pautan ? ` <a href="#/u/${e.unit}">→ ${S.esc(e.tajuk)}</a>` : ''}`).join('<br>') : S.esc(l.peranan || ''));
      const mk = L.marker([l.lat, l.lng], { icon: ikon(warnaFasa(fasaUtama)), title: l.nama }).bindPopup(html);
      (kumpulan[fasaUtama] = kumpulan[fasaUtama] || L.layerGroup()).addLayer(mk);
      bounds.push([l.lat, l.lng]);
    });
    (laluan || []).forEach(r => {
      const pl = L.polyline(r.titik, { color: warnaFasa(r.fasa), weight: 4, opacity: .75, dashArray: r.tambahan ? '8 8' : null })
        .bindPopup(`<b>${S.esc(r.nama)}</b><br>${S.esc(r.keterangan || '')} ${S.hlm(r.hlm)}${r.tambahan ? '<br><i>Maklumat tambahan: garisan laluan ialah anggaran.</i>' : ''}`);
      (kumpulan[r.fasa] = kumpulan[r.fasa] || L.layerGroup()).addLayer(pl);
      r.titik.forEach(t => bounds.push(t));
    });
    Object.values(kumpulan).forEach(g => g.addTo(m));
    if (opsyen.kawalanFasa) {
      const overlays = {};
      Object.keys(kumpulan).sort().forEach(k => { const f = S.fasa(k); overlays[`<span style="color:${f.warna}">●</span> ${f.nama}`] = kumpulan[k]; });
      L.control.layers(null, overlays, { collapsed: window.innerWidth < 700 }).addTo(m);
    }
    if (bounds.length) m.fitBounds(bounds, { padding: [30, 30], maxZoom: 9 });
    else m.setView([23.5, 42], 5);
    setTimeout(() => m.invalidateSize(), 200);
    return m;
  };
})();
