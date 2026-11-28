/**
 * SIG KELAUTAN & GARAM PAMEKASAN - Main Application Coordinator
 * Navigasi Tab, State Management, Handler Kalkulator, Preset Pamekasan & Modal Tambah Data
 */

window.MarineApp = {
  currentTab: 'map-tab',
  isPickingCoordinates: false,

  init: function() {
    console.log("🌊 Memulai SIG Kelautan, Pesisir & Potensi Garam Kabupaten Pamekasan...");

    // Update Header KPIs
    this.updateNationalKPIs();

    // Inisialisasi Sub-Modul
    if (window.MarineAuth) window.MarineAuth.init();
    if (window.MarineMap) window.MarineMap.init();
    if (window.MarineAnalytics) window.MarineAnalytics.init();
    if (window.MarineDataTable) window.MarineDataTable.init();
    if (window.MarineSales) window.MarineSales.init();

    // Binding Tombol & Event Utama
    this.bindNavigationTabs();
    this.bindCalculatorEvents();
    this.bindNewCenterModal();

    // Jalankan kalkulasi awal untuk tampilan kalkulator
    this.runYieldCalculation();
    this.runSuitabilityEvaluation();
    this.runBiotaCalculation();

    console.log("✅ SIG Kelautan & Garam Kabupaten Pamekasan Siap Digunakan.");
  },

  updateNationalKPIs: function() {
    const meta = window.MarineSaltData.meta.pamekasanSummary || window.MarineSaltData.meta.nationalSummary;
    const kpiCenters = document.getElementById('kpi-total-centers');
    const kpiArea = document.getElementById('kpi-total-area');
    const kpiProd = document.getElementById('kpi-total-production');
    const kpiNacl = document.getElementById('kpi-avg-nacl');

    if (kpiCenters) kpiCenters.textContent = meta.totalSaltCenters;
    if (kpiArea) kpiArea.textContent = Number(meta.totalAreaHa).toLocaleString('id-ID') + ' Ha';
    if (kpiProd) kpiProd.textContent = (meta.totalAnnualProductionTon / 1000).toFixed(1) + ' Rb Ton';
    if (kpiNacl) kpiNacl.textContent = meta.avgNaClPercentage + '%';
  },

  bindNavigationTabs: function() {
    const navButtons = document.querySelectorAll('.nav-tab-btn');
    navButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const targetTab = e.currentTarget.dataset.tab;
        this.switchTab(targetTab);
      });
    });
  },

  switchTab: function(tabId) {
    this.currentTab = tabId;

    // Update Tombol Navigasi
    document.querySelectorAll('.nav-tab-btn').forEach(btn => {
      btn.classList.remove('active-nav-tab');
      if (btn.dataset.tab === tabId) {
        btn.classList.add('active-nav-tab');
      }
    });

    // Tampilkan Section Terpilih
    document.querySelectorAll('.app-tab-content').forEach(section => {
      section.classList.add('hidden');
    });

    const activeEl = document.getElementById(tabId);
    if (activeEl) {
      activeEl.classList.remove('hidden');
    }

    // Jika tab peta dibuka kembali, refresh Leaflet size
    if (tabId === 'map-tab' && window.MarineMap && window.MarineMap.map) {
      setTimeout(() => {
        window.MarineMap.map.invalidateSize();
      }, 100);
    }

    // Jika tab penjualan dibuka, refresh peta tracking ekspedisi
    if (tabId === 'sales-tab' && window.MarineSales && window.MarineSales.trackingMap) {
      setTimeout(() => {
        window.MarineSales.trackingMap.invalidateSize();
        if (window.MarineSales.activeRoutePolyline) {
          const bounds = window.MarineSales.activeRoutePolyline.getBounds();
          if (bounds.isValid()) {
            window.MarineSales.trackingMap.fitBounds(bounds, { padding: [40, 40] });
          }
        } else {
          window.MarineSales.trackingMap.setView([-7.350, 112.900], 8);
        }
      }, 150);
    }
  },

  // Handler Kalkulator Estimasi Panen
  bindCalculatorEvents: function() {
    const calcBtn = document.getElementById('btn-run-calc');
    if (calcBtn) {
      calcBtn.addEventListener('click', () => this.runYieldCalculation());
    }

    const evalBtn = document.getElementById('btn-run-eval');
    if (evalBtn) {
      evalBtn.addEventListener('click', () => this.runSuitabilityEvaluation());
    }

    const biotaBtn = document.getElementById('btn-run-biota-calc');
    if (biotaBtn) {
      biotaBtn.addEventListener('click', () => this.runBiotaCalculation());
    }

    // Auto-recalculate on change (Salt)
    ['calc-area', 'calc-method', 'calc-salinity', 'calc-days', 'calc-price'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('input', () => this.runYieldCalculation());
    });

    ['eval-salinity', 'eval-dry-months', 'eval-tide', 'eval-soil', 'eval-distance'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('input', () => this.runSuitabilityEvaluation());
    });

    // Auto-recalculate on change (Biota Lautan)
    ['biota-catch-trip', 'biota-trips-month', 'biota-price', 'biota-fuel', 'biota-ice-bait', 'biota-crew', 'biota-other'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('input', () => this.runBiotaCalculation());
    });

    const biotaSelect = document.getElementById('biota-commodity-select');
    if (biotaSelect) {
      biotaSelect.addEventListener('change', (e) => {
        this.applyBiotaPreset(e.target.value);
      });
    }
  },

  // Preset Cepat untuk Wilayah Kabupaten Pamekasan
  applyPreset: function(district) {
    if (district === 'pademawu') {
      const calcArea = document.getElementById('calc-area');
      const calcMethod = document.getElementById('calc-method');
      const calcSalinity = document.getElementById('calc-salinity');
      const calcDays = document.getElementById('calc-days');
      const calcPrice = document.getElementById('calc-price');

      if (calcArea) calcArea.value = 5;
      if (calcMethod) calcMethod.value = 'geomembran';
      if (calcSalinity) calcSalinity.value = 3.6;
      if (calcDays) calcDays.value = 160;
      if (calcPrice) calcPrice.value = 1600;

      const evalSal = document.getElementById('eval-salinity');
      const evalDry = document.getElementById('eval-dry-months');
      const evalTide = document.getElementById('eval-tide');
      const evalSoil = document.getElementById('eval-soil');
      const evalDist = document.getElementById('eval-distance');

      if (evalSal) evalSal.value = 34.8;
      if (evalDry) evalDry.value = 6.5;
      if (evalTide) evalTide.value = 1.85;
      if (evalSoil) evalSoil.value = 'clay_loam';
      if (evalDist) evalDist.value = 0.6;

      this.showToast('Preset Pademawu (Selat Madura) diterapkan!', 'info');
    } else if (district === 'galis') {
      const calcArea = document.getElementById('calc-area');
      const calcMethod = document.getElementById('calc-method');
      const calcSalinity = document.getElementById('calc-salinity');
      const calcDays = document.getElementById('calc-days');
      const calcPrice = document.getElementById('calc-price');

      if (calcArea) calcArea.value = 4;
      if (calcMethod) calcMethod.value = 'geomembran';
      if (calcSalinity) calcSalinity.value = 3.6;
      if (calcDays) calcDays.value = 155;
      if (calcPrice) calcPrice.value = 1550;

      const evalSal = document.getElementById('eval-salinity');
      const evalDry = document.getElementById('eval-dry-months');
      const evalTide = document.getElementById('eval-tide');
      const evalSoil = document.getElementById('eval-soil');
      const evalDist = document.getElementById('eval-distance');

      if (evalSal) evalSal.value = 34.7;
      if (evalDry) evalDry.value = 6.5;
      if (evalTide) evalTide.value = 1.80;
      if (evalSoil) evalSoil.value = 'clay_loam';
      if (evalDist) evalDist.value = 0.8;

      this.showToast('Preset Galis (Pesisir Selatan) diterapkan!', 'info');
    } else if (district === 'pasean') {
      const calcArea = document.getElementById('calc-area');
      const calcMethod = document.getElementById('calc-method');
      const calcSalinity = document.getElementById('calc-salinity');
      const calcDays = document.getElementById('calc-days');
      const calcPrice = document.getElementById('calc-price');

      if (calcArea) calcArea.value = 2;
      if (calcMethod) calcMethod.value = 'prisma';
      if (calcSalinity) calcSalinity.value = 3.4;
      if (calcDays) calcDays.value = 220;
      if (calcPrice) calcPrice.value = 2100;

      const evalSal = document.getElementById('eval-salinity');
      const evalDry = document.getElementById('eval-dry-months');
      const evalTide = document.getElementById('eval-tide');
      const evalSoil = document.getElementById('eval-soil');
      const evalDist = document.getElementById('eval-distance');

      if (evalSal) evalSal.value = 33.7;
      if (evalDry) evalDry.value = 5.5;
      if (evalTide) evalTide.value = 1.30;
      if (evalSoil) evalSoil.value = 'sandy_clay';
      if (evalDist) evalDist.value = 0.4;

      this.showToast('Preset Pasean (Pesisir Utara Laut Jawa) diterapkan!', 'info');
    }

    this.runYieldCalculation();
    this.runSuitabilityEvaluation();
  },

  runYieldCalculation: function() {
    if (!window.SaltCalculator) return;

    const params = {
      areaHa: document.getElementById('calc-area')?.value || 5,
      method: document.getElementById('calc-method')?.value || 'geomembran',
      salinityBe: document.getElementById('calc-salinity')?.value || 3.6,
      dryDays: document.getElementById('calc-days')?.value || 160,
      pricePerKg: document.getElementById('calc-price')?.value || 1550
    };

    const res = window.SaltCalculator.calculateYield(params);

    // Update UI hasil kalkulator
    const totalYieldEl = document.getElementById('res-total-yield');
    const grossRevEl = document.getElementById('res-gross-rev');
    const netProfitEl = document.getElementById('res-net-profit');
    const laborEl = document.getElementById('res-labor');
    const productivityEl = document.getElementById('res-productivity');
    const k1El = document.getElementById('res-k1-yield');
    const k2El = document.getElementById('res-k2-yield');
    const k3El = document.getElementById('res-k3-yield');

    if (totalYieldEl) totalYieldEl.textContent = `${Number(res.totalYieldTon).toLocaleString('id-ID')} Ton`;
    if (grossRevEl) grossRevEl.textContent = `Rp ${Number(res.grossRevenueRp).toLocaleString('id-ID')}`;
    if (netProfitEl) netProfitEl.textContent = `Rp ${Number(res.netProfitRp).toLocaleString('id-ID')}`;
    if (laborEl) laborEl.textContent = `${res.laborNeeded} Orang`;
    if (productivityEl) productivityEl.textContent = `${res.productivityPerHa} Ton/Ha`;

    if (k1El) k1El.textContent = `${Number(res.yieldK1Ton).toLocaleString('id-ID')} Ton (${Math.round(res.yieldK1Ton/res.totalYieldTon*100)}%)`;
    if (k2El) k2El.textContent = `${Number(res.yieldK2Ton).toLocaleString('id-ID')} Ton (${Math.round(res.yieldK2Ton/res.totalYieldTon*100)}%)`;
    if (k3El) k3El.textContent = `${Number(res.yieldK3Ton).toLocaleString('id-ID')} Ton (${Math.round(res.yieldK3Ton/res.totalYieldTon*100)}%)`;
  },

  runSuitabilityEvaluation: function() {
    if (!window.SaltCalculator) return;

    const criteria = {
      salinity: document.getElementById('eval-salinity')?.value || 34.8,
      dryMonths: document.getElementById('eval-dry-months')?.value || 6.5,
      tidalRange: document.getElementById('eval-tide')?.value || 1.85,
      soilType: document.getElementById('eval-soil')?.value || 'clay_loam',
      coastalDistanceKm: document.getElementById('eval-distance')?.value || 0.6
    };

    const res = window.SaltCalculator.evaluateSuitability(criteria);

    const scoreEl = document.getElementById('eval-final-score');
    const catEl = document.getElementById('eval-category');
    const recEl = document.getElementById('eval-recommendation');
    const scoreBarEl = document.getElementById('eval-score-bar');

    if (scoreEl) scoreEl.textContent = res.finalScore;
    if (catEl) {
      catEl.textContent = res.category;
      catEl.className = 'font-bold text-sm px-3 py-1 rounded-full ' + (
        res.finalScore >= 80 ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40' :
        (res.finalScore >= 65 ? 'bg-cyan-950 text-cyan-300 border border-cyan-500/40' :
        (res.finalScore >= 50 ? 'bg-amber-950 text-amber-300 border border-amber-500/40' : 'bg-rose-950 text-rose-300 border border-rose-500/40'))
      );
    }
    if (recEl) recEl.textContent = res.recommendation;
    if (scoreBarEl) {
      scoreBarEl.style.width = `${res.finalScore}%`;
      scoreBarEl.className = 'h-full transition-all duration-500 ' + (
        res.finalScore >= 80 ? 'bg-emerald-400' :
        (res.finalScore >= 65 ? 'bg-cyan-400' :
        (res.finalScore >= 50 ? 'bg-amber-400' : 'bg-rose-500'))
      );
    }
  },

  // Handler Preset Komoditas Makhluk Lautan Pamekasan
  applyBiotaPreset: function(commodityId) {
    if (!window.SaltCalculator || !window.SaltCalculator.getMarineBiotaPreset) return;

    const preset = window.SaltCalculator.getMarineBiotaPreset(commodityId);
    
    const selEl = document.getElementById('biota-commodity-select');
    const catchEl = document.getElementById('biota-catch-trip');
    const tripsEl = document.getElementById('biota-trips-month');
    const priceEl = document.getElementById('biota-price');
    const fuelEl = document.getElementById('biota-fuel');
    const iceEl = document.getElementById('biota-ice-bait');
    const crewEl = document.getElementById('biota-crew');
    const otherEl = document.getElementById('biota-other');
    const noteEl = document.getElementById('biota-preset-notes');

    if (selEl) selEl.value = preset.commodityId;
    if (catchEl) catchEl.value = preset.catchPerTripKg;
    if (tripsEl) tripsEl.value = preset.tripsPerMonth;
    if (priceEl) priceEl.value = preset.pricePerKg;
    if (fuelEl) fuelEl.value = preset.fuelCostPerTrip;
    if (iceEl) iceEl.value = preset.iceAndBaitCost;
    if (crewEl) crewEl.value = preset.crewLaborCost;
    if (otherEl) otherEl.value = preset.otherCost;
    if (noteEl) noteEl.textContent = preset.notes;

    this.runBiotaCalculation();
    this.showToast(`Preset biota laut "${commodityId.replace('_', ' ').toUpperCase()}" diterapkan!`, 'info');
  },

  // Kalkulasi Pendapatan Makhluk Lautan yang Bisa Dijual
  runBiotaCalculation: function() {
    if (!window.SaltCalculator || !window.SaltCalculator.calculateMarineBiotaRevenue) return;

    const params = {
      commodityId: document.getElementById('biota-commodity-select')?.value || 'rajungan',
      catchPerTripKg: parseFloat(document.getElementById('biota-catch-trip')?.value) || 120,
      tripsPerMonth: parseInt(document.getElementById('biota-trips-month')?.value) || 22,
      pricePerKg: parseFloat(document.getElementById('biota-price')?.value) || 95000,
      fuelCostPerTrip: parseFloat(document.getElementById('biota-fuel')?.value) || 350000,
      iceAndBaitCost: parseFloat(document.getElementById('biota-ice-bait')?.value) || 250000,
      crewLaborCost: parseFloat(document.getElementById('biota-crew')?.value) || 750000,
      otherCost: parseFloat(document.getElementById('biota-other')?.value) || 100000
    };

    const res = window.SaltCalculator.calculateMarineBiotaRevenue(params);

    const elYieldKg = document.getElementById('res-biota-yield-kg');
    const elGross = document.getElementById('res-biota-gross');
    const elOpex = document.getElementById('res-biota-opex');
    const elNet = document.getElementById('res-biota-net');
    const elMargin = document.getElementById('res-biota-margin');
    const elAnnualGross = document.getElementById('res-biota-annual-gross');
    const elAnnualNet = document.getElementById('res-biota-annual-net');
    const elExportKg = document.getElementById('res-biota-export-kg');

    if (elYieldKg) elYieldKg.textContent = `${Number(res.monthlyYieldKg).toLocaleString('id-ID')} Kg (${res.monthlyYieldTon} Ton/Bln)`;
    if (elGross) elGross.textContent = `Rp ${Number(res.monthlyGrossRevenueRp).toLocaleString('id-ID')}`;
    if (elOpex) elOpex.textContent = `Rp ${Number(res.monthlyOpexCostRp).toLocaleString('id-ID')}`;
    if (elNet) elNet.textContent = `Rp ${Number(res.monthlyNetProfitRp).toLocaleString('id-ID')}`;
    if (elMargin) elMargin.textContent = `${res.profitMarginPercent}% Margin Bersih`;
    if (elAnnualGross) elAnnualGross.textContent = `Rp ${(res.annualGrossRevenueRp / 1000000000).toFixed(2)} Miliar/Th`;
    if (elAnnualNet) elAnnualNet.textContent = `Rp ${(res.annualNetProfitRp / 1000000000).toFixed(2)} Miliar/Th`;
    if (elExportKg) elExportKg.textContent = `${Number(res.outOfTownShipmentPotentialKg).toLocaleString('id-ID')} Kg/Bulan (${res.exportSharePercent}%)`;
  },

  // Modal Tambah Data Sentra Baru
  bindNewCenterModal: function() {
    const openBtn = document.getElementById('btn-open-add-modal');
    const modal = document.getElementById('add-center-modal');
    const closeBtn = document.getElementById('btn-close-add-modal');
    const cancelBtn = document.getElementById('btn-cancel-add-modal');
    const form = document.getElementById('form-add-center');
    const pickCoordBtn = document.getElementById('btn-pick-coord');

    if (openBtn && modal) {
      openBtn.addEventListener('click', () => {
        if (window.MarineAuth) {
          window.MarineAuth.requireAuth(() => modal.classList.remove('hidden'), "Silakan masukkan Name dan Sandi untuk mendaftarkan kawasan sentra baru ke dalam sistem!");
        } else {
          modal.classList.remove('hidden');
        }
      });
    }

    if (closeBtn && modal) {
      closeBtn.addEventListener('click', () => modal.classList.add('hidden'));
    }

    if (cancelBtn && modal) {
      cancelBtn.addEventListener('click', () => modal.classList.add('hidden'));
    }

    // Modal background click
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.add('hidden');
      });
    }

    // Mode Pemilihan Titik di Peta Pamekasan
    if (pickCoordBtn) {
      pickCoordBtn.addEventListener('click', () => {
        modal.classList.add('hidden');
        this.switchTab('map-tab');
        this.showToast('Klik titik mana saja di peta pesisir Pamekasan untuk mengambil koordinat!', 'info');
        
        const map = window.MarineMap.map;
        const onMapClickCoord = (e) => {
          document.getElementById('new-lat').value = e.latlng.lat.toFixed(5);
          document.getElementById('new-lng').value = e.latlng.lng.toFixed(5);
          map.off('click', onMapClickCoord);
          modal.classList.remove('hidden');
          this.showToast(`Koordinat terpilih: [${e.latlng.lat.toFixed(4)}, ${e.latlng.lng.toFixed(4)}]`, 'success');
        };

        map.once('click', onMapClickCoord);
      });
    }

    // Submit Form Tambah Sentra
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleSaveNewCenter();
      });
    }
  },

  handleSaveNewCenter: function() {
    const name = document.getElementById('new-name').value.trim();
    const regency = document.getElementById('new-regency').value.trim();
    const province = document.getElementById('new-province').value;
    const regionGroup = document.getElementById('new-region-group').value;
    const areaHa = parseFloat(document.getElementById('new-area').value) || 100;
    const annualProductionTon = parseFloat(document.getElementById('new-prod').value) || 10000;
    const naclPercent = parseFloat(document.getElementById('new-nacl').value) || 96.8;
    const method = document.getElementById('new-method').value;
    const operator = document.getElementById('new-operator').value.trim() || 'KUGAR Pamekasan';
    const lat = parseFloat(document.getElementById('new-lat').value) || -7.215;
    const lng = parseFloat(document.getElementById('new-lng').value) || 113.540;

    let grade = "K1 (Industri/Pangan Khusus)";
    if (naclPercent < 94) grade = "K3 (Teknis/Lokal)";
    else if (naclPercent < 97) grade = "K2 (Konsumsi Rumah Tangga)";

    const code = `SC-PMK-${Date.now().toString().slice(-4)}`;

    const newFeature = {
      type: "Feature",
      id: code,
      properties: {
        code: code,
        name: name,
        subDistrict: regency.includes('Galis') ? 'Kecamatan Galis' : (regency.includes('Tlanakan') ? 'Kecamatan Tlanakan' : 'Kecamatan Pademawu'),
        regency: "Pamekasan",
        province: province,
        regionGroup: regionGroup,
        island: "Madura",
        type: "Sentra Tambak Baru (Input Pengguna)",
        isPotentialZone: false,
        areaHa: areaHa,
        annualProductionTon: annualProductionTon,
        prod2024: annualProductionTon * 0.9,
        prod2025: annualProductionTon * 0.95,
        prod2026Est: annualProductionTon,
        method: method,
        naclPercent: naclPercent,
        grade: grade,
        farmerGroupsCount: 12,
        totalFarmers: Math.round(areaHa * 2.5),
        primaryWaterSource: "Pesisir Selat Madura / Laut Jawa Pamekasan",
        evaporationCycleDays: 14,
        avgSunlightHours: 9.6,
        drySeasonMonths: "Mei - November",
        pricePerKg: 1550,
        operator: operator,
        status: "Aktif Berproduksi",
        facility: "Gudang Komunal, Meja Kristalisasi",
        sniCertified: naclPercent >= 97,
        photo: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=600&q=80",
        description: `Kawasan tambak garam baru di ${regency}, Kab. Pamekasan yang didaftarkan melalui portal Sistem Informasi Geografis Kelautan & Garam Pamekasan.`
      },
      geometry: {
        type: "Polygon",
        coordinates: [[
          [lng - 0.015, lat - 0.015],
          [lng + 0.015, lat - 0.015],
          [lng + 0.015, lat + 0.015],
          [lng - 0.015, lat + 0.015],
          [lng - 0.015, lat - 0.015]
        ]]
      }
    };

    // Tambahkan ke repositori memori
    window.MarineSaltData.saltCenters.features.unshift(newFeature);
    if (window.MarineSaltData.meta.pamekasanSummary) {
      window.MarineSaltData.meta.pamekasanSummary.totalSaltCenters++;
      window.MarineSaltData.meta.pamekasanSummary.totalAreaHa += areaHa;
      window.MarineSaltData.meta.pamekasanSummary.totalAnnualProductionTon += annualProductionTon;
    }

    // Refresh Komponen
    this.updateNationalKPIs();
    if (window.MarineMap) window.MarineMap.renderSaltCenters();
    if (window.MarineDataTable) window.MarineDataTable.refreshData();

    // Tutup Modal & Bersihkan Form
    document.getElementById('add-center-modal').classList.add('hidden');
    document.getElementById('form-add-center').reset();

    this.showToast(`Sentra garam "${name}" berhasil ditambahkan ke peta dan database Pamekasan!`, 'success');
  },

  // Toast Notification System
  showToast: function(message, type = 'info') {
    const toast = document.createElement('div');
    const colors = {
      success: 'bg-emerald-950 border-emerald-500 text-emerald-200',
      info: 'bg-cyan-950 border-cyan-500 text-cyan-200',
      warning: 'bg-amber-950 border-amber-500 text-amber-200'
    };

    toast.className = `fixed bottom-5 right-5 z-50 px-4 py-3 rounded-lg border shadow-2xl flex items-center gap-3 text-xs max-w-sm transition-all transform duration-300 translate-y-5 opacity-0 ${colors[type] || colors.info}`;
    toast.innerHTML = `
      <span>${type === 'success' ? '✅' : (type === 'warning' ? '⚠️' : 'ℹ️')}</span>
      <span class="font-medium">${message}</span>
    `;

    document.body.appendChild(toast);

    requestAnimationFrame(() => {
      toast.classList.remove('translate-y-5', 'opacity-0');
    });

    setTimeout(() => {
      toast.classList.add('translate-y-5', 'opacity-0');
      setTimeout(() => toast.remove(), 400);
    }, 4000);
  }
};

// Bootstrap saat DOM siap
document.addEventListener('DOMContentLoaded', () => {
  window.MarineApp.init();
});
