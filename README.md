# SIG KELAUTAN, PESISIR & POTENSI GARAM KABUPATEN PAMEKASAN
### (SIM-GARAM PAMEKASAN - JAWA TIMUR)

Sistem Informasi Geografis modern untuk pengelolaan sumber daya laut, wilayah pesisir, tambak garam, pemantauan produksi garam, dan analisis potensi lahan garam di Kabupaten Pamekasan, Provinsi Jawa Timur, Indonesia.

![Marine Salt GIS Pamekasan](https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1200&q=80)

---

## 🌟 Fitur Utama Sistem

### 1. 🗺️ Peta GIS Interaktif Pesisir & Sentra Garam Pamekasan
- **Peta Dasar (Basemaps Multi-Layer):**
  - **Satelit Esri Resolusi Tinggi:** Menampilkan petak tambak garam, tanggul bozem, kanal air pasang surut, dan garis pantai Pamekasan secara detail.
  - **Oseanografi (Esri Ocean):** Garis kontur batimetri kedalaman perairan Selat Madura dan Laut Jawa.
  - **Dark Canvas (CartoDB):** Tampilan tema gelap analitik untuk kontras visualisasi data.
  - **OpenStreetMap Standard:** Infrastruktur jalan nasional dan arteri Madura.
- **Layer Spasial Tematik:**
  - **Sentra Tambak Garam Eksisting & Potensi Lahan Baru:** Pemetaan poligon presisi di Kecamatan Pademawu (Desa Bunder, Majungan, Tanjung, Padelegan, Pagagan, Durbuk), Kecamatan Galis (Desa Konang, Pandan, Polagan, Lembung), Kecamatan Tlanakan (Branta Pesisir & Tlesah), serta Kecamatan Pasean dan Batumarmar (Pesisir Utara Laut Jawa).
  - **Analisis Potensi Lahan Garam Baru (S1):** Pemetaan lahan siap kembang seluas 850 Ha di Pademawu Selatan dan Galis Timur.
  - **Stasiun Telemetri Oseanografi & Pasut BMKG/KKP:** Pemantauan real-time salinitas air laut (*Sea Surface Salinity* 34.5 - 34.9 PSU), suhu laut (*SST*), pasang surut gravitasi, laju evaporasi (mm/hari), dan radiasi matahari.
  - **Zona Salinitas Perairan Pesisir Pamekasan:** Klasifikasi perairan super tinggi (>34.5 PSU Selat Madura) dan zona pesisir utara.
  - **Gudang Garam Nasional (GGN) & Hub KUGAR:** Lokasi GGN Bunder (15.000 ton), Hub KUGAR Galis (8.000 ton), dan Terminal Logistik PPI Branta (6.000 ton).
  - **Zonasi Konservasi Mangrove (RZWP3K):** Sabuk hijau mangrove Majungan dan Lembung penahan abrasi serta biofilter air baku garam.
- **Alat Ukur GIS Geodesik (Turf Engine):** Pengukuran jarak garis pantai (km & Nautical Miles) dan luas poligon tambak (Hektar & km²).
- **Loncat Wilayah Cepat (*Spatial Bookmarks*):** Pademawu, Galis, Tlanakan, Pasean, dan potensi lahan baru.

### 2. 📊 Dashboard Analitik & Produksi Kabupaten Pamekasan
- **Executive KPI Cards:** Realisasi Produksi (168.400 Ton/Th), Total Luas & Potensi (2.180 Ha), Rata-rata NaCl (96.8%), dan 145 Kelompok KUGAR (4.280 petani).
- **Grafik Tren Produksi vs Target Kabupaten Pamekasan (2020 - 2026):** Evaluasi capaian lumbung garam Madura.
- **Pangsa Metode Budidaya:** Geomembran HDPE (64%), Rumah Prisma (16%), Tradisional Tanah (15%), dan Integrasi Bozem (5%).
- **Produksi & Kadar Kemurnian per Kecamatan:** Komparasi Pademawu, Galis, Tlanakan, Pasean, Batumarmar, dan Potensi Lahan Baru.
- **Radar Oseanografi Pesisir:** Komparasi perairan Selat Madura (Pademawu/Galis) vs Laut Jawa (Pasean).
- **Tabel Telemetri Pelampung (Buoy):** Pemantauan real-time salinitas, SST, dan pasut perairan Pamekasan.

### 3. 🧮 Kalkulator Produksi & Evaluator Potensi Lahan Garam
- **Modul 1: Kalkulator Estimasi Panen & Valuasi Finansial Tambak:**
  - Input: Luas Lahan (Ha), Metode Budidaya, Salinitas Air Baku (°Baume), Durasi Kemarau (Hari), Harga Jual (Rp/kg).
  - Output: Total Estimasi Tonase Panen, Omzet Bruto, Estimasi Laba Bersih Petani, Kebutuhan Tenaga Kerja, Produktivitas (Ton/Ha), dan Komposisi Grade K1/K2/K3.
- **Modul 2: Evaluator Kesesuaian Lokasi Lahan Garam (Metode FAO & KKP):**
  - Menganalisis 5 parameter: Salinitas Air Laut (PSU), Durasi Bulan Kering (Bulan), Amplitudo Pasut (m), Tekstur Tanah, dan Jarak ke Pantai.
  - Menghasilkan Skor Kelayakan (0 - 100), Klasifikasi Kesesuaian Lahan FAO (S1 Sangat Sesuai, S2 Cukup Sesuai, S3 Sesuai Marginal, N Tidak Sesuai), serta rekomendasi rekayasa agronomi.
  - Dilengkapi tombol preset cepat: **Pademawu**, **Galis**, dan **Pasean**.

### 4. 📑 Eksplorasi Data Tabular & Ekspor
- Tabel interaktif dengan tombol pengalih dataset:
  - **Data Sentra Garam Pamekasan:** Kode, Nama Kawasan, Luas Lahan, Tonase, Kadar NaCl, Grade Mutu.
  - **Data Penghasilan Makhluk Lautan:** Sentra TPI/Koperasi, Komoditas Biota Unggulan (Udang, Kerapu, Rajungan, Lorjuk, Cumi, Tongkol, Lobster), Hasil Tangkap/Panen (Ton/Th), Estimasi Omzet Penghasilan (Rp Miliar/Th), dan Armada Nelayan.
- Tombol *"Lihat di Peta"* langsung memusatkan dan memperbesar lokasi sentra di peta interaktif.
- Tombol *"Detail"* untuk menampilkan profil lengkap sentra garam maupun biota laut.
- Fitur Ekspor Data:
  - Format **GeoJSON** (siap diimpor ke ArcGIS, QGIS, Google Earth).
  - Format **CSV (Excel)** untuk laporan dinas dan olah data statistik.
  - Format **Cetak / PDF** untuk ringkasan laporan dinas.

### 5. 🚚 Penjualan Komoditas Laut & Ekspedisi Pengiriman Luar Kota
- **Katalog Komoditas Siap Jual:** Menampilkan harga dasar, stok, asal sentra, dan tombol instan *"Pilih untuk Dijual & Kirim"*.
- **Formulir Transaksi Penjualan:**
  - Pilihan komoditas hasil laut & garam, asal sentra Pamekasan, dan 11 kota tujuan luar kota (Surabaya, Malang, Semarang, Solo, Yogyakarta, Jakarta, Bandung, Denpasar Bali, Banjarmasin, Makassar, Medan).
  - Pilihan armada ekspedisi: Truk Cold Chain Thermo King (-18°C), Truk Tangki Oksigen Live Seafood, Truk Fuso/Tronton Garam, Kargo Pesawat Kilat, dan Kontainer Tol Laut.
  - Perhitungan otomatis: Subtotal Produk, Ongkos Kirim Antar-Kota, Biaya Cold Storage Packaging, Grand Total, Estimasi Waktu Tempuh (ETA), dan Laba Bersih Nelayan.
- **Peta Pelacak Rute Ekspedisi (Live GPS Tracker):** Visualisasi polyline jalur arteri & tol dari Pamekasan via Jembatan Suramadu ke kota tujuan luar kota beserta checkpoint status armada.
- **Penerbitan Surat Jalan (Delivery Order - DO) & Invoice:** Dokumen resmi berkop dinas, barcode pengiriman, dan rincian muatan yang siap dicetak fisik atau disimpan PDF.

### 6. 🔐 Sistem Autentikasi Login (Name & Sandi)
Sistem dilengkapi proteksi akses fitur transaksi dan penambahan data berbasis akun resmi:
- **Akun Bawaan Terdaftar:**
  - **Admin Dinas:** Name: `admin` | Sandi: `pamekasan2026` (Akses penuh administrator Dinas Kelautan & Perikanan)
  - **Koperasi Nelayan:** Name: `nelayan` | Sandi: `madura123` (Koordinator Armada Kapal & KUGAR)
  - **Dispatcher Logistik:** Name: `logistik` | Sandi: `suramadu2026` (Koordinator Armada Ekspedisi Cold Chain)
- Tombol cepat *One-Click Preset Login* untuk kemudahan pengujian instan.
- Proteksi guard otomatis saat pengguna menerbitkan order pengiriman atau menambah kawasan baru.

### 7. ➕ Input Data Sentra & Lahan Baru Interaktif
- Pendaftaran sentra atau calon lahan garam baru dengan validasi form otomatis.
- **Coordinate Picker:** Memilih langsung koordinat Latitude & Longitude dengan mengklik titik pada peta pesisir Pamekasan.

### 8. 📖 Panduan Standar Mutu SNI & RZWP3K
- Spesifikasi Standar Garam Industri (SNI 0303:2020) kadar NaCl ≥97.0%.
- Spesifikasi Standar Garam Konsumsi Beryodium (SNI 3556:2016) kadar NaCl ≥94.0%.
- Alur 4 tahap kristalisasi garam surya (*Pemasukan Air Baku -> Evaporasi -> Meja Kristalisasi HDPE -> Pemanenan/Washing*).
- Integrasi Rencana Zonasi Wilayah Pesisir dan Pulau-Pulau Kecil (RZWP3K) Kabupaten Pamekasan & Perpres No. 126/2022.

---

## 🗄️ Entity Relationship Diagram (ERD) & Struktur Basis Data SIG

Sistem Informasi Geografis (SIG) Kelautan, Pesisir, dan Garam Pamekasan memiliki arsitektur data spasial dan tabular relasional yang menghubungkan komoditas garam, sentra biota laut, pesanan penjualan luar kota, pelacakan ekspedisi, stasiun oseanografi pesisir, serta kontrol akses akun pengguna.

```mermaid
erDiagram
    USER ||--o{ SALES_ORDER : "menerbitkan / mengelola"
    USER ||--o{ SALT_CENTER : "mendaftarkan sentra baru"

    SALT_CENTER ||--o{ SALES_ORDER : "menyediakan produk garam"
    SALT_CENTER }o--|| SALINITY_ZONE : "berada dalam kawasan"
    SALT_CENTER }o--|| WAREHOUSE : "menyetor hasil panen"

    MARINE_BIOTA_CENTER ||--|{ BIOTA_CENTER_COMMODITY : "memiliki komoditas"
    BIOTA_COMMODITY ||--|{ BIOTA_CENTER_COMMODITY : "dihasilkan di sentra"
    BIOTA_COMMODITY ||--o{ SALES_ORDER : "dijual dalam pesanan"

    DESTINATION_CITY ||--o{ SALES_ORDER : "tujuan pengiriman ekspedisi"
    SALES_ORDER ||--|{ SHIPMENT_CHECKPOINT : "memiliki pos pelacakan rute"

    OCEAN_STATION ||--o{ SALINITY_ZONE : "mengkalibrasi salinitas air laut"
    CONSERVATION_ZONE ||--o{ SALT_CENTER : "sabuk hijau biofilter pesisir"

    USER {
        string username PK
        string password_hash
        string full_name
        string role "admin | nelayan | logistik"
        string organization
        string contact_phone
        datetime created_at
    }

    SALT_CENTER {
        string code PK "SC-PMK-01"
        string name
        string district
        string village
        float latitude
        float longitude
        float area_ha
        float annual_production_ton
        float avg_nacl_pct
        string grade "K1 | K2 | K3"
        string cultivation_method
        int farmer_count
        string status "Eksisting | Potensi S1"
    }

    MARINE_BIOTA_CENTER {
        string code PK "BIO-PMK-01"
        string name
        string district
        float latitude
        float longitude
        string ecosystem_type
        float annual_yield_ton
        float annual_revenue_billion
        int active_fishermen
        int fleet_count
        string facilities
    }

    BIOTA_COMMODITY {
        string commodity_id PK "udang_vaname | kerapu | rajungan dll"
        string name
        string scientific_name
        string category "Krustasea | Ikan | Moluska | Alga"
        float base_price_kg
        string unit
        float annual_production_ton
        float annual_valuation_billion
        string season
    }

    BIOTA_CENTER_COMMODITY {
        string center_code FK
        string commodity_id FK
        float yield_share_ton
        float est_revenue_billion
    }

    DESTINATION_CITY {
        string city_id PK "sub | mlg | jkt | dps dll"
        string city_name
        string province
        float latitude
        float longitude
        float distance_km
        float freight_rate_per_kg
        float base_transit_hours
    }

    SALES_ORDER {
        string order_id PK "PMK-EXP-8801"
        datetime order_date
        string user_username FK
        string commodity_id FK
        string origin_code FK
        string destination_city_id FK
        float weight_kg
        float unit_price
        float subtotal
        float freight_cost
        float packaging_cost
        float grand_total
        float estimated_net_profit
        string transport_mode
        string customer_name
        string customer_phone
        string status "Sedang Dikirim | Tiba | Dipersiapkan"
        string notes
    }

    SHIPMENT_CHECKPOINT {
        int checkpoint_id PK
        string order_id FK
        string checkpoint_name "Hub Pamekasan | Suramadu | Checkpoint Tol"
        float latitude
        float longitude
        datetime passed_time
        string status
    }

    OCEAN_STATION {
        string station_id PK "ST-PMK-01"
        string station_name
        string water_body "Selat Madura | Laut Jawa"
        float latitude
        float longitude
        float salinity_psu
        float temp_celsius
        float tidal_range_m
        float evaporation_rate_mm_day
        string status "Operasional"
    }

    SALINITY_ZONE {
        string zone_id PK "SZ-PMK-01"
        string zone_name
        string salinity_range
        string water_body
        string color_hex
        geometry polygon_boundary
    }

    WAREHOUSE {
        string warehouse_id PK "GGN-01"
        string name
        string location
        float latitude
        float longitude
        float capacity_ton
        string operator "PT Garam / KUGAR"
    }

    CONSERVATION_ZONE {
        string zone_id PK "KZ-PMK-01"
        string name
        string category "Mangrove RZWP3K"
        float area_ha
        geometry polygon_boundary
    }
```

### Penjelasan Relasi & Struktur Entitas:
1. **Entitas Pengguna & Hak Akses (`USER`)**: Mengamankan sistem transaksi penjualan hasil laut dan pendaftaran sentra baru. Terdapat 3 role peran: Admin Dinas, Koperasi Nelayan, dan Dispatcher Logistik.
2. **Entitas Sentra Garam (`SALT_CENTER`)**: Titik dan poligon kawasan tambak garam utama Pamekasan (Pademawu, Galis, Tlanakan, Pasean, dan Potensi Lahan S1). Terhubung dengan zona salinitas perairan serta fasilitas Gudang Garam Nasional (`WAREHOUSE`).
3. **Entitas Makhluk Laut & Komoditas (`MARINE_BIOTA_CENTER` & `BIOTA_COMMODITY`)**: Memodelkan 8 komoditas utama bernilai jual (Udang Vaname, Rajungan Biru, Ikan Kerapu Cantang, Lorjuk Madura, Lobster Mutiara, Cumi Serit, Tongkol, Rumput Laut) yang didistribusikan di sentra pesisir via tabel perantara `BIOTA_CENTER_COMMODITY`.
4. **Entitas Penjualan & Ekspedisi Antar-Kota (`SALES_ORDER`, `DESTINATION_CITY`, `SHIPMENT_CHECKPOINT`)**: Mengelola transaksi penjualan ke 11 kota besar di Indonesia. Setiap order memiliki pos-pos pelacakan rute rute nyata melintasi Jembatan Suramadu dan jaringan jalan tol menuju lokasi pembeli.
5. **Entitas Spasial Oseanografi & Konservasi (`OCEAN_STATION`, `SALINITY_ZONE`, `CONSERVATION_ZONE`)**: Data telemetri buoy BMKG/KKP untuk memantau salinitas air laut (34.5 - 34.9 PSU), pasang surut gravitasi, poligon zona salinitas pesisir, serta sabuk mangrove biofilter alami.

---

---

## 🚀 Cara Menjalankan Aplikasi

Aplikasi dibangun murni menggunakan standar web modern (HTML5, Tailwind CSS, Leaflet JS, Chart.js) tanpa dependensi kompilasi eksternal yang rumit.

### Opsi 1: Menjalankan Server Lokal PowerShell (Direkomendasikan)
Buka terminal PowerShell pada direktori proyek dan jalankan:
```powershell
.\server.ps1 -Port 8085
```
Lalu buka peramban di:
👉 **[http://localhost:8085](http://localhost:8085)**

### Opsi 2: Menggunakan File Batch Launcher
Cukup klik dua kali berkas:
👉 `jalankan_aplikasi.bat`

### Opsi 3: Membuka Berkas HTML Secara Langsung
Klik dua kali berkas `index.html` menggunakan peramban web (Google Chrome, Microsoft Edge, Mozilla Firefox, dll).

---

## 📁 Struktur Direktori
```
pak-aang-gis-pamekasan/
│
├── index.html              # Antarmuka Utama Aplikasi Web GIS Pamekasan
├── server.ps1              # Local Web Server Berbasis PowerShell HttpListener
├── jalankan_aplikasi.bat   # Script Otomatis Menjalankan Server & Membuka Browser
├── README.md               # Dokumentasi Teknis dan Petunjuk Penggunaan
│
├── css/
│   └── styles.css          # Styling Kustom Tema Glassmorphic Kelautan & Cetak
│
└── js/
    ├── app.js              # Koordinator Utama, State Management, Handler UI & Preset
    ├── auth.js             # Sistem Autentikasi Login (Name & Sandi) Pengelola
    ├── sales.js            # Modul Transaksi Penjualan, Ekspedisi Luar Kota & Surat Jalan DO
    ├── map.js              # Inisialisasi Peta Leaflet, Layer Pamekasan, Biota & Rute Ekspedisi
    ├── data.js             # Repositori GeoJSON Garam, Makhluk Laut, Rute Logistik & BMKG
    ├── analytics.js        # Controller Grafik Chart.js Produksi Garam, Biota Laut & Ekspedisi
    ├── calculator.js       # Algoritma Estimasi Panen Garam, Evaluasi Lahan & Pendapatan Biota Laut
    ├── measurement.js      # Alat Ukur Jarak Pesisir (km/NM) & Luas Poligon (Ha)
    └── datatable.js        # Pengelola Tabel Data Garam & Penghasilan Biota Laut, Filter & Ekspor
```
