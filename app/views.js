/* NusaStat views — hash router and page renderers.
   Routes: #/ (home), #/population, #/economy, #/labour, #/regions,
   #/releases, #/sources. Every control on a page works: search boxes
   filter live, table headers sort, the year picker re-renders the
   economy figures, and the chart switch swaps bar/line. */
'use strict';

const view = document.getElementById('view');
const navLinks = Array.from(document.querySelectorAll('[data-route]'));

function esc(s) {
  return String(s).replace(/[&<>"]/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
  });
}

function kpiCard(k) {
  const good = k.change.indexOf('-') === 0 && (k.id === 'inflation' || k.id === 'unemployment' || k.id === 'poverty');
  const up = k.change.indexOf('-') !== 0;
  const tone = (k.id === 'inflation' || k.id === 'unemployment' || k.id === 'poverty')
    ? (k.change.indexOf('-') === 0 ? 'good' : 'bad') : (up ? 'good' : 'bad');
  return '<article class="kpi"><p class="kpi-label">' + esc(k.label) + '</p>'
    + '<p class="kpi-value">' + esc(k.value) + ' <span class="kpi-unit">' + esc(k.unit) + '</span></p>'
    + '<p class="kpi-meta"><span class="delta ' + tone + '">' + esc(k.change) + '</span> ' + esc(k.changeLabel) + ' · ' + k.year + '</p>'
    + '<p class="kpi-source">' + esc(k.source) + '</p>'
    + '<p class="kpi-note">' + esc(k.note) + '</p></article>';
}

function chartCard(title, canvasId, source, extra) {
  return '<section class="card chart-card"><h2>' + esc(title) + '</h2>'
    + (extra || '')
    + '<canvas id="' + canvasId + '" role="img" aria-label="' + esc(title) + '"></canvas>'
    + '<p class="source">' + esc(source) + '</p></section>';
}

function provinceRows(list) {
  return list.map(function (p) {
    return '<tr><td>' + esc(p.name) + '</td><td class="num">' + p.pop.toFixed(1) + '</td>'
      + '<td class="num">' + p.poverty.toFixed(2) + '</td><td class="num">' + p.unemployment.toFixed(2)
      + '</td><td class="num">' + p.hdi.toFixed(2) + '</td></tr>';
  }).join('');
}

function provinceTable(list, id) {
  return '<div class="table-scroll"><table class="data-table" id="' + id + '"><thead><tr>'
    + '<th data-sort="name">Provinsi</th><th data-sort="pop" class="num">Penduduk (jt)</th>'
    + '<th data-sort="poverty" class="num">Kemiskinan (%)</th>'
    + '<th data-sort="unemployment" class="num">Pengangguran (%)</th>'
    + '<th data-sort="hdi" class="num">IPM</th></tr></thead>'
    + '<tbody>' + provinceRows(list) + '</tbody></table></div>';
}

/* ---------- pages ---------- */

function renderHome() {
  const d = NUSA_DATA;
  view.innerHTML =
    '<section class="hero"><h1>Statistik Indonesia,<br>terbuka untuk semua.</h1>'
    + '<p>Angka resmi penduduk, ekonomi, tenaga kerja, dan pembangunan — lengkap dengan sumber dan tahunnya, diperbarui ' + esc(d.meta.updated) + '.</p>'
    + '<div class="hero-search"><label for="home-search">Cari indikator</label>'
    + '<input id="home-search" type="search" placeholder="Misalnya: inflasi, kemiskinan, PDB…" autocomplete="off"></div></section>'
    + '<section class="kpi-grid" id="kpi-grid">' + d.kpi.map(kpiCard).join('') + '</section>'
    + '<p class="empty-note" id="kpi-empty" hidden>Tidak ada indikator yang cocok. Coba kata lain, misalnya “PDB” atau “penduduk”.</p>'
    + '<div class="chart-grid">'
    + chartCard('Jumlah penduduk 2015–2024', 'c-pop', sourceLine(d.populationSeries.source))
    + chartCard('Pertumbuhan ekonomi 2019–2024', 'c-gdp', sourceLine(d.gdpGrowth.source))
    + '</div>'
    + '<section class="card"><h2>Rilis terbaru</h2><ul class="release-list">'
    + d.releases.slice(0, 4).map(function (r) {
        return '<li><span class="release-date">' + esc(r.date) + '</span><a href="#/releases">' + esc(r.title) + '</a><span class="tag">' + esc(r.topic) + '</span></li>';
      }).join('')
    + '</ul><p><a class="more-link" href="#/releases">Lihat semua rilis →</a></p></section>'
    + '<section class="card"><h2>Provinsi terpadat</h2>'
    + provinceTable(d.provinces.slice(0, 5), 'home-provinces')
    + '<p class="source">' + esc(d.provinceSource) + '</p>'
    + '<p><a class="more-link" href="#/regions">Lihat semua provinsi →</a></p></section>';

  drawLineChart(document.getElementById('c-pop'), d.populationSeries.years, d.populationSeries.values,
    { format: function (v) { return v.toFixed(1); } });
  drawBarChart(document.getElementById('c-gdp'), d.gdpGrowth.years, d.gdpGrowth.values,
    { format: function (v) { return v.toFixed(2) + '%'; } });

  const input = document.getElementById('home-search');
  const grid = document.getElementById('kpi-grid');
  const empty = document.getElementById('kpi-empty');
  input.addEventListener('input', function () {
    const q = input.value.trim().toLowerCase();
    const hits = d.kpi.filter(function (k) {
      return !q || (k.label + ' ' + k.value + ' ' + k.note + ' ' + k.source).toLowerCase().indexOf(q) !== -1;
    });
    grid.innerHTML = hits.map(kpiCard).join('');
    empty.hidden = hits.length !== 0;
  });
}

function renderPopulation() {
  const d = NUSA_DATA;
  view.innerHTML =
    '<section class="page-head"><h1>Penduduk</h1>'
    + '<p>283,5 juta jiwa pada pertengahan 2024 — negara keempat terpadat di dunia. '
    + 'Jawa menampung 56% penduduk di 7% luas daratan.</p></section>'
    + '<div class="chart-grid">'
    + chartCard('Jumlah penduduk 2015–2024 (juta jiwa)', 'c-pop', sourceLine(d.populationSeries.source))
    + chartCard('Penduduk menurut kelompok umur, 2024 (%)', 'c-age', sourceLine(d.ageGroups.source))
    + '</div>'
    + '<section class="card"><h2>Penduduk menurut provinsi</h2>'
    + '<div class="table-tools"><label for="prov-search">Cari provinsi</label>'
    + '<input id="prov-search" type="search" placeholder="Misalnya: Jawa, Bali…" autocomplete="off"></div>'
    + provinceTable(d.provinces, 'pop-provinces')
    + '<p class="empty-note" id="prov-empty" hidden>Tidak ada provinsi yang cocok.</p>'
    + '<p class="source">' + esc(d.provinceSource) + '</p></section>';

  drawLineChart(document.getElementById('c-pop'), d.populationSeries.years, d.populationSeries.values,
    { format: function (v) { return v.toFixed(1); } });
  drawHBarChart(document.getElementById('c-age'),
    d.ageGroups.groups.map(function (g) { return g.name; }),
    d.ageGroups.groups.map(function (g) { return g.value; }),
    { format: function (v) { return v.toFixed(1) + '%'; } });

  const input = document.getElementById('prov-search');
  const tbody = document.querySelector('#pop-provinces tbody');
  const empty = document.getElementById('prov-empty');
  input.addEventListener('input', function () {
    const q = input.value.trim().toLowerCase();
    const hits = d.provinces.filter(function (p) { return !q || p.name.toLowerCase().indexOf(q) !== -1; });
    tbody.innerHTML = provinceRows(hits);
    empty.hidden = hits.length !== 0;
  });
  bindSort(document.getElementById('pop-provinces'), d.provinces);
}

function renderEconomy() {
  const d = NUSA_DATA;
  const years = Object.keys(d.gdpByYear).map(Number).sort();
  view.innerHTML =
    '<section class="page-head"><h1>Ekonomi</h1>'
    + '<p>PDB Rp22.139 triliun pada 2024, tumbuh 5,03%. Pilih tahun untuk melihat angka tahun itu.</p></section>'
    + '<section class="card"><h2>Angka menurut tahun</h2>'
    + '<div class="year-picker" role="group" aria-label="Pilih tahun">'
    + years.map(function (y) {
        return '<button type="button" data-year="' + y + '"' + (y === 2024 ? ' class="active" aria-pressed="true"' : '') + '>' + y + '</button>';
      }).join('')
    + '</div><div class="year-cards" id="year-cards"></div>'
    + '<p class="source">' + esc(d.gdpYearSource) + '</p></section>'
    + '<div class="chart-grid">'
    + chartCard('Pertumbuhan ekonomi (% y-on-y)', 'c-growth', sourceLine(d.gdpGrowth.source),
        '<div class="chart-toggle" role="group" aria-label="Jenis grafik">'
        + '<button type="button" id="toggle-bar" class="active">Batang</button>'
        + '<button type="button" id="toggle-line">Garis</button></div>')
    + chartCard('PDB menurut lapangan usaha, 2024 (%)', 'c-sector', sourceLine(d.gdpBySector.source))
    + '</div>'
    + '<section class="card"><h2>Perdagangan luar negeri 2024</h2>'
    + '<dl class="facts"><div><dt>Ekspor</dt><dd>' + esc(d.trade.exports) + '</dd></div>'
    + '<div><dt>Impor</dt><dd>' + esc(d.trade.imports) + '</dd></div>'
    + '<div><dt>Surplus</dt><dd>' + esc(d.trade.surplus) + '</dd></div>'
    + '<div><dt>Komoditas ekspor utama</dt><dd>' + esc(d.trade.topExport) + '</dd></div></dl>'
    + '<p class="source">' + esc(d.trade.source) + '</p></section>'
    + '<section class="card"><h2>Inflasi tahunan (% y-on-y, Desember)</h2>'
    + '<canvas id="c-inflation" role="img" aria-label="Inflasi tahunan"></canvas>'
    + '<p class="source">' + esc(d.inflationSeries.source) + '</p></section>';

  function showYear(y) {
    const r = d.gdpByYear[y];
    document.getElementById('year-cards').innerHTML =
      '<div class="year-card"><p class="kpi-label">PDB harga berlaku</p><p class="kpi-value">' + esc(r.gdp) + '</p></div>'
      + '<div class="year-card"><p class="kpi-label">Pertumbuhan</p><p class="kpi-value">' + esc(r.growth) + '</p></div>'
      + '<div class="year-card"><p class="kpi-label">PDB per kapita</p><p class="kpi-value">' + esc(r.perCapita) + '</p></div>'
      + '<div class="year-card"><p class="kpi-label">Inflasi Desember</p><p class="kpi-value">' + esc(r.inflation) + '</p></div>';
    document.querySelectorAll('.year-picker button').forEach(function (b) {
      const on = Number(b.dataset.year) === y;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }
  showYear(2024);
  document.querySelectorAll('.year-picker button').forEach(function (b) {
    b.addEventListener('click', function () { showYear(Number(b.dataset.year)); });
  });

  let growthAsLine = false;
  function drawGrowth() {
    const c = document.getElementById('c-growth');
    if (growthAsLine) {
      drawLineChart(c, d.gdpGrowth.years, d.gdpGrowth.values, { format: function (v) { return v.toFixed(2) + '%'; } });
    } else {
      drawBarChart(c, d.gdpGrowth.years, d.gdpGrowth.values, { format: function (v) { return v.toFixed(2) + '%'; } });
    }
  }
  drawGrowth();
  const barBtn = document.getElementById('toggle-bar');
  const lineBtn = document.getElementById('toggle-line');
  barBtn.addEventListener('click', function () {
    growthAsLine = false; barBtn.classList.add('active'); lineBtn.classList.remove('active'); drawGrowth();
  });
  lineBtn.addEventListener('click', function () {
    growthAsLine = true; lineBtn.classList.add('active'); barBtn.classList.remove('active'); drawGrowth();
  });

  drawHBarChart(document.getElementById('c-sector'),
    d.gdpBySector.sectors.map(function (s) { return s.name; }),
    d.gdpBySector.sectors.map(function (s) { return s.value; }),
    { format: function (v) { return v.toFixed(1) + '%'; } });
  drawLineChart(document.getElementById('c-inflation'), d.inflationSeries.years, d.inflationSeries.values,
    { format: function (v) { return v.toFixed(2) + '%'; }, color: '#f2a900' });
}

function renderLabour() {
  const d = NUSA_DATA;
  view.innerHTML =
    '<section class="page-head"><h1>Tenaga Kerja</h1>'
    + '<p>152,11 juta orang angkatan kerja pada Agustus 2024; 144,64 juta di antaranya bekerja. '
    + 'Pengangguran terbuka 4,91% — terendah dalam lima tahun.</p></section>'
    + '<div class="chart-grid">'
    + chartCard('Tingkat Pengangguran Terbuka (% , Agustus)', 'c-tpt', sourceLine(d.unemploymentSeries.source))
    + chartCard('Penduduk miskin (% , Maret)', 'c-poverty', sourceLine(d.povertySeries.source))
    + '</div>'
    + '<section class="card"><h2>Indikator ketenagakerjaan</h2>'
    + '<div class="table-scroll"><table class="data-table"><thead><tr><th>Indikator</th><th>Nilai</th><th>Tahun</th><th>Sumber</th></tr></thead><tbody>'
    + d.labour.map(function (r) {
        return '<tr><td>' + esc(r.indicator) + '</td><td class="num">' + esc(r.value) + '</td><td>' + esc(r.year) + '</td><td>' + esc(r.source) + '</td></tr>';
      }).join('')
    + '</tbody></table></div></section>';

  drawLineChart(document.getElementById('c-tpt'), d.unemploymentSeries.years, d.unemploymentSeries.values,
    { format: function (v) { return v.toFixed(2) + '%'; } });
  drawLineChart(document.getElementById('c-poverty'), d.povertySeries.years, d.povertySeries.values,
    { format: function (v) { return v.toFixed(2) + '%'; }, color: '#c0392b' });
}

let regionSort = { key: 'pop', dir: -1 };

function renderRegions() {
  const d = NUSA_DATA;
  view.innerHTML =
    '<section class="page-head"><h1>Daerah</h1>'
    + '<p>Bandingkan 12 provinsi: penduduk, kemiskinan, pengangguran, dan IPM. '
    + 'Klik judul kolom untuk mengurutkan; ketik untuk mencari.</p></section>'
    + '<section class="card"><div class="table-tools"><label for="region-search">Cari provinsi</label>'
    + '<input id="region-search" type="search" placeholder="Misalnya: Jawa, Bali…" autocomplete="off"></div>'
    + provinceTable(sortedProvinces(d.provinces), 'region-table')
    + '<p class="empty-note" id="region-empty" hidden>Tidak ada provinsi yang cocok.</p>'
    + '<p class="source">' + esc(d.provinceSource) + ' Klik judul kolom untuk mengurutkan naik/turun.</p></section>';

  const input = document.getElementById('region-search');
  const table = document.getElementById('region-table');
  const empty = document.getElementById('region-empty');
  function refresh() {
    const q = input.value.trim().toLowerCase();
    const hits = sortedProvinces(d.provinces).filter(function (p) { return !q || p.name.toLowerCase().indexOf(q) !== -1; });
    table.querySelector('tbody').innerHTML = provinceRows(hits);
    empty.hidden = hits.length !== 0;
  }
  input.addEventListener('input', refresh);
  table.querySelectorAll('th[data-sort]').forEach(function (th) {
    th.addEventListener('click', function () {
      const key = th.dataset.sort;
      if (regionSort.key === key) regionSort.dir *= -1;
      else regionSort = { key: key, dir: key === 'name' ? 1 : -1 };
      refresh();
    });
  });
}

function sortedProvinces(list) {
  const copy = list.slice();
  copy.sort(function (a, b) {
    const k = regionSort.key;
    if (k === 'name') return regionSort.dir * a.name.localeCompare(b.name, 'id');
    return regionSort.dir * (a[k] - b[k]);
  });
  return copy;
}

/* Sort for a static table: clicking a header reorders its rows. */
function bindSort(table, list) {
  let sort = { key: null, dir: 1 };
  table.querySelectorAll('th[data-sort]').forEach(function (th) {
    th.addEventListener('click', function () {
      const key = th.dataset.sort;
      if (sort.key === key) sort.dir *= -1;
      else sort = { key: key, dir: key === 'name' ? 1 : -1 };
      const copy = list.slice().sort(function (a, b) {
        if (key === 'name') return sort.dir * a.name.localeCompare(b.name, 'id');
        return sort.dir * (a[key] - b[key]);
      });
      table.querySelector('tbody').innerHTML = provinceRows(copy);
    });
  });
}

function renderReleases() {
  const d = NUSA_DATA;
  view.innerHTML =
    '<section class="page-head"><h1>Rilis Data</h1>'
    + '<p>Jadwal rilis statistik resmi. Cari berdasarkan judul atau topik.</p></section>'
    + '<section class="card"><div class="table-tools"><label for="release-search">Cari rilis</label>'
    + '<input id="release-search" type="search" placeholder="Misalnya: inflasi, PDB…" autocomplete="off"></div>'
    + '<ul class="release-list" id="release-list"></ul>'
    + '<p class="empty-note" id="release-empty" hidden>Tidak ada rilis yang cocok.</p></section>';

  const list = document.getElementById('release-list');
  const empty = document.getElementById('release-empty');
  const input = document.getElementById('release-search');
  function paint(q) {
    const hits = d.releases.filter(function (r) {
      return !q || (r.title + ' ' + r.topic + ' ' + r.note).toLowerCase().indexOf(q) !== -1;
    });
    list.innerHTML = hits.map(function (r) {
      return '<li><span class="release-date">' + esc(r.date) + '</span><strong>' + esc(r.title) + '</strong>'
        + '<span class="tag">' + esc(r.topic) + '</span><span class="release-note">' + esc(r.note) + '</span></li>';
    }).join('');
    empty.hidden = hits.length !== 0;
  }
  paint('');
  input.addEventListener('input', function () { paint(input.value.trim().toLowerCase()); });
}

function renderSources() {
  view.innerHTML =
    '<section class="page-head"><h1>Sumber Data &amp; Metode</h1>'
    + '<p>Semua angka di situs ini berasal dari publikasi resmi. Setiap grafik dan tabel mencantumkan sumber dan tahunnya.</p></section>'
    + '<section class="card"><h2>Sumber utama</h2><ul class="source-list">'
    + '<li><strong>Badan Pusat Statistik (BPS)</strong> — Sensus Penduduk, Proyeksi Penduduk, PDB, IHK, Sakernas, dan Profil Kemiskinan. Publikasi di bps.go.id.</li>'
    + '<li><strong>Bank Indonesia</strong> — Neraca Pembayaran Indonesia dan Statistik Ekonomi dan Keuangan Indonesia.</li>'
    + '<li><strong>World Bank</strong> — World Development Indicators, sebagai pembanding antarnegara.</li>'
    + '</ul></section>'
    + '<section class="card"><h2>Catatan metode</h2><ul class="source-list">'
    + '<li>Angka penduduk adalah estimasi pertengahan tahun; sensus penuh terakhir 2020 mencatat 270,2 juta jiwa.</li>'
    + '<li>PDB memakai harga berlaku; pertumbuhan memakai harga konstan 2010.</li>'
    + '<li>Inflasi adalah perubahan IHK year-on-year pada bulan Desember.</li>'
    + '<li>Pengangguran terbuka (TPT) diukur setiap Februari dan Agustus melalui Sakernas.</li>'
    + '<li>Angka provinsi dibulatkan; jumlah provinsi di halaman Daerah adalah 12 provinsi terpilih, bukan seluruh 38 provinsi.</li>'
    + '</ul></section>'
    + '<section class="card"><h2>Tentang NusaStat</h2>'
    + '<p>NusaStat adalah portal statistik independen yang menyajikan angka resmi Indonesia dalam format yang mudah dibaca. '
    + 'NusaStat bukan situs pemerintah dan tidak berafiliasi dengan BPS. Angka yang ditampilkan adalah angka publikasi resmi; '
    + 'kesalahan penyalinan menjadi tanggung jawab redaksi. Hubungi redaksi melalui halaman ini untuk koreksi.</p></section>';
}

/* ---------- router ---------- */

const ROUTES = {
  '': renderHome,
  population: renderPopulation,
  economy: renderEconomy,
  labour: renderLabour,
  regions: renderRegions,
  releases: renderReleases,
  sources: renderSources,
};

function route() {
  const hash = window.location.hash.replace(/^#\/?/, '').split('/')[0];
  const render = ROUTES[hash] || renderHome;
  navLinks.forEach(function (a) {
    a.classList.toggle('active', a.dataset.route === hash);
    if (a.dataset.route === hash) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  render();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();
