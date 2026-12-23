# design.md: Second FB Malang

## 1. Arah desain
Kesan yang dicari: **lapak yang jujur dan rapi.** Pengunjung harus cepat tahu kondisi barang, harga atau biaya, dan cara bertanya.

Elemen khas: **label grade**, berbentuk seperti tag harga gantung. Dipakai di kartu barang dan penjelasan kondisi. Hanya elemen ini yang "ramai"; bagian lain tenang.

## 2. Warna 60/30/10

| Porsi | Nama | Hex | Dipakai untuk |
|---|---|---|---|
| 60% | Kabut Malang | `#F4F7FA` | Latar halaman |
| (bagian 60%) | Putih | `#FFFFFF` | Kartu, form |
| 30% | Biru Arema | `#123A6B` | Navbar, heading, footer, blok CTA, tombol sekunder |
| 10% | Kuning Label | `#FFC21F` | Tombol utama, label grade, penanda aktif |
| Teks | Tinta | `#0F1E2E` | Teks isi |
| Teks redup | Abu biru | `#4A5B70` | Keterangan |
| Garis | | `#D5DEE8` | Border |

Aturan:
- Teks di atas kuning selalu Tinta atau Biru, jangan putih.
- Kuning jangan jadi warna teks di latar terang.
- Satu tombol kuning per area pandang.
- Tombol WhatsApp memakai kuning dengan ikon, agar tidak muncul warna keempat.
- Error `#B42318` dan sukses `#067647` hanya untuk status, selalu disertai teks.

## 3. Tipografi
- Judul: **Bricolage Grotesque** 700. Fallback `system-ui, sans-serif`.
- Isi dan UI: **Plus Jakarta Sans** 400, 600.

| Token | Desktop | HP | Line-height |
|---|---|---|---|
| H1 | 52px | 34px | 1.1 |
| H2 | 36px | 28px | 1.2 |
| H3 | 24px | 21px | 1.3 |
| Body | 17px | 16px | 1.65 |
| Kecil | 14px | 14px | 1.5 |

Rata kiri, lebar paragraf maksimal 68ch, sentence case.

## 4. Jarak, bentuk, grid
- Skala jarak: 4, 8, 16, 24, 48, 80px. Jarak section 80px (desktop), 48px (HP).
- Radius: tombol dan input 8px, kartu 12px, label grade 4px.
- Bayangan hanya untuk navbar saat scroll; kartu memakai border.
- Container Bootstrap, maksimal 1140px, gutter 24px.

## 5. Token CSS dan override Bootstrap 5.3

```css
:root {
  --sf-bg: #F4F7FA;
  --sf-blue: #123A6B;
  --sf-yellow: #FFC21F;
  --sf-ink: #0F1E2E;
  --sf-muted: #4A5B70;
  --sf-line: #D5DEE8;

  --bs-body-bg: var(--sf-bg);
  --bs-body-color: var(--sf-ink);
  --bs-body-font-family: "Plus Jakarta Sans", system-ui, sans-serif;
  --bs-border-color: var(--sf-line);
  --bs-link-color: #123A6B;
  --bs-link-color-rgb: 18, 58, 107;
}
h1, h2, h3 { font-family: "Bricolage Grotesque", system-ui, sans-serif; color: var(--sf-blue); }

.btn-sf {
  --bs-btn-bg: var(--sf-yellow);
  --bs-btn-border-color: var(--sf-yellow);
  --bs-btn-color: var(--sf-ink);
  --bs-btn-hover-bg: #E9AD0C;
  --bs-btn-hover-border-color: #E9AD0C;
  --bs-btn-hover-color: var(--sf-ink);
  --bs-btn-active-bg: #D99F05;
  --bs-btn-active-border-color: #D99F05;
  --bs-btn-active-color: var(--sf-ink);
  font-weight: 600;
  min-height: 48px;
}
.grade {
  display: inline-block;
  padding: 4px 12px 4px 22px;
  background: var(--sf-yellow);
  color: var(--sf-ink);
  font-weight: 600;
  border-radius: 4px;
  clip-path: polygon(12px 0, 100% 0, 100% 100%, 12px 100%, 0 50%);
}
:focus-visible { outline: 3px solid var(--sf-blue); outline-offset: 2px; }
.bg-sf-blue { background: var(--sf-blue); color: #fff; }
.bg-sf-blue :is(h1, h2, h3, a) { color: #fff; }
.bg-sf-blue :focus-visible { outline-color: var(--sf-yellow); }
@media (prefers-reduced-motion: reduce) {
  * { animation: none !important; transition: none !important; scroll-behavior: auto !important; }
}
```

## 6. Wireframe

### Navbar
```
Desktop: [Logo]     Beranda  Tentang  Paket  Portofolio  Blog     [Chat WhatsApp]
HP:      [Logo]                                                   [☰]
```
Latar biru, sticky, menu aktif bergaris bawah kuning. Tambahkan `scroll-margin-top` pada anchor.

### Beranda
```
| H1 (7 kolom)                  | Foto barang asli    |
| jawaban singkat               | dengan label grade  |
| [Chat WhatsApp] [Lihat paket] | (5 kolom)           |
--------------------------------------------------------
Kategori (chip, bisa digeser di HP)
Cara kerja: 1 → 2 → 3 → 4 → 5   (vertikal di HP)
Grade: [A] | [B] | [C] dalam satu tabel
Paket: 3 kolom
Portofolio: grid 3 / 2 / 1
Tips aman (teks) | FAQ (accordion)
Artikel: 3 kolom
CTA blok biru
Footer biru: identitas | menu | kontak | legal
```

### Halaman lain
```
Tentang:     judul → cerita + foto pemilik → nilai → standar cek → area → akun resmi
Paket:       judul → 3 kartu → tabel banding → FAQ → CTA
Portofolio:  judul → filter → grid kartu → CTA "Carikan barang"
Blog:        judul → artikel utama → daftar → paginasi
Artikel:     breadcrumb → H1 → penulis & tanggal → jawaban inti → daftar isi → isi → penulis → terkait
Kontak:      info (5 kolom) | formulir (7 kolom)
```

## 7. Komponen

| Komponen | Basis Bootstrap | Catatan state |
|---|---|---|
| Navbar | `navbar-expand-lg` | aktif, fokus, menu terbuka |
| Tombol | `btn` | utama kuning, sekunder outline biru |
| Kartu barang | `card` | foto 4:3, grade di pojok kiri atas, stempel teks "Terjual" |
| Kartu paket | `card` | rekomendasi diberi border biru 2px dan teks "Paling sering dipilih" hanya bila benar |
| Filter | `btn-group` atau `nav-pills` | `aria-pressed` |
| FAQ | `accordion` | satu terbuka |
| Form | `form-control` | label di atas, pesan error di bawah |
| Breadcrumb | `breadcrumb` | cocok dengan schema |
| Keadaan kosong | teks + tombol | beri langkah berikutnya |

## 8. Gambar dan ikon
- Foto asli dengan cahaya alami, latar polos, tampilkan cacat barang.
- Jangan pakai foto stok untuk portofolio atau testimoni.
- WebP/AVIF, `srcset`, `width` dan `height`, nama file deskriptif.
- OG image 1200×630 per halaman utama: latar biru, judul putih, label kuning.
- Ikon: Bootstrap Icons.

## 9. Gaya bahasa
Santai, sopan, lugas. Sapaan "Kamu".

| Pakai | Hindari |
|---|---|
| Chat WhatsApp | Submit, Klik di sini |
| Lihat paket | Pelajari selengkapnya |
| Ada lecet di sudut kiri | Kondisi mulus 99% tanpa bukti |

## 10. Aksesibilitas dan responsif
- Breakpoint Bootstrap: 576, 768, 992, 1200px.
- Target sentuh minimal 44×44px.
- Kontras teks minimal 4.5:1.
- Skip link "Langsung ke isi", landmark `header`, `nav`, `main`, `footer`.
- Tanpa animasi masuk tiap section.

## 11. Struktur file

```
/
├── index.html  404.html  robots.txt  sitemap.xml  site.webmanifest  favicon.ico
├── tentang/index.html
├── paket/index.html
├── portofolio/index.html
├── blog/index.html
├── blog/[slug]/index.html
├── kontak/index.html
├── kebijakan-privasi/index.html
├── syarat-ketentuan/index.html
├── css/style.css
├── js/main.js
└── img/
```

CDN:
```html
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/css/bootstrap.min.css" rel="stylesheet">
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/js/bootstrap.bundle.min.js" defer></script>
```
Tambahkan atribut `integrity` dan `crossorigin` dari situs resmi Bootstrap.
