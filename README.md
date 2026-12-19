# Ar-Rahiq al-Makhtum: Sirah Nabawiyah Interaktif

Aplikasi web statik (HTML/CSS/JS, tanpa pelayan, tanpa *build step*) untuk mengulang kaji Sirah Nabawiyah berdasarkan kitab *Ar-Raheeq Al-Makhtum (The Sealed Nectar)* karya Syeikh Safiur-Rahman al-Mubarakpuri (edisi Inggeris, Dar-us-Salam, 1996), dalam Bahasa Melayu.

## Cara buka di komputer
Klik dua kali `index.html`. Semua ciri berfungsi terus dari fail. Peta memerlukan internet untuk memuat jubin OpenStreetMap.

## Cara muat naik ke GitHub Pages
1. Log masuk ke GitHub dan cipta repositori baharu, contohnya `sirah-rahiq`. Pilih **Public**.
2. Di halaman repositori, klik **Add file → Upload files**.
3. Ekstrak (unzip) fail zip aplikasi di komputer anda. Seret **kandungan** folder `sirah-app` (fail `index.html` serta folder `css`, `js`, `data`, `img`, dan `plan.md`, `README.md`) ke kotak muat naik. Pastikan `index.html` berada di peringkat teratas repositori, bukan di dalam subfolder.
4. Klik **Commit changes**.
5. Pergi ke **Settings → Pages**. Di bawah **Build and deployment**, pilih **Source: Deploy from a branch**, kemudian **Branch: main** dan folder **/ (root)**. Klik **Save**.
6. Tunggu 1–2 minit. Alamat laman akan dipaparkan di atas halaman itu, contohnya `https://namapengguna.github.io/sirah-rahiq/`.

### Mengemas kini selepas setiap kelompok baharu
Muat naik semula fail-fail daripada zip terbaharu dengan cara yang sama (fail lama akan diganti). Fail data bab lama tidak berubah; hanya fail baharu dalam `data/`, `data/index.js` dan `plan.md` yang berubah.

### Memasukkan ke laman "Moh Studi!"
Letakkan keseluruhan folder sebagai subfolder (contohnya `/sirah/`) dalam laman anda dan pautkan ke `sirah/index.html`. Semua pautan dalam aplikasi adalah relatif, jadi ia berfungsi dalam subfolder.

## Struktur folder
```
index.html
css/style.css
js/core.js        pendaftaran data, storan pelayar, himpunan merentas bab
js/art.js         seni piksel SVG (landskap, objek & ikon sahaja)
js/diagrams.js    peta minda & rajah medan perang (penanda abstrak)
js/maps.js        peta Leaflet
js/views.js       semua halaman
js/app.js         penghala & tema
js/vendor/leaflet Leaflet 1.9.4 (lesen BSD-2)
data/index.js     senarai fasa, kelompok dan semua bab
data/uNN-*.js     satu fail bagi setiap bab/bahagian
data/huraian/     Huraian Penuh (penceritaan semula BM) bagi setiap bab
img/              ikon piksel & corak latar
plan.md           pelan kandungan & kelompok
```

## Menambah bab baharu
1. Cipta `data/uNN-nama.js` dengan format yang sama seperti `data/u01-*.js` (panggil `SIRAH.daftar({...})`).
2. Cipta `data/huraian/hNN-nama.js` (panggil `SIRAH.daftarHuraian('uNN', [...])`).
3. Dalam `data/index.js`, isikan `fail: 'uNN-nama.js'` dan `huraian: 'hNN-nama.js'` pada unit berkenaan dan tandakan kelompok `siap: true`.
Direktori Tokoh, Peta Besar, Glosari, Salasilah, Jadual Ghazwah dan garis masa laman utama dibina secara automatik daripada fail-fail bab.

## Kredit
Peta © penyumbang OpenStreetMap, dipaparkan dengan Leaflet. Fon Amiri, Nunito, Pixelify Sans dan Press Start 2P (Google Fonts, OFL). Semua ilustrasi ialah seni piksel SVG yang dilukis khas; tiada gambar manusia.


## Pasang sebagai aplikasi (PWA)
- Aplikasi ini boleh dipasang pada peranti (butang **Pasang Aplikasi** di bar atas, juga di halaman Tentang) dan boleh dibaca tanpa talian.
- Perlu dihoskan melalui **https** (GitHub Pages memenuhi syarat ini). Semua laluan relatif, jadi sah dalam subfolder seperti `https://nama.github.io/repo/`.
- iPhone/iPad tiada gesaan pemasangan: guna Safari › Kongsi › **Tambah ke Skrin Utama** (panduan ada dalam aplikasi).
- Apabila menambah kelompok baharu: fail baharu dalam `data/index.js` dicache secara automatik, tetapi **tukar `VERSI` di `sw.js`** (contoh `'K7-1'`) supaya peranti pengguna memuat turun versi baharu.
- Peta Leaflet dan fon Google memerlukan talian untuk tile/fon; selebihnya berfungsi tanpa talian.

## Tanda Buku
- Kod: `js/tanda.js`; halaman `#/tanda`. Data dalam localStorage (`sirah-rahiq-v1`, medan `tanda`). Eksport/import ialah fail `tanda-buku-sirah.json` (format `sirah-tanda-buku`, versi 1).
- ID perenggan stabil (unit + cincang teks), jadi tidak rosak apabila huraian ditambah baik. Jika teks sesuatu perenggan diubah banyak, tanda itu jatuh kembali kepada kedudukan (i, j) asal.
