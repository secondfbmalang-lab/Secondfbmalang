# PRD: Website Second FB Malang

Versi 1.0 · 23 Desember 2026 · Status: draf untuk disetujui

## 1. Ringkasan produk

**Asumsi:** Second FB Malang adalah usaha jual beli dan titip jual **barang bekas** di Malang yang selama ini berjalan lewat grup dan Marketplace Facebook. Website menjadi "rumah resmi": tempat calon pembeli dan penjual mengecek kepercayaan, paket layanan, dan bukti transaksi, lalu menghubungi lewat WhatsApp.

Semua teks dalam `[KURUNG]` wajib diisi pemilik. Jangan tayang dengan data karangan.

| Data wajib | Isi |
|---|---|
| Domain | `[DOMAIN]` (contoh di dokumen: `https://secondfbmalang.example`) |
| Nama resmi, pemilik | `[NAMA]`, `[PEMILIK]` |
| WhatsApp, email | `[62xxxxxxxxxx]`, `[EMAIL]` |
| Alamat atau area layanan | `[ALAMAT]` atau "Kota Malang, Kab. Malang, Kota Batu" |
| Jam operasional | `[JAM]` |
| Kategori barang | `[mis. HP, laptop, elektronik rumah, furnitur]` |
| Link Facebook, Instagram, Google Business Profile | `[URL]` |

## 2. Tujuan dan ukuran sukses

| Tujuan | Metrik (3 bulan setelah rilis) |
|---|---|
| Mendatangkan chat | Klik WhatsApp ≥ 5% dari sesi |
| Dikenal di pencarian lokal | Muncul di halaman 1 untuk "jual beli barang bekas Malang" (target, bukan jaminan) |
| Membangun kepercayaan | ≥ 12 portofolio transaksi nyata, ≥ 20 ulasan di Google Business Profile |
| Cepat di HP | LCP ≤ 2,5 dtk, INP ≤ 200 ms, CLS ≤ 0,1 (persentil 75) |

## 3. Pengguna

| Persona | Kebutuhan | Kekhawatiran |
|---|---|---|
| Pembeli hemat (mahasiswa, keluarga muda) | Barang layak, harga jelas, bisa cek langsung | Tertipu, kondisi tidak sesuai |
| Penjual (anak kos pindahan, rumah tangga) | Cepat laku tanpa repot | Harga ditekan, uang tidak dibayar |
| Pemilik usaha | Mengelola konten dengan mudah | Biaya dan perawatan |

## 4. Ruang lingkup

**MVP:** HTML statis, Bootstrap 5.3.9, CSS kustom, JavaScript ringan. Kontak lewat WhatsApp.

**Di luar MVP:** login, keranjang, pembayaran online, CMS, chat internal.

Bootstrap 6 masih alpha, jadi belum dipakai.

## 5. Peta situs

```
/                       Beranda
/tentang/               Tentang
/paket/                 Paket
/portofolio/            Portofolio
/blog/                  Daftar artikel
/blog/[slug]/           Detail artikel
/kontak/                Kontak (tombol di navbar)
/kebijakan-privasi/
/syarat-ketentuan/
/404.html
```

Navbar: Beranda, Tentang, Paket, Portofolio, Blog, dan tombol **Chat WhatsApp**.

## 6. Isi setiap halaman

### 6.1 Beranda
1. Hero: H1 "Jual beli barang second di Malang, cek dulu baru bayar", subjudul, tombol "Lihat paket" dan "Chat WhatsApp", foto barang asli.
2. Jawaban singkat 40–60 kata: apa itu Second FB Malang, melayani apa, di mana.
3. Kategori barang.
4. Cara kerja (berurutan): kirim foto → cek kondisi → sepakati harga → COD atau antar → selesai.
5. Penjelasan grade kondisi A, B, C.
6. Ringkasan 3 paket.
7. 3–6 portofolio terbaru.
8. Testimoni asli dengan izin (sembunyikan bila belum ada).
9. Tips aman transaksi.
10. FAQ 5–6 pertanyaan.
11. 3 artikel terbaru.
12. CTA penutup dan footer (nama, alamat/area, telepon, jam, sosial, legal).

### 6.2 Tentang
- Cerita usaha: awal mula, tahun berdiri, alasan.
- Profil pemilik dengan foto asli.
- Visi, misi, nilai (jujur soal kondisi, harga terbuka, respons jelas).
- Standar pengecekan per kategori.
- Area layanan dan peta (dimuat saat diklik).
- Cara memastikan akun dan nomor resmi, untuk mencegah penipuan atas nama usaha.

### 6.3 Paket

| | Titip Jual | Jual Cepat | Carikan Barang |
|---|---|---|---|
| Untuk | Penjual yang ingin harga lebih baik | Penjual yang butuh uang cepat | Pembeli dengan budget tertentu |
| Alur | Kami foto, iklankan, layani peminat | Kami taksir dan beli | Kami cari dan cek |
| Biaya | `[x]%` setelah laku | Harga taksiran | Mulai `Rp[x]` |
| Estimasi | `[x]` hari | `[x]` jam | `[x]` hari |

Tambahkan: rincian termasuk dan tidak termasuk, garansi/retur `[aturan]`, biaya antar, tabel perbandingan, FAQ paket, tombol WhatsApp dengan pesan otomatis per paket.

### 6.4 Portofolio
- Filter berdasarkan kategori.
- Kartu: foto, nama barang, kategori, grade, bulan terjual, area, catatan singkat.
- Harga hanya bila pelanggan setuju. Wajah, nomor HP, plat nomor, dan IMEI disamarkan.
- Keadaan kosong: "Belum ada barang di kategori ini. Chat kami untuk dicarikan."

### 6.5 Blog
- Daftar: judul, ringkasan, penulis, tanggal terbit dan diperbarui, waktu baca, paginasi.
- Detail: breadcrumb, H1, jawaban inti di awal, daftar isi, subjudul, foto sendiri, sumber, profil penulis, artikel terkait, CTA.
- Rencana 6 artikel awal:
  1. Cara cek HP second sebelum COD di Malang
  2. Checklist membeli laptop bekas untuk mahasiswa
  3. Tips foto barang bekas agar cepat laku
  4. Modus penipuan jual beli di Facebook dan cara menghindarinya
  5. Cara menentukan harga barang second
  6. Perabot kos bekas: apa yang layak dibeli

### 6.6 Kontak, legal, 404
- Kontak: WhatsApp, email, jam, area. Formulir menyusun pesan WhatsApp tanpa menyimpan data.
- Privasi: data yang dikumpulkan, tujuan, pihak ketiga, hak pengguna (mengacu UU No. 27 Tahun 2022 tentang PDP).
- Syarat: barang terlarang (curian, palsu, tanpa dokumen yang disyaratkan), aturan titip jual, komisi, retur.
- 404: penjelasan singkat dan tautan ke Beranda, Paket, Portofolio.

## 7. Kebutuhan fungsional

| ID | Kebutuhan | Kriteria diterima |
|---|---|---|
| F1 | Navbar responsif | Collapse di < 992px, halaman aktif diberi `aria-current="page"` |
| F2 | Tombol WhatsApp | `https://wa.me/[nomor]?text=` berisi konteks halaman atau paket |
| F3 | Filter portofolio | Jalan tanpa reload; tanpa JS semua barang tetap tampil |
| F4 | FAQ accordion | Bootstrap accordion, teks ada di HTML, bisa dipakai keyboard |
| F5 | Formulir | Label jelas, validasi dengan pesan yang menjelaskan perbaikan |
| F6 | Analitik | Event `klik_whatsapp`, `pilih_paket`, `filter_portofolio` |

## 8. Kebutuhan non-fungsional
- Aksesibilitas WCAG 2.2 AA.
- HTTPS, header keamanan (CSP, HSTS, `X-Content-Type-Options`, `Referrer-Policy`).
- Gambar WebP/AVIF dengan `width` dan `height`; hero tidak di-lazy-load.
- Berat halaman awal < 1 MB.
- Lolos validator HTML W3C.

## 9. SEO, AEO, GEO

### 9.1 Prinsip
Google menyatakan optimasi untuk fitur AI generatifnya tetap bagian dari SEO. Tidak ada schema khusus atau `llms.txt` yang diwajibkan. Fokus pada halaman yang bisa dirayapi, konten asli, dan reputasi nyata.

Referensi: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide

### 9.2 SEO teknis dan on-page
- Satu H1 per halaman, heading berurutan, URL pendek huruf kecil.
- `<title>` ±50–60 karakter dan meta description ±140–160 karakter, unik per halaman (panduan praktis, bukan batas resmi).
- Canonical absolut, `lang="id"`, teks utama ada di HTML (tidak disuntik JS).
- Internal link deskriptif, alt text sesuai isi gambar.
- `sitemap.xml` berisi URL kanonik dan `lastmod` yang akurat.
- Daftar ke Google Search Console dan Bing Webmaster Tools.
- Tanpa meta keywords.

| Halaman | Title | Kata kunci utama |
|---|---|---|
| Beranda | Jual Beli Barang Second Malang \| Second FB Malang | jual beli barang second Malang |
| Tentang | Tentang Kami \| Second FB Malang | second FB Malang |
| Paket | Paket Titip Jual Barang Bekas di Malang | titip jual barang bekas Malang |
| Portofolio | Barang Second Terjual di Malang | barang bekas Malang |
| Blog | Tips Jual Beli Barang Bekas \| Second FB Malang | tips beli barang second |

### 9.3 SEO lokal
- Buat dan verifikasi Google Business Profile.
- Nama, alamat, telepon sama persis di website, Google, dan Facebook.
- Jika tanpa toko fisik, daftarkan sebagai bisnis area layanan dan jangan tampilkan alamat rumah.
- Minta ulasan jujur tanpa imbalan.

### 9.4 AEO (jawaban langsung)
- Subjudul berbentuk pertanyaan nyata, dijawab langsung di kalimat pertama.
- Tabel untuk perbandingan, daftar bernomor untuk langkah.
- Sebut fakta spesifik: area, jam, biaya, syarat.

Contoh FAQ (lengkapi jawaban sesuai aturan usaha): Bisa COD di Malang? Berapa komisi titip jual? Apa arti grade A, B, C? Apakah ada garansi? Barang apa yang tidak diterima? Bagaimana menghindari penipu yang mengaku admin?

### 9.5 GEO (dikutip mesin AI)
- Konten dari pengalaman sendiri: hasil cek barang, foto asli, kisaran harga bertanggal.
- Penulis dan tanggal terlihat.
- Identitas usaha konsisten di semua kanal.
- Penyebutan alami dari media atau komunitas Malang, tanpa rekayasa.

### 9.6 robots.txt

```
User-agent: *
Allow: /

# Crawler pencarian AI (diizinkan)
User-agent: OAI-SearchBot
User-agent: Claude-SearchBot
User-agent: PerplexityBot
Allow: /

# Opsional: tolak pemakaian untuk pelatihan model
# User-agent: GPTBot
# User-agent: ClaudeBot
# User-agent: Google-Extended
# Disallow: /

Sitemap: https://secondfbmalang.example/sitemap.xml
```

Jika nanti ada `Disallow` di grup `*`, ulangi di grup bernama, karena crawler hanya mengikuti grup yang paling cocok. Cek dokumentasi tiap penyedia sebelum rilis.

`llms.txt` bersifat opsional. Google Search tidak memakainya; buat hanya bila ingin, tanpa berharap efek peringkat.

## 10. Meta tag, Open Graph, dan schema

### 10.1 Template `<head>`

```html
<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Jual Beli Barang Second Malang | Second FB Malang</title>
  <meta name="description" content="Jual, beli, dan titip jual barang second di Malang. Kondisi dijelaskan jujur, bisa cek langsung, respons lewat WhatsApp.">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <link rel="canonical" href="https://secondfbmalang.example/">
  <meta name="theme-color" content="#123A6B">

  <meta property="og:type" content="website">
  <meta property="og:locale" content="id_ID">
  <meta property="og:site_name" content="Second FB Malang">
  <meta property="og:title" content="Jual Beli Barang Second Malang">
  <meta property="og:description" content="Cek dulu, baru bayar. Jual, beli, dan titip jual di Malang.">
  <meta property="og:url" content="https://secondfbmalang.example/">
  <meta property="og:image" content="https://secondfbmalang.example/img/og-beranda.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Barang second pilihan dari Second FB Malang">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Jual Beli Barang Second Malang">
  <meta name="twitter:description" content="Cek dulu, baru bayar.">
  <meta name="twitter:image" content="https://secondfbmalang.example/img/og-beranda.jpg">

  <link rel="icon" href="/favicon.ico" sizes="32x32">
  <link rel="icon" href="/img/icon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/img/apple-touch-icon.png">
  <link rel="manifest" href="/site.webmanifest">
</head>
```

Artikel memakai `og:type="article"` ditambah `article:published_time`, `article:modified_time`, dan `article:author`.

### 10.2 JSON-LD Beranda

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Store",
      "@id": "https://secondfbmalang.example/#bisnis",
      "name": "Second FB Malang",
      "url": "https://secondfbmalang.example/",
      "logo": "https://secondfbmalang.example/img/logo.png",
      "image": "https://secondfbmalang.example/img/og-beranda.jpg",
      "telephone": "+62[NOMOR]",
      "email": "[EMAIL]",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "[ALAMAT]",
        "addressLocality": "Malang",
        "addressRegion": "Jawa Timur",
        "postalCode": "[KODEPOS]",
        "addressCountry": "ID"
      },
      "geo": { "@type": "GeoCoordinates", "latitude": "[LAT]", "longitude": "[LNG]" },
      "areaServed": ["Kota Malang", "Kabupaten Malang", "Kota Batu"],
      "openingHoursSpecification": [{
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
        "opens": "[09:00]",
        "closes": "[20:00]"
      }],
      "sameAs": ["[URL_FACEBOOK]", "[URL_INSTAGRAM]"]
    },
    {
      "@type": "WebSite",
      "@id": "https://secondfbmalang.example/#website",
      "url": "https://secondfbmalang.example/",
      "name": "Second FB Malang",
      "inLanguage": "id-ID",
      "publisher": { "@id": "https://secondfbmalang.example/#bisnis" }
    },
    {
      "@type": "WebPage",
      "@id": "https://secondfbmalang.example/#webpage",
      "url": "https://secondfbmalang.example/",
      "name": "Jual Beli Barang Second Malang",
      "isPartOf": { "@id": "https://secondfbmalang.example/#website" },
      "about": { "@id": "https://secondfbmalang.example/#bisnis" }
    }
  ]
}
</script>
```

Tanpa toko fisik: ganti `Store` menjadi `Organization`, hapus `geo` dan jam buka. Rich result LocalBusiness Google mensyaratkan alamat.

### 10.3 Schema per halaman

| Halaman | Tipe | Catatan |
|---|---|---|
| Semua kecuali Beranda | `BreadcrumbList` | Sesuai breadcrumb terlihat |
| Tentang | `AboutPage`, `Person` | Profil pemilik |
| Paket | `Service`, `OfferCatalog`, `Offer` | Harga hanya bila tampil di halaman, `priceCurrency: IDR` |
| Portofolio | `CollectionPage`, `ItemList` | Barang terjual jangan ditandai masih tersedia |
| Blog | `Blog` | |
| Artikel | `BlogPosting` | headline, image, author, datePublished, dateModified |
| Kontak | `ContactPage` | |

Contoh artikel:

```json
{
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "Cara Cek HP Second Sebelum COD di Malang",
  "image": ["https://secondfbmalang.example/img/blog/cek-hp.jpg"],
  "datePublished": "[2027-01-10T09:00:00+07:00]",
  "dateModified": "[2027-01-10T09:00:00+07:00]",
  "author": { "@type": "Person", "name": "[PENULIS]", "url": "https://secondfbmalang.example/tentang/" },
  "publisher": { "@id": "https://secondfbmalang.example/#bisnis" },
  "mainEntityOfPage": "https://secondfbmalang.example/blog/cek-hp-second/"
}
```

**Aturan schema (kondisi 2026–2027)**
- `FAQPage`: opsional. Rich result FAQ sudah tidak tampil di Google sejak 7 Mei 2026.
- `HowTo`: jangan diharapkan tampil sebagai rich result.
- `aggregateRating`/`review` tentang usaha sendiri: jangan dipasang untuk mengejar bintang.
- Isi schema harus sama dengan yang terlihat di halaman.
- Uji dengan Rich Results Test dan validator.schema.org.

## 11. Jadwal

| Minggu | Pekerjaan |
|---|---|
| 1 | Kumpulkan data, foto, setujui PRD dan desain |
| 2 | Slicing Beranda, Tentang, Paket |
| 3 | Portofolio, Blog, halaman legal |
| 4 | SEO, uji perangkat, rilis |

## 12. Checklist rilis
- [ ] Tidak ada `[placeholder]` atau domain `.example`
- [ ] Semua link dan tombol WhatsApp berfungsi
- [ ] Diuji di 360, 768, 1280px
- [ ] Lighthouse Performance, Accessibility, SEO ≥ 90
- [ ] Schema lolos validator, pratinjau Open Graph benar
- [ ] Sitemap dikirim, analitik aktif

## 13. Risiko

| Risiko | Mitigasi |
|---|---|
| Nama mengandung "FB" bisa dikira resmi Facebook; potensi masalah merek | Tulis "tidak berafiliasi dengan Meta/Facebook" di footer; pertimbangkan nama lain sebelum beli domain |
| Penipuan mengatasnamakan usaha | Halaman nomor dan akun resmi |
| Barang curian atau bermasalah | Cek identitas penjual dan dokumen, simpan seperlunya sesuai privasi |
| Konten berhenti diperbarui | Minimal 2 artikel dan 4 portofolio per bulan |
