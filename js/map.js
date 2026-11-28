/**
 * SIG KELAUTAN & GARAM PAMEKASAN - Map Controller
 * Pengelolaan Peta Interaktif, Basemap, Layer GeoJSON, Popup, & Filter Spasial Pamekasan
 */

window.MarineMap = {
  map: null,
  currentBasemap: null,
  basemaps: {},
  layerGroups: {
    saltCenters: null,
    oceanStations: null,
    salinityZones: null,
    warehouses: null,
    conservation: null,
    marineBiota: null,
    shippingRoutes: null
  },
  geoJsonLayers: {},
  activeFilters: {
    region: "ALL",
    method: "ALL",
    grade: "ALL",
    minProd: 0,
    search: ""
  },

  init: function() {
    this.initMap();
    this.initBasemaps();
    this.initLayers();
    this.renderAllLayers();
    this.bindEvents();
    
    // Inisialisasi tool pengukuran
    if (window.MeasurementTool) {
      window.MeasurementTool.init(this.map);
    }
  },

  initMap: function() {
    // Pusat koordinat Kabupaten Pamekasan (Pesisir Selatan: Pademawu, Galis, Tlanakan)
    this.map = L.map('map-container', {
      center: [-7.200, 113.535],
      zoom: 12,
      zoomControl: false,
      attributionControl: false
    });

    // Custom Zoom & Scale Control
    L.control.zoom({ position: 'bottomright' }).addTo(this.map);
    L.control.scale({ imperial: false, position: 'bottomleft' }).addTo(this.map);

    // Track mouse coordinates for footer indicator
    const coordEl = document.getElementById('map-coords-display');
    this.map.on('mousemove', (e) => {
      if (coordEl) {
        coordEl.textContent = `Lat: ${e.latlng.lat.toFixed(4)}° | Lng: ${e.latlng.lng.toFixed(4)}° | Zoom: ${this.map.getZoom()}`;
      }
    });
  },

  initBasemaps: function() {
    // 1. Google Maps Hybrid (Satelit Resolusi Tinggi + Label Nama Kota, Desa, Pesisir, Jalan & Batas Administratif seperti Google Maps Asli)
    const googleHybrid = L.tileLayer('https://mt{s}.google.com/vt/lyrs=y&x={x}&y={y}&z={z}', {
      subdomains: ['0', '1', '2', '3'],
      maxZoom: 20,
      attribution: 'Google Maps Hybrid'
    });

    // 2. Esri World Imagery (Satelit Murni Tanpa Label)
    const esriPure = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 19,
      attribution: 'Esri World Imagery'
    });

    // 3. Esri Dark Gray Theme (Tanpa API Key, andal & bebas watermark error)
    const darkLayer = L.layerGroup([
      L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}', {
        maxNativeZoom: 16,
        maxZoom: 20
      }),
      L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}', {
        maxNativeZoom: 16,
        maxZoom: 20
      })
    ]);

    // 4. Esri Ocean Basemap
    const oceanLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Ocean/World_Ocean_Base/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 13,
      attribution: 'Esri Ocean Basemap'
    });

    // 5. Peta Jalan Resmi (Google Maps Roadmap dengan Nama Jalan & Rute Nasional Lengkap)
    const roadLayer = L.tileLayer('https://mt{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}', {
      subdomains: ['0', '1', '2', '3'],
      maxZoom: 20,
      attribution: 'Google Maps Roadmap'
    });

    this.basemaps = {
      satellite: googleHybrid, // Default: Google Maps Hybrid menampilkan nama jalan, kota, desa, pesisir persis seperti maps asli!
      esri_pure: esriPure,
      ocean: oceanLayer,
      dark: darkLayer,
      osm: roadLayer
    };

    // Label Overlay independen (Batas Wilayah & Transportasi Jalan yang bisa dinyalakan di atas basemap apapun)
    this.labelsOverlayGroup = L.layerGroup([
      L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Transportation/MapServer/tile/{z}/{y}/{x}', {
        maxZoom: 19,
        zIndex: 490
      }),
      L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}', {
        maxZoom: 19,
        zIndex: 500
      })
    ]);
    this.labelsVisible = true;

    // Default Basemap: satellite (Satelit Maps Asli dengan Nama Tempat & Jalan)
    this.currentBasemap = this.basemaps.satellite;
    this.currentBasemap.addTo(this.map);
  },

  setBasemap: function(type) {
    if (this.basemaps[type]) {
      this.map.removeLayer(this.currentBasemap);
      this.currentBasemap = this.basemaps[type];
      this.currentBasemap.addTo(this.map);
      
      // Update UI active button
      document.querySelectorAll('.basemap-btn').forEach(btn => {
        btn.classList.remove('active-basemap');
        if (btn.dataset.basemap === type) btn.classList.add('active-basemap');
      });

      if (window.MarineApp) {
        const names = {
          satellite: "Satelit Maps Asli (dengan Nama Tempat & Jalan)",
          esri_pure: "Satelit Murni (Foto Udara Tanpa Label)",
          ocean: "Peta Oseanografi & Batimetri Laut",
          dark: "Peta Tema Gelap Analitik",
          osm: "Peta Jalan Google Maps (Resmi & Jelas)"
        };
        window.MarineApp.showToast(`Peta dasar diubah ke: ${names[type] || type}`, 'info');
      }
    }
  },

  // Toggle Overlay Nama Tempat & Jalan Maps Asli
  toggleLabelsOverlay: function(forceState) {
    this.labelsVisible = typeof forceState === 'boolean' ? forceState : !this.labelsVisible;
    if (this.labelsVisible) {
      if (!this.map.hasLayer(this.labelsOverlayGroup)) {
        this.labelsOverlayGroup.addTo(this.map);
      }
      if (window.MarineApp) window.MarineApp.showToast("Label nama tempat, desa, dan jalan maps asli ditampilkan!", "info");
    } else {
      if (this.map.hasLayer(this.labelsOverlayGroup)) {
        this.map.removeLayer(this.labelsOverlayGroup);
      }
      if (window.MarineApp) window.MarineApp.showToast("Label nama tempat disembunyikan.", "info");
    }

    const toggleEl = document.getElementById('toggle-map-labels');
    if (toggleEl) toggleEl.checked = this.labelsVisible;

    const btnEl = document.getElementById('btn-toggle-labels');
    if (btnEl) {
      if (this.labelsVisible) {
        btnEl.className = "px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-950/90 text-emerald-300 border border-emerald-500/50 transition-all flex items-center gap-1 shadow";
        btnEl.innerHTML = '<span>🏷️</span> <span class="hidden sm:inline">Label Nama: ON</span>';
      } else {
        btnEl.className = "px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-900/80 text-slate-400 border border-slate-700 transition-all flex items-center gap-1 shadow";
        btnEl.innerHTML = '<span>🏷️</span> <span class="hidden sm:inline">Label Nama: OFF</span>';
      }
    }
  },

  initLayers: function() {
    this.layerGroups.saltCenters = L.layerGroup().addTo(this.map);
    this.layerGroups.oceanStations = L.layerGroup().addTo(this.map);
    this.layerGroups.salinityZones = L.layerGroup().addTo(this.map);
    this.layerGroups.warehouses = L.layerGroup().addTo(this.map);
    this.layerGroups.conservation = L.layerGroup().addTo(this.map);
    this.layerGroups.marineBiota = L.layerGroup().addTo(this.map);
    this.layerGroups.shippingRoutes = L.layerGroup().addTo(this.map);
  },

  renderAllLayers: function() {
    this.renderSalinityZones();
    this.renderConservationZones();
    this.renderSaltCenters();
    this.renderOceanStations();
    this.renderWarehouses();
    this.renderMarineBiota();
    this.renderShippingRoutes();
  },

  // 1. Render Poligon Zona Salinitas Air Laut Pesisir Pamekasan
  renderSalinityZones: function() {
    this.layerGroups.salinityZones.clearLayers();
    if (!window.MarineSaltData || !window.MarineSaltData.salinityZones) return;

    this.geoJsonLayers.salinityZones = L.geoJSON(window.MarineSaltData.salinityZones, {
      style: function(feature) {
        return {
          fillColor: feature.properties.color || '#0284c7',
          weight: 2,
          opacity: 0.8,
          color: '#38bdf8',
          dashArray: '4, 4',
          fillOpacity: 0.22
        };
      },
      onEachFeature: (feature, layer) => {
        const p = feature.properties;
        layer.bindPopup(`
          <div class="custom-gis-popup">
            <div class="flex items-center gap-2 pb-2 border-b border-cyan-500/20">
              <span class="w-3 h-3 rounded-full" style="background-color: ${p.color}"></span>
              <h4 class="font-bold text-sm text-cyan-200">${p.zoneName}</h4>
            </div>
            <div class="mt-2 space-y-1.5 text-xs text-slate-300">
              <div class="flex justify-between"><span>Kategori:</span> <strong class="text-white">${p.category}</strong></div>
              <div class="flex justify-between"><span>Salinitas Rata-rata:</span> <strong class="text-cyan-400 font-mono">${p.salinityRange}</strong></div>
              <div class="flex justify-between"><span>Indeks Evaporasi:</span> <strong class="text-emerald-400">${p.evaporationIndex}</strong></div>
              <div class="flex justify-between"><span>Suhu Air Permukaan:</span> <strong class="text-amber-300">${p.waterTempAvg}</strong></div>
            </div>
          </div>
        `);
      }
    }).addTo(this.layerGroups.salinityZones);
  },

  // 2. Render Zona Konservasi & Mangrove (RZWP3K Kabupaten Pamekasan)
  renderConservationZones: function() {
    this.layerGroups.conservation.clearLayers();
    if (!window.MarineSaltData || !window.MarineSaltData.conservationZones) return;

    this.geoJsonLayers.conservation = L.geoJSON(window.MarineSaltData.conservationZones, {
      style: {
        fillColor: '#10b981',
        weight: 1.5,
        opacity: 0.9,
        color: '#34d399',
        dashArray: '3, 5',
        fillOpacity: 0.22
      },
      onEachFeature: (feature, layer) => {
        const p = feature.properties;
        layer.bindPopup(`
          <div class="custom-gis-popup">
            <div class="flex items-center gap-2 pb-2 border-b border-emerald-500/20">
              <span class="text-emerald-400 font-bold">🌿 ${p.zoneType}</span>
            </div>
            <div class="mt-2 text-xs space-y-1 text-slate-300">
              <p class="font-semibold text-white">${p.zoneName}</p>
              <p class="text-emerald-300 font-medium">Kebijakan RZWP3K:</p>
              <p class="italic bg-emerald-950/40 p-1.5 rounded border border-emerald-500/30 text-emerald-200">${p.statusPolicy}</p>
              <p class="pt-1 text-slate-400">Luas Proteksi: <strong class="text-white">${Number(p.areaHa).toLocaleString('id-ID')} Ha</strong></p>
            </div>
          </div>
        `);
      }
    }).addTo(this.layerGroups.conservation);
  },

  // 3. Render Sentra Tambak Garam & Potensi Lahan Pamekasan
  renderSaltCenters: function() {
    this.layerGroups.saltCenters.clearLayers();
    if (!window.MarineSaltData || !window.MarineSaltData.saltCenters) return;

    const filteredFeatures = window.MarineSaltData.saltCenters.features.filter(f => {
      const p = f.properties;
      // Filter Region
      if (this.activeFilters.region !== "ALL" && p.regionGroup !== this.activeFilters.region) return false;
      // Filter Method
      if (this.activeFilters.method !== "ALL") {
        if (!p.method.toLowerCase().includes(this.activeFilters.method.toLowerCase())) return false;
      }
      // Filter Grade
      if (this.activeFilters.grade !== "ALL") {
        if (!p.grade.startsWith(this.activeFilters.grade)) return false;
      }
      // Filter Min Production
      if (p.annualProductionTon < this.activeFilters.minProd) return false;
      // Filter Search Text
      if (this.activeFilters.search.trim() !== "") {
        const q = this.activeFilters.search.toLowerCase();
        const match = p.name.toLowerCase().includes(q) || 
                      (p.subDistrict && p.subDistrict.toLowerCase().includes(q)) ||
                      p.regency.toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });

    // Update Counter di UI
    const countEl = document.getElementById('visible-salt-count');
    if (countEl) countEl.textContent = `${filteredFeatures.length} Kawasan`;

    filteredFeatures.forEach(feature => {
      const p = feature.properties;
      const isPot = p.isPotentialZone === true;

      // Style poligon tambak garam eksisting vs potensi baru
      const polygonLayer = L.geoJSON(feature, {
        style: {
          color: isPot ? '#f59e0b' : '#38bdf8',
          weight: isPot ? 2.5 : 2,
          opacity: 0.95,
          dashArray: isPot ? '5, 5' : null,
          fillColor: isPot ? '#d97706' : (p.grade.startsWith('K1') ? '#0284c7' : '#0d9488'),
          fillOpacity: isPot ? 0.38 : 0.45
        }
      });

      // Hitung titik tengah poligon untuk Pin Penanda
      const bounds = polygonLayer.getBounds();
      const center = bounds.getCenter();

      // Custom Marker Pin
      const pinBorderColor = isPot ? 'border-amber-400' : 'border-cyan-400';
      const pinShadowColor = isPot ? 'shadow-amber-500/30' : 'shadow-cyan-500/30';
      const pinTextColor = isPot ? 'text-amber-300' : 'text-cyan-300';
      const pinLabel = isPot ? 'S1' : `${p.naclPercent.toFixed(1)}%`;
      const pointerBg = isPot ? 'bg-amber-400' : 'bg-cyan-400';

      const markerHtml = `
        <div class="salt-pin-wrapper cursor-pointer transform hover:scale-110 transition-transform">
          <div class="relative flex items-center justify-center w-8 h-8 rounded-full bg-slate-900 border-2 ${pinBorderColor} shadow-lg ${pinShadowColor}">
            <span class="text-[10px] font-black ${pinTextColor}">${pinLabel}</span>
            <span class="absolute -bottom-1 w-2 h-2 ${pointerBg} rotate-45"></span>
          </div>
        </div>
      `;

      const marker = L.marker(center, {
        icon: L.divIcon({
          className: 'custom-salt-pin',
          html: markerHtml,
          iconSize: [32, 36],
          iconAnchor: [16, 36]
        })
      });

      // Popup Content yang Kaya & Spesifik Pamekasan
      const badgeHtml = isPot
        ? `<span class="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500 text-slate-950 uppercase tracking-wider">⭐ Potensi Lahan Baru (S1)</span>`
        : `<span class="px-2 py-0.5 rounded text-[10px] font-bold bg-cyan-500/90 text-slate-950 uppercase tracking-wider">${p.grade}</span>`;

      const popupContent = `
        <div class="custom-gis-popup max-w-sm">
          <div class="relative -m-3 mb-2 rounded-t-lg overflow-hidden h-24 bg-slate-800">
            <img src="${p.photo}" alt="${p.name}" class="w-full h-full object-cover opacity-80" />
            <div class="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
            <div class="absolute bottom-2 left-3 right-3 flex items-center justify-between">
              ${badgeHtml}
              <span class="text-[11px] text-cyan-200 font-mono bg-slate-950/70 px-1.5 py-0.5 rounded border border-cyan-500/30">NaCl: ${p.naclPercent}%</span>
            </div>
          </div>

          <h3 class="font-bold text-sm text-white mt-1 leading-snug">${p.name}</h3>
          <p class="text-xs text-cyan-400 flex items-center gap-1 mt-0.5">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path></svg>
            ${p.subDistrict || p.regency}, Kab. Pamekasan (${p.regionGroup})
          </p>

          <div class="grid grid-cols-2 gap-1.5 my-2.5 p-2 bg-slate-800/80 rounded border border-slate-700/60 text-[11px]">
            <div>
              <span class="text-slate-400 block text-[10px]">${isPot ? 'Luas Potensi:' : 'Luas Tambak:'}</span>
              <strong class="text-white font-mono">${Number(p.areaHa).toLocaleString('id-ID')} Ha</strong>
            </div>
            <div>
              <span class="text-slate-400 block text-[10px]">${isPot ? 'Potensi Tonase:' : 'Produksi / Th:'}</span>
              <strong class="text-emerald-400 font-mono">${Number(p.annualProductionTon).toLocaleString('id-ID')} Ton</strong>
            </div>
            <div>
              <span class="text-slate-400 block text-[10px]">Metode:</span>
              <span class="text-cyan-200 font-medium truncate block">${p.method}</span>
            </div>
            <div>
              <span class="text-slate-400 block text-[10px]">Kelompok Tani:</span>
              <span class="text-white font-mono">${p.farmerGroupsCount} KUGAR</span>
            </div>
          </div>

          <p class="text-[11px] text-slate-300 leading-relaxed mb-2 line-clamp-2">${p.description}</p>

          <div class="flex items-center gap-1.5 pt-2 border-t border-slate-700/60">
            <button onclick="window.MarineMap.zoomToCenter('${p.code}')" class="flex-1 px-2.5 py-1.5 bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold rounded text-xs transition-colors flex items-center justify-center gap-1">
              🔎 Zoom Lokasi
            </button>
            <button onclick="window.MarineMap.openLocationEvaluator('${p.code}')" class="flex-1 px-2.5 py-1.5 bg-slate-700 hover:bg-slate-600 text-cyan-300 font-medium rounded text-xs transition-colors flex items-center justify-center gap-1">
              🧪 Evaluasi Lahan
            </button>
          </div>
        </div>
      `;

      polygonLayer.bindPopup(popupContent);
      marker.bindPopup(popupContent);

      this.layerGroups.saltCenters.addLayer(polygonLayer);
      this.layerGroups.saltCenters.addLayer(marker);
    });
  },

  // 4. Render Stasiun Oseanografi & Pasut BMKG Pamekasan
  renderOceanStations: function() {
    this.layerGroups.oceanStations.clearLayers();
    if (!window.MarineSaltData || !window.MarineSaltData.oceanStations) return;

    window.MarineSaltData.oceanStations.features.forEach(st => {
      const p = st.properties;
      const coords = [st.geometry.coordinates[1], st.geometry.coordinates[0]];

      // Custom Pulsing Ocean Buoy Icon
      const buoyHtml = `
        <div class="relative flex items-center justify-center w-7 h-7">
          <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-60"></span>
          <div class="relative inline-flex items-center justify-center rounded-full w-5 h-5 bg-cyan-500 border border-white text-slate-950 shadow-md">
            <svg class="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
          </div>
        </div>
      `;

      const marker = L.marker(coords, {
        icon: L.divIcon({
          className: 'buoy-pulse-icon',
          html: buoyHtml,
          iconSize: [28, 28],
          iconAnchor: [14, 14]
        })
      });

      marker.bindPopup(`
        <div class="custom-gis-popup">
          <div class="flex items-center gap-2 pb-2 border-b border-cyan-500/20">
            <span class="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
            <div>
              <h4 class="font-bold text-xs text-cyan-200">${p.name}</h4>
              <p class="text-[10px] text-slate-400">${p.location} &bull; ${p.lastPing}</p>
            </div>
          </div>

          <div class="mt-2.5 grid grid-cols-2 gap-2 text-xs">
            <div class="p-1.5 bg-slate-800/80 rounded border border-slate-700/60">
              <span class="text-[10px] text-slate-400 block">Salinitas Laut:</span>
              <strong class="text-cyan-400 font-mono text-sm">${p.salinityPSU} PSU</strong>
              <span class="text-[9px] text-emerald-400 block">${p.salinityStatus}</span>
            </div>
            <div class="p-1.5 bg-slate-800/80 rounded border border-slate-700/60">
              <span class="text-[10px] text-slate-400 block">Suhu Laut (SST):</span>
              <strong class="text-amber-300 font-mono text-sm">${p.sstCelsius} °C</strong>
              <span class="text-[9px] text-slate-400 block">Pasut: ${p.currentTideMeters} m</span>
            </div>
            <div class="p-1.5 bg-slate-800/80 rounded border border-slate-700/60 col-span-2">
              <span class="text-[10px] text-slate-400 block">Laju Evaporasi:</span>
              <strong class="text-emerald-400 font-mono text-sm">${p.evaporationRateMmDay} mm/hari</strong>
              <span class="text-[9px] text-slate-400 block">Radiasi Surya: ${p.solarRadiationKWh} kWh/m²</span>
            </div>
          </div>

          <div class="mt-2 flex justify-between text-[10px] text-slate-400 px-1">
            <span>Angin: <strong class="text-white">${p.windSpeedKnots} knots</strong></span>
            <span>Gelombang: <strong class="text-white">${p.waveHeightMeters} m</strong></span>
            <span>Kelembaban: <strong class="text-white">${p.humidityPercent}%</strong></span>
          </div>
        </div>
      `);

      this.layerGroups.oceanStations.addLayer(marker);
    });
  },

  // 5. Render Gudang Garam Nasional (GGN) & Hub Distribusi Pamekasan
  renderWarehouses: function() {
    this.layerGroups.warehouses.clearLayers();
    if (!window.MarineSaltData || !window.MarineSaltData.warehouses) return;

    window.MarineSaltData.warehouses.features.forEach(wh => {
      const p = wh.properties;
      const coords = [wh.geometry.coordinates[1], wh.geometry.coordinates[0]];

      const whHtml = `
        <div class="flex items-center justify-center w-7 h-7 bg-amber-500/90 text-slate-950 font-bold rounded shadow-md border border-white">
          <svg class="w-4 h-4 text-slate-900" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
        </div>
      `;

      const marker = L.marker(coords, {
        icon: L.divIcon({
          className: 'custom-wh-pin',
          html: whHtml,
          iconSize: [28, 28],
          iconAnchor: [14, 14]
        })
      });

      marker.bindPopup(`
        <div class="custom-gis-popup">
          <div class="pb-2 border-b border-amber-500/20">
            <span class="px-1.5 py-0.5 rounded text-[9px] font-bold bg-amber-500 text-slate-950 uppercase">${p.type}</span>
            <h4 class="font-bold text-xs text-white mt-1">${p.name}</h4>
            <p class="text-[10px] text-slate-400">${p.location}</p>
          </div>
          <div class="mt-2 space-y-1.5 text-xs">
            <div class="flex justify-between">
              <span class="text-slate-400">Kapasitas Maksimal:</span>
              <strong class="text-white font-mono">${Number(p.capacityTon).toLocaleString('id-ID')} Ton</strong>
            </div>
            <div class="flex justify-between">
              <span class="text-slate-400">Stok Saat Ini:</span>
              <strong class="text-emerald-400 font-mono">${Number(p.currentStockTon).toLocaleString('id-ID')} Ton (${p.occupancyPercent}%)</strong>
            </div>
            <div class="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
              <div class="bg-amber-400 h-1.5 rounded-full" style="width: ${p.occupancyPercent}%"></div>
            </div>
            <div class="text-[10px] text-slate-400 pt-1">
              Koneksi Logistik: <span class="text-cyan-300 font-medium">${p.connectedPorts}</span>
            </div>
          </div>
        </div>
      `);

      this.layerGroups.warehouses.addLayer(marker);
    });
  },

  // 6. Render Sentra Biota Laut / Makhluk Lautan Pamekasan (Rajungan, Udang, Kerapu, Lorjuk, Cumi)
  renderMarineBiota: function() {
    this.layerGroups.marineBiota.clearLayers();
    if (!window.MarineSaltData || !window.MarineSaltData.marineBiota || !window.MarineSaltData.marineBiota.centers) return;

    window.MarineSaltData.marineBiota.centers.features.forEach(feat => {
      const p = feat.properties;
      const coords = [feat.geometry.coordinates[1], feat.geometry.coordinates[0]];

      const iconHtml = `
        <div class="relative flex items-center justify-center w-8 h-8 rounded-full bg-slate-900 border-2 border-emerald-400 shadow-xl shadow-emerald-500/30 hover:scale-110 transition-transform cursor-pointer">
          <span class="text-base">${p.icon || '🐟'}</span>
          <span class="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
        </div>
      `;

      const marker = L.marker(coords, {
        icon: L.divIcon({
          className: 'custom-biota-pin',
          html: iconHtml,
          iconSize: [32, 32],
          iconAnchor: [16, 16]
        })
      });

      marker.bindPopup(`
        <div class="custom-gis-popup">
          <div class="pb-2 border-b border-emerald-500/30">
            <div class="flex items-center gap-1.5 mb-1">
              <span class="text-lg">${p.icon || '🐟'}</span>
              <span class="px-2 py-0.5 rounded text-[9px] font-bold bg-emerald-950 text-emerald-300 border border-emerald-500/40 uppercase">Sentra Biota & Hasil Laut</span>
            </div>
            <h4 class="font-bold text-sm text-white">${p.name}</h4>
            <p class="text-[10px] text-slate-400">${p.subDistrict}, Kab. ${p.regency}</p>
          </div>

          <div class="mt-2 space-y-1.5 text-xs">
            <div class="p-2 rounded bg-slate-950/60 border border-slate-800 space-y-1 font-mono text-[11px]">
              <div class="flex justify-between">
                <span class="text-slate-400 font-sans">Komoditas Utama:</span>
                <strong class="text-cyan-300 text-right truncate max-w-[160px] font-sans">${p.dominantBiota}</strong>
              </div>
              <div class="flex justify-between">
                <span class="text-slate-400 font-sans">Produksi / Tangkapan:</span>
                <strong class="text-white">${Number(p.annualCatchTon).toLocaleString('id-ID')} Ton/Tahun</strong>
              </div>
              <div class="flex justify-between">
                <span class="text-slate-400 font-sans">Estimasi Nilai Omzet:</span>
                <strong class="text-emerald-400">Rp ${(p.annualRevenueRp / 1000000000).toFixed(1)} Miliar/Th</strong>
              </div>
              <div class="flex justify-between">
                <span class="text-slate-400 font-sans">Nelayan & Armada:</span>
                <span class="text-slate-200 font-sans">${Number(p.activeFishermen).toLocaleString('id-ID')} Nelayan (${p.fleetUnits} Armada)</span>
              </div>
            </div>

            <p class="text-[10px] text-slate-300 leading-relaxed">${p.description}</p>
            
            <div class="text-[10px] text-slate-400 pt-1">
              Fasilitas: <span class="text-slate-200">${p.facilities}</span>
            </div>

            <div class="pt-2 border-t border-slate-800 flex gap-2">
              <button onclick="window.MarineApp.switchTab('sales-tab')" class="w-full py-1.5 rounded-lg bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white font-bold text-xs flex items-center justify-center gap-1 shadow">
                <span>🛒</span> <span>Pesan & Kirim ke Luar Kota</span>
              </button>
            </div>
          </div>
        </div>
      `);

      this.layerGroups.marineBiota.addLayer(marker);
    });
  },

  // 7. Render Jalur Trayek Ekspedisi Logistik Pengiriman ke Luar Kota
  renderShippingRoutes: function() {
    this.layerGroups.shippingRoutes.clearLayers();
    if (!window.MarineSaltData) return;

    const pamekasanOrigin = [-7.200, 113.535];
    const suramaduBridge = [-7.195, 112.780];
    const surabayaHub = [-7.257, 112.750];

    // Koridor 1: Pamekasan - Suramadu - Surabaya - Tol Trans-Jawa ke Semarang & Jakarta
    const routeWest = [
      pamekasanOrigin,
      [-7.185, 113.250], // Sampang
      [-7.050, 112.950], // Bangkalan
      suramaduBridge,
      surabayaHub,
      [-7.472, 112.433], // Mojokerto Tol
      [-7.550, 111.660], // Madiun
      [-7.566, 110.828], // Solo
      [-6.993, 110.420], // Semarang
      [-6.732, 108.552], // Cirebon
      [-6.208, 106.845]  // Jakarta
    ];

    // Koridor 2: Pamekasan - Suramadu - Surabaya - Banyuwangi - Bali
    const routeEast = [
      pamekasanOrigin,
      suramaduBridge,
      surabayaHub,
      [-7.550, 112.750], // Sidoarjo Tol
      [-7.755, 113.216], // Probolinggo
      [-7.700, 113.980], // Situbondo
      [-8.140, 114.395], // Pelabuhan Ketapang
      [-8.150, 114.435], // Gilimanuk Bali
      [-8.670, 115.216]  // Denpasar Bali
    ];

    // Koridor 3: Jalur Tol Laut Antar-Pulau (Surabaya/Branta -> Banjarmasin & Makassar)
    const routeSeaBanjarmasin = [
      [-7.228, 113.462], // PPI Branta Dermaga
      [-7.050, 113.500],
      [-5.500, 113.800], // Laut Jawa Tengah
      [-3.319, 114.590]  // Banjarmasin
    ];

    const polyWest = L.polyline(routeWest, {
      color: '#38bdf8',
      weight: 3,
      dashArray: '8, 6',
      opacity: 0.8
    }).bindPopup("<b>Jalur Koridor Arteri & Tol Trans-Jawa</b><br>Rute Pengiriman Harian Pamekasan ➔ Surabaya ➔ Semarang ➔ Jakarta.");

    const polyEast = L.polyline(routeEast, {
      color: '#10b981',
      weight: 3,
      dashArray: '8, 6',
      opacity: 0.8
    }).bindPopup("<b>Jalur Koridor Dingin Jawa-Bali</b><br>Rute Pengiriman Live Seafood & Lobster Pamekasan ➔ Surabaya ➔ Banyuwangi ➔ Bali.");

    const polySea = L.polyline(routeSeaBanjarmasin, {
      color: '#f59e0b',
      weight: 3,
      dashArray: '6, 8',
      opacity: 0.7
    }).bindPopup("<b>Jalur Tol Laut Pelabuhan PPI Branta</b><br>Rute Distribusi Garam & Ikan Curah ke Kalimantan & Indonesia Timur.");

    this.layerGroups.shippingRoutes.addLayer(polyWest);
    this.layerGroups.shippingRoutes.addLayer(polyEast);
    this.layerGroups.shippingRoutes.addLayer(polySea);
  },

  // Toggle Visibility Layer
  toggleLayer: function(layerName, isVisible) {
    if (this.layerGroups[layerName]) {
      if (isVisible) {
        this.map.addLayer(this.layerGroups[layerName]);
      } else {
        this.map.removeLayer(this.layerGroups[layerName]);
      }
    }
  },

  // Set Filter dan re-render
  applyFilter: function(key, value) {
    this.activeFilters[key] = value;
    this.renderSaltCenters();
  },

  // Jump / Bookmarks Koordinat Wilayah Pamekasan
  jumpToRegion: function(regionName) {
    const locations = {
      all: { coords: [-7.16, 113.52], zoom: 11 },
      pamekasan_all: { coords: [-7.16, 113.52], zoom: 11 },
      pademawu: { coords: [-7.230, 113.550], zoom: 13 },
      galis: { coords: [-7.210, 113.610], zoom: 13 },
      tlanakan: { coords: [-7.225, 113.465], zoom: 13 },
      pantura_pamekasan: { coords: [-6.895, 113.520], zoom: 12 },
      potensi_lahan: { coords: [-7.250, 113.585], zoom: 13 },
      madura_regional: { coords: [-7.10, 113.60], zoom: 9 }
    };

    if (locations[regionName]) {
      this.map.flyTo(locations[regionName].coords, locations[regionName].zoom, {
        duration: 1.5,
        easeLinearity: 0.25
      });
    }
  },

  // Zoom to specific center code
  zoomToCenter: function(code) {
    const feature = window.MarineSaltData.saltCenters.features.find(f => f.properties.code === code);
    if (feature) {
      const layer = L.geoJSON(feature);
      this.map.fitBounds(layer.getBounds(), { padding: [50, 50], maxZoom: 13 });
    }
  },

  // Buka tab Evaluasi Lahan dengan data sentra terpilih
  openLocationEvaluator: function(code) {
    const feature = window.MarineSaltData.saltCenters.features.find(f => f.properties.code === code);
    if (!feature) return;
    const p = feature.properties;

    // Switch ke Tab Analisis / Kalkulator
    if (window.MarineApp) {
      window.MarineApp.switchTab('calculator-tab');
    }

    // Populate evaluator input fields
    const salinityInput = document.getElementById('eval-salinity');
    const dryMonthsInput = document.getElementById('eval-dry-months');
    if (salinityInput && dryMonthsInput) {
      salinityInput.value = p.naclPercent > 97 ? 34.8 : 34.0;
      dryMonthsInput.value = p.drySeasonMonths.includes('Mei') ? 6.5 : 5.5;
      if (window.MarineApp && window.MarineApp.runSuitabilityEvaluation) {
        window.MarineApp.runSuitabilityEvaluation();
      }
    }
  },

  bindEvents: function() {
    // Tombol Basemap
    document.querySelectorAll('.basemap-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const type = e.currentTarget.dataset.basemap;
        this.setBasemap(type);
      });
    });

    // Checkbox Layer Toggles
    const toggles = [
      { id: 'toggle-salt-centers', layer: 'saltCenters' },
      { id: 'toggle-ocean-stations', layer: 'oceanStations' },
      { id: 'toggle-salinity-zones', layer: 'salinityZones' },
      { id: 'toggle-warehouses', layer: 'warehouses' },
      { id: 'toggle-conservation', layer: 'conservation' },
      { id: 'toggle-marine-biota', layer: 'marineBiota' },
      { id: 'toggle-shipping-routes', layer: 'shippingRoutes' }
    ];

    toggles.forEach(t => {
      const el = document.getElementById(t.id);
      if (el) {
        el.addEventListener('change', (e) => {
          this.toggleLayer(t.layer, e.target.checked);
        });
      }
    });

    // Checkbox Toggle Overlay Nama Tempat & Jalan Maps Asli
    const labelToggle = document.getElementById('toggle-map-labels');
    if (labelToggle) {
      labelToggle.addEventListener('change', (e) => {
        this.toggleLabelsOverlay(e.target.checked);
      });
    }

    // Filter Selects
    const regionSelect = document.getElementById('filter-region');
    if (regionSelect) {
      regionSelect.addEventListener('change', (e) => this.applyFilter('region', e.target.value));
    }

    const methodSelect = document.getElementById('filter-method');
    if (methodSelect) {
      methodSelect.addEventListener('change', (e) => this.applyFilter('method', e.target.value));
    }

    const gradeSelect = document.getElementById('filter-grade');
    if (gradeSelect) {
      gradeSelect.addEventListener('change', (e) => this.applyFilter('grade', e.target.value));
    }

    const searchInput = document.getElementById('filter-search');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => this.applyFilter('search', e.target.value));
    }

    const minProdRange = document.getElementById('filter-min-prod');
    const minProdLabel = document.getElementById('filter-min-prod-val');
    if (minProdRange) {
      minProdRange.addEventListener('input', (e) => {
        const val = parseInt(e.target.value);
        if (minProdLabel) minProdLabel.textContent = `${Number(val).toLocaleString('id-ID')} Ton`;
        this.applyFilter('minProd', val);
      });
    }
  }
};
