// Second FB Malang - Lightweight Interactions
(function () {
  'use strict';

  // 1. Sticky navbar shadow on scroll
  var navbar = document.querySelector('.sf-navbar');
  if (navbar) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 12) {
        navbar.classList.add('is-scrolled');
      } else {
        navbar.classList.remove('is-scrolled');
      }
    }, { passive: true });
  }

  // 2. Analytics helper (F6)
  function trackEvent(eventName, params) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, params || {});
    }
    if (window.dataLayer && Array.isArray(window.dataLayer)) {
      window.dataLayer.push(Object.assign({ event: eventName }, params || {}));
    }
  }

  document.addEventListener('click', function (e) {
    var waLink = e.target.closest('a[data-track="klik_whatsapp"]');
    if (waLink) {
      trackEvent('klik_whatsapp', {
        sumber: waLink.getAttribute('data-source') || 'umum'
      });
    }

    var paketLink = e.target.closest('a[data-track="pilih_paket"]');
    if (paketLink) {
      trackEvent('pilih_paket', {
        paket: paketLink.getAttribute('data-paket') || ''
      });
    }
  });

  // 3. Portfolio category filter (F3)
  var filterButtons = document.querySelectorAll('[data-filter-btn]');
  var portfolioItems = document.querySelectorAll('[data-portfolio-item]');
  var emptyState = document.getElementById('portfolio-empty');

  if (filterButtons.length > 0 && portfolioItems.length > 0) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var selected = btn.getAttribute('data-filter-btn');

        filterButtons.forEach(function (b) {
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
        });

        var visibleCount = 0;
        portfolioItems.forEach(function (item) {
          var category = item.getAttribute('data-category');
          if (selected === 'semua' || category === selected) {
            item.classList.remove('d-none');
            visibleCount++;
          } else {
            item.classList.add('d-none');
          }
        });

        if (emptyState) {
          if (visibleCount === 0) {
            emptyState.classList.remove('d-none');
          } else {
            emptyState.classList.add('d-none');
          }
        }

        trackEvent('filter_portofolio', { kategori: selected });
      });
    });
  }

  // 4. Contact form -> compose WhatsApp message without storing data (F5)
  var contactForm = document.getElementById('kontak-form');
  if (contactForm) {
    var layananSelect = document.getElementById('layanan');
    var pembelianFields = document.getElementById('pembelian-fields');
    if (layananSelect && pembelianFields) {
      layananSelect.addEventListener('change', function () {
        if (layananSelect.value === 'Pembelian Sepatu') {
          pembelianFields.classList.remove('d-none');
        } else {
          pembelianFields.classList.add('d-none');
        }
      });
    }

    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      var nama = document.getElementById('nama');
      var layanan = document.getElementById('layanan');
      var pesan = document.getElementById('pesan');
      var pengiriman = document.getElementById('pengiriman');
      var waPembeli = document.getElementById('wa-pembeli');
      var alamatLengkap = document.getElementById('alamat-lengkap');
      var pembayaran = document.getElementById('pembayaran');
      var isValid = true;

      function setError(input, errId, msg) {
        var errEl = document.getElementById(errId);
        if (msg) {
          input.setAttribute('aria-invalid', 'true');
          if (errEl) {
            errEl.textContent = msg;
            errEl.classList.remove('d-none');
          }
          isValid = false;
        } else {
          input.removeAttribute('aria-invalid');
          if (errEl) {
            errEl.textContent = '';
            errEl.classList.add('d-none');
          }
        }
      }

      if (!nama.value.trim()) {
        setError(nama, 'err-nama', 'Tuliskan nama panggilanmu agar kami tahu harus menyapa siapa.');
      } else {
        setError(nama, 'err-nama', '');
      }

      if (!layanan.value) {
        setError(layanan, 'err-layanan', 'Pilih salah satu keperluan terlebih dahulu.');
      } else {
        setError(layanan, 'err-layanan', '');
      }

      if (layanan.value === 'Pembelian Sepatu') {
        if (!pengiriman.value) {
          setError(pengiriman, 'err-pengiriman', 'Pilih jenis pengiriman (J&T Express, SiCepat, atau COD).');
        } else {
          setError(pengiriman, 'err-pengiriman', '');
        }

        if (!waPembeli.value.trim() || waPembeli.value.trim().length < 9) {
          setError(waPembeli, 'err-wa-pembeli', 'Masukkan nomor WhatsApp pembeli yang aktif.');
        } else {
          setError(waPembeli, 'err-wa-pembeli', '');
        }

        if (!alamatLengkap.value.trim() || alamatLengkap.value.trim().length < 25) {
          setError(alamatLengkap, 'err-alamat', 'Alamat belum lengkap (minimal 25 karakter). Sertakan nama jalan, RT/RW, kelurahan, kecamatan, dan kota/kabupaten.');
        } else {
          setError(alamatLengkap, 'err-alamat', '');
        }

        if (!pembayaran.value) {
          setError(pembayaran, 'err-pembayaran', 'Pilih metode pembayaran terlebih dahulu: Langsung Lunas atau DP 50%.');
        } else {
          setError(pembayaran, 'err-pembayaran', '');
        }
      }

      if (!pesan.value.trim() || pesan.value.trim().length < 10) {
        setError(pesan, 'err-pesan', 'Jelaskan barang atau pertanyaanmu minimal 10 karakter.');
      } else {
        setError(pesan, 'err-pesan', '');
      }

      if (!isValid) return;

      var waNumber = contactForm.getAttribute('data-wa') || '6285730614552';
      var text = 'Halo Second FB Malang, saya ' + nama.value.trim() +
        '. Keperluan: ' + layanan.value;
      if (layanan.value === 'Pembelian Sepatu') {
        text += '. Pengiriman: ' + pengiriman.value +
          '. Pembayaran: ' + pembayaran.value +
          '. No. WA Pembeli: ' + waPembeli.value.trim() +
          '. Alamat Lengkap: ' + alamatLengkap.value.trim();
      }
      text += '. Detail: ' + pesan.value.trim();

      trackEvent('klik_whatsapp', { sumber: 'formulir_kontak' });
      window.open('https://wa.me/' + waNumber + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
    });
  }

  // 5. Lazy load map on click (About page)
  var mapBtn = document.getElementById('load-map-btn');
  var mapContainer = document.getElementById('map-container');
  if (mapBtn && mapContainer) {
    mapBtn.addEventListener('click', function () {
      mapContainer.innerHTML = '<div class="p-4 bg-white border rounded-3 text-center">' +
        '<p class="mb-2 fw-semibold">Area Layanan: Kota Malang, Kab. Malang, dan Kota Batu</p>' +
        '<p class="mb-0 text-muted-sf small">Titik COD disepakati bersama via WhatsApp di tempat umum yang aman.</p>' +
        '</div>';
    });
  }
})();
