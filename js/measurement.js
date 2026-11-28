/**
 * MARINE & SALT MANAGEMENT GIS - Measurement Tool
 * Pengukuran Jarak Pesisir (Kilometer & Nautical Miles) dan Luas Wilayah Tambak/Laut (Hektar & km²)
 */

window.MeasurementTool = {
  activeMode: null,
  map: null,
  layerGroup: null,
  points: [],
  tempMarkers: [],
  activeLine: null,
  activePolygon: null,
  tooltipMarker: null,

  init: function(leafletMap) {
    this.map = leafletMap;
    this.layerGroup = L.layerGroup().addTo(leafletMap);
    this.bindEvents();
  },

  bindEvents: function() {
    const self = this;
    this.map.on('click', function(e) {
      if (!self.activeMode) return;
      self.addPoint(e.latlng);
    });

    this.map.on('mousemove', function(e) {
      if (!self.activeMode || self.points.length === 0) return;
      self.updateOnMouseMove(e.latlng);
    });

    this.map.on('dblclick', function(e) {
      if (!self.activeMode) return;
      L.DomEvent.stopPropagation(e);
      self.finishMeasurement();
    });
  },

  startMode: function(mode) {
    this.clearAll();
    this.activeMode = mode;
    this.map.getContainer().style.cursor = 'crosshair';
    const statusEl = document.getElementById('measurement-status');
    if (statusEl) {
      statusEl.innerHTML = mode === 'distance' 
        ? '<span class="text-emerald-400 font-medium">Mode Jarak Aktif:</span> Klik peta untuk titik ukur. Dobel-klik untuk selesai.'
        : '<span class="text-blue-400 font-medium">Mode Luas Aktif:</span> Klik minimal 3 titik batas wilayah tambak. Dobel-klik untuk selesai.';
      statusEl.classList.remove('hidden');
    }
  },

  cancelMode: function() {
    this.clearAll();
    this.activeMode = null;
    this.map.getContainer().style.cursor = '';
    const statusEl = document.getElementById('measurement-status');
    if (statusEl) statusEl.classList.add('hidden');
  },

  clearAll: function() {
    if (this.layerGroup) this.layerGroup.clearLayers();
    this.points = [];
    this.tempMarkers = [];
    this.activeLine = null;
    this.activePolygon = null;
    this.tooltipMarker = null;
  },

  addPoint: function(latlng) {
    this.points.push(latlng);
    const marker = L.circleMarker(latlng, {
      radius: 5,
      color: '#06b6d4',
      fillColor: '#ffffff',
      fillOpacity: 1,
      weight: 2
    }).addTo(this.layerGroup);
    this.tempMarkers.push(marker);

    if (this.activeMode === 'distance') {
      if (!this.activeLine) {
        this.activeLine = L.polyline(this.points, {
          color: '#06b6d4',
          weight: 3,
          dashArray: '6, 6'
        }).addTo(this.layerGroup);
      } else {
        this.activeLine.setLatLngs(this.points);
      }
      this.updateDistanceTooltip(latlng);
    } else if (this.activeMode === 'area') {
      if (this.points.length >= 3) {
        if (!this.activePolygon) {
          this.activePolygon = L.polygon(this.points, {
            color: '#3b82f6',
            fillColor: '#60a5fa',
            fillOpacity: 0.35,
            weight: 2
          }).addTo(this.layerGroup);
        } else {
          this.activePolygon.setLatLngs(this.points);
        }
        this.updateAreaTooltip(latlng);
      }
    }
  },

  updateOnMouseMove: function(latlng) {
    const currentPoints = [...this.points, latlng];
    if (this.activeMode === 'distance' && this.activeLine) {
      this.activeLine.setLatLngs(currentPoints);
      this.updateDistanceTooltip(latlng, currentPoints);
    } else if (this.activeMode === 'area' && currentPoints.length >= 3) {
      if (!this.activePolygon) {
        this.activePolygon = L.polygon(currentPoints, {
          color: '#3b82f6',
          fillColor: '#60a5fa',
          fillOpacity: 0.3,
          weight: 2,
          dashArray: '4, 4'
        }).addTo(this.layerGroup);
      } else {
        this.activePolygon.setLatLngs(currentPoints);
      }
      this.updateAreaTooltip(latlng, currentPoints);
    }
  },

  updateDistanceTooltip: function(latlng, pointsToCalc) {
    const pts = pointsToCalc || this.points;
    let totalMeters = 0;
    for (let i = 0; i < pts.length - 1; i++) {
      totalMeters += pts[i].distanceTo(pts[i + 1]);
    }
    const totalKm = (totalMeters / 1000).toFixed(2);
    const nauticalMiles = (totalMeters / 1852).toFixed(2);

    const content = `
      <div class="px-2 py-1 bg-slate-900/90 text-white rounded text-xs shadow-lg border border-cyan-500/30">
        <div class="font-bold text-cyan-400">📏 Total Jarak:</div>
        <div>${totalKm} km (${nauticalMiles} NM)</div>
      </div>
    `;

    if (!this.tooltipMarker) {
      this.tooltipMarker = L.marker(latlng, {
        icon: L.divIcon({ className: 'custom-measure-tooltip', html: content, iconSize: [120, 40] })
      }).addTo(this.layerGroup);
    } else {
      this.tooltipMarker.setLatLng(latlng);
      this.tooltipMarker.setIcon(L.divIcon({ className: 'custom-measure-tooltip', html: content, iconSize: [120, 40] }));
    }
  },

  updateAreaTooltip: function(latlng, pointsToCalc) {
    const pts = pointsToCalc || this.points;
    if (pts.length < 3) return;

    const areaSqMeters = this.calculatePolygonArea(pts);
    const hectares = (areaSqMeters / 10000).toFixed(2);
    const sqKm = (areaSqMeters / 1000000).toFixed(3);

    const content = `
      <div class="px-2 py-1 bg-slate-900/90 text-white rounded text-xs shadow-lg border border-blue-500/30">
        <div class="font-bold text-blue-400">📐 Luas Wilayah:</div>
        <div>${Number(hectares).toLocaleString('id-ID')} Ha (${sqKm} km²)</div>
      </div>
    `;

    if (!this.tooltipMarker) {
      this.tooltipMarker = L.marker(latlng, {
        icon: L.divIcon({ className: 'custom-measure-tooltip', html: content, iconSize: [140, 45] })
      }).addTo(this.layerGroup);
    } else {
      this.tooltipMarker.setLatLng(latlng);
      this.tooltipMarker.setIcon(L.divIcon({ className: 'custom-measure-tooltip', html: content, iconSize: [140, 45] }));
    }
  },

  calculatePolygonArea: function(latlngs) {
    if (latlngs.length < 3) return 0;
    const radius = 6378137;
    let totalArea = 0;
    const len = latlngs.length;

    for (let i = 0; i < len; i++) {
      const p1 = latlngs[i];
      const p2 = latlngs[(i + 1) % len];
      const dLambda = (p2.lng - p1.lng) * Math.PI / 180;
      const phi1 = p1.lat * Math.PI / 180;
      const phi2 = p2.lat * Math.PI / 180;
      totalArea += dLambda * (2 + Math.sin(phi1) + Math.sin(phi2));
    }
    totalArea = Math.abs(totalArea * radius * radius / 2.0);
    return totalArea;
  },

  finishMeasurement: function() {
    this.activeMode = null;
    this.map.getContainer().style.cursor = '';
    const statusEl = document.getElementById('measurement-status');
    if (statusEl) {
      statusEl.innerHTML = '<span class="text-emerald-400">Pengukuran Selesai.</span> Klik tombol bersihkan untuk mereset.';
    }
  }
};
