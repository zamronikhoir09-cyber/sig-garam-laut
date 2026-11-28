/**
 * SIG KELAUTAN & GARAM PAMEKASAN - Analytics & Chart Controller
 * Visualisasi Data Produksi Garam, Analisis Potensi Lahan, Metode, dan Mutu NaCl Kabupaten Pamekasan
 */

window.MarineAnalytics = {
  charts: {},

  init: function() {
    this.initProductionTrendChart();
    this.initMethodsPieChart();
    this.initProvincesBarChart();
    this.initQualityDoughnutChart();
    this.initOceanRadarChart();
    this.initBiotaRevenueChart();
    this.initIntercityShipmentChart();
  },

  // 1. Grafik Tren Produksi vs Target Produksi Kabupaten Pamekasan (2020 - 2026)
  initProductionTrendChart: function() {
    const ctx = document.getElementById('chart-production-trend');
    if (!ctx) return;

    const data = window.MarineSaltData.analyticsSeries;

    this.charts.productionTrend = new Chart(ctx, {
      type: 'line',
      data: {
        labels: data.years,
        datasets: [
          {
            label: 'Realisasi Produksi Garam Pamekasan (Ton)',
            data: data.productionTons,
            borderColor: '#06b6d4',
            backgroundColor: 'rgba(6, 182, 212, 0.15)',
            borderWidth: 3,
            fill: true,
            tension: 0.35,
            pointBackgroundColor: '#06b6d4',
            pointBorderColor: '#ffffff',
            pointRadius: 5,
            pointHoverRadius: 7
          },
          {
            label: 'Target Produksi Kabupaten Pamekasan (Ton)',
            data: data.nationalDemandTons,
            borderColor: '#f59e0b',
            borderWidth: 2,
            borderDash: [5, 5],
            fill: false,
            tension: 0.2,
            pointBackgroundColor: '#f59e0b',
            pointRadius: 4
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            labels: { color: '#cbd5e1', font: { family: 'Plus Jakarta Sans', size: 12 } }
          },
          tooltip: {
            backgroundColor: '#0f172a',
            titleColor: '#38bdf8',
            bodyColor: '#ffffff',
            borderColor: '#0284c7',
            borderWidth: 1,
            callbacks: {
              label: function(context) {
                return `${context.dataset.label}: ${Number(context.parsed.y).toLocaleString('id-ID')} Ton`;
              }
            }
          }
        },
        scales: {
          x: {
            ticks: { color: '#94a3b8' },
            grid: { color: 'rgba(148, 163, 184, 0.1)' }
          },
          y: {
            ticks: {
              color: '#94a3b8',
              callback: function(value) {
                return (value / 1000).toFixed(0) + ' Rb Ton';
              }
            },
            grid: { color: 'rgba(148, 163, 184, 0.1)' }
          }
        }
      }
    });
  },

  // 2. Grafik Distribusi Metode Budidaya di Pamekasan
  initMethodsPieChart: function() {
    const ctx = document.getElementById('chart-methods-pie');
    if (!ctx) return;

    const methods = window.MarineSaltData.analyticsSeries.methodsDistribution;

    this.charts.methodsPie = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: methods.labels,
        datasets: [{
          data: methods.percentages,
          backgroundColor: [
            '#06b6d4', // Geomembran HDPE
            '#3b82f6', // Rumah Prisma (Tunnel)
            '#f59e0b', // Tradisional Tanah
            '#10b981'  // Integrasi Bozem Modern
          ],
          borderColor: '#0f172a',
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: { color: '#cbd5e1', font: { family: 'Plus Jakarta Sans', size: 11 }, padding: 12 }
          },
          tooltip: {
            callbacks: {
              label: function(context) {
                return `${context.label}: ${context.parsed}% Pangsa Luas`;
              }
            }
          }
        },
        cutout: '65%'
      }
    });
  },

  // 3. Grafik Produksi & Mutu per Kecamatan / Zona di Pamekasan
  initProvincesBarChart: function() {
    const ctx = document.getElementById('chart-provinces-bar');
    if (!ctx) return;

    const provs = window.MarineSaltData.analyticsSeries.provincesComparison;

    this.charts.provincesBar = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: provs.map(p => p.province),
        datasets: [
          {
            label: 'Volume Produksi / Potensi (Ribu Ton)',
            data: provs.map(p => p.productionTon / 1000),
            backgroundColor: 'rgba(6, 182, 212, 0.75)',
            borderColor: '#06b6d4',
            borderWidth: 1,
            borderRadius: 6,
            yAxisID: 'y'
          },
          {
            type: 'line',
            label: 'Rata-rata Kadar NaCl (%)',
            data: provs.map(p => p.avgNaCl),
            borderColor: '#10b981',
            backgroundColor: '#10b981',
            borderWidth: 3,
            pointRadius: 5,
            yAxisID: 'y1'
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            labels: { color: '#cbd5e1', font: { family: 'Plus Jakarta Sans', size: 11 } }
          }
        },
        scales: {
          x: {
            ticks: { color: '#94a3b8' },
            grid: { display: false }
          },
          y: {
            type: 'linear',
            position: 'left',
            title: { display: true, text: 'Ribu Ton / Tahun', color: '#06b6d4' },
            ticks: { color: '#94a3b8' },
            grid: { color: 'rgba(148, 163, 184, 0.1)' }
          },
          y1: {
            type: 'linear',
            position: 'right',
            min: 94,
            max: 99,
            title: { display: true, text: 'Kadar NaCl (%)', color: '#10b981' },
            ticks: { color: '#10b981' },
            grid: { drawOnChartArea: false }
          }
        }
      }
    });
  },

  // 4. Grafik Komposisi Grade Mutu Garam Pamekasan
  initQualityDoughnutChart: function() {
    const ctx = document.getElementById('chart-quality-doughnut');
    if (!ctx) return;

    const grades = window.MarineSaltData.analyticsSeries.qualityGrades;

    this.charts.quality = new Chart(ctx, {
      type: 'pie',
      data: {
        labels: grades.labels,
        datasets: [{
          data: grades.proportions,
          backgroundColor: [
            '#0284c7', // K1 Industri
            '#0d9488', // K2 Konsumsi
            '#64748b'  // K3 Olahan
          ],
          borderColor: '#0f172a',
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: { color: '#cbd5e1', font: { family: 'Plus Jakarta Sans', size: 11 }, padding: 12 }
          }
        }
      }
    });
  },

  // 5. Radar Parameter Oseanografi Wilayah Pesisir Pamekasan
  initOceanRadarChart: function() {
    const ctx = document.getElementById('chart-ocean-radar');
    if (!ctx) return;

    this.charts.oceanRadar = new Chart(ctx, {
      type: 'radar',
      data: {
        labels: ['Salinitas Air Laut', 'Laju Evaporasi', 'Durasi Kemarau', 'Amplitudo Pasut', 'Radiasi Surya', 'Kedap Tekstur Tanah'],
        datasets: [
          {
            label: 'Pademawu (Selat Madura Selatan)',
            data: [96, 94, 95, 90, 96, 95],
            borderColor: '#06b6d4',
            backgroundColor: 'rgba(6, 182, 212, 0.2)',
            borderWidth: 2,
            pointBackgroundColor: '#06b6d4'
          },
          {
            label: 'Galis (Pesisir Selatan)',
            data: [94, 91, 93, 88, 94, 92],
            borderColor: '#10b981',
            backgroundColor: 'rgba(16, 185, 129, 0.2)',
            borderWidth: 2,
            pointBackgroundColor: '#10b981'
          },
          {
            label: 'Pasean (Laut Jawa Pantai Utara)',
            data: [88, 85, 86, 75, 88, 85],
            borderColor: '#f59e0b',
            backgroundColor: 'rgba(245, 158, 11, 0.2)',
            borderWidth: 2,
            pointBackgroundColor: '#f59e0b'
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: { color: '#cbd5e1', font: { size: 11 } }
          }
        },
        scales: {
          r: {
            angleLines: { color: 'rgba(148, 163, 184, 0.2)' },
            grid: { color: 'rgba(148, 163, 184, 0.2)' },
            pointLabels: { color: '#94a3b8', font: { size: 10 } },
            ticks: { display: false }
          }
        }
      }
    });
  },

  // 6. Grafik Potensi Pendapatan Makhluk Lautan (Biota Laut) Pamekasan yang Bisa Dijual
  initBiotaRevenueChart: function() {
    const ctx = document.getElementById('chart-biota-revenue');
    if (!ctx || !window.MarineSaltData || !window.MarineSaltData.marineBiota) return;

    const biotaList = window.MarineSaltData.marineBiota.commodities;

    this.charts.biotaRevenue = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: biotaList.map(b => b.shortName),
        datasets: [
          {
            label: 'Estimasi Nilai Omzet Jual (Miliar Rupiah / Th)',
            data: biotaList.map(b => Math.round(b.annualRevenueRp / 1000000000)),
            backgroundColor: [
              '#06b6d4', // Rajungan
              '#10b981', // Udang Vaname
              '#3b82f6', // Kerapu
              '#8b5cf6', // Cumi
              '#f59e0b', // Lorjuk
              '#ec4899', // Tongkol
              '#ef4444', // Lobster
              '#14b8a6'  // Rumput Laut
            ],
            borderColor: '#0f172a',
            borderWidth: 1.5,
            borderRadius: 6
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: function(context) {
                const item = biotaList[context.dataIndex];
                return [
                  `Omzet: Rp ${context.parsed.y} Miliar/Tahun`,
                  `Produksi: ${Number(item.annualProductionTon).toLocaleString('id-ID')} Ton`,
                  `Harga Rata-rata: Rp ${Number(item.pricePerKg).toLocaleString('id-ID')}/kg`,
                  `Margin Keuntungan: ${item.marginPercent}%`
                ];
              }
            }
          }
        },
        scales: {
          x: {
            ticks: { color: '#94a3b8', font: { size: 10 } },
            grid: { display: false }
          },
          y: {
            ticks: {
              color: '#94a3b8',
              callback: function(value) {
                return 'Rp ' + value + ' M';
              }
            },
            grid: { color: 'rgba(148, 163, 184, 0.1)' }
          }
        }
      }
    });
  },

  // 7. Grafik Distribusi Pengiriman Ekspedisi Luar Kota per Wilayah Tujuan
  initIntercityShipmentChart: function() {
    const ctx = document.getElementById('chart-intercity-destinations');
    if (!ctx || !window.MarineSaltData || !window.MarineSaltData.intercityLogistics) return;

    const destinations = window.MarineSaltData.intercityLogistics.destinations.slice(0, 8);
    // Persentase estimasi serapan komoditas Pamekasan
    const shareData = [32, 18, 14, 12, 9, 6, 5, 4];

    this.charts.intercityShipment = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: destinations.map(d => d.name.split('(')[0].trim()),
        datasets: [{
          data: shareData,
          backgroundColor: [
            '#06b6d4', // Surabaya
            '#3b82f6', // Jakarta
            '#10b981', // Denpasar Bali
            '#f59e0b', // Semarang
            '#8b5cf6', // Malang
            '#ec4899', // Bandung
            '#6366f1', // Yogyakarta
            '#14b8a6'  // Banjarmasin
          ],
          borderColor: '#0f172a',
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'right',
            labels: { color: '#cbd5e1', font: { family: 'Plus Jakarta Sans', size: 10 }, boxWidth: 12 }
          },
          tooltip: {
            callbacks: {
              label: function(context) {
                return `${context.label}: ${context.parsed}% Total Pengiriman Luar Kota`;
              }
            }
          }
        },
        cutout: '60%'
      }
    });
  }
};
