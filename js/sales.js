/**
 * SIG KELAUTAN & GARAM PAMEKASAN - Sales & Intercity Logistics Module
 * Fitur Penjualan Hasil Laut & Garam, Ekspedisi Luar Kota, Surat Jalan (DO), dan Pelacakan Rute
 */

window.MarineSales = {
  orders: [],
  trackingMap: null,
  activeRoutePolyline: null,
  checkpointMarkers: [],
  activeFilterStatus: 'ALL',
  searchQuery: '',

  init: function() {
    console.log("🚚 Menginisialisasi Modul Penjualan & Ekspedisi Luar Kota Pamekasan...");
    
    // Load initial orders
    if (window.MarineSaltData && window.MarineSaltData.initialSalesOrders) {
      this.orders = JSON.parse(JSON.stringify(window.MarineSaltData.initialSalesOrders));
    }

    this.renderCommodityCatalog();
    this.populateFormDropdowns();
    this.bindFormEvents();
    this.renderOrdersTable();
    this.updateSalesKPIs();
    this.initTrackingMap();

    // Default calculation
    this.calculateCurrentForm();
  },

  // 1. Render Kartu Katalog Produk Hasil Laut & Garam Siap Jual
  renderCommodityCatalog: function() {
    const container = document.getElementById('sales-catalog-container');
    if (!container || !window.MarineSaltData) return;

    const biotaList = window.MarineSaltData.marineBiota ? window.MarineSaltData.marineBiota.commodities : [];
    
    // Tambahkan 2 produk Garam
    const products = [
      ...biotaList,
      {
        id: "garam_k1",
        name: "Garam Industri Madura K1 (>97% NaCl)",
        shortName: "Garam Industri K1",
        category: "Komoditas Garam Pesisir Pamekasan",
        icon: "🧂",
        pricePerKg: 1650,
        priceRange: "Rp 1.500 - Rp 1.850/kg",
        annualProductionTon: 98000,
        marginPercent: 35,
        shelfLife: "24 Bulan (Gudang Kering)",
        destinationPref: "Surabaya, Semarang, Jakarta, Cilegon",
        originCenter: "GGN Bunder & KUGAR Pademawu-Galis",
        grade: "SNI 0303:2020 (NaCl ≥97.0%)",
        description: "Garam meja kristalisasi HDPE putih bersih untuk kebutuhan pabrik pangan, tekstil, dan industri kimia luar kota."
      },
      {
        id: "garam_k2",
        name: "Garam Konsumsi Beryodium K2 (94-97% NaCl)",
        shortName: "Garam Konsumsi K2",
        category: "Komoditas Garam Pesisir Pamekasan",
        icon: "🧂",
        pricePerKg: 1450,
        priceRange: "Rp 1.350 - Rp 1.600/kg",
        annualProductionTon: 58000,
        marginPercent: 32,
        shelfLife: "24 Bulan (Kering Terlindung)",
        destinationPref: "Surabaya, Malang, Solo, Banjarmasin",
        originCenter: "Hub KUGAR Galis & PPI Branta",
        grade: "SNI 3556:2016 (Beryodium KIO3)",
        description: "Garam konsumsi dapur keluarga beryodium tinggi untuk pasar ritel dan industri olahan makanan se-Indonesia."
      }
    ];

    const productImages = {
      udang_vaname: "images/menu_udang.jpg?v=3.1",
      rajungan: "images/menu_rajungan.jpg?v=3.1",
      kerapu_cantang: "images/menu_kerapu.jpg?v=3.1",
      cumi_serit: "images/menu_cumi.jpg?v=3.1",
      lorjuk_madura: "images/menu_lorjuk.jpg?v=3.1",
      tongkol_cakalang: "images/menu_tongkol.jpg?v=3.1",
      lobster_mutiara: "images/menu_lobster.jpg?v=3.1",
      rumput_laut: "images/menu_rumput_laut.jpg?v=3.1",
      garam_k1: "images/menu_garam.jpg?v=3.1",
      garam_k2: "images/menu_garam_k2.jpg?v=3.1"
    };

    let html = '';
    products.forEach(p => {
      const imgUrl = productImages[p.id] || "images/user_avatar.jpg?v=3.1";
      html += `
        <div class="glass-card rounded-xl overflow-hidden border border-cyan-500/20 hover:border-cyan-400 transition-all flex flex-col justify-between group shadow-lg">
          <div>
            <!-- Real Product Photo: M. Zamroni Khoir A. Memegang Menu Segar -->
            <div class="relative h-44 w-full overflow-hidden bg-slate-900">
              <img src="${imgUrl}" alt="${p.name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" onerror="this.src='images/user_avatar.jpg?v=3.1'">
              <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/25 to-transparent"></div>
              
              <!-- Badges -->
              <span class="absolute top-2 left-2 text-xl p-1 rounded-lg bg-slate-950/70 border border-slate-700/60 backdrop-blur-sm shadow">${p.icon}</span>
              <span class="absolute top-2 right-2 px-2 py-0.5 rounded text-[10px] font-bold bg-cyan-950/90 text-cyan-300 border border-cyan-500/40 backdrop-blur-sm shadow">
                ${p.grade.split(' ')[0]}
              </span>

              <!-- Label Menu Segar -->
              <div class="absolute bottom-2 left-2.5 right-2.5 flex items-end justify-between">
                <div>
                  <h4 class="font-extrabold text-white text-sm group-hover:text-cyan-300 transition-colors drop-shadow truncate max-w-[210px]">${p.shortName || p.name}</h4>
                  <span class="text-[10px] text-cyan-200 drop-shadow">${p.category}</span>
                </div>
                <div class="flex items-center gap-1 px-1.5 py-0.5 rounded bg-emerald-950/90 border border-emerald-500/40 text-[9px] font-bold text-emerald-300 backdrop-blur-sm shadow">
                  <span>✨</span> <span>Segar</span>
                </div>
              </div>
            </div>
            
            <div class="p-3">
              <!-- Penanggung Jawab / Pemegang Hasil Segar (Foto Wajah M. Zamroni Khoir A.) -->
              <div class="flex items-center gap-2 px-2.5 py-1.5 bg-slate-950/80 rounded-lg border border-cyan-500/20 mb-2.5">
                <img src="images/user_avatar.jpg?v=3.1" alt="M. Zamroni Khoir A." class="w-7 h-7 rounded-full object-cover object-center border border-cyan-400 shadow-sm shrink-0">
                <div class="text-[10px] leading-tight truncate">
                  <span class="text-white font-bold block truncate">M. Zamroni Khoir A.</span>
                  <span class="text-cyan-300 text-[9px]">Hasil Tangkapan & Panen Segar</span>
                </div>
              </div>

              <p class="text-[11px] text-slate-300 line-clamp-2 mb-2 leading-relaxed">${p.description}</p>
              
              <div class="space-y-1 text-[10px] bg-slate-950/60 p-2 rounded border border-slate-800/80 mb-2 font-mono">
                <div class="flex justify-between text-slate-300">
                  <span>Harga Dasar:</span>
                  <strong class="text-emerald-400 font-bold">Rp ${Number(p.pricePerKg).toLocaleString('id-ID')}/kg</strong>
                </div>
                <div class="flex justify-between text-slate-400">
                  <span>Asal Sentra:</span>
                  <span class="text-slate-200 truncate max-w-[150px]">${p.originCenter}</span>
                </div>
                <div class="flex justify-between text-slate-400">
                  <span>Tujuan Favorit:</span>
                  <span class="text-cyan-300 truncate max-w-[150px]">${p.destinationPref}</span>
                </div>
              </div>
            </div>
          </div>

          <div class="p-3 pt-0">
            <button onclick="window.MarineSales.selectProductForSale('${p.id}')" class="w-full py-1.5 px-3 rounded-lg bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md shadow-cyan-600/30 transition-all">
              <span>🛒</span> <span>Pilih untuk Dijual & Kirim</span>
            </button>
          </div>
        </div>
      `;
    });

    container.innerHTML = html;
  },

  // 2. Populate Dropdowns di Form Penjualan
  populateFormDropdowns: function() {
    const commSelect = document.getElementById('sales-commodity-select');
    const destSelect = document.getElementById('sales-destination-select');
    const modeSelect = document.getElementById('sales-transport-select');
    const originSelect = document.getElementById('sales-origin-select');

    if (!window.MarineSaltData) return;

    // Commodities
    if (commSelect) {
      let options = `
        <optgroup label="Makhluk Lautan (Biota Laut Pamekasan)">
      `;
      if (window.MarineSaltData.marineBiota) {
        window.MarineSaltData.marineBiota.commodities.forEach(c => {
          options += `<option value="${c.id}" data-price="${c.pricePerKg}" data-name="${c.name}" data-margin="${c.marginPercent}">${c.icon} ${c.shortName} (Rp ${Number(c.pricePerKg).toLocaleString('id-ID')}/kg)</option>`;
        });
      }
      options += `
        </optgroup>
        <optgroup label="Hasil Garam Pesisir Pamekasan">
          <option value="garam_k1" data-price="1650" data-name="Garam Industri Madura K1 (>97% NaCl)" data-margin="35">🧂 Garam Industri K1 (Rp 1.650/kg)</option>
          <option value="garam_k2" data-price="1450" data-name="Garam Konsumsi Beryodium K2" data-margin="32">🧂 Garam Konsumsi K2 (Rp 1.450/kg)</option>
        </optgroup>
      `;
      commSelect.innerHTML = options;
    }

    // Destinations
    if (destSelect && window.MarineSaltData.intercityLogistics) {
      let options = '';
      window.MarineSaltData.intercityLogistics.destinations.forEach(d => {
        options += `<option value="${d.id}" data-dist="${d.distanceKm}" data-rate="${d.baseRatePerKg}" data-hours="${d.estimatedHours}">${d.name} [±${d.distanceKm} km - ${d.estimatedHours} jam]</option>`;
      });
      destSelect.innerHTML = options;
    }

    // Transport Modes
    if (modeSelect && window.MarineSaltData.intercityLogistics) {
      let options = '';
      window.MarineSaltData.intercityLogistics.transportModes.forEach(m => {
        options += `<option value="${m.id}" data-mult="${m.rateMultiplier}" data-pack="${m.packagingCostPerKg}">${m.icon} ${m.name}</option>`;
      });
      modeSelect.innerHTML = options;
    }

    // Origins
    if (originSelect && window.MarineSaltData.marineBiota) {
      let options = '';
      window.MarineSaltData.marineBiota.centers.features.forEach(f => {
        options += `<option value="${f.properties.name}">${f.properties.name} (${f.properties.subDistrict})</option>`;
      });
      options += `<option value="Gudang Garam Nasional (GGN) Bunder">Gudang Garam Nasional (GGN) Bunder Pademawu</option>`;
      options += `<option value="Hub Koperasi Garam (KUGAR) Galis">Hub Koperasi Garam (KUGAR) Galis</option>`;
      originSelect.innerHTML = options;
    }
  },

  // 3. Quick Action saat user klik produk di katalog
  selectProductForSale: function(productId) {
    const select = document.getElementById('sales-commodity-select');
    if (select) {
      select.value = productId;
      this.calculateCurrentForm();
      
      // Scroll smoothly to order form
      const formCard = document.getElementById('sales-order-card');
      if (formCard) {
        formCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
        formCard.classList.add('ring-2', 'ring-cyan-400');
        setTimeout(() => formCard.classList.remove('ring-2', 'ring-cyan-400'), 1500);
      }
    }
  },

  // 4. Kalkulasi Harga, Ongkos Kirim & Laba Real-time
  calculateCurrentForm: function() {
    const commSelect = document.getElementById('sales-commodity-select');
    const destSelect = document.getElementById('sales-destination-select');
    const modeSelect = document.getElementById('sales-transport-select');
    const weightInput = document.getElementById('sales-weight-input');

    if (!commSelect || !destSelect || !modeSelect || !weightInput) return;

    const weightKg = parseFloat(weightInput.value) || 100;
    
    const selectedCommOpt = commSelect.options[commSelect.selectedIndex];
    const pricePerKg = parseFloat(selectedCommOpt?.dataset.price) || 95000;
    const marginPercent = parseFloat(selectedCommOpt?.dataset.margin) || 40;

    const selectedDestOpt = destSelect.options[destSelect.selectedIndex];
    const distanceKm = parseFloat(selectedDestOpt?.dataset.dist) || 125;
    const baseRatePerKg = parseFloat(selectedDestOpt?.dataset.rate) || 1500;
    const estimatedHours = parseFloat(selectedDestOpt?.dataset.hours) || 2.5;

    const selectedModeOpt = modeSelect.options[modeSelect.selectedIndex];
    const modeMultiplier = parseFloat(selectedModeOpt?.dataset.mult) || 1.0;
    const packagingCostPerKg = parseFloat(selectedModeOpt?.dataset.pack) || 1200;

    // Kalkulasi Biaya
    const subtotalProductRp = Math.round(weightKg * pricePerKg);
    const freightCostRp = Math.round(weightKg * baseRatePerKg * modeMultiplier);
    const packagingCostRp = Math.round(weightKg * packagingCostPerKg);
    const grandTotalRp = subtotalProductRp + freightCostRp + packagingCostRp;
    const estimatedNetProfitRp = Math.round(subtotalProductRp * (marginPercent / 100));

    // Update UI elements
    const elSubtotal = document.getElementById('calc-sales-subtotal');
    const elFreight = document.getElementById('calc-sales-freight');
    const elPackaging = document.getElementById('calc-sales-packaging');
    const elGrandTotal = document.getElementById('calc-sales-grandtotal');
    const elNetProfit = document.getElementById('calc-sales-netprofit');
    const elEta = document.getElementById('calc-sales-eta');

    if (elSubtotal) elSubtotal.textContent = `Rp ${Number(subtotalProductRp).toLocaleString('id-ID')}`;
    if (elFreight) elFreight.textContent = `Rp ${Number(freightCostRp).toLocaleString('id-ID')}`;
    if (elPackaging) elPackaging.textContent = `Rp ${Number(packagingCostRp).toLocaleString('id-ID')}`;
    if (elGrandTotal) elGrandTotal.textContent = `Rp ${Number(grandTotalRp).toLocaleString('id-ID')}`;
    if (elNetProfit) elNetProfit.textContent = `Rp ${Number(estimatedNetProfitRp).toLocaleString('id-ID')} (${marginPercent}%)`;
    
    let etaText = `${estimatedHours} Jam Perjalanan (Tol Trans-Jawa / Suramadu)`;
    if (estimatedHours >= 24) {
      etaText = `${(estimatedHours / 24).toFixed(1)} Hari (Tol Laut / Ferry)`;
    }
    if (elEta) elEta.textContent = etaText;

    return {
      weightKg,
      pricePerKg,
      subtotalProductRp,
      freightCostRp,
      packagingCostRp,
      grandTotalRp,
      estimatedNetProfitRp,
      estimatedHours,
      etaText
    };
  },

  // 5. Binding Event Form
  bindFormEvents: function() {
    ['sales-commodity-select', 'sales-destination-select', 'sales-transport-select', 'sales-weight-input'].forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('change', () => this.calculateCurrentForm());
        el.addEventListener('input', () => this.calculateCurrentForm());
      }
    });

    const form = document.getElementById('form-create-sales-order');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (window.MarineAuth) {
          window.MarineAuth.requireAuth(
            () => this.handleCreateOrder(),
            "Akses Transaksi Terbatas: Silakan masukkan Name dan Sandi resmi untuk menerbitkan order penjualan dan Surat Jalan pengiriman ke luar kota!"
          );
        } else {
          this.handleCreateOrder();
        }
      });
    }

    // Search and filter table
    const searchInput = document.getElementById('sales-table-search');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.searchQuery = e.target.value.toLowerCase().trim();
        this.renderOrdersTable();
      });
    }

    const filterStatus = document.getElementById('sales-filter-status');
    if (filterStatus) {
      filterStatus.addEventListener('change', (e) => {
        this.activeFilterStatus = e.target.value;
        this.renderOrdersTable();
      });
    }
  },

  // 6. Buat Pesanan Baru & Terbitkan Surat Jalan
  handleCreateOrder: function() {
    const customerName = document.getElementById('sales-customer-name')?.value.trim() || 'Pembeli Luar Kota';
    const customerPhone = document.getElementById('sales-customer-phone')?.value.trim() || '0812-xxxx-xxxx';
    const originHub = document.getElementById('sales-origin-select')?.value || 'PPI Branta Pesisir';
    const notes = document.getElementById('sales-notes-input')?.value.trim() || 'Pengiriman ekspedisi standar komoditas laut Pamekasan.';

    const commSelect = document.getElementById('sales-commodity-select');
    const destSelect = document.getElementById('sales-destination-select');
    const modeSelect = document.getElementById('sales-transport-select');

    const selectedCommOpt = commSelect.options[commSelect.selectedIndex];
    const commodityId = commSelect.value;
    const commodityName = selectedCommOpt.dataset.name || selectedCommOpt.text;

    const selectedDestOpt = destSelect.options[destSelect.selectedIndex];
    const destinationId = destSelect.value;
    const destinationCity = selectedDestOpt.text.split('[')[0].trim();

    const selectedModeOpt = modeSelect.options[modeSelect.selectedIndex];
    const transportModeId = modeSelect.value;
    const transportModeName = selectedModeOpt.text;

    const calc = this.calculateCurrentForm();

    const orderId = `PMK-EXP-${Date.now().toString().slice(-4)}`;
    const now = new Date();
    const dateStr = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    // Generator nama sopir dan plat nomor realistis
    const driverList = ["Pak Mat Sukri", "H. Basri Pamekasan", "Samsul Hadi", "Fauzan Ridho", "Achmad Fadli", "Kholilul Rohman"];
    const randomDriver = driverList[Math.floor(Math.random() * driverList.length)];
    const plateLetters = ["UA", "UB", "UV", "UL", "UZ", "UM"];
    const randomPlate = `M ${Math.floor(1000 + Math.random() * 8999)} ${plateLetters[Math.floor(Math.random() * plateLetters.length)]}`;

    const newOrder = {
      orderId,
      date: dateStr,
      customerName,
      customerPhone,
      commodityId,
      commodityName,
      originHub,
      destinationId,
      destinationCity,
      weightKg: calc.weightKg,
      pricePerKg: calc.pricePerKg,
      subtotalRp: calc.subtotalProductRp,
      freightCostRp: calc.freightCostRp,
      packagingCostRp: calc.packagingCostRp,
      totalAmountRp: calc.grandTotalRp,
      netProfitRp: calc.estimatedNetProfitRp,
      transportModeId,
      transportModeName,
      driverName: randomDriver,
      vehiclePlate: randomPlate,
      status: "Sedang Dimuat di Pamekasan",
      statusPercent: 20,
      currentCheckpoint: `Persiapan Muatan & Cold Packing di ${originHub}`,
      eta: `Estimasi Tiba: ${calc.etaText}`,
      notes
    };

    // Push to front
    this.orders.unshift(newOrder);

    // Refresh components
    this.renderOrdersTable();
    this.updateSalesKPIs();

    // Tampilkan Toast Sukses
    if (window.MarineApp) {
      window.MarineApp.showToast(`Pesanan ${orderId} berhasil diterbitkan! Surat Jalan siap dicetak dan armada mulai memuat barang.`, 'success');
    }

    // Buka Modal Surat Jalan & Invoice Resmi
    this.showInvoiceModal(orderId);

    // Update Live Tracking Map ke rute ini
    this.trackOrderOnMap(orderId);

    // Reset Form Input Customer
    document.getElementById('sales-customer-name').value = '';
    document.getElementById('sales-customer-phone').value = '';
    document.getElementById('sales-notes-input').value = '';
  },

  // 7. Render Tabel Riwayat Pesanan & Pengiriman Luar Kota
  renderOrdersTable: function() {
    const tbody = document.getElementById('sales-orders-tbody');
    if (!tbody) return;

    let items = [...this.orders];

    // Filter Status
    if (this.activeFilterStatus !== 'ALL') {
      items = items.filter(o => o.status.includes(this.activeFilterStatus));
    }

    // Search
    if (this.searchQuery) {
      items = items.filter(o =>
        o.orderId.toLowerCase().includes(this.searchQuery) ||
        o.customerName.toLowerCase().includes(this.searchQuery) ||
        o.commodityName.toLowerCase().includes(this.searchQuery) ||
        o.destinationCity.toLowerCase().includes(this.searchQuery) ||
        o.vehiclePlate.toLowerCase().includes(this.searchQuery)
      );
    }

    if (items.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="8" class="text-center py-8 text-slate-400">
            <div class="flex flex-col items-center justify-center">
              <span class="text-3xl mb-1">📦</span>
              <p class="text-xs">Tidak ada riwayat pengiriman luar kota yang sesuai dengan pencarian.</p>
            </div>
          </td>
        </tr>
      `;
      return;
    }

    let html = '';
    items.forEach(order => {
      let statusBadge = '';
      if (order.status.includes('Selesai') || order.status.includes('Tiba')) {
        statusBadge = '<span class="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-950 text-emerald-300 border border-emerald-500/40">✅ Tiba di Tujuan</span>';
      } else if (order.status.includes('Tol') || order.status.includes('Perjalanan') || order.status.includes('Feri')) {
        statusBadge = '<span class="px-2 py-0.5 rounded text-[10px] font-bold bg-cyan-950 text-cyan-300 border border-cyan-500/40 animate-pulse">🚚 ' + order.status + '</span>';
      } else {
        statusBadge = '<span class="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-950 text-amber-300 border border-amber-500/40">📦 ' + order.status + '</span>';
      }

      html += `
        <tr class="border-b border-slate-800/80 hover:bg-slate-800/40 transition-colors text-xs">
          <td class="py-3 px-3">
            <div class="font-mono font-bold text-cyan-400">${order.orderId}</div>
            <div class="text-[10px] text-slate-500">${order.date}</div>
          </td>
          <td class="py-3 px-3">
            <div class="font-bold text-white">${order.commodityName}</div>
            <div class="text-[10px] text-slate-400 font-mono">${Number(order.weightKg).toLocaleString('id-ID')} Kg @ Rp ${Number(order.pricePerKg).toLocaleString('id-ID')}</div>
          </td>
          <td class="py-3 px-3">
            <div class="text-slate-200 font-medium">${order.customerName}</div>
            <div class="text-[10px] text-slate-400 font-mono">${order.customerPhone}</div>
          </td>
          <td class="py-3 px-3">
            <div class="font-bold text-cyan-300">${order.destinationCity}</div>
            <div class="text-[10px] text-slate-400">Dari: ${order.originHub.split('(')[0]}</div>
          </td>
          <td class="py-3 px-3">
            <div class="text-slate-300 font-medium">${order.transportModeName}</div>
            <div class="text-[10px] text-amber-300 font-mono">${order.vehiclePlate} (${order.driverName})</div>
          </td>
          <td class="py-3 px-3 font-mono font-bold text-emerald-400">
            <div>Rp ${Number(order.totalAmountRp).toLocaleString('id-ID')}</div>
            <div class="text-[10px] text-cyan-300 font-normal">Laba: Rp ${Number(order.netProfitRp).toLocaleString('id-ID')}</div>
          </td>
          <td class="py-3 px-3">
            <div>${statusBadge}</div>
            <div class="text-[10px] text-slate-400 mt-1 truncate max-w-[150px]" title="${order.currentCheckpoint}">${order.currentCheckpoint}</div>
          </td>
          <td class="py-3 px-3 text-right">
            <div class="flex items-center justify-end gap-1.5">
              <button onclick="window.MarineSales.trackOrderOnMap('${order.orderId}')" class="px-2 py-1 rounded bg-cyan-950 hover:bg-cyan-900 text-cyan-300 border border-cyan-500/30 text-[11px] flex items-center gap-1 transition-colors" title="Lacak Jalur di Peta">
                <span>🗺️</span> <span>Lacak</span>
              </button>
              <button onclick="window.MarineSales.showInvoiceModal('${order.orderId}')" class="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-600 text-[11px] flex items-center gap-1 transition-colors" title="Lihat Surat Jalan / DO">
                <span>📄</span> <span>Surat Jalan</span>
              </button>
              <button onclick="window.MarineSales.advanceOrderStatus('${order.orderId}')" class="px-1.5 py-1 rounded bg-blue-950 hover:bg-blue-900 text-blue-300 border border-blue-500/30 text-[10px] transition-colors" title="Perbarui Status Pengiriman">
                ⏭️
              </button>
            </div>
          </td>
        </tr>
      `;
    });

    tbody.innerHTML = html;
  },

  // 8. Update KPI Cards di Tab Penjualan
  updateSalesKPIs: function() {
    let totalVolume = 0;
    let totalGrossRev = 0;
    let totalNetProfit = 0;
    let activeDeliveries = 0;

    this.orders.forEach(o => {
      totalVolume += o.weightKg;
      totalGrossRev += o.totalAmountRp;
      totalNetProfit += o.netProfitRp;
      if (!o.status.includes('Tiba') && !o.status.includes('Selesai')) {
        activeDeliveries++;
      }
    });

    const elVol = document.getElementById('kpi-sales-volume');
    const elRev = document.getElementById('kpi-sales-revenue');
    const elProfit = document.getElementById('kpi-sales-profit');
    const elActive = document.getElementById('kpi-sales-active');

    if (elVol) elVol.textContent = `${(totalVolume / 1000).toFixed(1)} Ton`;
    if (elRev) elRev.textContent = `Rp ${(totalGrossRev / 1000000).toFixed(1)} Jt`;
    if (elProfit) elProfit.textContent = `Rp ${(totalNetProfit / 1000000).toFixed(1)} Jt`;
    if (elActive) elActive.textContent = `${activeDeliveries} Pengiriman`;
  },

  // 9. Inisialisasi Peta Pelacakan Logistik Interaktif (Leaflet)
  initTrackingMap: function() {
    const mapEl = document.getElementById('sales-tracking-map');
    if (!mapEl || this.trackingMap) return;

    // View yang mencakup Pamekasan Madura dan Pulau Jawa
    this.trackingMap = L.map('sales-tracking-map', {
      center: [-7.350, 112.900],
      zoom: 8,
      zoomControl: true,
      attributionControl: false
    });

    // Basemaps untuk Peta Pelacakan Ekspedisi (Default: Satelit Maps Asli Google Hybrid)
    this.trackingBasemaps = {
      satellite: L.tileLayer('https://mt{s}.google.com/vt/lyrs=y&x={x}&y={y}&z={z}', {
        subdomains: ['0', '1', '2', '3'],
        maxZoom: 20
      }),
      esri_pure: L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
        maxZoom: 19
      }),
      osm: L.tileLayer('https://mt{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}', {
        subdomains: ['0', '1', '2', '3'],
        maxZoom: 20
      }),
      dark: L.layerGroup([
        L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}', {
          maxNativeZoom: 16,
          maxZoom: 20
        }),
        L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}', {
          maxNativeZoom: 16,
          maxZoom: 20
        })
      ])
    };

    // Pasang Satelit (Google Maps Hybrid Asli) sebagai peta dasar utama
    this.currentTrackingBasemap = this.trackingBasemaps.satellite;
    this.currentTrackingBasemap.addTo(this.trackingMap);

    // Titik Checkpoint Tetap: Pamekasan & Jembatan Suramadu
    const pamekasanOrigin = [-7.200, 113.535];
    const suramaduBridge = [-7.195, 112.780];

    L.marker(pamekasanOrigin, {
      icon: L.divIcon({
        className: 'custom-hub-icon',
        html: `<div class="px-2 py-1 rounded bg-cyan-600 text-white font-mono font-bold text-[10px] border border-white shadow-lg whitespace-nowrap">📍 HUB PAMEKASAN</div>`
      })
    }).addTo(this.trackingMap).bindPopup("<b>Hub Pengiriman Pesisir & Garam Pamekasan</b><br>Titik kumpul armada cold chain dan tronton Madura.");

    L.marker(suramaduBridge, {
      icon: L.divIcon({
        className: 'custom-suramadu-icon',
        html: `<div class="px-2 py-0.5 rounded bg-blue-600 text-white font-mono font-bold text-[9px] border border-cyan-300 shadow whitespace-nowrap">🌉 Jembatan Suramadu</div>`
      })
    }).addTo(this.trackingMap).bindPopup("<b>Jembatan Suramadu (Check-Point Logistik)</b><br>Jalur arteri distribusi hasil laut Madura ke seluruh Jawa.");

    // Tampilkan rute order pertama jika ada
    if (this.orders.length > 0) {
      setTimeout(() => {
        this.trackOrderOnMap(this.orders[0].orderId);
      }, 500);
    }
  },

  // Pengubah Basemap Peta Pelacakan
  setTrackingBasemap: function(type) {
    if (this.trackingBasemaps && this.trackingBasemaps[type] && this.trackingMap) {
      if (this.currentTrackingBasemap) {
        this.trackingMap.removeLayer(this.currentTrackingBasemap);
      }
      this.currentTrackingBasemap = this.trackingBasemaps[type];
      this.currentTrackingBasemap.addTo(this.trackingMap);

      // Pastikan polyline rute pengiriman dan marker tetap berada di lapisan teratas
      if (this.activeRoutePolyline && this.trackingMap.hasLayer(this.activeRoutePolyline)) {
        this.activeRoutePolyline.bringToFront();
      }
      if (this.checkpointMarkers) {
        this.checkpointMarkers.forEach(m => {
          if (m && this.trackingMap.hasLayer(m) && m.bringToFront) m.bringToFront();
        });
      }

      const btnMap = {
        satellite: 'btn-sales-bm-satellite',
        esri_pure: 'btn-sales-bm-esri',
        osm: 'btn-sales-bm-osm',
        dark: 'btn-sales-bm-dark'
      };
      Object.entries(btnMap).forEach(([key, btnId]) => {
        const el = document.getElementById(btnId);
        if (el) {
          if (key === type) {
            el.className = "px-2 py-0.5 rounded text-[10px] font-bold bg-cyan-600 text-slate-950 transition-all flex items-center gap-1 shadow";
          } else {
            el.className = "px-2 py-0.5 rounded text-[10px] font-medium bg-slate-900/80 hover:bg-slate-800 text-slate-300 transition-all flex items-center gap-1";
          }
        }
      });

      setTimeout(() => {
        if (this.trackingMap) this.trackingMap.invalidateSize();
      }, 50);

      if (window.MarineApp) {
        const label = type === 'satellite' ? 'Satelit Maps Asli (Google Hybrid)' : type === 'esri_pure' ? 'Satelit Murni Foto Udara' : type === 'osm' ? 'Peta Jalan Google Maps Resmi' : 'Peta Gelap Analitik';
        window.MarineApp.showToast(`Peta pelacakan diubah ke: ${label}`, 'info');
      }
    }
  },

  // 10. Lacak Rute Pengiriman Tertentu di Peta
  trackOrderOnMap: function(orderId) {
    const order = this.orders.find(o => o.orderId === orderId);
    if (!order || !this.trackingMap || !window.MarineSaltData) return;

    const destObj = window.MarineSaltData.intercityLogistics.destinations.find(d => d.id === order.destinationId);
    if (!destObj) return;

    // Bersihkan rute dan marker sebelumnya
    if (this.activeRoutePolyline) {
      this.trackingMap.removeLayer(this.activeRoutePolyline);
    }
    this.checkpointMarkers.forEach(m => this.trackingMap.removeLayer(m));
    this.checkpointMarkers = [];

    const origin = [-7.200, 113.535]; // Pamekasan
    const suramadu = [-7.195, 112.780]; // Suramadu
    const dest = [destObj.coordinates[1], destObj.coordinates[0]]; // [lat, lng]

    // Buat jalur rute bertahap (Pamekasan -> Suramadu -> Surabaya -> Tujuan)
    let routeWaypoints = [origin, suramadu];
    if (order.destinationId !== 'surabaya') {
      routeWaypoints.push([-7.257, 112.750]); // Hub Surabaya
    }
    routeWaypoints.push(dest);

    // Gambar Polyline Bercahaya (Glow Line)
    this.activeRoutePolyline = L.polyline(routeWaypoints, {
      color: '#22d3ee',
      weight: 4,
      dashArray: '6, 6',
      opacity: 0.9
    }).addTo(this.trackingMap);

    // Marker Destinasi Tujuan
    const destMarker = L.marker(dest, {
      icon: L.divIcon({
        className: 'custom-dest-icon',
        html: `<div class="px-2 py-1 rounded bg-emerald-600 text-white font-mono font-bold text-[10px] border border-white shadow-xl whitespace-nowrap animate-bounce">🎯 TUJUAN: ${order.destinationCity}</div>`
      })
    }).addTo(this.trackingMap).bindPopup(`
      <div class="text-xs">
        <strong class="text-cyan-400">${order.destinationCity}</strong><br>
        Penerima: ${order.customerName}<br>
        Muatan: ${order.commodityName} (${Number(order.weightKg).toLocaleString('id-ID')} kg)<br>
        Status: <span class="text-amber-300 font-bold">${order.status}</span>
      </div>
    `);
    this.checkpointMarkers.push(destMarker);

    // Marker Posisi Armada Saat Ini (Simulasi di sepanjang rute)
    const midLat = origin[0] + (dest[0] - origin[0]) * (order.statusPercent / 100);
    const midLng = origin[1] + (dest[1] - origin[1]) * (order.statusPercent / 100);
    const truckMarker = L.marker([midLat, midLng], {
      icon: L.divIcon({
        className: 'custom-truck-icon',
        html: `<div class="p-1 rounded-full bg-amber-500 text-white text-xs border border-white shadow-lg flex items-center justify-center animate-pulse">🚚</div>`
      })
    }).addTo(this.trackingMap).bindPopup(`
      <div class="text-xs">
        <strong class="text-white">${order.vehiclePlate} (${order.transportModeName})</strong><br>
        Supir: ${order.driverName}<br>
        Posisi: <span class="text-cyan-300">${order.currentCheckpoint}</span><br>
        Progress: ${order.statusPercent}%
      </div>
    `);
    this.checkpointMarkers.push(truckMarker);

    // Fit bounds ke seluruh rute jika ukuran container peta sudah valid (>50px)
    if (this.trackingMap && this.activeRoutePolyline) {
      const size = this.trackingMap.getSize();
      if (size && size.x > 50 && size.y > 50) {
        try {
          const bounds = this.activeRoutePolyline.getBounds();
          if (bounds.isValid()) {
            this.trackingMap.fitBounds(bounds, { padding: [40, 40] });
          }
        } catch (e) {
          console.warn("fitBounds deferred:", e);
        }
      } else {
        this.trackingMap.setView([-7.350, 112.900], 8);
      }
    }

    // Update banner pelacakan
    const banner = document.getElementById('tracking-status-banner');
    if (banner) {
      banner.classList.remove('hidden');
      banner.innerHTML = `
        <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs">
          <div>
            <div class="flex items-center gap-2">
              <span class="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping"></span>
              <strong class="text-cyan-300 font-mono text-sm">${order.orderId}</strong>
              <span class="text-slate-300">| ${order.commodityName} (${Number(order.weightKg).toLocaleString('id-ID')} Kg)</span>
            </div>
            <div class="text-[11px] text-slate-400 mt-0.5">
              Tujuan: <strong class="text-white">${order.destinationCity}</strong> • Sopir: <strong class="text-amber-300">${order.driverName} (${order.vehiclePlate})</strong>
            </div>
          </div>
          <div class="text-right flex items-center gap-3">
            <div>
              <span class="block text-[10px] text-slate-400">Status Terkini:</span>
              <span class="px-2 py-0.5 rounded text-[11px] font-bold bg-cyan-950 text-cyan-300 border border-cyan-500/40">${order.status}</span>
            </div>
            <button onclick="window.MarineSales.showInvoiceModal('${order.orderId}')" class="px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-xs">
              📄 Buka Surat Jalan
            </button>
          </div>
        </div>
      `;
    }
  },

  // 11. Simulasi Lanjutan Perjalanan / Update Status
  advanceOrderStatus: function(orderId) {
    const order = this.orders.find(o => o.orderId === orderId);
    if (!order) return;

    if (order.statusPercent < 35) {
      order.status = "Melintasi Jembatan Suramadu";
      order.statusPercent = 40;
      order.currentCheckpoint = "Tol Jembatan Suramadu Menuju Arteri Jawa";
    } else if (order.statusPercent < 70) {
      order.status = "Dalam Perjalanan Tol Trans-Jawa";
      order.statusPercent = 75;
      order.currentCheckpoint = `Jalur Tol Menuju ${order.destinationCity}`;
    } else {
      order.status = "Tiba di Tujuan (Selesai Diterima)";
      order.statusPercent = 100;
      order.currentCheckpoint = `Gudang Pembeli di ${order.destinationCity}`;
    }

    this.renderOrdersTable();
    this.updateSalesKPIs();
    this.trackOrderOnMap(orderId);

    if (window.MarineApp) {
      window.MarineApp.showToast(`Status pengiriman ${orderId} diperbarui: "${order.status}"`, 'info');
    }
  },

  // 12. Modal Pop-up Surat Jalan Pengiriman (Delivery Order) & Invoice Resmi
  showInvoiceModal: function(orderId) {
    const order = this.orders.find(o => o.orderId === orderId);
    if (!order) return;

    const modal = document.getElementById('sales-invoice-modal');
    const content = document.getElementById('sales-invoice-modal-content');
    if (!modal || !content) return;

    content.innerHTML = `
      <div class="space-y-6 text-slate-800 bg-white p-6 md:p-8 rounded-xl shadow-2xl printable-document" id="printable-delivery-order">
        <!-- HEADER KOP SURAT RESMI -->
        <div class="border-b-2 border-slate-900 pb-4 flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="w-12 h-12 rounded-xl bg-cyan-700 text-white flex items-center justify-center font-black text-xl shadow">
              PMK
            </div>
            <div>
              <h2 class="font-black text-base md:text-lg tracking-wide uppercase text-slate-900">
                DINAS KELAUTAN DAN PERIKANAN KABUPATEN PAMEKASAN
              </h2>
              <p class="text-xs text-slate-600 font-medium">
                SURAT JALAN PENGIRIMAN & DOKUMEN MUTU HASIL LAUT / GARAM ANTAR-KOTA
              </p>
              <p class="text-[10px] text-slate-500">
                Pusat Distribusi Maritim & Hub Tol Laut Pamekasan • Jl. Raya Tlanakan / Pademawu, Madura, Jawa Timur
              </p>
            </div>
          </div>
          <div class="text-right">
            <span class="inline-block px-3 py-1 bg-cyan-100 text-cyan-900 border border-cyan-400 rounded-md font-mono font-bold text-xs uppercase">
              DELIVERY ORDER (DO)
            </span>
            <div class="text-[11px] font-mono text-slate-600 mt-1">No. DO: <strong>${order.orderId}</strong></div>
          </div>
        </div>

        <!-- INFO TRANSAKSI & PENERIMA -->
        <div class="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs bg-slate-50 p-4 rounded-lg border border-slate-200">
          <div>
            <span class="text-slate-500 block text-[10px] uppercase font-semibold">Tanggal Keberangkatan</span>
            <strong class="text-slate-900 font-mono">${order.date} WIB</strong>
            <span class="text-slate-500 block text-[10px] uppercase font-semibold mt-2">Titik Asal Pamekasan</span>
            <strong class="text-slate-900">${order.originHub}</strong>
          </div>

          <div>
            <span class="text-slate-500 block text-[10px] uppercase font-semibold">Penerima / Pembeli Luar Kota</span>
            <strong class="text-slate-900 text-sm">${order.customerName}</strong>
            <span class="text-slate-600 block font-mono text-[11px]">Telp: ${order.customerPhone}</span>
            <span class="text-slate-500 block text-[10px] uppercase font-semibold mt-1">Kota Tujuan</span>
            <strong class="text-cyan-700">${order.destinationCity}</strong>
          </div>

          <div>
            <span class="text-slate-500 block text-[10px] uppercase font-semibold">Armada & Nomor Kendaraan</span>
            <strong class="text-slate-900 font-mono">${order.vehiclePlate}</strong>
            <span class="text-slate-600 block text-[11px]">${order.transportModeName}</span>
            <span class="text-slate-500 block text-[10px] uppercase font-semibold mt-1">Pengemudi / Sopir</span>
            <strong class="text-slate-900">${order.driverName}</strong>
          </div>
        </div>

        <!-- TABEL RINCIAN MUATAN -->
        <div>
          <h4 class="font-bold text-xs uppercase text-slate-700 mb-2">Rincian Komoditas & Muatan yang Dikirim:</h4>
          <table class="w-full text-left text-xs border border-slate-200">
            <thead class="bg-slate-100 text-slate-700 text-[11px] uppercase border-b border-slate-200">
              <tr>
                <th class="py-2.5 px-3">No</th>
                <th class="py-2.5 px-3">Deskripsi Komoditas</th>
                <th class="py-2.5 px-3">Kondisi & Standar Mutu</th>
                <th class="py-2.5 px-3 text-right">Berat / Volume</th>
                <th class="py-2.5 px-3 text-right">Harga Satuan</th>
                <th class="py-2.5 px-3 text-right">Subtotal</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-200 text-slate-800">
              <tr>
                <td class="py-2.5 px-3 font-mono">1</td>
                <td class="py-2.5 px-3">
                  <div class="font-bold text-slate-900">${order.commodityName}</div>
                  <div class="text-[10px] text-slate-500">${order.notes}</div>
                </td>
                <td class="py-2.5 px-3">
                  <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                    Sertifikasi Asal Pamekasan
                  </span>
                </td>
                <td class="py-2.5 px-3 text-right font-mono font-bold">${Number(order.weightKg).toLocaleString('id-ID')} Kg</td>
                <td class="py-2.5 px-3 text-right font-mono">Rp ${Number(order.pricePerKg).toLocaleString('id-ID')}</td>
                <td class="py-2.5 px-3 text-right font-mono font-bold">Rp ${Number(order.subtotalRp).toLocaleString('id-ID')}</td>
              </tr>
            </tbody>
            <tfoot class="bg-slate-50 text-slate-800 border-t border-slate-200 text-xs font-mono">
              <tr>
                <td colspan="5" class="py-1.5 px-3 text-right text-slate-600">Subtotal Komoditas:</td>
                <td class="py-1.5 px-3 text-right">Rp ${Number(order.subtotalRp).toLocaleString('id-ID')}</td>
              </tr>
              <tr>
                <td colspan="5" class="py-1.5 px-3 text-right text-slate-600">Ongkos Kirim Antar-Kota (${order.destinationCity}):</td>
                <td class="py-1.5 px-3 text-right">Rp ${Number(order.freightCostRp).toLocaleString('id-ID')}</td>
              </tr>
              <tr>
                <td colspan="5" class="py-1.5 px-3 text-right text-slate-600">Biaya Packaging Cold Storage & Aerasi:</td>
                <td class="py-1.5 px-3 text-right">Rp ${Number(order.packagingCostRp).toLocaleString('id-ID')}</td>
              </tr>
              <tr class="bg-cyan-50 font-bold text-sm text-cyan-900 border-t-2 border-slate-400">
                <td colspan="5" class="py-2.5 px-3 text-right uppercase">Total Nilai Tagihan (Grand Total):</td>
                <td class="py-2.5 px-3 text-right">Rp ${Number(order.totalAmountRp).toLocaleString('id-ID')}</td>
              </tr>
            </tfoot>
          </table>
        </div>

        <!-- TANDA TANGAN SERAH TERIMA -->
        <div class="grid grid-cols-3 gap-6 pt-6 border-t border-slate-300 text-center text-xs">
          <div>
            <span class="text-slate-500 block mb-12">Petugas Pengirim / TPI Pamekasan</span>
            <strong class="block text-slate-900 border-t border-slate-400 pt-1 mx-4">( Koordinator Sentra )</strong>
            <span class="text-[10px] text-slate-500">NIP / ID: KUGAR-PMK-01</span>
          </div>

          <div>
            <span class="text-slate-500 block mb-12">Pengemudi / Ekspedisi Logistik</span>
            <strong class="block text-slate-900 border-t border-slate-400 pt-1 mx-4">${order.driverName}</strong>
            <span class="text-[10px] text-slate-500 font-mono">${order.vehiclePlate}</span>
          </div>

          <div>
            <span class="text-slate-500 block mb-12">Penerima Barang di Luar Kota</span>
            <strong class="block text-slate-900 border-t border-slate-400 pt-1 mx-4">${order.customerName}</strong>
            <span class="text-[10px] text-slate-500">${order.destinationCity}</span>
          </div>
        </div>

        <!-- CATATAN MUTU & LEGALITAS -->
        <div class="p-3 bg-amber-50 rounded border border-amber-200 text-[10px] text-amber-900 space-y-1">
          <strong>Perhatian & Jaminan Mutu Rantai Dingin:</strong>
          <p>Barang di atas telah diperiksa kesehatannya bebas hama penyakit ikan karantina dan dikemas sesuai standar higienis dingin. Apabila kemasan atau segel rusak pada saat serah terima di kota tujuan, mohon hubungi Posko Logistik Dinas Kelautan Pamekasan (+62 812-3456-7890).</p>
        </div>
      </div>

      <div class="pt-4 border-t border-slate-800 flex items-center justify-between no-print">
        <span class="text-xs text-slate-400">Tekan "Cetak Dokumen" untuk mencetak Surat Jalan fisik atau menyimpan sebagai PDF.</span>
        <div class="flex items-center gap-2">
          <button onclick="document.getElementById('sales-invoice-modal').classList.add('hidden')" class="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold">
            Tutup
          </button>
          <button onclick="window.print()" class="px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow">
            <span>🖨️</span> <span>Cetak Surat Jalan & Invoice</span>
          </button>
        </div>
      </div>
    `;

    modal.classList.remove('hidden');
  }
};
