/**
 * SIG KELAUTAN, PESISIR & POTENSI GARAM KABUPATEN PAMEKASAN
 * Data Spasial & Atribut Sumber Daya Laut, Wilayah Pesisir, Tambak Garam,
 * Produksi Garam, dan Analisis Potensi Lahan Garam Kabupaten Pamekasan, Jawa Timur
 * Sumber Data: Dinas Perikanan & Kelautan Kab. Pamekasan, Kemenko Marves, KKP RI, BMKG Maritim
 */

window.MarineSaltData = {
  meta: {
    systemName: "SIG KELAUTAN & GARAM PAMEKASAN",
    subTitle: "Sistem Informasi Geografis Pengelolaan Sumber Daya Laut, Wilayah Pesisir, Tambak Garam, Produksi Garam, dan Analisis Potensi Lahan Garam di Kabupaten Pamekasan, Provinsi Jawa Timur",
    version: "2.5.0-PAMEKASAN",
    lastUpdated: "2026-11-22",
    regency: "Kabupaten Pamekasan",
    province: "Provinsi Jawa Timur",
    pamekasanSummary: {
      totalSaltCenters: 10,
      totalAreaHa: 2180,
      existingAreaHa: 1330,
      potentialAreaHa: 850,
      totalAnnualProductionTon: 168400,
      targetProduction2026Ton: 185000,
      avgNaClPercentage: 96.8,
      activeFarmerGroups: 145,
      totalFarmers: 4280,
      coastalSubDistricts: ["Pademawu", "Galis", "Tlanakan", "Pasean", "Batumarmar"]
    },
    nationalSummary: {
      totalSaltCenters: 10,
      totalAreaHa: 2180,
      totalAnnualProductionTon: 168400,
      avgNaClPercentage: 96.8,
      selfSufficiencyRate: 94.2,
      activeFarmerGroups: 145,
      nationalTarget2026Ton: 185000
    }
  },

  // 1. Sentra Tambak Garam & Analisis Potensi Lahan di Kabupaten Pamekasan
  saltCenters: {
    type: "FeatureCollection",
    features: [
      {
        type: "Feature",
        id: "SC-PMK-01",
        properties: {
          code: "SC-PMK-01",
          name: "Sentra Tambak Garam Bunder & Majungan",
          subDistrict: "Kecamatan Pademawu",
          regency: "Pamekasan",
          province: "Jawa Timur",
          regionGroup: "Pamekasan Selatan",
          island: "Madura",
          type: "Sentra Utama Terpadu & Geomembran Modern",
          isPotentialZone: false,
          areaHa: 480,
          annualProductionTon: 62400,
          prod2024: 57800,
          prod2025: 60500,
          prod2026Est: 62400,
          method: "Geomembran HDPE & Kristalisasi Terpadu",
          naclPercent: 97.4,
          grade: "K1 (Industri/Pangan Khusus)",
          farmerGroupsCount: 42,
          totalFarmers: 1250,
          primaryWaterSource: "Selat Madura Pesisir Selatan (Salinitas 34.8 PSU)",
          evaporationCycleDays: 13,
          avgSunlightHours: 9.8,
          drySeasonMonths: "Mei - November",
          pricePerKg: 1600,
          operator: "KUGAR Bunder Mandiri & Mitra Tambak Rakyat",
          status: "Aktif Berproduksi",
          facility: "Gudang Garam Nasional (GGN) Bunder, Washing Plant, Uji Laboratorium NaCl",
          sniCertified: true,
          photo: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=600&q=80",
          description: "Sentra tambak garam terbesar dan paling produktif di Kabupaten Pamekasan dengan implementasi penuh teknologi geomembran HDPE di Desa Bunder dan Majungan."
        },
        geometry: {
          type: "Polygon",
          coordinates: [[
            [113.515, -7.210],
            [113.560, -7.205],
            [113.570, -7.240],
            [113.520, -7.245],
            [113.515, -7.210]
          ]]
        }
      },
      {
        type: "Feature",
        id: "SC-PMK-02",
        properties: {
          code: "SC-PMK-02",
          name: "Sentra Tambak Garam Padelegan & Tanjung",
          subDistrict: "Kecamatan Pademawu",
          regency: "Pamekasan",
          province: "Jawa Timur",
          regionGroup: "Pamekasan Selatan",
          island: "Madura",
          type: "Tambak Garam Terpadu & Kanal Pasut",
          isPotentialZone: false,
          areaHa: 350,
          annualProductionTon: 43750,
          prod2024: 40200,
          prod2025: 42500,
          prod2026Est: 43750,
          method: "Geomembran HDPE & Rumah Prisma",
          naclPercent: 96.9,
          grade: "K1 (Industri/Pangan Khusus)",
          farmerGroupsCount: 30,
          totalFarmers: 890,
          primaryWaterSource: "Perairan Pantai Padelegan & Tanjung (Salinitas 34.6 PSU)",
          evaporationCycleDays: 14,
          avgSunlightHours: 9.7,
          drySeasonMonths: "Mei - November",
          pricePerKg: 1550,
          operator: "KUGAR Tanjung Jaya & Padelegan",
          status: "Aktif Berproduksi",
          facility: "Kanal Pemasukan Air Baku Gravitasi, Gudang Penyimpanan, Pompa Sentrifugal",
          sniCertified: true,
          photo: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80",
          description: "Kawasan tambak pesisir timur Pademawu dengan pemanfaatan saluran pasang surut gravitasi yang menghemat konsumsi energi pompa solar."
        },
        geometry: {
          type: "Polygon",
          coordinates: [[
            [113.555, -7.235],
            [113.595, -7.230],
            [113.605, -7.260],
            [113.560, -7.265],
            [113.555, -7.235]
          ]]
        }
      },
      {
        type: "Feature",
        id: "SC-PMK-03",
        properties: {
          code: "SC-PMK-03",
          name: "Sentra Tambak Garam Pagagan & Durbuk",
          subDistrict: "Kecamatan Pademawu",
          regency: "Pamekasan",
          province: "Jawa Timur",
          regionGroup: "Pamekasan Selatan",
          island: "Madura",
          type: "Integrasi Bozem Air Tua & Kristalisasi",
          isPotentialZone: false,
          areaHa: 210,
          annualProductionTon: 26250,
          prod2024: 24100,
          prod2025: 25400,
          prod2026Est: 26250,
          method: "Geomembran HDPE",
          naclPercent: 96.6,
          grade: "K1 (Industri/Pangan Khusus)",
          farmerGroupsCount: 18,
          totalFarmers: 540,
          primaryWaterSource: "Selat Madura Saluran Pagagan",
          evaporationCycleDays: 15,
          avgSunlightHours: 9.6,
          drySeasonMonths: "Juni - November",
          pricePerKg: 1500,
          operator: "KUGAR Pagagan Sejahtera",
          status: "Aktif Berproduksi",
          facility: "Bozem Terpusat, Jaringan Pipanisasi Air Tua, Timbangan Digital",
          sniCertified: true,
          photo: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=600&q=80",
          description: "Kawasan tambak garam terintegrasi dengan bozem pemekatan air tua bersama, menjaga pasokan larutan 25°Be secara stabil sepanjang musim kemarau."
        },
        geometry: {
          type: "Polygon",
          coordinates: [[
            [113.490, -7.215],
            [113.525, -7.210],
            [113.520, -7.245],
            [113.485, -7.240],
            [113.490, -7.215]
          ]]
        }
      },
      {
        type: "Feature",
        id: "SC-PMK-04",
        properties: {
          code: "SC-PMK-04",
          name: "Sentra Tambak Garam Konang & Pandan",
          subDistrict: "Kecamatan Galis",
          regency: "Pamekasan",
          province: "Jawa Timur",
          regionGroup: "Pamekasan Selatan",
          island: "Madura",
          type: "Sentra Tambak Garam Rakyat Mandiri",
          isPotentialZone: false,
          areaHa: 290,
          annualProductionTon: 36250,
          prod2024: 33400,
          prod2025: 35100,
          prod2026Est: 36250,
          method: "Geomembran & Tanah Padat Pilihan",
          naclPercent: 96.8,
          grade: "K1 (Industri/Pangan Khusus)",
          farmerGroupsCount: 25,
          totalFarmers: 780,
          primaryWaterSource: "Muara Teluk Galis Selat Madura",
          evaporationCycleDays: 14,
          avgSunlightHours: 9.7,
          drySeasonMonths: "Mei - November",
          pricePerKg: 1520,
          operator: "KUGAR Galis Makmur",
          status: "Aktif Berproduksi",
          facility: "Gudang Komunal Galis, Saluran Primer Pasut, Alat Pengukur Baumemeter",
          sniCertified: true,
          photo: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=600&q=80",
          description: "Sentra garam utama di Kecamatan Galis dengan kualitas kristal putih seragam, sebagian besar diserap industri makanan olahan dan bumbu masak Jawa Timur."
        },
        geometry: {
          type: "Polygon",
          coordinates: [[
            [113.565, -7.190],
            [113.610, -7.185],
            [113.620, -7.225],
            [113.570, -7.230],
            [113.565, -7.190]
          ]]
        }
      },
      {
        type: "Feature",
        id: "SC-PMK-05",
        properties: {
          code: "SC-PMK-05",
          name: "Sentra Tambak Garam Polagan & Lembung",
          subDistrict: "Kecamatan Galis",
          regency: "Pamekasan",
          province: "Jawa Timur",
          regionGroup: "Pamekasan Selatan",
          island: "Madura",
          type: "Tambak Ramah Lingkungan & Mangrove Eco-System",
          isPotentialZone: false,
          areaHa: 260,
          annualProductionTon: 31200,
          prod2024: 28900,
          prod2025: 30100,
          prod2026Est: 31200,
          method: "Geomembran & Tradisional Terintegrasi",
          naclPercent: 96.4,
          grade: "K1 (Industri/Pangan Khusus)",
          farmerGroupsCount: 22,
          totalFarmers: 690,
          primaryWaterSource: "Pesisir Selat Madura Desa Lembung",
          evaporationCycleDays: 15,
          avgSunlightHours: 9.5,
          drySeasonMonths: "Juni - November",
          pricePerKg: 1480,
          operator: "KUGAR Lembung Bahari",
          status: "Aktif Berproduksi",
          facility: "Ekowisata Garam Edukasi, Gudang Terlindung, Buffer Zone Mangrove",
          sniCertified: true,
          photo: "https://images.unsplash.com/photo-1498084393753-b411b2d26b34?auto=format&fit=crop&w=600&q=80",
          description: "Kawasan tambak garam berwawasan konservasi yang berbatasan langsung dengan hutan mangrove Lembung, menghasilkan air baku bersih terfiltrasi alami."
        },
        geometry: {
          type: "Polygon",
          coordinates: [[
            [113.605, -7.210],
            [113.645, -7.205],
            [113.650, -7.240],
            [113.610, -7.245],
            [113.605, -7.210]
          ]]
        }
      },
      {
        type: "Feature",
        id: "SC-PMK-06",
        properties: {
          code: "SC-PMK-06",
          name: "Sentra Tambak Garam Branta Pesisir & Tlesah",
          subDistrict: "Kecamatan Tlanakan",
          regency: "Pamekasan",
          province: "Jawa Timur",
          regionGroup: "Pamekasan Selatan",
          island: "Madura",
          type: "Kawasan Tambak Pesisir Pelabuhan",
          isPotentialZone: false,
          areaHa: 140,
          annualProductionTon: 16800,
          prod2024: 15200,
          prod2025: 16100,
          prod2026Est: 16800,
          method: "Tradisional Tanah & Geomembran",
          naclPercent: 95.9,
          grade: "K2 (Konsumsi Rumah Tangga)",
          farmerGroupsCount: 12,
          totalFarmers: 380,
          primaryWaterSource: "Teluk Branta Selat Madura",
          evaporationCycleDays: 16,
          avgSunlightHours: 9.4,
          drySeasonMonths: "Juni - Oktober",
          pricePerKg: 1400,
          operator: "Koperasi Mina Bahari Tlanakan",
          status: "Aktif Berproduksi",
          facility: "Dekat Pelabuhan PPI Branta, Gudang Penyimpanan Garam Es Ikan",
          sniCertified: true,
          photo: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=600&q=80",
          description: "Tambak garam di wilayah barat Pesisir Pamekasan yang menyuplai langsung kebutuhan garam pengawetan ikan untuk armada nelayan Pelabuhan Branta."
        },
        geometry: {
          type: "Polygon",
          coordinates: [[
            [113.445, -7.215],
            [113.485, -7.210],
            [113.480, -7.245],
            [113.440, -7.240],
            [113.445, -7.215]
          ]]
        }
      },
      {
        type: "Feature",
        id: "POT-PMK-01",
        properties: {
          code: "POT-PMK-01",
          name: "Zona Potensi Lahan Garam Pademawu Selatan",
          subDistrict: "Kecamatan Pademawu",
          regency: "Pamekasan",
          province: "Jawa Timur",
          regionGroup: "Pamekasan Selatan",
          island: "Madura",
          type: "Analisis Potensi Lahan Garam Baru (S1 - Sangat Sesuai)",
          isPotentialZone: true,
          areaHa: 450,
          annualProductionTon: 58500,
          prod2024: 0,
          prod2025: 12000,
          prod2026Est: 58500,
          method: "Rencana Klaster Geomembran & Prisma",
          naclPercent: 97.5,
          grade: "K1 (Industri/Pangan Khusus)",
          farmerGroupsCount: 20,
          totalFarmers: 600,
          primaryWaterSource: "Pesisir Lepas Selat Madura (Salinitas 34.9 PSU)",
          evaporationCycleDays: 13,
          avgSunlightHours: 9.9,
          drySeasonMonths: "Mei - November",
          pricePerKg: 1650,
          operator: "Rencana Ekstensifikasi Dinas Kelautan & KUGAR",
          status: "Potensi Siap Kembang (S1)",
          facility: "Rencana Saluran Air Baku Primer, Bozem Terintegrasi & Akses Truk Curah",
          sniCertified: true,
          photo: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80",
          description: "Lahan pasang surut potensial seluas 450 Ha di pesisir selatan Pademawu. Hasil analisis multikriteria FAO menunjukkan kategori S1 (Sangat Sesuai) untuk klaster garam industri baru."
        },
        geometry: {
          type: "Polygon",
          coordinates: [[
            [113.525, -7.245],
            [113.585, -7.240],
            [113.590, -7.275],
            [113.530, -7.280],
            [113.525, -7.245]
          ]]
        }
      },
      {
        type: "Feature",
        id: "POT-PMK-02",
        properties: {
          code: "POT-PMK-02",
          name: "Zona Potensi Lahan Garam Galis Timur",
          subDistrict: "Kecamatan Galis",
          regency: "Pamekasan",
          province: "Jawa Timur",
          regionGroup: "Pamekasan Selatan",
          island: "Madura",
          type: "Analisis Potensi Lahan Garam Baru (S1 - Sangat Sesuai)",
          isPotentialZone: true,
          areaHa: 400,
          annualProductionTon: 50000,
          prod2024: 0,
          prod2025: 10000,
          prod2026Est: 50000,
          method: "Rencana Integrasi Rumah Tunnel Prisma",
          naclPercent: 97.2,
          grade: "K1 (Industri/Pangan Khusus)",
          farmerGroupsCount: 16,
          totalFarmers: 480,
          primaryWaterSource: "Pesisir Timur Galis (Salinitas 34.7 PSU)",
          evaporationCycleDays: 14,
          avgSunlightHours: 9.7,
          drySeasonMonths: "Mei - November",
          pricePerKg: 1600,
          operator: "Rencana Pengembangan Kawasan Tambak Terpadu",
          status: "Potensi Siap Kembang (S1)",
          facility: "Dekat Jalan Lintas Selatan Madura, Rencana Gudang Sistem Resi Gudang (SRG)",
          sniCertified: true,
          photo: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=600&q=80",
          description: "Area dataran pantai Galis Timur seluas 400 Ha dengan tekstur tanah lempung kedap air tinggi, ideal untuk percepatan swasembada garam berkualitas industri K1."
        },
        geometry: {
          type: "Polygon",
          coordinates: [[
            [113.620, -7.225],
            [113.665, -7.220],
            [113.670, -7.255],
            [113.625, -7.260],
            [113.620, -7.225]
          ]]
        }
      },
      {
        type: "Feature",
        id: "SC-PMK-07",
        properties: {
          code: "SC-PMK-07",
          name: "Sentra Garam Prisma Pasean (Pesisir Utara)",
          subDistrict: "Kecamatan Pasean",
          regency: "Pamekasan",
          province: "Jawa Timur",
          regionGroup: "Pamekasan Utara",
          island: "Madura",
          type: "Teknologi Rumah Prisma Garam Tertutup",
          isPotentialZone: false,
          areaHa: 45,
          annualProductionTon: 7200,
          prod2024: 6500,
          prod2025: 6900,
          prod2026Est: 7200,
          method: "Rumah Prisma (Tunnel) All-Weather",
          naclPercent: 98.1,
          grade: "K1 (Industri/Pangan Khusus)",
          farmerGroupsCount: 8,
          totalFarmers: 160,
          primaryWaterSource: "Laut Jawa Pantai Utara (Salinitas 33.7 PSU)",
          evaporationCycleDays: 11,
          avgSunlightHours: 9.5,
          drySeasonMonths: "Berproduksi Sepanjang Tahun",
          pricePerKg: 2100,
          operator: "KUGAR Pesisir Utara Pasean",
          status: "Aktif Berproduksi",
          facility: "Klaster Rumah Tunnel Tertutup, Uji Salinitas Digital, Kemasan Higienis",
          sniCertified: true,
          photo: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=600&q=80",
          description: "Sentra garam teknologi rumah prisma modern di kawasan pesisir utara Pamekasan menghadap Laut Jawa. Mampu berproduksi di luar musim kemarau dengan kadar NaCl mencapai 98.1%."
        },
        geometry: {
          type: "Polygon",
          coordinates: [[
            [113.520, -6.890],
            [113.560, -6.885],
            [113.565, -6.915],
            [113.525, -6.920],
            [113.520, -6.890]
          ]]
        }
      },
      {
        type: "Feature",
        id: "SC-PMK-08",
        properties: {
          code: "SC-PMK-08",
          name: "Kawasan Sumber Daya Laut & Garam Batumarmar",
          subDistrict: "Kecamatan Batumarmar",
          regency: "Pamekasan",
          province: "Jawa Timur",
          regionGroup: "Pamekasan Utara",
          island: "Madura",
          type: "Pengelolaan Sumber Daya Laut & Tambak Terowongan",
          isPotentialZone: false,
          areaHa: 85,
          annualProductionTon: 9800,
          prod2024: 8800,
          prod2025: 9300,
          prod2026Est: 9800,
          method: "Rumah Tunnel & Semi-Intensif",
          naclPercent: 96.2,
          grade: "K1 (Industri/Pangan Khusus)",
          farmerGroupsCount: 10,
          totalFarmers: 210,
          primaryWaterSource: "Laut Jawa Pesisir Batumarmar",
          evaporationCycleDays: 14,
          avgSunlightHours: 9.3,
          drySeasonMonths: "Mei - November",
          pricePerKg: 1550,
          operator: "Pokmaswas & KUGAR Batumarmar",
          status: "Aktif Berproduksi",
          facility: "Laboratorium Pengamatan Kualitas Air Laut, Gudang Komunal",
          sniCertified: true,
          photo: "https://images.unsplash.com/photo-1498084393753-b411b2d26b34?auto=format&fit=crop&w=600&q=80",
          description: "Integrasi pengelolaan sumber daya perikanan laut utara dan tambak garam terowongan dengan perlindungan garis pantai berbasis vegetasi pantai alami."
        },
        geometry: {
          type: "Polygon",
          coordinates: [[
            [113.470, -6.880],
            [113.515, -6.875],
            [113.520, -6.905],
            [113.475, -6.910],
            [113.470, -6.880]
          ]]
        }
      }
    ]
  },

  // 2. Stasiun Telemetri Oseanografi & Cuaca Maritim (BMKG & KKP Wilayah Pamekasan)
  oceanStations: {
    type: "FeatureCollection",
    features: [
      {
        type: "Feature",
        id: "ST-PMK-01",
        properties: {
          code: "ST-PMK-01",
          name: "Stasiun Telemetri Buoy Pesisir Pademawu",
          location: "Perairan Pademawu Selatan, Pamekasan",
          type: "Moored Oceanographic Buoy & AWS BMKG",
          lat: -7.260,
          lng: 113.550,
          salinityPSU: 34.8,
          salinityStatus: "Super Tinggi (>34.5 PSU)",
          sstCelsius: 29.4,
          currentTideMeters: 1.85,
          tidePhase: "Pasang Purnama Menuju Puncak",
          waveHeightMeters: 0.35,
          windSpeedKnots: 11.5,
          humidityPercent: 58,
          solarRadiationKWh: 7.2,
          evaporationRateMmDay: 8.9,
          status: "Operasional Normal",
          lastPing: "8 menit lalu"
        },
        geometry: { type: "Point", coordinates: [113.550, -7.260] }
      },
      {
        type: "Feature",
        id: "ST-PMK-02",
        properties: {
          code: "ST-PMK-02",
          name: "Stasiun Telemetri Pasut PPI Branta Tlanakan",
          location: "Pelabuhan Pendaratan Ikan Branta, Tlanakan",
          type: "Acoustic Tide Gauge & Sensor Mutu Air",
          lat: -7.235,
          lng: 113.465,
          salinityPSU: 34.5,
          salinityStatus: "Optimal (>34 PSU)",
          sstCelsius: 29.6,
          currentTideMeters: 1.90,
          tidePhase: "Pasang Tinggi",
          waveHeightMeters: 0.40,
          windSpeedKnots: 10.2,
          humidityPercent: 62,
          solarRadiationKWh: 6.9,
          evaporationRateMmDay: 8.5,
          status: "Operasional Normal",
          lastPing: "5 menit lalu"
        },
        geometry: { type: "Point", coordinates: [113.465, -7.235] }
      },
      {
        type: "Feature",
        id: "ST-PMK-03",
        properties: {
          code: "ST-PMK-03",
          name: "Stasiun Pemantau Pantai Jumiang Pademawu",
          location: "Tanjung Jumiang, Pademawu, Pamekasan",
          type: "Coastal Weather Station & Solarimeter",
          lat: -7.255,
          lng: 113.590,
          salinityPSU: 34.9,
          salinityStatus: "Sangat Tinggi (>34.5 PSU)",
          sstCelsius: 29.2,
          currentTideMeters: 1.80,
          tidePhase: "Pasang Tinggi",
          waveHeightMeters: 0.30,
          windSpeedKnots: 12.8,
          humidityPercent: 55,
          solarRadiationKWh: 7.4,
          evaporationRateMmDay: 9.2,
          status: "Operasional Normal",
          lastPing: "12 menit lalu"
        },
        geometry: { type: "Point", coordinates: [113.590, -7.255] }
      },
      {
        type: "Feature",
        id: "ST-PMK-04",
        properties: {
          code: "ST-PMK-04",
          name: "Stasiun Oseanografi Pasean (Laut Jawa)",
          location: "Pesisir Utara Pasean, Pamekasan",
          type: "Coastal AWS & Radar Gelombang",
          lat: -6.885,
          lng: 113.540,
          salinityPSU: 33.7,
          salinityStatus: "Baik (33-34 PSU)",
          sstCelsius: 29.8,
          currentTideMeters: 1.30,
          tidePhase: "Menuju Pasang",
          waveHeightMeters: 0.75,
          windSpeedKnots: 13.5,
          humidityPercent: 65,
          solarRadiationKWh: 6.7,
          evaporationRateMmDay: 7.8,
          status: "Operasional Normal",
          lastPing: "3 menit lalu"
        },
        geometry: { type: "Point", coordinates: [113.540, -6.885] }
      },
      {
        type: "Feature",
        id: "ST-MAD-01",
        properties: {
          code: "ST-MAD-01",
          name: "Stasiun Meteorologi Maritim Selat Madura",
          location: "Kalianget, Madura",
          type: "Stasiun Meteorologi Maritim Kelas II",
          lat: -7.054,
          lng: 113.921,
          salinityPSU: 34.3,
          salinityStatus: "Optimal (>34 PSU)",
          sstCelsius: 29.8,
          currentTideMeters: 1.85,
          tidePhase: "Pasang Tinggi",
          waveHeightMeters: 0.50,
          windSpeedKnots: 11.2,
          humidityPercent: 62,
          solarRadiationKWh: 6.8,
          evaporationRateMmDay: 8.4,
          status: "Operasional Normal",
          lastPing: "10 menit lalu"
        },
        geometry: { type: "Point", coordinates: [113.921, -7.054] }
      }
    ]
  },

  // 3. Gudang Garam Nasional (GGN), Washing Plant & Hub Distribusi Pamekasan
  warehouses: {
    type: "FeatureCollection",
    features: [
      {
        type: "Feature",
        id: "GGN-PMK-01",
        properties: {
          name: "Gudang Garam Nasional (GGN) Bunder Pademawu",
          location: "Desa Bunder, Kec. Pademawu, Pamekasan",
          capacityTon: 15000,
          currentStockTon: 12400,
          occupancyPercent: 82.7,
          type: "Gudang Garam Nasional (GGN) & Washing Plant",
          contact: "+62 812-3456-7890 (KUGAR Bunder)",
          status: "Aktif Beroperasi",
          connectedPorts: "Akses Jalur Arteri Madura & PPI Branta"
        },
        geometry: { type: "Point", coordinates: [113.535, -7.218] }
      },
      {
        type: "Feature",
        id: "GGN-PMK-02",
        properties: {
          name: "Hub Koperasi Garam (KUGAR) Galis Makmur",
          location: "Desa Konang, Kec. Galis, Pamekasan",
          capacityTon: 8000,
          currentStockTon: 6150,
          occupancyPercent: 76.9,
          type: "Gudang Penampung & Fasilitas Iodisasi KUGAR",
          contact: "+62 821-4567-8901 (KUGAR Galis)",
          status: "Aktif Beroperasi",
          connectedPorts: "Jalan Nasional Pamekasan - Sumenep"
        },
        geometry: { type: "Point", coordinates: [113.585, -7.202] }
      },
      {
        type: "Feature",
        id: "GGN-PMK-03",
        properties: {
          name: "Terminal Logistik Maritim PPI Branta Tlanakan",
          location: "Kawasan Pelabuhan PPI Branta, Kec. Tlanakan",
          capacityTon: 6000,
          currentStockTon: 4800,
          occupancyPercent: 80.0,
          type: "Hub Distribusi Kapal Curah & Garam Es Perikanan",
          contact: "+62 852-7890-1234 (Syahbandar PPI Branta)",
          status: "Aktif Beroperasi",
          connectedPorts: "Dermaga Curah PPI Branta & Selat Madura"
        },
        geometry: { type: "Point", coordinates: [113.460, -7.228] }
      },
      {
        type: "Feature",
        id: "GGN-SUB-01",
        properties: {
          name: "Hub Logistik Garam Surabaya (Tanjung Perak)",
          location: "Kawasan Pelabuhan Tanjung Perak, Surabaya",
          capacityTon: 45000,
          currentStockTon: 36200,
          occupancyPercent: 80.4,
          type: "Pusat Distribusi Nasional & Hub Tol Laut",
          contact: "+62 31 3291234",
          status: "Aktif Beroperasi",
          connectedPorts: "Pelabuhan Samudera Tanjung Perak"
        },
        geometry: { type: "Point", coordinates: [112.730, -7.195] }
      }
    ]
  },

  // 4. Zona Salinitas Air Laut Pesisir Kabupaten Pamekasan
  salinityZones: {
    type: "FeatureCollection",
    features: [
      {
        type: "Feature",
        id: "SZ-PMK-SOUTH",
        properties: {
          zoneName: "Zona Salinitas Sangat Tinggi Selat Madura (Pamekasan Selatan)",
          salinityRange: "34.5 - 35.2 PSU",
          category: "Sangat Potensial Kristalisasi Garam Industri K1",
          evaporationIndex: "Sangat Tinggi (Kemakmuran Garam Surya)",
          waterTempAvg: "29.4 °C",
          color: "#0891b2"
        },
        geometry: {
          type: "Polygon",
          coordinates: [[
            [113.420, -7.210],
            [113.680, -7.190],
            [113.700, -7.310],
            [113.410, -7.320],
            [113.420, -7.210]
          ]]
        }
      },
      {
        type: "Feature",
        id: "SZ-PMK-ESTUARY",
        properties: {
          zoneName: "Zona Estuari & Laguna Pasang Surut Pademawu - Galis",
          salinityRange: "33.8 - 34.6 PSU",
          category: "Optimal untuk Kolam Pemekatan Awal (Bozem)",
          evaporationIndex: "Tinggi",
          waterTempAvg: "29.8 °C",
          color: "#0284c7"
        },
        geometry: {
          type: "Polygon",
          coordinates: [[
            [113.480, -7.190],
            [113.640, -7.180],
            [113.650, -7.230],
            [113.475, -7.235],
            [113.480, -7.190]
          ]]
        }
      },
      {
        type: "Feature",
        id: "SZ-PMK-NORTH",
        properties: {
          zoneName: "Zona Salinitas Pesisir Laut Jawa (Pamekasan Utara: Pasean & Batumarmar)",
          salinityRange: "33.0 - 33.9 PSU",
          category: "Optimal untuk Garam Prisma / Tunnel & Perikanan Tangkap",
          evaporationIndex: "Sedang - Tinggi",
          waterTempAvg: "29.6 °C",
          color: "#2563eb"
        },
        geometry: {
          type: "Polygon",
          coordinates: [[
            [113.440, -6.860],
            [113.600, -6.850],
            [113.610, -6.930],
            [113.435, -6.935],
            [113.440, -6.860]
          ]]
        }
      }
    ]
  },

  // 5. Rencana Zonasi Wilayah Pesisir & Konservasi Mangrove (RZWP3K Kabupaten Pamekasan)
  conservationZones: {
    type: "FeatureCollection",
    features: [
      {
        type: "Feature",
        id: "RZ-PMK-MANG-01",
        properties: {
          zoneName: "Kawasan Konservasi Hutan Mangrove Majungan & Lembung",
          zoneType: "Zona Konservasi Pesisir & Sabuk Hijau (Greenbelt)",
          statusPolicy: "Zona Lindung Mutlak - Perlindungan Ekosistem Tambak & Penahan Abrasi",
          areaHa: 620
        },
        geometry: {
          type: "Polygon",
          coordinates: [[
            [113.560, -7.225],
            [113.630, -7.220],
            [113.635, -7.245],
            [113.565, -7.250],
            [113.560, -7.225]
          ]]
        }
      },
      {
        type: "Feature",
        id: "RZ-PMK-COAST-02",
        properties: {
          zoneName: "Kawasan Lindung Sempadan Pantai & Terumbu Karang Pantai Jumiang",
          zoneType: "Zona Wisata Bahari & Sempadan Pantai Alami",
          statusPolicy: "Pembatasan Beban Limbah & Perlindungan Biota Pesisir",
          areaHa: 380
        },
        geometry: {
          type: "Polygon",
          coordinates: [[
            [113.580, -7.245],
            [113.615, -7.240],
            [113.620, -7.270],
            [113.585, -7.275],
            [113.580, -7.245]
          ]]
        }
      },
      {
        type: "Feature",
        id: "RZ-PMK-NORTH-03",
        properties: {
          zoneName: "Kawasan Konservasi Pesisir Utara Batumarmar - Pasean",
          zoneType: "Zona Penyangga Perikanan Berkelanjutan Laut Jawa",
          statusPolicy: "Pengendalian Pencemaran Air Baku Garam & Terumbu Karang",
          areaHa: 450
        },
        geometry: {
          type: "Polygon",
          coordinates: [[
            [113.480, -6.870],
            [113.540, -6.865],
            [113.545, -6.895],
            [113.485, -6.900],
            [113.480, -6.870]
          ]]
        }
      }
    ]
  },

  // 6. Tren Produksi Tahunan & Analisis Potensi Kabupaten Pamekasan
  analyticsSeries: {
    years: ["2020", "2021", "2022", "2023", "2024", "2025", "2026 (Target)"],
    productionTons: [105000, 88000, 128000, 154000, 161000, 168400, 185000],
    nationalDemandTons: [120000, 125000, 140000, 155000, 165000, 175000, 185000],
    methodsDistribution: {
      labels: ["Geomembran HDPE", "Rumah Prisma (Tunnel)", "Tradisional Tanah Padat", "Integrasi Bozem Modern"],
      percentages: [64, 16, 15, 5]
    },
    qualityGrades: {
      labels: ["Grade K1 Industri (>97% NaCl)", "Grade K2 Konsumsi (94-97% NaCl)", "Grade K3 Teknis/Lokal (<94%)"],
      proportions: [58, 35, 7]
    },
    provincesComparison: [
      { province: "Kec. Pademawu (Sentra Utama)", productionTon: 132400, areaHa: 1040, avgNaCl: 97.0 },
      { province: "Kec. Galis (Sentra Garam Rakyat)", productionTon: 67450, areaHa: 550, avgNaCl: 96.6 },
      { province: "Kec. Tlanakan (Pesisir Selatan)", productionTon: 16800, areaHa: 140, avgNaCl: 95.9 },
      { province: "Kec. Pasean (Pesisir Utara / Prisma)", productionTon: 7200, areaHa: 45, avgNaCl: 98.1 },
      { province: "Kec. Batumarmar (Laut Jawa)", productionTon: 9800, areaHa: 85, avgNaCl: 96.2 },
      { province: "Potensi Baru Pademawu-Galis (Siap Kembang)", productionTon: 108500, areaHa: 850, avgNaCl: 97.4 }
    ]
  },

  // 7. Data Komoditas Makhluk Lautan (Biota Laut) & Potensi Pendapatan Bernilai Jual
  marineBiota: {
    summary: {
      totalAnnualCatchTon: 48600,
      totalAnnualRevenueRp: 1420500000000, // Rp 1,42 Triliun / Tahun
      activeFishermen: 12850,
      registeredFleets: 3420,
      tpiCount: 6,
      topCommodity: "Rajungan & Udang Vaname Ekspor"
    },
    // Daftar Komoditas Makhluk Laut Bernilai Jual Tinggi
    commodities: [
      {
        id: "rajungan",
        name: "Rajungan Biru Pamekasan (Portunus pelagicus)",
        shortName: "Rajungan Pamekasan",
        category: "Krustasea / Kepiting Laut",
        icon: "🦀",
        pricePerKg: 95000,
        priceRange: "Rp 85.000 - Rp 120.000/kg",
        annualProductionTon: 8500,
        annualRevenueRp: 807500000000,
        marginPercent: 42,
        harvestSeason: "Sepanjang Tahun (Puncak: Mei - Oktober)",
        shelfLife: "24 Jam (Es Basah) / 6 Bulan (Kupas Beku)",
        destinationPref: "Surabaya, Jakarta, Bali & Ekspor USA/Jepang",
        originCenter: "Sentra Majungan & Tanjung (Pademawu), Galis",
        grade: "Super Grade A (Daging Padat)",
        description: "Komoditas perikanan unggulan utama Pamekasan bernilai ekspor tinggi. Daging manis padat, dipasok dalam bentuk hidup maupun kupasan kaleng."
      },
      {
        id: "udang_vaname",
        name: "Udang Vaname Tambak Pesisir (Litopenaeus vannamei)",
        shortName: "Udang Vaname",
        category: "Krustasea Tambak Pesisir",
        icon: "🦐",
        pricePerKg: 78000,
        priceRange: "Rp 68.000 - Rp 90.000/kg",
        annualProductionTon: 12400,
        annualRevenueRp: 967200000000,
        marginPercent: 38,
        harvestSeason: "Siklus 90 - 110 Hari (3x Panen / Tahun)",
        shelfLife: "3 Hari (Cold Box 0-4°C) / 12 Bulan (IQF Beku)",
        destinationPref: "Surabaya, Semarang, Jakarta, Bali",
        originCenter: "Kawasan Tambak Galis (Polagan & Lembung), Pademawu",
        grade: "Size 30-40 (Besar Premium)",
        description: "Udang air payau tambak modern pesisir Pamekasan dengan sistem biosecurity tinggi. Sangat diminati hotel, restoran, dan industri pengolahan beku."
      },
      {
        id: "kerapu_cantang",
        name: "Ikan Kerapu Cantang Karamba & Karang (Epinephelus sp.)",
        shortName: "Ikan Kerapu Cantang",
        category: "Ikan Demersal / Karang Premium",
        icon: "🐟",
        pricePerKg: 115000,
        priceRange: "Rp 95.000 - Rp 145.000/kg",
        annualProductionTon: 3200,
        annualRevenueRp: 368000000000,
        marginPercent: 45,
        harvestSeason: "Sepanjang Tahun (KJA & Pancing Ulur)",
        shelfLife: "Hidup (Aerasi Aktif 36 Jam) / Segar Dingin 4 Hari",
        destinationPref: "Surabaya, Jakarta, Denpasar, Bandung (Restoran Seafood)",
        originCenter: "PPI Branta Tlanakan & KJA Pantai Jumiang",
        grade: "Grade Restoran Hidup (Size 600 - 900 gr/ekor)",
        description: "Ikan karang bernilai tinggi dengan daging lembut gurih. Pengiriman dalam kondisi hidup menggunakan truk aerasi beroksigen ke restoran luar kota."
      },
      {
        id: "cumi_serit",
        name: "Cumi-cumi Serit & Sotong Segar (Loligo sp.)",
        shortName: "Cumi-cumi Serit Segar",
        category: "Moluska / Cephalopoda",
        icon: "🦑",
        pricePerKg: 68000,
        priceRange: "Rp 58.000 - Rp 80.000/kg",
        annualProductionTon: 6800,
        annualRevenueRp: 462400000000,
        marginPercent: 35,
        harvestSeason: "Maret - November (Tangkapan Nelayan Payang/Bouke)",
        shelfLife: "2 Hari (Es Curah) / 6 Bulan (Frozen Block)",
        destinationPref: "Surabaya, Malang, Solo, Yogyakarta, Semarang",
        originCenter: "Pelabuhan PPI Branta & TPI Pasean Pantura",
        grade: "Grade Segar Bening Ukuran 15-20 cm",
        description: "Hasil tangkap perahu nelayan malam dengan lampu sorot di Selat Madura dan Laut Jawa. Daging kenyal manis alami tanpa bahan pengawet."
      },
      {
        id: "lorjuk_madura",
        name: "Kerang Bambu / Lorjuk Khas Pamekasan (Solen grandis)",
        shortName: "Kerang Lorjuk Khas Madura",
        category: "Moluska / Kerang Pasir Khas",
        icon: "🐚",
        pricePerKg: 65000,
        priceRange: "Rp 50.000 - Rp 85.000/kg",
        annualProductionTon: 1850,
        annualRevenueRp: 120250000000,
        marginPercent: 50,
        harvestSeason: "Saat Surut Terendah (Bulan Purnama & Tilem)",
        shelfLife: "2 Hari (Basah) / 12 Bulan (Lorjuk Kering / Goreng)",
        destinationPref: "Surabaya, Malang, Jakarta, Bandung, Jogja (Kuliner Khas)",
        originCenter: "Pantai Padelegan, Bunder, Pademawu",
        grade: "Lorjuk Segar Kupas & Siap Olah",
        description: "Komoditas biota laut legendaris paling ikonik dari pesisir Pamekasan. Dicari pembeli luar kota sebagai bahan kuliner primadona dan oleh-oleh khas Madura."
      },
      {
        id: "tongkol_cakalang",
        name: "Ikan Tongkol Komo & Cakalang Segar (Euthynnus affinis)",
        shortName: "Ikan Tongkol Segar",
        category: "Ikan Pelagis Besar",
        icon: "🐟",
        pricePerKg: 34000,
        priceRange: "Rp 28.000 - Rp 40.000/kg",
        annualProductionTon: 14500,
        annualRevenueRp: 493000000000,
        marginPercent: 30,
        harvestSeason: "Sepanjang Tahun (Puncak: Juli - Desember)",
        shelfLife: "3 Hari (Es Balok) / 6 Bulan (Frozen)",
        destinationPref: "Surabaya, Malang, Kediri, Solo, Semarang (Pindang & Segar)",
        originCenter: "PPI Branta Tlanakan & Pesisir Utara Pasean",
        grade: "Grade A Segar Mata Bening",
        description: "Volume tangkapan terbesar nelayan Madura. Menopang ketahanan pangan dan industri pemindangan di seluruh Jawa Timur dan Jawa Tengah."
      },
      {
        id: "lobster_mutiara",
        name: "Lobster Mutiara & Pasir Karang (Panulirus ornatus)",
        shortName: "Lobster Mutiara Karang",
        category: "Krustasea Karang Mewah",
        icon: "🦞",
        pricePerKg: 480000,
        priceRange: "Rp 380.000 - Rp 650.000/kg",
        annualProductionTon: 420,
        annualRevenueRp: 201600000000,
        marginPercent: 55,
        harvestSeason: "April - November (Penyelaman Karang)",
        shelfLife: "Hidup (Cold Anesthesia + Sawdust 24 Jam) / IQF Beku",
        destinationPref: "Jakarta, Bali, Surabaya, Medan (Hotel Bintang 5 & Ekspor)",
        originCenter: "Perairan Karang Pantai Jumiang & Pasean",
        grade: "Size 400 - 800 gr/ekor (Hidup Mulus)",
        description: "Biota laut dengan nilai jual per kilogram tertinggi di Pamekasan. Dikirim via kargo kilat udara atau mobil khusus pendingin ke pasar metropolitan."
      },
      {
        id: "rumput_laut",
        name: "Rumput Laut Pesisir Kering (Eucheuma cottonii)",
        shortName: "Rumput Laut Cottonii",
        category: "Alga & Flora Laut Komersial",
        icon: "🌿",
        pricePerKg: 28000,
        priceRange: "Rp 22.000 - Rp 35.000/kg",
        annualProductionTon: 2600,
        annualRevenueRp: 72800000000,
        marginPercent: 40,
        harvestSeason: "Siklus 45 Hari (Sepanjang Musim Kemarau)",
        shelfLife: "18 Bulan (Kering Kadar Air <32%)",
        destinationPref: "Surabaya, Semarang, Jakarta (Pabrik Karagenan / Kosmetik)",
        originCenter: "Pesisir Desa Tanjung & Majungan Pademawu",
        grade: "Kadar Karagenan >40%, Kering Standar SNI",
        description: "Budidaya bentang tali apung ramah lingkungan di perairan jernih Pademawu. Bahan baku agar-agar, kosmetik, farmasi, dan bioplastik."
      }
    ],

    // GeoJSON Titik Sentra Perikanan Tangkap & Budidaya Makhluk Laut Pamekasan
    centers: {
      type: "FeatureCollection",
      features: [
        {
          type: "Feature",
          id: "MB-PMK-01",
          properties: {
            code: "MB-PMK-01",
            name: "Pelabuhan Perikanan & TPI Branta Pesisir",
            subDistrict: "Kecamatan Tlanakan",
            regency: "Pamekasan",
            type: "Pangkalan Pendaratan Ikan (PPI) Terbesar & Hub Dingin",
            icon: "⚓",
            dominantBiota: "Ikan Tongkol, Kerapu Karang, Cumi Serit, Layang",
            annualCatchTon: 18400,
            annualRevenueRp: 645000000000,
            activeFishermen: 4200,
            fleetUnits: 850,
            facilities: "TPI Higienis, Pabrik Es Balok 50 Ton/Hari, Cold Storage 200 Ton, SPBN Solar Nelayan",
            shippingHub: "Akses Utama Truk Cold Chain via Tol Suramadu & Dermaga Kapal Curah",
            photo: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=600&q=80",
            description: "Pusat pendaratan dan pelelangan ikan terbesar di Pamekasan bagian selatan. Menjadi pemasok utama ikan segar untuk kota Surabaya, Malang, dan sekitarnya."
          },
          geometry: { type: "Point", coordinates: [113.462, -7.228] }
        },
        {
          type: "Feature",
          id: "MB-PMK-02",
          properties: {
            code: "MB-PMK-02",
            name: "Sentra Rajungan & Kerang Majungan-Tanjung",
            subDistrict: "Kecamatan Pademawu",
            regency: "Pamekasan",
            type: "Sentra Penangkapan & Pengupasan Rajungan Ekspor",
            icon: "🦀",
            dominantBiota: "Rajungan Biru Pamekasan, Kepiting Bakau, Kerang Hijau",
            annualCatchTon: 7200,
            annualRevenueRp: 684000000000,
            activeFishermen: 2800,
            fleetUnits: 620,
            facilities: "12 Miniplant Pengupasan Rajungan Berstandar HACCP, Unit Es Celup, Koperasi Nelayan",
            shippingHub: "Pusat Konsolidasi Ekspedisi Reefer Truk ke Surabaya & Bandara Juanda",
            photo: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=600&q=80",
            description: "Sentra penghasil rajungan kualitas ekspor paling terkenal di Pulau Madura. Daging kepiting rajungan manis segar dikemas steril dan dikirim setiap hari."
          },
          geometry: { type: "Point", coordinates: [113.565, -7.215] }
        },
        {
          type: "Feature",
          id: "MB-PMK-03",
          properties: {
            code: "MB-PMK-03",
            name: "Sentra Pesisir Kerang Bambu / Lorjuk Padelegan",
            subDistrict: "Kecamatan Pademawu",
            regency: "Pamekasan",
            type: "Sentra Ekologis Lorjuk Madura & Pengolahan Tradisional",
            icon: "🐚",
            dominantBiota: "Kerang Bambu (Lorjuk Asli), Kerang Dara, Ikan Keting",
            annualCatchTon: 1850,
            annualRevenueRp: 120250000000,
            activeFishermen: 1100,
            fleetUnits: 240,
            facilities: "Pusat Olahan Rengginang Lorjuk, Pengasapan, Pasar Ikan Pesisir Padelegan",
            shippingHub: "Jalur Distribusi Pengiriman Cepat Oleh-Oleh dan Kuliner ke Seluruh Jawa",
            photo: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80",
            description: "Kawasan pantai lumpur berpasir yang menjadi habitat alami endemik kerang bambu (lorjuk). Ikon kuliner terkemuka Kabupaten Pamekasan."
          },
          geometry: { type: "Point", coordinates: [113.582, -7.248] }
        },
        {
          type: "Feature",
          id: "MB-PMK-04",
          properties: {
            code: "MB-PMK-04",
            name: "Kawasan Tambak Intensif Udang Vaname Polagan-Lembung",
            subDistrict: "Kecamatan Galis",
            regency: "Pamekasan",
            type: "Klaster Budidaya Udang Modern Berkelanjutan",
            icon: "🦐",
            dominantBiota: "Udang Vaname Super Intensif, Bandeng Pesisir",
            annualCatchTon: 10800,
            annualRevenueRp: 842400000000,
            activeFishermen: 1950,
            fleetUnits: 310,
            facilities: "Kincir Air Otomatis, Genset Cadangan, Bak Cuci Panen, Akses Truk Thermoking",
            shippingHub: "Jalan Lintas Selatan Madura Pamekasan - Sumenep Menuju Jembatan Suramadu",
            photo: "https://images.unsplash.com/photo-1498084393753-b411b2d26b34?auto=format&fit=crop&w=600&q=80",
            description: "Kompleks tambak udang terpadu dengan produktivitas tinggi. Mampu panen terjadwal dengan kualitas udang renyah berstandar ekspor."
          },
          geometry: { type: "Point", coordinates: [113.625, -7.218] }
        },
        {
          type: "Feature",
          id: "MB-PMK-05",
          properties: {
            code: "MB-PMK-05",
            name: "Pangkalan Pendaratan Ikan Pasean (Pantai Utara Madura)",
            subDistrict: "Kecamatan Pasean",
            regency: "Pamekasan",
            type: "Pelabuhan Nelayan Laut Jawa & Ikan Karang",
            icon: "🐟",
            dominantBiota: "Ikan Tongkol, Kerapu Laut Jawa, Cumi Bouke, Kakap Merah",
            annualCatchTon: 8100,
            annualRevenueRp: 315900000000,
            activeFishermen: 2100,
            fleetUnits: 580,
            facilities: "Dermaga Tambat Labuh Beton, Breakwater Pemecah Ombak, TPI Pasean",
            shippingHub: "Jalur Pantai Utara Madura (Pasean - Sampang - Bangkalan - Surabaya)",
            photo: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=600&q=80",
            description: "Sentra perikanan laut utara yang menghadap Laut Jawa dengan variasi ikan pelagis dan demersal yang kaya. Beroperasi sepanjang tahun."
          },
          geometry: { type: "Point", coordinates: [113.535, -6.882] }
        },
        {
          type: "Feature",
          id: "MB-PMK-06",
          properties: {
            code: "MB-PMK-06",
            name: "Sentra Budidaya Karang & Lobster Pantai Jumiang",
            subDistrict: "Kecamatan Pademawu",
            regency: "Pamekasan",
            type: "Sentra KJA Laut Lepas & Penangkapan Lobster",
            icon: "🦞",
            dominantBiota: "Lobster Mutiara, Kerapu Bebek/Tikus, Rumput Laut Cottonii",
            annualCatchTon: 2250,
            annualRevenueRp: 212000000000,
            activeFishermen: 700,
            fleetUnits: 180,
            facilities: "Karamba Jaring Apung HDPE, Gudang Pakan Rucah Segar, Wisata Bahari Terpadu",
            shippingHub: "Penjemputan Armada Khusus Ekspedisi Live Fish Transport",
            photo: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80",
            description: "Kawasan perairan jernih berbatu karang yang sangat subur. Menghasilkan lobster mutiara dan kerapu grade premium dengan harga jual tertinggi."
          },
          geometry: { type: "Point", coordinates: [113.595, -7.265] }
        }
      ]
    }
  },

  // 8. Sistem Logistik, Kota Tujuan Luar Kota & Ekspedisi Antar-Kota
  intercityLogistics: {
    originHub: {
      name: "Sentra Hub Distribusi Kelautan & Garam Pamekasan",
      regency: "Kabupaten Pamekasan, Madura",
      province: "Jawa Timur",
      address: "Kompleks PPI Branta & Terminal Kargo Pademawu, Pamekasan",
      coordinates: [113.535, -7.200]
    },
    // Daftar Kota Tujuan Pengiriman ke Luar Kota
    destinations: [
      {
        id: "surabaya",
        name: "Surabaya (Jawa Timur)",
        category: "Hub Jawa Timur & Pelabuhan Tanjung Perak",
        distanceKm: 125,
        estimatedHours: 2.5,
        baseRatePerKg: 1500,
        minKg: 50,
        coordinates: [112.750, -7.257],
        popularItems: "Rajungan, Udang Vaname, Kerapu Hidup, Garam Industri K1, Lorjuk",
        description: "Pusat transit utama dan pasar induk kepiting/udang Jawa Timur via Jembatan Suramadu."
      },
      {
        id: "malang",
        name: "Malang & Kota Batu (Jawa Timur)",
        category: "Kawasan Industri Makanan & Wisata Kuliner",
        distanceKm: 215,
        estimatedHours: 4.5,
        baseRatePerKg: 2200,
        minKg: 50,
        coordinates: [112.632, -7.966],
        popularItems: "Cumi-cumi Segar, Udang Vaname, Lorjuk Kering, Ikan Tongkol",
        description: "Permintaan tinggi untuk industri olahan makanan ringan, hotel, dan restoran se-Malang Raya."
      },
      {
        id: "semarang",
        name: "Semarang (Jawa Tengah)",
        category: "Hub Logistik Pantai Utara Jawa",
        distanceKm: 460,
        estimatedHours: 7.5,
        baseRatePerKg: 3500,
        minKg: 100,
        coordinates: [110.420, -6.993],
        popularItems: "Garam Konsumsi K2, Ikan Tongkol, Udang Vaname, Rumput Laut",
        description: "Menghubungkan lumbung garam Pamekasan ke pabrik pengolahan makanan Jawa Tengah via Tol Trans Jawa."
      },
      {
        id: "solo",
        name: "Solo / Surakarta (Jawa Tengah)",
        category: "Pasar Distribusi Jawa Tengah Selatan",
        distanceKm: 385,
        estimatedHours: 6.5,
        baseRatePerKg: 3100,
        minKg: 50,
        coordinates: [110.828, -7.566],
        popularItems: "Ikan Tongkol Segar, Cumi Serit, Garam Konsumsi, Lorjuk",
        description: "Pasar tradisional dan industri kuliner Jawa Tengah."
      },
      {
        id: "yogyakarta",
        name: "Yogyakarta (D.I. Yogyakarta)",
        category: "Pusat Wisata Kuliner & Perhotelan",
        distanceKm: 435,
        estimatedHours: 7.5,
        baseRatePerKg: 3400,
        minKg: 50,
        coordinates: [110.369, -7.795],
        popularItems: "Kerapu Restoran, Udang Vaname, Lobster Karang, Lorjuk",
        description: "Suplai rutin restoran seafood, hotel wisata, dan industri oleh-oleh khas nusantara."
      },
      {
        id: "jakarta",
        name: "Jakarta (Jabodetabek - DKI Jakarta)",
        category: "Pasar Induk Muara Baru & Metropolitan",
        distanceKm: 880,
        estimatedHours: 12.5,
        baseRatePerKg: 4800,
        minKg: 100,
        coordinates: [106.845, -6.208],
        popularItems: "Rajungan Super A, Lobster Mutiara, Udang Ekspor, Garam Industri K1",
        description: "Pasar konsumen laut terbesar di Indonesia. Pengiriman rutin harian armada cold chain via Tol Trans Jawa."
      },
      {
        id: "bandung",
        name: "Bandung (Jawa Barat)",
        category: "Pusat Kuliner & Restoran Olahan",
        distanceKm: 840,
        estimatedHours: 13.0,
        baseRatePerKg: 4700,
        minKg: 100,
        coordinates: [107.619, -6.917],
        popularItems: "Rajungan Segar, Cumi-cumi, Ikan Kerapu Cantang, Lorjuk",
        description: "Permintaan tinggi untuk industri kafe dan resto olahan laut di kota Bandung dan sekitarnya."
      },
      {
        id: "denpasar",
        name: "Denpasar & Badung (Bali)",
        category: "Pariwisata Internasional & Ekspor Langsung",
        distanceKm: 440,
        estimatedHours: 10.5,
        baseRatePerKg: 4200,
        minKg: 50,
        coordinates: [115.216, -8.670],
        popularItems: "Lobster Mutiara Hidup, Ikan Kerapu Karang, Rajungan Grade A",
        description: "Pengiriman live seafood via rute darat feri Ketapang-Gilimanuk untuk jaringan resort dan hotel bintang 5."
      },
      {
        id: "banjarmasin",
        name: "Banjarmasin (Kalimantan Selatan)",
        category: "Tol Laut & Perdagangan Antar-Pulau",
        distanceKm: 650,
        estimatedHours: 36.0,
        baseRatePerKg: 6200,
        minKg: 500,
        coordinates: [114.590, -3.319],
        popularItems: "Garam Industri & Konsumsi Madura, Ikan Tongkol Beku, Lorjuk",
        description: "Pengiriman kontainer garam dan ikan olahan via kapal laut rute Surabaya/Branta ke Pelabuhan Trisakti."
      },
      {
        id: "makassar",
        name: "Makassar (Sulawesi Selatan)",
        category: "Hub Maritim Kawasan Timur Indonesia",
        distanceKm: 820,
        estimatedHours: 48.0,
        baseRatePerKg: 6800,
        minKg: 500,
        coordinates: [119.432, -5.147],
        popularItems: "Garam Curah Industri, Garam Beryodium K2, Olahan Seafood",
        description: "Distribusi muatan tonase besar garam Madura untuk mendukung ketahanan pangan Indonesia Timur."
      },
      {
        id: "medan",
        name: "Medan (Sumatera Utara)",
        category: "Kargo Udara Kilat & Pelabuhan Belawan",
        distanceKm: 2100,
        estimatedHours: 8.0,
        baseRatePerKg: 16500,
        minKg: 30,
        coordinates: [98.672, 3.595],
        popularItems: "Lobster Karang Hidup, Rajungan Super, Bibit Kerapu Unggul",
        description: "Pengiriman cepat kargo udara beroksigen via Bandara Internasional Juanda ke Bandara Kualanamu."
      }
    ],

    // Moda Transportasi & Ekspedisi Pengiriman
    transportModes: [
      {
        id: "cold_chain",
        name: "Truk Cold Chain / Thermo King (-18°C s/d 4°C)",
        icon: "❄️",
        rateMultiplier: 1.0,
        bestFor: "Rajungan Segar, Udang Vaname, Cumi Beku, Fillet Kerapu",
        packagingCostPerKg: 1200,
        desc: "Armada berpendingin aktif terkontrol dengan sensor suhu digital real-time sepanjang perjalanan."
      },
      {
        id: "live_tank",
        name: "Truk Tangki Hidup Beroksigen (Live Seafood Aeration)",
        icon: "🦐",
        rateMultiplier: 1.35,
        bestFor: "Kerapu Cantang Hidup, Lobster Mutiara Hidup, Kepiting Hidup",
        packagingCostPerKg: 2500,
        desc: "Tangki air laut berfiltrasi dilengkapi aerator gelembung oksigen murni, menjamin kelangsungan hidup 99%."
      },
      {
        id: "dry_truck",
        name: "Armada Truk Box / Tronton Curah (Garam & Ikan Asin)",
        icon: "🚚",
        rateMultiplier: 0.75,
        bestFor: "Garam Industri K1, Garam Konsumsi K2, Lorjuk Kering, Ikan Asin",
        packagingCostPerKg: 400,
        desc: "Truk bak tertutup terpal berlapis kedap air hujan. Efisien dan hemat untuk muatan tonase besar."
      },
      {
        id: "air_cargo",
        name: "Ekspedisi Udara Port-to-Port (Kargo Kilat Juanda)",
        icon: "✈️",
        rateMultiplier: 2.8,
        bestFor: "Lobster Mutiara Ekspor, Daging Rajungan Cup, Biota Hidup Premium",
        packagingCostPerKg: 3500,
        desc: "Pilihan tercepat (Same Day / Next Day) untuk kota metropolitan dan luar pulau berjarak jauh."
      },
      {
        id: "sea_freight",
        name: "Tol Laut & Kontainer Reefer Pelabuhan",
        icon: "🚢",
        rateMultiplier: 0.65,
        bestFor: "Garam Madura Ribuan Ton, Ikan Beku Kapal Curah Antar-Pulau",
        packagingCostPerKg: 300,
        desc: "Rute kapal kargo kontainer laut dari PPI Branta / Tanjung Perak untuk pengiriman skala ratusan ton."
      }
    ]
  },

  // 9. Data Awal Transaksi Penjualan & Riwayat Pengiriman Luar Kota
  initialSalesOrders: [
    {
      orderId: "PMK-EXP-8801",
      date: "2026-11-27 16:30",
      customerName: "PT Bahari Sukses Mandiri",
      customerPhone: "0812-9988-7766",
      commodityId: "rajungan",
      commodityName: "Rajungan Biru Pamekasan (Portunus pelagicus)",
      originHub: "Sentra Majungan & Tanjung (Pademawu)",
      destinationId: "jakarta",
      destinationCity: "Jakarta (DKI Jakarta)",
      weightKg: 850,
      pricePerKg: 95000,
      subtotalRp: 80750000,
      freightCostRp: 4080000,
      packagingCostRp: 1020000,
      totalAmountRp: 85850000,
      netProfitRp: 33915000,
      transportModeId: "cold_chain",
      transportModeName: "Truk Cold Chain (-18°C)",
      driverName: "Pak Mat Sukri",
      vehiclePlate: "M 8234 UA (ThermoKing)",
      status: "Dalam Perjalanan (Tol Cipali)",
      statusPercent: 75,
      currentCheckpoint: "Melintasi Tol Cipali Menuju Muara Baru Jakarta",
      eta: "Tiba Hari Ini pk 18:00 WIB",
      notes: "Rajungan segar super A pesanan distributor restoran seafood Pluit Jakarta."
    },
    {
      orderId: "PMK-EXP-8802",
      date: "2026-11-28 06:15",
      customerName: "Restoran Grand Jimbaran Bali",
      customerPhone: "0813-3344-5566",
      commodityId: "kerapu_cantang",
      commodityName: "Ikan Kerapu Cantang Hidup Karamba",
      originHub: "Pelabuhan PPI Branta (Tlanakan)",
      destinationId: "denpasar",
      destinationCity: "Denpasar & Badung (Bali)",
      weightKg: 400,
      pricePerKg: 115000,
      subtotalRp: 46000000,
      freightCostRp: 2268000,
      packagingCostRp: 1000000,
      totalAmountRp: 49268000,
      netProfitRp: 20700000,
      transportModeId: "live_tank",
      transportModeName: "Truk Tangki Hidup Beroksigen",
      driverName: "Pak H. Basri",
      vehiclePlate: "M 9142 UB (Live Aeration)",
      status: "Menyeberang Feri",
      statusPercent: 60,
      currentCheckpoint: "Pelabuhan Ketapang Menuju Gilimanuk Bali",
      eta: "Tiba pk 16:30 WITA",
      notes: "Ikan hidup dengan aerasi aktif untuk hotel dan restoran bintang 5 Bali."
    },
    {
      orderId: "PMK-EXP-8803",
      date: "2026-11-28 08:45",
      customerName: "CV Java Boga Sejahtera",
      customerPhone: "0817-4567-8910",
      commodityId: "udang_vaname",
      commodityName: "Udang Vaname Tambak Pesisir Size 30",
      originHub: "Tambak Polagan-Lembung (Galis)",
      destinationId: "surabaya",
      destinationCity: "Surabaya (Jawa Timur)",
      weightKg: 1500,
      pricePerKg: 78000,
      subtotalRp: 117000000,
      freightCostRp: 2250000,
      packagingCostRp: 1800000,
      totalAmountRp: 121050000,
      netProfitRp: 44460000,
      transportModeId: "cold_chain",
      transportModeName: "Truk Cold Chain (Thermo King)",
      driverName: "Samsul Hadi",
      vehiclePlate: "M 8011 UV",
      status: "Tiba di Tujuan (Selesai)",
      statusPercent: 100,
      currentCheckpoint: "Diterima di Gudang Pasar Pabean Surabaya",
      eta: "Selesai Diterima (Pagi Ini)",
      notes: "Udang vaname segar es balok kualitas prima pasar ekspor."
    },
    {
      orderId: "PMK-EXP-8804",
      date: "2026-11-28 09:30",
      customerName: "Pabrik Garam Industri Anugerah",
      customerPhone: "0821-7788-9900",
      commodityId: "garam_k1",
      commodityName: "Garam Industri Madura K1 (>97% NaCl)",
      originHub: "Gudang Garam Nasional (GGN) Bunder",
      destinationId: "semarang",
      destinationCity: "Semarang (Jawa Tengah)",
      weightKg: 18000, // 18 Ton
      pricePerKg: 1650,
      subtotalRp: 29700000,
      freightCostRp: 47250000,
      packagingCostRp: 7200000,
      totalAmountRp: 84150000,
      netProfitRp: 18500000,
      transportModeId: "dry_truck",
      transportModeName: "Truk Tronton Box Fuso",
      driverName: "Kholilul Rohman",
      vehiclePlate: "L 9845 UZ",
      status: "Melintasi Suramadu",
      statusPercent: 35,
      currentCheckpoint: "Melintasi Jembatan Suramadu Menuju Tol Gempol",
      eta: "Besok pk 04:00 WIB",
      notes: "Garam curah kemasan karung sak 50 kg bersertifikat SNI K1."
    },
    {
      orderId: "PMK-EXP-8805",
      date: "2026-11-28 10:00",
      customerName: "Toko Oleh-Oleh Madura Rasa Nusantara",
      customerPhone: "0852-6677-8899",
      commodityId: "lorjuk_madura",
      commodityName: "Kerang Bambu / Lorjuk Khas Madura",
      originHub: "Pesisir Padelegan (Pademawu)",
      destinationId: "malang",
      destinationCity: "Malang & Kota Batu (Jawa Timur)",
      weightKg: 250,
      pricePerKg: 65000,
      subtotalRp: 16250000,
      freightCostRp: 550000,
      packagingCostRp: 300000,
      totalAmountRp: 17100000,
      netProfitRp: 8125000,
      transportModeId: "cold_chain",
      transportModeName: "Truk Cold Chain Mini",
      driverName: "Achmad Fadli",
      vehiclePlate: "M 8912 UL",
      status: "Sedang Dimuat di Pamekasan",
      statusPercent: 15,
      currentCheckpoint: "Pengemasan di Sentra Padelegan Pamekasan",
      eta: "Hari Ini pk 15:00 WIB",
      notes: "Lorjuk segar olahan siap saji untuk pusat oleh-oleh Kota Wisata Batu."
    }
  ]
};
