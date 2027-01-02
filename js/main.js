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
    var pengirimanSelect = document.getElementById('pengiriman');
    var nonShopeeFields = document.getElementById('non-shopee-fields');
    if (layananSelect && pembelianFields) {
      layananSelect.addEventListener('change', function () {
        if (layananSelect.value === 'Pembelian Sepatu') {
          pembelianFields.classList.remove('d-none');
        } else {
          pembelianFields.classList.add('d-none');
        }
      });
    }
    if (pengirimanSelect && nonShopeeFields) {
      pengirimanSelect.addEventListener('change', function () {
        if (pengirimanSelect.value === 'Shopee SPX (Biaya Admin 15%)') {
          nonShopeeFields.classList.add('d-none');
        } else {
          nonShopeeFields.classList.remove('d-none');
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
          setError(pengiriman, 'err-pengiriman', 'Pilih jenis pengiriman (J&T Express, SiCepat, Shopee SPX, atau COD).');
        } else {
          setError(pengiriman, 'err-pengiriman', '');
        }

        var isShopee = pengiriman.value === 'Shopee SPX (Biaya Admin 15%)';
        if (!isShopee) {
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
        } else {
          setError(waPembeli, 'err-wa-pembeli', '');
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
          '. Pembayaran: ' + pembayaran.value;
        if (pengiriman.value !== 'Shopee SPX (Biaya Admin 15%)') {
          text += '. No. WA Pembeli: ' + waPembeli.value.trim() +
            '. Alamat Lengkap: ' + alamatLengkap.value.trim();
        }
      }
      text += '. Detail: ' + pesan.value.trim();

      trackEvent('klik_whatsapp', { sumber: 'formulir_kontak' });

      // Mark pending ordered items as SOLD in localStorage
      if (layanan.value === 'Pembelian Sepatu') {
        try {
          var pending = JSON.parse(sessionStorage.getItem('sf_pending_order') || '[]');
          if (pending.length > 0) {
            var soldList = JSON.parse(localStorage.getItem('sf_sold_items') || '[]');
            pending.forEach(function (itemName) {
              if (soldList.indexOf(itemName) === -1) soldList.push(itemName);
            });
            localStorage.setItem('sf_sold_items', JSON.stringify(soldList));
            sessionStorage.removeItem('sf_pending_order');
          }
        } catch (err) {}
      }

      window.open('https://wa.me/' + waNumber + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
    });

    // Auto-fill from Katalog cart (?pesanan=...)
    var urlParams = new URLSearchParams(window.location.search);
    var pesananParam = urlParams.get('pesanan');
    if (pesananParam && layananSelect && pembelianFields) {
      layananSelect.value = 'Pembelian Sepatu';
      pembelianFields.classList.remove('d-none');
      var pesanEl = document.getElementById('pesan');
      if (pesanEl) {
        pesanEl.value = pesananParam;
      }
    }
  }

  // 5. Katalog Cart with Mandatory Size Selection
  var portfolioGrid = document.getElementById('portfolio-grid');
  if (portfolioGrid) {
    var cart = [];
    var cards = portfolioGrid.querySelectorAll('[data-portfolio-item]');

    function parsePrice(str) {
      var num = parseInt((str || '').replace(/[^0-9]/g, ''), 10);
      return isNaN(num) ? 0 : num;
    }

    function formatRupiah(num) {
      return 'Rp' + num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    }

    function parseSizes(stampText) {
      var match = (stampText || '').match(/Sz\s*([0-9,\s]+)/i);
      if (match && match[1]) {
        return match[1].split(',').map(function (s) { return s.trim(); }).filter(Boolean);
      }
      return ['All Size / Konfirmasi'];
    }

    // Create sticky cart bar
    var cartBar = document.createElement('div');
    cartBar.id = 'sf-cart-bar';
    cartBar.className = 'fixed-bottom bg-white border-top shadow-lg py-3 d-none';
    cartBar.style.zIndex = '1050';
    cartBar.innerHTML =
      '<div class="container">' +
        '<div class="d-flex flex-wrap align-items-center justify-content-between gap-3">' +
          '<div>' +
            '<div class="fw-bold text-primary" id="sf-cart-summary">0 sepatu di keranjang</div>' +
            '<div class="small text-muted-sf" id="sf-cart-items-list"></div>' +
          '</div>' +
          '<div class="d-flex align-items-center gap-2">' +
            '<button type="button" class="btn btn-outline-secondary btn-sm" id="sf-cart-clear">Kosongkan</button>' +
            '<a href="/kontak/" class="btn btn-sf btn-sm" id="sf-cart-checkout">Lanjut ke Pesanan <i class="bi bi-arrow-right" aria-hidden="true"></i></a>' +
          '</div>' +
        '</div>' +
      '</div>';
    document.body.appendChild(cartBar);

    function renderCart() {
      var summaryEl = document.getElementById('sf-cart-summary');
      var listEl = document.getElementById('sf-cart-items-list');
      var checkoutEl = document.getElementById('sf-cart-checkout');

      if (cart.length === 0) {
        cartBar.classList.add('d-none');
        document.body.style.paddingBottom = '';
        return;
      }

      cartBar.classList.remove('d-none');
      document.body.style.paddingBottom = '96px';

      var total = 0;
      var lines = [];
      cart.forEach(function (item) {
        total += item.price;
        lines.push(item.name + ' (Sz ' + item.size + ' - ' + formatRupiah(item.price) + ')');
      });

      summaryEl.textContent = cart.length + ' sepatu dipilih · Total: ' + formatRupiah(total);
      listEl.textContent = lines.join(' | ');

      var pesananText = 'Saya ingin memesan:\n- ' + lines.join('\n- ') + '\nTotal: ' + formatRupiah(total);
      checkoutEl.href = '/kontak/?pesanan=' + encodeURIComponent(pesananText);
    }

    document.getElementById('sf-cart-checkout').addEventListener('click', function () {
      try {
        var names = cart.map(function (item) { return item.name; });
        sessionStorage.setItem('sf_pending_order', JSON.stringify(names));
      } catch (err) {}
    });

    document.getElementById('sf-cart-clear').addEventListener('click', function () {
      cart = [];
      renderCart();
    });

    cards.forEach(function (card) {
      var body = card.querySelector('.p-3');
      var titleEl = card.querySelector('h2');
      var priceEl = card.querySelector('.fw-bold.text-primary');
      var stampEl = card.querySelector('.sf-sold-stamp');
      if (!body || !titleEl) return;

      var name = titleEl.textContent.trim();
      var price = priceEl ? parsePrice(priceEl.textContent) : 0;
      var sizes = parseSizes(stampEl ? stampEl.textContent : '');

      var isSold = (stampEl && stampEl.textContent.trim().toUpperCase() === 'SOLD');
      try {
        var soldItems = JSON.parse(localStorage.getItem('sf_sold_items') || '[]');
        if (soldItems.indexOf(name) !== -1) isSold = true;
      } catch (err) {}

      if (isSold && stampEl) {
        stampEl.textContent = 'SOLD';
        stampEl.style.background = '#B42318';
      }

      var controls = document.createElement('div');
      controls.className = 'mt-3 pt-3 border-top';

      if (isSold) {
        var soldBtn = document.createElement('button');
        soldBtn.type = 'button';
        soldBtn.className = 'btn btn-secondary btn-sm w-100';
        soldBtn.disabled = true;
        soldBtn.textContent = 'SOLD (Sudah Dipesan)';
        controls.appendChild(soldBtn);
        body.appendChild(controls);
        return;
      }

      var select = document.createElement('select');
      select.className = 'form-select form-select-sm mb-2';
      select.setAttribute('aria-label', 'Pilih ukuran untuk ' + name);
      var defaultOpt = document.createElement('option');
      defaultOpt.value = '';
      defaultOpt.textContent = 'Pilih Size...';
      select.appendChild(defaultOpt);

      sizes.forEach(function (sz) {
        var opt = document.createElement('option');
        opt.value = sz;
        opt.textContent = 'Size ' + sz;
        select.appendChild(opt);
      });

      var errDiv = document.createElement('div');
      errDiv.className = 'sf-error-text d-none mb-2';
      errDiv.textContent = 'Pilih size terlebih dahulu.';

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-sf btn-sm w-100';
      btn.innerHTML = '<i class="bi bi-cart-plus" aria-hidden="true"></i> Tambah ke Keranjang';

      btn.addEventListener('click', function () {
        if (!select.value) {
          errDiv.classList.remove('d-none');
          select.focus();
          return;
        }
        errDiv.classList.add('d-none');
        cart.push({ name: name, price: price, size: select.value });
        renderCart();
      });

      select.addEventListener('change', function () {
        if (select.value) errDiv.classList.add('d-none');
      });

      controls.appendChild(select);
      controls.appendChild(errDiv);
      controls.appendChild(btn);
      body.appendChild(controls);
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
