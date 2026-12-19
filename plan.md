# Pelan Aplikasi: Ar-Rahiq al-Makhtum (Sirah Nabawiyah) — EDISI INGGERIS

**Status:** pelan diluluskan pengguna (2026-12-11). **K1–K7 siap (u01–u35, hlm. 15–324).** Seterusnya: **K8 (hlm. 325–375; u36–u40)**. Perlu bahagian PDF bermula PDF hlm. 325. Ciri baharu (K5): aplikasi boleh dipasang (PWA) dan Tanda Buku (bookmark).

**Sumber baharu:** *Ar-Raheeq Al-Makhtum (The Sealed Nectar)*, Safiur-Rahman al-Mubarakpuri, edisi Inggeris Dar-us-Salam Publications (1996). Kandungan bercetak berakhir pada **hlm. 496** (menurut Contents).
Pelan edisi Indonesia yang lama disimpan sebagai `plan-edisi-indonesia-LAMA.md` (tidak digunakan lagi). Reka bentuk dan ciri aplikasi (K3) dikekalkan; semua data bab akan dibina semula daripada edisi ini.

---

## 0. Cara membaca pelan ini

- Semua nombor halaman ialah **nombor halaman BERCETAK** (di hujung halaman, contoh "-15-").
- **PDF = halaman bercetak** bagi bahagian 1 (PDF hlm. 15 = bercetak hlm. 15, disahkan pada hlm. 15, 16, 17, 47, 48). Ini mudah, tetapi tetap disahkan pada setiap bahagian PDF baharu.
- Julat halaman setiap unit dikira dari halaman mula topik hingga halaman sebelum topik seterusnya. Sempadan tepat disemak semasa OCR setiap kelompok.
- Buku ini **tiada nombor bab/BAB**; hanya tajuk berturutan (tajuk tebal dalam Contents = bahagian utama). Pelan ini mengikut susunan Contents.
- Satu "Unit" = satu fail data `data/uNN-*.js` + satu fail `data/huraian/hNN-*.js` (Huraian Penuh, tulisan semula dalam bahasa sendiri, bukan terjemahan penuh).
- Ayat Al-Quran dalam edisi ini dicetak dengan rujukan dalam kurungan (cth. [37:103-107]). Teks Arab tidak dibaca oleh OCR, jadi aplikasi hanya memaparkan rujukan. Nama dieja semula mengikut ejaan Malaysia (cth. Heerah → Hirah, Bani Qainuqa' → Bani Qainuqa').

### Kandungan bahagian PDF pertama (PDF hlm. 1–48)

| PDF hlm. | Isi | Hlm. bercetak |
|---|---|---|
| 1–2 | Kulit / "First Prize Winner" | (tiada) |
| 3 | Halaman kosong | (tiada) |
| 4 | Hak cipta | (tiada) |
| 5–6 | Publisher's Note (pengenalan penerbit, peraduan Rabitah Alam Islami, hadiah pertama) | tidak bernombor |
| 7–8 | Author's Note / Autobiography (riwayat hidup penulis) | tidak bernombor |
| 9–14 | Contents | 9–14 |
| 15–48 | Isi buku: lokasi & suku Arab hingga akhlak masyarakat Arab | 15–48 |

**Semakan OCR (Tesseract 'eng', 200 dpi):** Kesemua 48 halaman terbaca bersih. Enam halaman Contents (9–14) ditentusahkan pada imej kerana OCR tidak membaca nombor halaman dengan baik; semua nombor halaman di bawah diambil daripada imej. Tiada halaman kabur.

**Perkara dalam buku sendiri yang perlu diketahui:**
- Contents tiada nombor halaman bagi Publisher's Note dan Author's Note (tidak bernombor dalam buku).
- Dalam Contents, "The Reasons of this war have been illustrated in three versions" (hlm. 29) terletak di bawah bahagian Hijaz; "Ethics" (hlm. 46) berada sejurus selepas "Economic Situation" (hlm. 46). Disahkan semasa OCR hlm. 29 dan 46.
- Contents tidak lengkap bagi sesetengah sub-tajuk dalam bab perang (cth. Badar, Uhud); sub-tajuk sebenar akan diambil daripada halaman semasa OCR.
- Fail muat naik kedua (24 halaman) ialah **bahagian depan edisi Indonesia lama** (hak cipta + Daftar Isi Qisthi Press), bukan sebahagian daripada edisi Inggeris. Diabaikan.

### Ringkasan Publisher's Note & Author's Note (hlm. 5–8, tidak bernombor)
- Peraduan penulisan sirah antarabangsa anjuran Rabitah Alam Islami (Muktamar Sirah Pertama, Pakistan, 1976). 171 manuskrip diterima; karya al-Mubarakpuri meraih **tempat pertama** (SR 50,000). Majlis penyampaian hadiah di Makkah, 12 Rabiulawal 1399 H.
- Edisi Inggeris diterbitkan oleh Dar-us-Salam; ayat Al-Quran dan hadis diberi nombor dan harakat.
- Author's Note: riwayat hidup penulis (lahir 1942, Mubarakpur, India; Jamiah Salafiyah Banaras; kemudian Universiti Islam Madinah).

---

## 1. Peta Kandungan (ikut susunan buku), dikumpulkan mengikut fasa sirah

| Fasa | Nama | Hlm. | Tema warna |
|---|---|---|---|
| F1 | Tanah Arab sebelum Islam | 15–48 | Pasir |
| F2 | Keluarga, kelahiran hingga turunnya wahyu | 49–72 | Emas |
| F3 | Dakwah di Makkah (rahsia, terang-terangan, ujian, Taif/Tahun Dukacita, Isra' Mi'raj) | 73–153 | Hijau zamrud |
| F4 | Hijrah (Bai'ah Aqabah hingga hijrah) | 154–177 | Jingga senja |
| F5 | Zaman Madinah (negara, Badar, Uhud, Khandaq, Hudaibiyah, Khaibar, Mu'tah) | 178–387 | Biru nila |
| F6 | Fathu Makkah hingga Haji Wada' | 388–470 | Ungu |
| F7 | Kewafatan, keluarga dan peribadi Rasulullah s.a.w. | 471–496 | Kelabu-perak |

### F1. Tanah Arab sebelum Islam (hlm. 15–48)
| Unit | Tajuk (Contents) | Hlm. |
|---|---|---|
| u01 | Location and Nature of Arab Tribes: Location of the Arabs; Arab Tribes | 15–22 |
| u02 | Rulership and Princeship: Yemen (23), Heerah (25), Syria (27), Hijaz (27; "Reasons of this war" 29), Pan-Arabia (32), the political situation (33) | 23–33 |
| u03 | Religions of the Arabs; The Religious Situation (42) | 34–42 |
| u04 | Aspects of Pre-Islamic Arabian Society: Social life (43), Economic (46), Ethics (46) | 43–48 |

### F2. Keluarga, kelahiran hingga turunnya wahyu (hlm. 49–72)
| Unit | Tajuk | Hlm. |
|---|---|---|
| u05 | The Lineage and Family of Muhammad; The Prophetic Family | 49–55 |
| u06 | Birth and 40 years: His Birth, Babyhood, Back to his Mother, Grandfather, Bahira the Monk | 56–60 |
| u07 | Sacrilegious Wars, Al-Fudoul confederacy, Early Job, Marriage to Khadijah, Rebuilding Ka'bah, Rapid Review | 61–66 |
| u08 | In the Shade of the Message: Cave of Hira', Gabriel brings the Revelation, Interruption, Once more | 67–72 |

### F3. Dakwah di Makkah (hlm. 73–153)
| Unit | Tajuk | Hlm. |
|---|---|---|
| u09 | Proclaiming Allah; Phases of the call; First Stage: Secret Call, Early Converts, As-Salat, Quraishites learn | 73–80 |
| u10 | Second Phase: Open Preaching (Closest Kinspeople, Mount As-Safa, Pilgrims Council, Attempts to check Islam) | 81–91 |
| u11 | Persecutions | 92–97 |
| u12 | House of Al-Arqum; First Migration to Abyssinia; Quraish's Machination | 98–104 |
| u13 | Quraish approaches Abu Talib; Decision to kill the Prophet; Conversion of Hamzah; Conversion of 'Umar | 105–113 |
| u14 | Quraish's Representative negotiates; Bani Hashim & Al-Muttalib; Social Boycott; Pact of Injustice | 114–122 |
| u15 | Final Phase of Diplomacy; Year of Grief (Abu Talib, Khadijah, Sawdah); Factors inspiring patience | 123–135 |
| u16 | Third Phase: Calling beyond Makkah; Arabian tribes; Madinese breezes; Marriage to 'Aisha | 136–146 |
| u17 | Al-Isra' and Al-Mi'raj | 147–153 |

### F4. Hijrah (hlm. 154–177)
| Unit | Tajuk | Hlm. |
|---|---|---|
| u18 | First 'Aqabah Pledge; Muslim Envoy in Madinah; Second 'Aqabah Pledge | 154–162 |
| u19 | Vanguard of Migration; An-Nadwah (Council) House | 163–167 |
| u20 | Migration of the Prophet | 168–177 |

### F5. Zaman Madinah (hlm. 178–387)
| Unit | Tajuk | Hlm. |
|---|---|---|
| u21 | Life in Madinah: Status Quo; A New Society | 178–188 |
| u22 | Charter of Islamic Alliance; Pact with the Jews | 189–198 |
| u23 | The Prophet on the Battlefield; Pre-Badr Missions and Invasions | 199–209 |
| u24 | Battle of Badr: reason, devotion, Makkah's reaction | 210–223 |
| u25 | Badr (sambungan): Madinah receives news; Badr in its Qur'anic context | 224–233 |
| u26 | Between Badr and Uhud: Al-Kudr, Qainuqa', As-Sawiq, Dhi Amr, Ka'b bin Al-Ashraf, Buhran, Zaid bin Harithah | 234–244 |
| u27 | Uhud (1): consultation, army, 'Abdullah bin Ubai, defence plan | 245–253 |
| u28 | Uhud (2): spirit of bravery, Makkan army, the combat, archers' fatal mistake | 254–266 |
| u29 | Uhud (3): most awkward hour in the Messenger's life | 267–278 |
| u30 | Uhud (4): mutilation of the martyrs; burial | 279–287 |
| u31 | Hamra' Al-Asad; Qur'an on Uhud; Lessons | 288–295 |
| u32 | Between Uhud and Ahzab (1): Abi Salamah, 'Abdullah bin Unais, Ar-Raji', Ma'una Well | 296–300 |
| u33 | Between Uhud and Ahzab (2): Bani An-Nadeer, Najd, Badr the Second, Doumat Al-Jandal | 301–310 |
| u34 | Al-Ahzab (the Confederates) | 311–320 |
| u35 | Banu Quraiza | 321–324 |
| u36 | Military activities continued: Bani Lihyan; expeditions | 325–329 |
| u37 | Bani Al-Mustaliq (Muraisi'): hypocrites; Slander Affair | 330–336 |
| u38 | Delegations & Expeditions; Al-Hudaibiyah Treaty and its impact | 337–348 |
| u39 | A New Phase: Prophet's letters to rulers (Abyssinia, Muqawqas, Chosroes, Caesar, Bahrain, Yamama, Damascus, 'Oman) | 349–363 |
| u40 | Post-Hudaibiyah: Dhu Qarad; Conquest of Khaibar | 364–375 |
| u41 | Sporadic invasions; Dhat-ur-Riqa'; Compensatory 'Umrah | 376–382 |
| u42 | Mu'tah; Dhat As-Salasil; Khadrah | 383–387 |

### F6. Fathu Makkah hingga Haji Wada' (hlm. 388–470)
| Unit | Tajuk | Hlm. |
|---|---|---|
| u43 | The Conquest of Makkah | 388–401 |
| u44 | Hunain Ghazwah; Ta'if; distribution of booty at Al-Ji'ranah; Hawazin delegation | 402–415 |
| u45 | Lesser Pilgrimage; Missions and Platoons after the Conquest | 416–421 |
| u46 | Tabuk (Rajab 9 A.H.); Abu Bakr performs the Pilgrimage | 422–436 |
| u47 | A Meditation on the Ghazawat; People embrace the Religion in crowds | 437–442 |
| u48 | The Delegations | 443–457 |
| u49 | Success and Impact of the Call | 458–460 |
| u50 | Farewell Pilgrimage; Last Expeditions | 461–470 |

### F7. Kewafatan, keluarga dan peribadi (hlm. 471–496)
| Unit | Tajuk | Hlm. |
|---|---|---|
| u51 | The Journey to Allah: symptoms of farewell, last week, last day, death, 'Umar & Abu Bakr, burial | 471–482 |
| u52 | The Prophet's Household | 483–491 |
| u53 | The Prophet's Attributes and Manners (beauty of creation; perfection of soul) | 492–496 |

*Nota: Contents berhenti pada hlm. 496. Jika ada lampiran/indeks selepas itu, ia disemak apabila bahagian PDF terakhir diterima.*

---

## 2. Pelan Kelompok (Batch)

| Kelompok | Hlm. | Unit | Bil. hlm. | Fasa |
|---|---|---|---|---|
| **K1** | 15–48 | u01–u04 | 34 | F1 (semua ada dalam bahagian PDF ini) |
| **K2** | 49–91 | u05–u10 | 43 | F2 + awal F3 (siap) |
| **K3** | 92–135 | u11–u15 | 44 | F3 (siap) |
| **K4** | 136–177 | u16–u20 | 42 | F3 + F4 (siap) |
| **K5** | 178–233 | u21–u25 | 56 | F5 (Badar) (siap) |
| **K6** | 234–278 | u26–u29 | 45 | F5 (ke Uhud) (siap) |
| K7 | 279–324 | u30–u35 | 46 | F5 (Uhud–Quraiza) |
| K8 | 325–375 | u36–u40 | 51 | F5 (Hudaibiyah–Khaibar) |
| K9 | 376–421 | u41–u45 | 46 | F5–F6 (Umrah, Mu'tah, Fathu Makkah, Hunain) |
| K10 | 422–460 | u46–u49 | 39 | F6 (Tabuk, perutusan) |
| K11 | 461–496 | u50–u53 | 36 | F6–F7 |

K1 ialah satu-satunya kelompok yang lebih pendek (34 hlm.) kerana ia berhenti tepat pada sempadan fasa dan semua halamannya ada dalam bahagian PDF ini. Jika anda mahu, K1 boleh digabungkan dengan u05 (hlm. 49–55) apabila bahagian PDF kedua tiba.

## 3. Struktur aplikasi
Gaya piksel *Kisah Para Nabi*, mod cerah lalai, tab **Huraian Penuh** sebagai tab pertama, klik peristiwa Garis Masa di laman utama membuka Huraian Penuh (hanya peristiwa dengan `utama: true`), tiada gambar manusia, Leaflet vendored.

```
index.html  css/  js/  img/  plan.md  README.md
data/index.js            (fasa, kelompok, 53 unit; isi "fail" dan "huraian" bagi unit yang siap)
data/uNN-nama.js         (satu fail data bagi setiap unit)
data/huraian/hNN-nama.js (Huraian Penuh bagi setiap unit)
```

### Cara menyambung dalam chat baharu
1. Baca pelan ini; buka `data/u01-lokasi-suku-arab.js` dan `data/huraian/h01-lokasi-suku-arab.js` sebagai contoh format.
2. OCR hanya halaman kelompok seterusnya: `sudo apt-get update && sudo apt-get install -y tesseract-ocr tesseract-ocr-eng`; `pdftoppm -r 200 -gray -png`; `tesseract ... --psm 4 -l eng`; jalankan dengan `OMP_THREAD_LIMIT=1` dan `xargs -P 4`. PDF hlm. = hlm. bercetak (sahkan pada setiap bahagian PDF baharu).
3. Setiap unit: `SIRAH.daftar({id, fasa, bab, tajuk, hlm:[a,b], ringkasan, isiPenting, petaMinda, garisMasa, lokasi, laluan?, tokoh, rujukan, pengajaran, kuiz (10), kad, glosari, nota, peperangan?, salasilah?})`. Setiap entri mesti ada `hlm` (halaman bercetak). `rujukan.jenis` = `ayat`, `hadis` atau `sumber`. Garis masa: `susun` = tahun (negatif = SM) untuk susunan; `utama: true` memaparkannya di laman utama.
4. Huraian Penuh: `SIRAH.daftarHuraian('uNN', [{tajuk, hlm, perenggan:[{teks, hlm}]}])`, penceritaan semula dengan kata-kata sendiri, kira-kira 25–35% panjang asal (bukan terjemahan penuh kerana buku berhak cipta).
5. Dalam `data/index.js`: isikan `fail` dan `huraian` bagi unit baharu dan tukar `siap: true` bagi kelompok.
6. Peperangan: medan `peperangan` (muncul dalam Jadual Ghazwah dan tab Kad Peperangan); rajah dengan penanda abstrak sahaja. Salasilah: nod dengan `induk`, berpaut pada nod `muhammad`.
7. Semakan sebelum hantar: tiada istilah Indonesia, setiap entri ada `hlm`, tiada figura manusia, aplikasi dibuka tanpa ralat (uji dengan `google-chrome --headless=new --dump-dom` dan skrip semakan struktur), kemas kini plan, zip `sirah-app-EN-KN.zip`.
8. Peraturan edisi ini: nama Inggeris disesuaikan ke ejaan Malaysia; tarikh dan perkara pelik disalin seperti dicetak dan dicatat dalam tab Catatan Semakan; rujukan hadis dalam buku ini ialah jilid/halaman kitab (bukan nombor hadis).

## 4. Log kemajuan
- [x] Peringkat 1: pelan dibuat daripada Contents edisi Inggeris; diluluskan pengguna 2026-12-11
- [x] **K1 siap** (u01–u04, hlm. 15–48, dengan Huraian Penuh h01–h04). Data edisi Indonesia lama diarkibkan di `sirah-app-arsip-indonesia/` (di luar aplikasi). Semua 34 halaman jelas dibaca dengan OCR. Perkara untuk disemak pengguna (dicatat juga dalam tab Catatan Semakan): hlm. 25 "Badhan memeluk Islam 638 M" (seperti dicetak); hlm. 28 kuasa Makkah diserahkan kepada "Quda'ah" padahal ayat berikutnya menyebut Khuza'ah; hlm. 40 "Roman Buts" (70 M) dan al-Mustaliq disenaraikan sebagai kabilah Yahudi; hlm. 16 vs hlm. 20 (Aus, Khazraj dan Ghassan sebagai Qahtaniyah atau kaum Nabit); hlm. 46 tajuk "Economic Situation" hilang daripada OCR.
- [x] **K2 siap** (u05–u10, hlm. 49–91, dengan Huraian Penuh h05–h10). Semua 43 halaman ada dan jelas dibaca. Ciri baharu: butang "kembali ke atas" dan kredit "Disusun oleh Bazli Aminuddin" (pengaki + halaman Tentang). Perkara untuk disemak: hlm. 68 tarikh wahyu pertama (10 Ogos 610 M, malam Isnin 21 Ramadan) ialah pilihan penulis dan buku mengakui ulama berbeza; hlm. 70 wahyu terhenti "beberapa hari" (pilihan penulis, bukan tiga setengah tahun); hlm. 77–78 buku menyebut "lapan" perintis tetapi senarai nama dalam OCR tidak tepat lapan ("az-Zuhri" kelihatan sebagai nisbah) – disalin seperti tercetak; hlm. 64 ukuran Kaabah bercampur "yards" dan "metre"; hlm. 56 riwayat tanda semasa kelahiran ditandakan diperselisihkan dalam buku; **hlm. 91 berakhir di tengah ayat (tawaran kompromi Quraisy) dan bersambung di hlm. 92 (K3)**.
- [x] **K3 siap** (u11–u15, hlm. 92–135, dengan Huraian Penuh h11–h15). Semua 44 halaman ada dan jelas dibaca. Perkara untuk disemak: hlm. 100 "Chapter 41" dan hlm. 111 "Chapter 74-Ha" ialah ralat cetakan; aplikasi kini menggunakan nombor betul (an-Najm surah ke-53, Taha surah ke-20) dengan nota dikekalkan dalam Catatan Semakan; hlm. 123–125 tarikh kewafatan Abu Talib (Rejab tahun 10; riwayat lain Ramadan, tiga hari sebelum Khadijah) tidak selaras dengan "dua bulan sebelum Khadijah"; hlm. 102 bilangan wanita hijrah kedua 19 atau 18 dan Ammar diragui; hlm. 105 tarikh dua pertemuan dengan Abu Talib tidak tepat; hlm. 125 "Bark Al-Ghamad". Sambungan merentas halaman: hlm. 92 (dari u10), 97→98, 104→105, 113→114. Huraian Penuh h05–h15 telah dikembangkan kepada kira-kira 25–31% teks asal (atas permintaan pengguna).
- [x] **K4 siap** (u16–u20, hlm. 136–177, dengan Huraian Penuh h16–h20 ~25–31%). Semua 42 halaman ada. Perkara untuk disemak: hlm. 149 buku mencetak "An-Najm (Chapter — The Star)" tanpa nombor (aplikasi: surah ke-53, Maklumat tambahan); tarikh Isra' dan Mi'raj dicetak "16-12 bulan" sebelum hijrah (perselisihan ulama, disalin); Darun Nadwah 26 Safar tahun 14 (12 September 622 M); hijrah 27 Safar (12/13 September 622 M) dan tiba di Quba' Isnin 8 Rabiulawal (23 September 622 M) disalin seperti dicetak; nama Abbas bin Ubadah/Abbas bin Nadlah dalam Baiah Aqabah; ejaan Inggeris nama pembunuh upahan diseragamkan. Hlm. 177 berakhir dengan doa lengkap (tiada sambungan).
- [x] **K5 siap** (u21–u25, hlm. 178–233, dengan Huraian Penuh h21–h25 ~27–30%). Semua 56 halaman ada (hlm. 180 kosong; hlm. 179 rajah kediaman kabilah dan hlm. 218 peta Badar tiada teks). Kad Peperangan: lapan ekspedisi sebelum Badar (u23) dan Badar (u24, dengan rajah penanda abstrak); Jadual Ghazwah kini terisi. Perkara untuk disemak: "Januari 624 H" pada hlm. 204 (ralat cetakan "H" bagi "M"); tarikh Dzul Usyairah "Jumadilawal atau Jumadilakhir" tidak pasti; tentera Islam "300–317" dan Muhajirin "82–86"; ejaan "Barkul Ghimad"; hlm. 195–196 kelihatan mengulang perenggan; peta lokasi Badar, as-Safra', al-Hawra', Waddan, Rabigh, Safwan dan Nakhlah ialah anggaran aplikasi (Maklumat tambahan). Sambungan merentas halaman: 188→189, 223→224. **PWA**: `manifest.webmanifest`, ikon piksel (192/512/maskable/apple-touch), `sw.js` (senarai cache dibaca daripada `data/index.js` secara automatik; **tukar pemalar `VERSI` dalam sw.js pada setiap kelompok baharu**), `js/pwa.js` (butang "Pasang Aplikasi" dan panduan iOS "Tambah ke Skrin Utama"). Semua laluan relatif, sah dalam subfolder GitHub Pages. Service worker hanya aktif melalui http/https (bukan file://) dan belum diuji dalam pelayar sebenar di persekitaran ini.
- [x] **Tanda Buku (ditambah pada binaan K5, VERSI sw.js = K5-2)**: pita pada setiap perenggan Huraian Penuh, pada pengepala bab dan kad Senarai Bab; kad "Sambung bacaan" dan "Bab bertanda" di laman utama; halaman `#/tanda` (tab Bab dan Perenggan, dikumpul mengikut bab, buang satu atau padam semua); eksport/import fail .json. Kod dalam `js/tanda.js`; ID perenggan = unit + cincang 60 aksara pertama teks, jadi tanda kekal walaupun huraian disusun semula. **Wajib dikekalkan dalam setiap kelompok baharu**: render huraian mesti menggunakan `<p data-pid data-i data-j data-hlm>` dengan `<span class="teks-p">` dan `S.tanda.butangPara` (lihat views.js), dan `js/tanda.js` kekal dalam index.html dan senarai TERAS sw.js.
- [x] **Kunci potret (ditambah pada binaan K5, VERSI sw.js = K5-3)**: suis "Kunci potret" di bar atas dan halaman Tentang (`js/pwa.js`, `data-kunci`); guna `screen.orientation.lock('portrait')`, minta skrin penuh dahulu jika belum terpasang; jika pelayar menolak, nota ringkas dipaparkan. Pilihan disimpan (`kunciPotret`) dan dipakai semula pada ketukan pertama (atau terus dalam aplikasi terpasang). Disembunyikan di iPhone/iPad dengan petunjuk guna Kunci Orientasi Potret pada peranti. `orientation` dalam manifest sengaja tidak ditetapkan. **Wajib dikekalkan dalam kelompok baharu** (butang `#btnKunci`, `#notaKunci`, bahagian Tentang, `S.segarPwa()`).
- [x] **K6 siap** (u26–u29, hlm. 234–278, dengan Huraian Penuh h26–h29 ~30–31%; sw.js VERSI = K6-1). Semua 45 halaman ada (hlm. 275 peta Uhud tanpa teks bacaan; hlm. 276 kosong). Kad Peperangan: tujuh ekspedisi antara Badar dan Uhud (u26: al-Kudr, Bani Qainuqa', as-Sawiq, Dzi Amr, Kaab bin al-Asyraf, Buhran, Zaid bin Harithah) dan Perang Uhud (u27, rajah penanda abstrak; keputusan "Bersambung (K7)"). Perkara untuk disemak: hlm. 235 al-Kudr "tujuh hari selepas Badar" tetapi Syawal 2 H; hlm. 240 as-Sawiq "dua bulan selepas Badar" tetapi Zulhijjah; hlm. 243 Buhran "hingga Jumada Al-Ula, 2 AH" (kemungkinan ralat cetakan bagi 3 H); Dzi Amr Muharram dan Safar 3 H; hlm. 247 Quraisy berkhemah Jumaat 6 Syawal dan tentera disusun 7 Syawal; perbezaan riwayat pembawa panji Bani Abd ad-Dar (hlm. 258–259) dan cedera Talhah (hlm. 270). Sambungan merentas halaman: 253→254 (u27→u28), 266→267 (u28→u29), **278→279 (u29→u30, K7: Saad menembak anak panah, ayat terputus "this must")**. Lokasi Azru'at, Ainain, Ash-Syaikhan, Bukit Pemanah dan Sarif ialah anggaran aplikasi.
- [x] **K7 siap** (u30–u35, hlm. 279–324, dengan Huraian Penuh h30–h35 ~29–31%; sw.js VERSI = K7-1). Semua 46 halaman ada dan terbaca (hlm. 309 peta kabilah Arab dan hlm. 316 peta Ahzab tanpa teks bacaan; hlm. 310 kosong). Keputusan Perang Uhud dalam u27 kini dilengkapkan. Kad Peperangan baharu: Hamra' al-Asad (u31), Abu Salamah, Abdullah bin Unais, Ar-Raji' dan Mauna (u32), Bani an-Nadir, Najd, Badar Kedua dan Dumatul Jandal (u33), Ahzab dengan rajah penanda abstrak (u34) dan Bani Quraizah (u35). Perkara untuk disemak: hlm. 288 "malam Sabtu 8 Syawal" lawan petang Sabtu 7 Syawal; hlm. 289 sama ada Mabad memeluk Islam; hlm. 296–297 bilangan dan ketua misi Ar-Raji' (enam/sepuluh; Murthid atau Asim); 40 atau 70 sahabat di Mauna; hlm. 301–302 "Bani Kilab" dan "Bani Kalb"; hlm. 303 pengepungan Bani an-Nadir enam atau lima belas malam; hlm. 305–306 masa Dzatur Riqa' (buku memilih selepas Khaibar; akan disebut semula di u41); hlm. 319 "malam Sabtu bulan Syawal 5 H"; hlm. 323 enam hingga tujuh ratus Yahudi dihukum bunuh dan Raihanah dikahwini 6 H. Sambungan merentas halaman: 278→279 (u29→u30), 287→288 (kisah wanita Madinah, disimpan dalam u30), 300→301 (Mauna, dimulakan semula dalam u33), 324→325 (u35→u36). Lokasi Hamra' al-Asad, Ar-Raji', Mauna, Badar, Mijannah, Dumatul Jandal, Sila' dan kubu Bani an-Nadir/Quraizah ialah anggaran aplikasi.
- [ ] K8 … K11
