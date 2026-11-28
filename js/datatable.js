/**
 * SIG KELAUTAN & GARAM PAMEKASAN - Data Explorer & Table Controller
 * Tabel interaktif, filter, sorting, pagination, sinkronisasi peta, & ekspor data
 */

window.MarineDataTable = {
  currentPage: 1,
  pageSize: 8,
  sortField: 'annualProductionTon',
  sortAsc: false,
  filteredData: [],
  currentDataType: 'salt', // 'salt' | 'biota'

  init: function () {
    this.refreshData();
    this.bindEvents();
  },

  switchDataType: function(type) {
    this.currentDataType = type;
    this.currentPage = 1;
    
    // Update button states in UI
    const saltBtn = document.getElementById('btn-table-type-salt');
    const biotaBtn = document.getElementById('btn-table-type-biota');
    if (saltBtn && biotaBtn) {
      if (type === 'salt') {
        saltBtn.className = "px-3 py-1.5 rounded-lg bg-cyan-600 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow transition-all";
        biotaBtn.className = "px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold flex items-center gap-1.5 transition-all";
      } else {
        biotaBtn.className = "px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-bold text-xs flex items-center gap-1.5 shadow transition-all";
        saltBtn.className = "px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold flex items-center gap-1.5 transition-all";
      }
    }

    // Update table headers
    this.updateTableHeaders();
    this.refreshData();
  },

  updateTableHeaders: function() {
    const thead = document.getElementById('table-headers-tr');
    if (!thead) return;

    if (this.currentDataType === 'salt') {
      thead.innerHTML = `
        <th class="py-3 px-3">Kode</th>
        <th class="py-3 px-3">Nama Kawasan / Potensi</th>
        <th class="py-3 px-3">Kecamatan & Wilayah</th>
        <th class="py-3 px-3">Luas Lahan</th>
        <th class="py-3 px-3">Produksi / Potensi</th>
        <th class="py-3 px-3">Kadar NaCl</th>
        <th class="py-3 px-3">Klasifikasi Grade</th>
        <th class="py-3 px-3 text-right">Aksi</th>
      `;
    } else {
      thead.innerHTML = `
        <th class="py-3 px-3">Kode</th>
        <th class="py-3 px-3">Sentra Nelayan & TPI</th>
        <th class="py-3 px-3">Kecamatan / Lokasi</th>
        <th class="py-3 px-3">Komoditas Biota Unggulan</th>
        <th class="py-3 px-3">Hasil Tangkap / Panen</th>
        <th class="py-3 px-3">Penghasilan / Omzet</th>
        <th class="py-3 px-3">Nelayan & Armada</th>
        <th class="py-3 px-3 text-right">Aksi</th>
      `;
    }
  },

  refreshData: function () {
    const searchVal = (document.getElementById('table-search-input')?.value || '').toLowerCase().trim();

    if (this.currentDataType === 'biota') {
      if (!window.MarineSaltData || !window.MarineSaltData.marineBiota) return;

      let items = [...window.MarineSaltData.marineBiota.centers.features.map(f => f.properties)];

      if (searchVal) {
        items = items.filter(item =>
          item.name.toLowerCase().includes(searchVal) ||
          item.subDistrict.toLowerCase().includes(searchVal) ||
          item.dominantBiota.toLowerCase().includes(searchVal) ||
          item.type.toLowerCase().includes(searchVal)
        );
      }

      items.sort((a, b) => {
        let valA = a.annualRevenueRp || 0;
        let valB = b.annualRevenueRp || 0;
        return this.sortAsc ? valA - valB : valB - valA;
      });

      this.filteredData = items;
      this.renderBiotaTable();
      this.renderPagination();
      return;
    }

    // Default: Salt Data
    if (!window.MarineSaltData || !window.MarineSaltData.saltCenters) return;

    let items = [...window.MarineSaltData.saltCenters.features.map(f => f.properties)];

    if (searchVal) {
      items = items.filter(item =>
        item.name.toLowerCase().includes(searchVal) ||
        (item.subDistrict && item.subDistrict.toLowerCase().includes(searchVal)) ||
        item.regency.toLowerCase().includes(searchVal) ||
        item.grade.toLowerCase().includes(searchVal) ||
        item.method.toLowerCase().includes(searchVal)
      );
    }

    const gradeVal = document.getElementById('table-filter-grade')?.value || 'ALL';
    if (gradeVal !== 'ALL') {
      items = items.filter(item => item.grade.startsWith(gradeVal));
    }

    items.sort((a, b) => {
      let valA = a[this.sortField];
      let valB = b[this.sortField];
      if (typeof valA === 'string') valA = valA.toLowerCase();
      if (typeof valB === 'string') valB = valB.toLowerCase();

      if (valA < valB) return this.sortAsc ? -1 : 1;
      if (valA > valB) return this.sortAsc ? 1 : -1;
      return 0;
    });

    this.filteredData = items;
    this.renderTable();
    this.renderPagination();
  },

  renderTable: function () {
    const tbody = document.getElementById('salt-data-tbody');
    if (!tbody) return;

    const startIdx = (this.currentPage - 1) * this.pageSize;
    const endIdx = startIdx + this.pageSize;
    const pageItems = this.filteredData.slice(startIdx, endIdx);

    if (pageItems.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="8" class="text-center py-8 text-slate-400">
            <div class="flex flex-col items-center justify-center">
              <span class="text-3xl mb-2">🔍</span>
              <p>Tidak ada data kawasan garam yang cocok dengan kriteria pencarian.</p>
            </div>
          </td>
        </tr>
      `;
      return;
    }

    let html = '';
    pageItems.forEach(item => {
      let gradeBadge;
      if (item.isPotentialZone) {
        gradeBadge = '<span class="px-2 py-0.5 text-[10px] font-bold rounded bg-amber-950 border border-amber-500/40 text-amber-300">⭐ Potensi Lahan S1</span>';
      } else if (item.grade.startsWith('K1')) {
        gradeBadge = '<span class="px-2 py-0.5 text-[10px] font-bold rounded bg-cyan-950 border border-cyan-500/40 text-cyan-300">K1 Industri</span>';
      } else if (item.grade.startsWith('K2')) {
        gradeBadge = '<span class="px-2 py-0.5 text-[10px] font-bold rounded bg-teal-950 border border-teal-500/40 text-teal-300">K2 Konsumsi</span>';
      } else {
        gradeBadge = '<span class="px-2 py-0.5 text-[10px] font-bold rounded bg-slate-800 border border-slate-600 text-slate-300">K3 Olahan</span>';
      }

      html += `
        <tr class="border-b border-slate-800/80 hover:bg-slate-800/40 transition-colors text-xs">
          <td class="py-3 px-3 font-mono font-semibold ${item.isPotentialZone ? 'text-amber-400' : 'text-cyan-400'}">${item.code}</td>
          <td class="py-3 px-3">
            <div class="font-bold text-white">${item.name}</div>
            <div class="text-[11px] text-slate-400">${item.operator}</div>
          </td>
          <td class="py-3 px-3 text-slate-300">
            <div>${item.subDistrict || item.regency}</div>
            <div class="text-[10px] text-slate-500">Kab. ${item.regency}, ${item.province}</div>
          </td>
          <td class="py-3 px-3 font-mono font-medium text-white">${Number(item.areaHa).toLocaleString('id-ID')} Ha</td>
          <td class="py-3 px-3 font-mono font-bold ${item.isPotentialZone ? 'text-amber-300' : 'text-emerald-400'}">${Number(item.annualProductionTon).toLocaleString('id-ID')} Ton</td>
          <td class="py-3 px-3 font-mono font-black ${item.naclPercent >= 97 ? 'text-cyan-300' : 'text-amber-300'}">${item.naclPercent}%</td>
          <td class="py-3 px-3">${gradeBadge}</td>
          <td class="py-3 px-3 text-right">
            <div class="flex items-center justify-end gap-1.5">
              <button onclick="window.MarineDataTable.viewOnMap('${item.code}')" class="px-2 py-1 bg-cyan-600/20 hover:bg-cyan-600/40 text-cyan-300 rounded border border-cyan-500/30 transition-colors" title="Lihat di Peta">
                🗺️ Peta
              </button>
              <button onclick="window.MarineDataTable.showDetail('${item.code}')" class="px-2 py-1 bg-slate-700/60 hover:bg-slate-700 text-slate-200 rounded border border-slate-600 transition-colors" title="Detail Lengkap">
                ℹ️ Detail
              </button>
            </div>
          </td>
        </tr>
      `;
    });

    tbody.innerHTML = html;
  },

  // Render Tabel Penghasilan Biota & Makhluk Lautan (Udang, Kerapu, Rajungan, Lorjuk, Cumi, dll)
  renderBiotaTable: function () {
    const tbody = document.getElementById('salt-data-tbody');
    if (!tbody) return;

    const startIdx = (this.currentPage - 1) * this.pageSize;
    const endIdx = startIdx + this.pageSize;
    const pageItems = this.filteredData.slice(startIdx, endIdx);

    if (pageItems.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="8" class="text-center py-8 text-slate-400">
            <div class="flex flex-col items-center justify-center">
              <span class="text-3xl mb-2">🔍</span>
              <p>Tidak ada data komoditas makhluk lautan yang cocok dengan pencarian.</p>
            </div>
          </td>
        </tr>
      `;
      return;
    }

    let html = '';
    pageItems.forEach(item => {
      html += `
        <tr class="border-b border-slate-800/80 hover:bg-slate-800/40 transition-colors text-xs">
          <td class="py-3 px-3 font-mono font-semibold text-emerald-400">${item.code}</td>
          <td class="py-3 px-3">
            <div class="font-bold text-white flex items-center gap-1.5">
              <span>${item.icon || '🐟'}</span> <span>${item.name}</span>
            </div>
            <div class="text-[11px] text-slate-400">${item.type}</div>
          </td>
          <td class="py-3 px-3 text-slate-300">
            <div>${item.subDistrict}</div>
            <div class="text-[10px] text-slate-500">Kab. ${item.regency}</div>
          </td>
          <td class="py-3 px-3">
            <span class="font-semibold text-cyan-300">${item.dominantBiota}</span>
          </td>
          <td class="py-3 px-3 font-mono font-bold text-white">${Number(item.annualCatchTon).toLocaleString('id-ID')} Ton/Th</td>
          <td class="py-3 px-3 font-mono font-black text-emerald-400">
            Rp ${(item.annualRevenueRp / 1000000000).toFixed(1)} Miliar
          </td>
          <td class="py-3 px-3 text-slate-300">
            <div class="font-medium">${Number(item.activeFishermen).toLocaleString('id-ID')} Nelayan</div>
            <div class="text-[10px] text-slate-400">${item.fleetUnits} Armada Kapal</div>
          </td>
          <td class="py-3 px-3 text-right">
            <div class="flex items-center justify-end gap-1.5">
              <button onclick="window.MarineDataTable.viewBiotaOnMap('${item.code}')" class="px-2 py-1 bg-emerald-600/20 hover:bg-emerald-600/40 text-emerald-300 rounded border border-emerald-500/30 transition-colors" title="Lihat Titik di Peta">
                🗺️ Peta
              </button>
              <button onclick="window.MarineDataTable.showBiotaDetail('${item.code}')" class="px-2 py-1 bg-slate-700/60 hover:bg-slate-700 text-slate-200 rounded border border-slate-600 transition-colors" title="Detail Lengkap">
                ℹ️ Detail
              </button>
              <button onclick="window.MarineApp.switchTab('sales-tab')" class="px-2 py-1 bg-cyan-600/30 hover:bg-cyan-600 text-cyan-200 hover:text-white rounded border border-cyan-500/40 transition-colors" title="Beli & Kirim ke Luar Kota">
                🛒 Kirim
              </button>
            </div>
          </td>
        </tr>
      `;
    });

    tbody.innerHTML = html;
  },

  viewBiotaOnMap: function (code) {
    if (window.MarineApp) {
      window.MarineApp.switchTab('map-tab');
    }
    setTimeout(() => {
      const feat = window.MarineSaltData.marineBiota.centers.features.find(f => f.properties.code === code);
      if (feat && window.MarineMap && window.MarineMap.map) {
        window.MarineMap.map.flyTo([feat.geometry.coordinates[1], feat.geometry.coordinates[0]], 14, {
          duration: 1.5
        });
      }
    }, 150);
  },

  showBiotaDetail: function (code) {
    const item = window.MarineSaltData.marineBiota.centers.features.find(f => f.properties.code === code)?.properties;
    if (!item) return;

    const modal = document.getElementById('detail-modal');
    const content = document.getElementById('detail-modal-content');
    if (!modal || !content) return;

    const biotaImages = {
      'BIO-01': 'images/menu_rajungan.jpg?v=3.5',
      'BIO-02': 'images/menu_udang.jpg?v=3.5',
      'BIO-03': 'images/menu_kerapu.jpg?v=3.5',
      'BIO-04': 'images/menu_cumi.jpg?v=3.5',
      'BIO-05': 'images/menu_lorjuk.jpg?v=3.5'
    };
    const biotaBanner = biotaImages[item.code] || "images/user_avatar.jpg?v=3.5";

    content.innerHTML = `
      <div class="space-y-4">
        <!-- Photo Banner: M. Zamroni Khoir A. Memegang Hasil Panen Segar -->
        <div class="relative h-44 w-full rounded-xl overflow-hidden border border-emerald-500/30 shadow-lg">
          <img src="${biotaBanner}" alt="${item.name}" class="w-full h-full object-cover" onerror="this.src='images/user_avatar.jpg?v=3.5'">
          <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent"></div>
          
          <!-- Badge Pemegang Menu Hasil Segar (Foto Wajah M. Zamroni Khoir A.) -->
          <div class="absolute top-2.5 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-sm border border-emerald-500/40 shadow">
            <img src="images/user_avatar.jpg?v=3.5" alt="M. Zamroni Khoir A." class="w-6 h-6 rounded-full object-cover object-center border border-emerald-400">
            <span class="text-[10px] font-bold text-emerald-300">M. Zamroni Khoir A. (Panen Segar)</span>
          </div>

          <div class="absolute bottom-2.5 left-3 right-3 flex items-end justify-between">
            <div>
              <div class="flex items-center gap-1.5 mb-1">
                <span class="text-xl p-0.5 rounded bg-slate-950/80 border border-slate-700">${item.icon || '🐟'}</span>
                <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-950/90 text-emerald-300 border border-emerald-500/40 uppercase backdrop-blur-sm shadow">Sentra Hasil & Biota Laut</span>
                <span class="font-mono text-xs text-slate-300">#${item.code}</span>
              </div>
              <h3 class="text-lg font-black text-white drop-shadow">${item.name}</h3>
            </div>
            <button onclick="document.getElementById('detail-modal').classList.add('hidden')" class="text-slate-300 hover:text-white bg-slate-900/80 px-2 py-1 rounded-lg text-xs backdrop-blur-sm border border-slate-700">✕</button>
          </div>
        </div>

        <p class="text-xs text-slate-400">${item.subDistrict}, Kab. ${item.regency}</p>

        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div class="p-3 rounded-lg bg-slate-900 border border-slate-800">
            <span class="text-slate-400 block text-[10px]">Produksi / Tangkapan</span>
            <strong class="text-white text-sm font-mono">${Number(item.annualCatchTon).toLocaleString('id-ID')} Ton/Th</strong>
          </div>
          <div class="p-3 rounded-lg bg-slate-900 border border-slate-800">
            <span class="text-slate-400 block text-[10px]">Valuasi Omzet Tahunan</span>
            <strong class="text-emerald-400 text-sm font-mono">Rp ${(item.annualRevenueRp / 1000000000).toFixed(1)} Miliar</strong>
          </div>
          <div class="p-3 rounded-lg bg-slate-900 border border-slate-800">
            <span class="text-slate-400 block text-[10px]">Nelayan Terdaftar</span>
            <strong class="text-cyan-300 text-sm font-mono">${Number(item.activeFishermen).toLocaleString('id-ID')} Orang</strong>
          </div>
          <div class="p-3 rounded-lg bg-slate-900 border border-slate-800">
            <span class="text-slate-400 block text-[10px]">Jumlah Armada Perahu</span>
            <strong class="text-amber-300 text-sm font-mono">${item.fleetUnits} Unit</strong>
          </div>
        </div>

        <div class="p-3.5 rounded-lg bg-slate-900/80 border border-slate-800 text-xs space-y-2">
          <div class="flex justify-between border-b border-slate-800 pb-1.5">
            <span class="text-slate-400">Komoditas Biota Utama:</span>
            <strong class="text-emerald-300">${item.dominantBiota}</strong>
          </div>
          <div class="flex justify-between border-b border-slate-800 pb-1.5">
            <span class="text-slate-400">Tipe Fasilitas:</span>
            <span class="text-slate-200">${item.type}</span>
          </div>
          <div class="flex justify-between border-b border-slate-800 pb-1.5">
            <span class="text-slate-400">Fasilitas Penunjang:</span>
            <span class="text-slate-200">${item.facilities}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-slate-400">Konektivitas Ekspedisi:</span>
            <span class="text-cyan-300">${item.shippingHub}</span>
          </div>
        </div>

        <div class="p-3 rounded-lg bg-slate-950/60 border border-slate-800 text-xs text-slate-300 leading-relaxed">
          ${item.description}
        </div>

        <div class="pt-3 border-t border-slate-800 flex justify-end gap-2">
          <button onclick="document.getElementById('detail-modal').classList.add('hidden')" class="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-xs">
            Tutup
          </button>
          <button onclick="document.getElementById('detail-modal').classList.add('hidden'); window.MarineApp.switchTab('sales-tab')" class="px-4 py-2 bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white font-bold rounded-lg text-xs flex items-center gap-1.5 shadow">
            <span>🛒</span> <span>Pesan & Kirim ke Luar Kota</span>
          </button>
        </div>
      </div>
    `;

    modal.classList.remove('hidden');
  },

  renderPagination: function () {
    const totalPages = Math.ceil(this.filteredData.length / this.pageSize) || 1;
    const paginationEl = document.getElementById('table-pagination-info');
    if (paginationEl) {
      paginationEl.textContent = `Menampilkan halaman ${this.currentPage} dari ${totalPages} (Total ${this.filteredData.length} Kawasan)`;
    }

    const prevBtn = document.getElementById('table-prev-btn');
    const nextBtn = document.getElementById('table-next-btn');
    if (prevBtn) prevBtn.disabled = this.currentPage <= 1;
    if (nextBtn) nextBtn.disabled = this.currentPage >= totalPages;
  },

  viewOnMap: function (code) {
    if (window.MarineApp) {
      window.MarineApp.switchTab('map-tab');
    }
    setTimeout(() => {
      if (window.MarineMap) {
        window.MarineMap.zoomToCenter(code);
      }
    }, 150);
  },

  showDetail: function (code) {
    const item = window.MarineSaltData.saltCenters.features.find(f => f.properties.code === code)?.properties;
    if (!item) return;

    const modal = document.getElementById('detail-modal');
    const content = document.getElementById('detail-modal-content');
    if (!modal || !content) return;

    const bannerImg = item.isPotentialZone ? "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80" : "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=800&q=80";

    content.innerHTML = `
      <div class="space-y-4">
        <!-- Photo Banner Asli -->
        <div class="relative h-32 w-full rounded-xl overflow-hidden border border-cyan-500/30 shadow-lg">
          <img src="${bannerImg}" alt="${item.name}" class="w-full h-full object-cover">
          <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>
          <div class="absolute bottom-2.5 left-3 right-3 flex items-end justify-between">
            <div>
              <span class="px-2 py-0.5 rounded text-[10px] font-bold ${item.isPotentialZone ? 'bg-amber-950/90 text-amber-300 border border-amber-500/40' : 'bg-cyan-950/90 text-cyan-300 border border-cyan-500/40'} backdrop-blur-sm shadow">${item.code} &bull; ${item.grade}</span>
              <h2 class="text-lg font-black text-white mt-1 drop-shadow">${item.name}</h2>
            </div>
            <button onclick="document.getElementById('detail-modal').classList.add('hidden')" class="text-slate-300 hover:text-white bg-slate-900/80 px-2 py-1 rounded-lg text-xs backdrop-blur-sm border border-slate-700">✕</button>
          </div>
        </div>

        <p class="text-xs text-slate-400">${item.subDistrict || item.regency}, Kab. ${item.regency}, Prov. ${item.province} (${item.island})</p>

        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div class="p-2.5 bg-slate-900 rounded-lg border border-slate-800">
            <span class="text-slate-400 block text-[10px]">${item.isPotentialZone ? 'Luas Potensi:' : 'Luas Lahan:'}</span>
            <strong class="text-white text-sm font-mono">${Number(item.areaHa).toLocaleString('id-ID')} Ha</strong>
          </div>
          <div class="p-2.5 bg-slate-900 rounded-lg border border-slate-800">
            <span class="text-slate-400 block text-[10px]">${item.isPotentialZone ? 'Potensi Tonase:' : 'Produksi / Th:'}</span>
            <strong class="text-emerald-400 text-sm font-mono">${Number(item.annualProductionTon).toLocaleString('id-ID')} Ton</strong>
          </div>
          <div class="p-2.5 bg-slate-900 rounded-lg border border-slate-800">
            <span class="text-slate-400 block text-[10px]">Kadar Kemurnian:</span>
            <strong class="text-cyan-300 text-sm font-mono">${item.naclPercent}% NaCl</strong>
          </div>
          <div class="p-2.5 bg-slate-900 rounded-lg border border-slate-800">
            <span class="text-slate-400 block text-[10px]">Harga Petani:</span>
            <strong class="text-amber-300 text-sm font-mono">Rp ${Number(item.pricePerKg).toLocaleString('id-ID')}/kg</strong>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div class="space-y-1.5 p-3 bg-slate-900/60 rounded-lg border border-slate-800">
            <div class="flex justify-between"><span class="text-slate-400">Metode Budidaya:</span> <strong class="text-white">${item.method}</strong></div>
            <div class="flex justify-between"><span class="text-slate-400">Pengelola / KUGAR:</span> <span class="text-cyan-200">${item.operator}</span></div>
            <div class="flex justify-between"><span class="text-slate-400">Jumlah Kelompok Tani:</span> <span class="text-white font-mono">${item.farmerGroupsCount} Kelompok</span></div>
            <div class="flex justify-between"><span class="text-slate-400">Total Tenaga Kerja:</span> <span class="text-white font-mono">${Number(item.totalFarmers).toLocaleString('id-ID')} Petani</span></div>
          </div>
          <div class="space-y-1.5 p-3 bg-slate-900/60 rounded-lg border border-slate-800">
            <div class="flex justify-between"><span class="text-slate-400">Sumber Air Baku:</span> <span class="text-white">${item.primaryWaterSource}</span></div>
            <div class="flex justify-between"><span class="text-slate-400">Siklus Kristalisasi:</span> <span class="text-white">${item.evaporationCycleDays} Hari</span></div>
            <div class="flex justify-between"><span class="text-slate-400">Penyinaran Surya:</span> <span class="text-amber-300 font-mono">${item.avgSunlightHours} Jam/Hari</span></div>
            <div class="flex justify-between"><span class="text-slate-400">Musim Kemarau:</span> <span class="text-white">${item.drySeasonMonths}</span></div>
          </div>
        </div>

        <div class="text-xs space-y-1">
          <span class="text-slate-400 font-semibold block">Fasilitas Penunjang:</span>
          <p class="text-slate-200 bg-slate-900 p-2.5 rounded border border-slate-800">${item.facility}</p>
        </div>

        <div class="text-xs space-y-1">
          <span class="text-slate-400 font-semibold block">Deskripsi Wilayah & Analisis:</span>
          <p class="text-slate-300 leading-relaxed bg-slate-900 p-2.5 rounded border border-slate-800">${item.description}</p>
        </div>

        <div class="flex justify-end gap-2 pt-3 border-t border-slate-800">
          <button onclick="document.getElementById('detail-modal').classList.add('hidden')" class="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded text-xs transition-colors">
            Tutup
          </button>
          <button onclick="window.MarineDataTable.viewOnMap('${item.code}'); document.getElementById('detail-modal').classList.add('hidden');" class="px-4 py-1.5 bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold rounded text-xs transition-colors">
            Lihat Lokasi di Peta
          </button>
        </div>
      </div>
    `;

    modal.classList.remove('hidden');
  },

  exportCSV: function () {
    if (!this.filteredData || this.filteredData.length === 0) return;

    const headers = ["Kode", "Nama Sentra", "Kecamatan", "Kabupaten", "Provinsi", "Luas (Ha)", "Produksi (Ton)", "Kadar NaCl (%)", "Grade", "Metode", "Pengelola", "Status"];
    const rows = this.filteredData.map(d => [
      `"${d.code}"`,
      `"${d.name}"`,
      `"${d.subDistrict || d.regency}"`,
      `"${d.regency}"`,
      `"${d.province}"`,
      d.areaHa,
      d.annualProductionTon,
      d.naclPercent,
      `"${d.grade}"`,
      `"${d.method}"`,
      `"${d.operator}"`,
      `"${d.status}"`
    ]);

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `data_garam_pamekasan_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  },

  exportGeoJSON: function () {
    if (!window.MarineSaltData || !window.MarineSaltData.saltCenters) return;
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(window.MarineSaltData.saltCenters, null, 2));
    const dlAnchor = document.createElement('a');
    dlAnchor.setAttribute("href", dataStr);
    dlAnchor.setAttribute("download", `gis_garam_pamekasan_${Date.now()}.geojson`);
    dlAnchor.click();
    dlAnchor.remove();
  },

  printReport: function () {
    window.print();
  },

  bindEvents: function () {
    const searchInput = document.getElementById('table-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', () => {
        this.currentPage = 1;
        this.refreshData();
      });
    }

    const filterGrade = document.getElementById('table-filter-grade');
    if (filterGrade) {
      filterGrade.addEventListener('change', () => {
        this.currentPage = 1;
        this.refreshData();
      });
    }

    const prevBtn = document.getElementById('table-prev-btn');
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (this.currentPage > 1) {
          this.currentPage--;
          this.renderTable();
          this.renderPagination();
        }
      });
    }

    const nextBtn = document.getElementById('table-next-btn');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        const totalPages = Math.ceil(this.filteredData.length / this.pageSize);
        if (this.currentPage < totalPages) {
          this.currentPage++;
          this.renderTable();
          this.renderPagination();
        }
      });
    }
  }
};
