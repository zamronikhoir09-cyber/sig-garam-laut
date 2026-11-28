/**
 * MARINE & SALT MANAGEMENT GIS - Calculator & Spatial Evaluator
 * Perhitungan Estimasi Panen, Nilai Ekonomi, dan Evaluasi Kesesuaian Lahan Maritim
 */

window.SaltCalculator = {
  // 1. Kalkulasi Estimasi Panen & Finansial Tambak Garam
  calculateYield: function(params) {
    const areaHa = parseFloat(params.areaHa) || 1;
    const method = params.method || "geomembran";
    const salinityBe = parseFloat(params.salinityBe) || 3.5;
    const dryDays = parseInt(params.dryDays) || 150;
    const pricePerKg = parseFloat(params.pricePerKg) || 1500;

    let baseRatePer100Days = 70;
    let k1Ratio = 0.35;
    let k2Ratio = 0.50;
    let k3Ratio = 0.15;
    let laborPerHa = 3;
    let opexRatio = 0.42;

    if (method === "geomembran") {
      baseRatePer100Days = 120;
      k1Ratio = 0.75;
      k2Ratio = 0.20;
      k3Ratio = 0.05;
      laborPerHa = 2.5;
      opexRatio = 0.35;
    } else if (method === "prisma") {
      baseRatePer100Days = 160;
      k1Ratio = 0.88;
      k2Ratio = 0.10;
      k3Ratio = 0.02;
      laborPerHa = 2;
      opexRatio = 0.30;
    } else if (method === "palung") {
      baseRatePer100Days = 75;
      k1Ratio = 0.95;
      k2Ratio = 0.05;
      k3Ratio = 0.00;
      laborPerHa = 4;
      opexRatio = 0.45;
    }

    const salinityFactor = Math.max(0.6, Math.min(1.4, salinityBe / 3.5));
    const durationFactor = dryDays / 100;

    const totalYieldTon = Math.round(areaHa * baseRatePer100Days * salinityFactor * durationFactor * 10) / 10;
    const yieldK1Ton = Math.round(totalYieldTon * k1Ratio * 10) / 10;
    const yieldK2Ton = Math.round(totalYieldTon * k2Ratio * 10) / 10;
    const yieldK3Ton = Math.round(totalYieldTon * k3Ratio * 10) / 10;

    const grossRevenueRp = Math.round(totalYieldTon * 1000 * pricePerKg);
    const opexCostRp = Math.round(grossRevenueRp * opexRatio);
    const netProfitRp = grossRevenueRp - opexCostRp;
    const laborNeeded = Math.ceil(areaHa * laborPerHa);
    const seawaterNeededM3 = Math.round(totalYieldTon * 45);

    return {
      areaHa,
      method,
      salinityBe,
      dryDays,
      totalYieldTon,
      yieldK1Ton,
      yieldK2Ton,
      yieldK3Ton,
      grossRevenueRp,
      opexCostRp,
      netProfitRp,
      laborNeeded,
      seawaterNeededM3,
      productivityPerHa: Math.round((totalYieldTon / areaHa) * 10) / 10
    };
  },

  // 2. Evaluator Kesesuaian Lokasi Maritim untuk Tambak Garam
  evaluateSuitability: function(criteria) {
    const salinity = parseFloat(criteria.salinity) || 34.0;
    const dryMonths = parseFloat(criteria.dryMonths) || 5;
    const tidalRange = parseFloat(criteria.tidalRange) || 1.8;
    const soilType = criteria.soilType || "clay_loam";
    const coastalDistanceKm = parseFloat(criteria.coastalDistanceKm) || 0.8;

    let salinityScore = 20;
    if (salinity >= 35.0) salinityScore = 100;
    else if (salinity >= 33.5) salinityScore = 90;
    else if (salinity >= 32.0) salinityScore = 75;
    else if (salinity >= 30.0) salinityScore = 50;

    let climateScore = 20;
    if (dryMonths >= 7) climateScore = 100;
    else if (dryMonths >= 5) climateScore = 85;
    else if (dryMonths >= 3.5) climateScore = 65;
    else if (dryMonths >= 2) climateScore = 40;

    let tideScore = 50;
    if (tidalRange >= 1.5 && tidalRange <= 2.5) tideScore = 100;
    else if (tidalRange >= 1.0 && tidalRange < 1.5) tideScore = 80;
    else if (tidalRange > 2.5 && tidalRange <= 3.2) tideScore = 75;
    else tideScore = 50;

    let soilScore = 40;
    if (soilType === "clay_loam") soilScore = 100;
    else if (soilType === "sandy_clay") soilScore = 80;
    else if (soilType === "sandy") soilScore = 35;
    else if (soilType === "peat") soilScore = 15;

    let distScore = 30;
    if (coastalDistanceKm <= 1.0) distScore = 100;
    else if (coastalDistanceKm <= 2.5) distScore = 80;
    else if (coastalDistanceKm <= 5.0) distScore = 60;
    else distScore = 35;

    const finalScore = Math.round(
      (salinityScore * 0.25) +
      (climateScore * 0.30) +
      (tideScore * 0.15) +
      (soilScore * 0.15) +
      (distScore * 0.15)
    );

    let category = "S1 - Sangat Sesuai (Highly Suitable)";
    let recommendation = "Lokasi memiliki parameter oseanografi dan klimatologi luar biasa. Sangat direkomendasikan untuk sentra garam industri berskala besar berbasis teknologi geomembran HDPE atau tunnel prisma.";

    if (finalScore < 50) {
      category = "N - Tidak Sesuai (Not Suitable)";
      recommendation = "Kondisi mikroklimat atau salinitas laut terlalu rendah (risiko tingginya curah hujan atau sedimentasi muara). Tidak ekonomis untuk tambak garam komersial terbuka.";
    } else if (finalScore < 65) {
      category = "S3 - Sesuai Marginal (Marginally Suitable)";
      recommendation = "Memerlukan intervensi teknologi tinggi (misal rumah kristalisasi prisma tertutup penuh dan pompa air laut dalam) untuk mengatasi kendala lingkungan.";
    } else if (finalScore < 80) {
      category = "S2 - Cukup Sesuai (Moderately Suitable)";
      recommendation = "Lokasi sangat layak berproduksi pada musim timur/kemarau. Dianjurkan memperkuat sistem tanggul dan penampungan air tua bertingkat.";
    }

    return {
      finalScore,
      category,
      recommendation,
      details: {
        salinity: { score: salinityScore, value: `${salinity} PSU` },
        climate: { score: climateScore, value: `${dryMonths} Bulan Kering` },
        tide: { score: tideScore, value: `${tidalRange} m Amplitudo` },
        soil: { score: soilScore, value: soilType.replace('_', ' ') },
        distance: { score: distScore, value: `${coastalDistanceKm} km` }
      }
    };
  },

  // 3. Kalkulator Pendapatan & Simulasi Finansial Makhluk Lautan Pamekasan
  calculateMarineBiotaRevenue: function(params) {
    const commodityId = params.commodityId || "rajungan";
    const catchPerTripKg = parseFloat(params.catchPerTripKg) || 120;
    const tripsPerMonth = parseInt(params.tripsPerMonth) || 20;
    const pricePerKg = parseFloat(params.pricePerKg) || 95000;
    const fuelCostPerTrip = parseFloat(params.fuelCostPerTrip) || 350000;
    const iceAndBaitCost = parseFloat(params.iceAndBaitCost) || 250000;
    const crewLaborCost = parseFloat(params.crewLaborCost) || 600000;
    const otherCost = parseFloat(params.otherCost) || 100000;

    const monthlyYieldKg = Math.round(catchPerTripKg * tripsPerMonth);
    const monthlyYieldTon = Math.round((monthlyYieldKg / 1000) * 100) / 100;
    const monthlyGrossRevenueRp = Math.round(monthlyYieldKg * pricePerKg);

    const costPerTrip = fuelCostPerTrip + iceAndBaitCost + crewLaborCost + otherCost;
    const monthlyOpexCostRp = Math.round(costPerTrip * tripsPerMonth);
    const monthlyNetProfitRp = monthlyGrossRevenueRp - monthlyOpexCostRp;
    const profitMarginPercent = monthlyGrossRevenueRp > 0 ? Math.round((monthlyNetProfitRp / monthlyGrossRevenueRp) * 100) : 0;

    const annualYieldTon = Math.round(monthlyYieldTon * 12 * 10) / 10;
    const annualGrossRevenueRp = monthlyGrossRevenueRp * 12;
    const annualNetProfitRp = monthlyNetProfitRp * 12;
    const exportSharePercent = commodityId === 'rajungan' ? 70 : (commodityId === 'udang_vaname' ? 65 : (commodityId === 'lobster_mutiara' ? 85 : 40));
    const outOfTownShipmentPotentialKg = Math.round(monthlyYieldKg * (exportSharePercent / 100));

    return {
      commodityId,
      catchPerTripKg,
      tripsPerMonth,
      pricePerKg,
      costPerTrip,
      monthlyYieldKg,
      monthlyYieldTon,
      monthlyGrossRevenueRp,
      monthlyOpexCostRp,
      monthlyNetProfitRp,
      profitMarginPercent,
      annualYieldTon,
      annualGrossRevenueRp,
      annualNetProfitRp,
      exportSharePercent,
      outOfTownShipmentPotentialKg
    };
  },

  // Presets Komoditas Makhluk Lautan Pamekasan
  getMarineBiotaPreset: function(commodityId) {
    const presets = {
      rajungan: {
        commodityId: "rajungan",
        catchPerTripKg: 120,
        tripsPerMonth: 22,
        pricePerKg: 95000,
        fuelCostPerTrip: 350000,
        iceAndBaitCost: 250000,
        crewLaborCost: 750000,
        otherCost: 100000,
        notes: "Armada perahu bubu rajungan Pademawu (Majungan/Tanjung) 3-4 ABK."
      },
      udang_vaname: {
        commodityId: "udang_vaname",
        catchPerTripKg: 1500, // per panen parsial
        tripsPerMonth: 4,     // 4x siklus panen/sampling sebulan
        pricePerKg: 78000,
        fuelCostPerTrip: 1200000, // Listrik genset kincir & BBM
        iceAndBaitCost: 8500000,  // Pakan pelet udang & es
        crewLaborCost: 4000000,   // Teknisi & pekerja tambak
        otherCost: 1500000,       // Probiotik & kapur
        notes: "Tambak semi-intensif 1 Ha pesisir Galis (Polagan)."
      },
      kerapu_cantang: {
        commodityId: "kerapu_cantang",
        catchPerTripKg: 250,
        tripsPerMonth: 8,
        pricePerKg: 115000,
        fuelCostPerTrip: 450000,
        iceAndBaitCost: 1800000, // Ikan rucah segar untuk pakan KJA
        crewLaborCost: 1200000,
        otherCost: 350000,      // Aerasi & pembersihan jaring
        notes: "Budidaya KJA 8 petak di PPI Branta / Pantai Jumiang."
      },
      lorjuk_madura: {
        commodityId: "lorjuk_madura",
        catchPerTripKg: 45,
        tripsPerMonth: 18,
        pricePerKg: 65000,
        fuelCostPerTrip: 80000,  // Transport pesisir surut
        iceAndBaitCost: 60000,   // Wadah & es batu
        crewLaborCost: 350000,   // Tenaga pencari lorjuk pasir
        otherCost: 40000,
        notes: "Pencarian manual saat air surut di Pantai Padelegan."
      },
      cumi_serit: {
        commodityId: "cumi_serit",
        catchPerTripKg: 180,
        tripsPerMonth: 20,
        pricePerKg: 68000,
        fuelCostPerTrip: 500000, // Genset lampu sorot & BBM kapal
        iceAndBaitCost: 350000,  // Es balok curah pendingin cumi
        crewLaborCost: 1100000,  // Bagi hasil 4 ABK payang
        otherCost: 150000,
        notes: "Perahu nelayan pancing cumi malam PPI Branta Tlanakan."
      },
      tongkol_cakalang: {
        commodityId: "tongkol_cakalang",
        catchPerTripKg: 850,
        tripsPerMonth: 18,
        pricePerKg: 34000,
        fuelCostPerTrip: 1400000, // Solar armada purse seine
        iceAndBaitCost: 900000,   // Es balok pengawet
        crewLaborCost: 2800000,   // Upah nelayan selerek 8-10 orang
        otherCost: 400000,
        notes: "Armada purse seine perairan Selat Madura & Laut Jawa Pasean."
      },
      lobster_mutiara: {
        commodityId: "lobster_mutiara",
        catchPerTripKg: 18,
        tripsPerMonth: 15,
        pricePerKg: 480000,
        fuelCostPerTrip: 300000,
        iceAndBaitCost: 200000,
        crewLaborCost: 800000,   // Penyelam kompresor berpengalaman
        otherCost: 250000,       // Tabung oksigen & styrofoam box
        notes: "Penyelaman terumbu karang Pantai Jumiang & Karang Pasean."
      },
      rumput_laut: {
        commodityId: "rumput_laut",
        catchPerTripKg: 800,
        tripsPerMonth: 6,
        pricePerKg: 28000,
        fuelCostPerTrip: 200000,
        iceAndBaitCost: 150000,  // Tali bentang & para-para jemur
        crewLaborCost: 900000,   // Tenaga panen & penjemuran
        otherCost: 200000,
        notes: "Metode longline bentang tali apung di Desa Tanjung."
      }
    };

    return presets[commodityId] || presets.rajungan;
  }
};

window.MarineCalculator = window.SaltCalculator;
