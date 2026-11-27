/* NusaStat data — figures for Indonesia, each with its source and year.
   Sources: BPS (Badan Pusat Statistik), Bank Indonesia, World Bank.
   Values are the published headline figures for the stated year. */
'use strict';

const NUSA_DATA = {
  meta: {
    country: 'Indonesia',
    updated: '27 November 2026',
    currency: 'Rupiah (Rp)',
  },

  /* Headline indicators shown on the home page. */
  kpi: [
    { id: 'population', label: 'Penduduk', value: '283,5 jt', unit: 'jiwa', year: 2024, change: '+1,11%', changeLabel: 'per tahun', source: 'BPS, Proyeksi Penduduk 2024', note: 'Jumlah penduduk pertengahan tahun 2024.' },
    { id: 'gdp', label: 'PDB', value: 'Rp22.139 T', unit: 'triliun', year: 2024, change: '+5,03%', changeLabel: 'tumbuh', source: 'BPS, PDB 2024', note: 'Produk Domestik Bruto atas dasar harga berlaku.' },
    { id: 'gdpCapita', label: 'PDB per kapita', value: 'Rp78,6 jt', unit: 'per tahun', year: 2024, change: '+4,0%', changeLabel: 'per tahun', source: 'BPS, PDB 2024', note: 'Sekitar US$4.925 per kapita (kurs rata-rata 2024).' },
    { id: 'inflation', label: 'Inflasi (y-on-y)', value: '1,57%', unit: 'Desember', year: 2024, change: '-1,04 pp', changeLabel: 'dari 2023', source: 'BPS, IHK Desember 2024', note: 'Inflasi tahun kalender 2024, terendah sejak 2020.' },
    { id: 'unemployment', label: 'Pengangguran terbuka', value: '4,91%', unit: 'Agustus', year: 2024, change: '-0,41 pp', changeLabel: 'dari 2023', source: 'BPS, Sakernas Agustus 2024', note: 'Tingkat Pengangguran Terbuka (TPT) terendah sejak 2019.' },
    { id: 'poverty', label: 'Kemiskinan', value: '9,03%', unit: 'Maret', year: 2024, change: '-0,33 pp', changeLabel: 'dari 2023', source: 'BPS, Kemiskinan Maret 2024', note: '25,22 juta penduduk berada di bawah garis kemiskinan.' },
    { id: 'hdi', label: 'IPM', value: '74,39', unit: 'skala 0–100', year: 2023, change: '+0,62', changeLabel: 'poin', source: 'BPS, IPM 2023', note: 'Indeks Pembangunan Manusia, status "tinggi".' },
    { id: 'lifeExpectancy', label: 'Harapan hidup', value: '74,0 thn', unit: 'tahun', year: 2024, change: '+0,3 thn', changeLabel: 'dari 2023', source: 'BPS, Proyeksi Penduduk 2024', note: 'Angka harapan hidup saat lahir.' },
  ],

  populationSeries: {
    label: 'Jumlah penduduk (juta jiwa)',
    source: 'BPS, Sensus & Proyeksi Penduduk',
    years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
    values: [255.5, 258.7, 261.9, 265.0, 268.1, 270.2, 273.9, 275.8, 278.7, 283.5],
  },

  ageGroups: {
    label: 'Penduduk menurut kelompok umur, 2024 (%)',
    source: 'BPS, Proyeksi Penduduk 2024',
    groups: [
      { name: '0–14 tahun', value: 24.5 },
      { name: '15–24 tahun', value: 16.6 },
      { name: '25–54 tahun', value: 43.2 },
      { name: '55–64 tahun', value: 9.0 },
      { name: '65+ tahun', value: 6.7 },
    ],
  },

  provinces: [
    { name: 'Jawa Barat', pop: 49.9, poverty: 7.46, unemployment: 6.67, hdi: 74.39 },
    { name: 'Jawa Timur', pop: 41.8, poverty: 10.35, unemployment: 4.07, hdi: 73.96 },
    { name: 'Jawa Tengah', pop: 38.0, poverty: 10.47, unemployment: 4.45, hdi: 72.12 },
    { name: 'Sumatera Utara', pop: 15.6, poverty: 8.14, unemployment: 5.55, hdi: 74.91 },
    { name: 'Banten', pop: 12.4, poverty: 5.70, unemployment: 7.02, hdi: 75.24 },
    { name: 'DKI Jakarta', pop: 10.7, poverty: 4.30, unemployment: 6.29, hdi: 82.46 },
    { name: 'Sulawesi Selatan', pop: 9.4, poverty: 8.06, unemployment: 4.10, hdi: 73.99 },
    { name: 'Lampung', pop: 9.3, poverty: 11.19, unemployment: 4.18, hdi: 70.31 },
    { name: 'Sumatera Selatan', pop: 9.0, poverty: 11.51, unemployment: 3.87, hdi: 71.27 },
    { name: 'Riau', pop: 6.9, poverty: 6.19, unemployment: 4.02, hdi: 74.51 },
    { name: 'DI Yogyakarta', pop: 3.9, poverty: 10.83, unemployment: 3.35, hdi: 80.34 },
    { name: 'Bali', pop: 4.4, poverty: 4.05, unemployment: 2.45, hdi: 77.10 },
  ],
  provinceSource: 'BPS 2024 — penduduk (juta jiwa), kemiskinan Maret 2024 (%), TPT Agustus 2024 (%), IPM 2023.',

  gdpGrowth: {
    label: 'Pertumbuhan ekonomi (% y-on-y)',
    source: 'BPS, PDB 2019–2024',
    years: [2019, 2020, 2021, 2022, 2023, 2024],
    values: [5.02, -2.07, 3.70, 5.31, 5.05, 5.03],
  },

  gdpBySector: {
    label: 'PDB menurut lapangan usaha, 2024 (% terhadap PDB)',
    source: 'BPS, PDB 2024',
    sectors: [
      { name: 'Industri pengolahan', value: 18.9 },
      { name: 'Perdagangan', value: 13.0 },
      { name: 'Pertanian', value: 12.5 },
      { name: 'Konstruksi', value: 9.8 },
      { name: 'Pertambangan', value: 8.4 },
      { name: 'Transportasi & pergudangan', value: 6.2 },
      { name: 'Lainnya', value: 31.2 },
    ],
  },

  gdpByYear: {
    2019: { gdp: 'Rp15.834 T', growth: '5,02%', perCapita: 'Rp59,3 jt', inflation: '2,72%' },
    2020: { gdp: 'Rp15.443 T', growth: '-2,07%', perCapita: 'Rp57,3 jt', inflation: '1,68%' },
    2021: { gdp: 'Rp16.977 T', growth: '3,70%', perCapita: 'Rp62,2 jt', inflation: '1,87%' },
    2022: { gdp: 'Rp19.588 T', growth: '5,31%', perCapita: 'Rp71,0 jt', inflation: '5,51%' },
    2023: { gdp: 'Rp20.892 T', growth: '5,05%', perCapita: 'Rp75,0 jt', inflation: '2,61%' },
    2024: { gdp: 'Rp22.139 T', growth: '5,03%', perCapita: 'Rp78,6 jt', inflation: '1,57%' },
  },
  gdpYearSource: 'BPS, PDB 2019–2024 (harga berlaku; inflasi = IHK Desember y-on-y).',

  inflationSeries: {
    label: 'Inflasi tahunan (% y-on-y, Desember)',
    source: 'BPS, IHK 2019–2024',
    years: [2019, 2020, 2021, 2022, 2023, 2024],
    values: [2.72, 1.68, 1.87, 5.51, 2.61, 1.57],
  },

  trade: {
    label: 'Perdagangan luar negeri 2024',
    source: 'BPS, Statistik Perdagangan 2024',
    exports: 'US$264,7 miliar',
    imports: 'US$233,7 miliar',
    surplus: 'US$31,0 miliar',
    topExport: 'Batu bara, minyak sawit, dan besi-baja',
  },

  unemploymentSeries: {
    label: 'Tingkat Pengangguran Terbuka (% , Agustus)',
    source: 'BPS, Sakernas 2019–2024',
    years: [2019, 2020, 2021, 2022, 2023, 2024],
    values: [5.28, 7.07, 6.49, 5.86, 5.32, 4.91],
  },

  labour: [
    { indicator: 'Angkatan kerja', value: '152,11 jt orang', year: 'Agu 2024', source: 'BPS, Sakernas' },
    { indicator: 'Bekerja', value: '144,64 jt orang', year: 'Agu 2024', source: 'BPS, Sakernas' },
    { indicator: 'Penganggur', value: '7,47 jt orang', year: 'Agu 2024', source: 'BPS, Sakernas' },
    { indicator: 'Pekerja informal', value: '58,85% dari yang bekerja', year: 'Agu 2024', source: 'BPS, Sakernas' },
    { indicator: 'Upah rata-rata buruh', value: 'Rp3,27 jt / bulan', year: 'Agu 2024', source: 'BPS, Sakernas' },
    { indicator: 'TPT lulusan SMA', value: '6,85%', year: 'Agu 2024', source: 'BPS, Sakernas' },
  ],

  povertySeries: {
    label: 'Penduduk miskin (% , Maret)',
    source: 'BPS, Kemiskinan 2019–2024',
    years: [2019, 2020, 2021, 2022, 2023, 2024],
    values: [9.22, 9.78, 10.14, 9.54, 9.36, 9.03],
  },

  releases: [
    { date: '2026-11-25', title: 'Indeks Harga Konsumen November 2026', topic: 'Inflasi', note: 'Rilis bulanan BPS.' },
    { date: '2026-11-17', title: 'Perkembangan Ekspor dan Impor Oktober 2026', topic: 'Perdagangan', note: 'Neraca perdagangan Oktober 2026.' },
    { date: '2026-11-05', title: 'Pertumbuhan Ekonomi Triwulan III 2026', topic: 'PDB', note: 'PDB triwulan III 2026 y-on-y.' },
    { date: '2026-10-15', title: 'Keadaan Ketenagakerjaan Agustus 2026', topic: 'Tenaga kerja', note: 'TPT dan angkatan kerja Agustus 2026.' },
    { date: '2026-09-30', title: 'Profil Kemiskinan Maret 2026', topic: 'Kemiskinan', note: 'Tingkat kemiskinan Maret 2026.' },
    { date: '2026-08-29', title: 'Indeks Pembangunan Manusia 2025', topic: 'Pembangunan', note: 'IPM 2025 menurut provinsi.' },
    { date: '2026-07-15', title: 'Statistik Penduduk Pertengahan Tahun 2026', topic: 'Penduduk', note: 'Estimasi penduduk pertengahan 2026.' },
    { date: '2026-06-02', title: 'Neraca Pembayaran Indonesia Triwulan I 2026', topic: 'Neraca pembayaran', note: 'Bank Indonesia, triwulan I 2026.' },
  ],
};

/* Small helper: format a list of sources for a page footer. */
function sourceLine(text) {
  return 'Sumber: ' + text;
}
