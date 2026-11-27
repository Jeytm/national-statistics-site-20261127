# NusaStat — Portal Statistik Nasional Indonesia

[![make.fun competition](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Jeytm/national-statistics-site-20261127/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Jeytm/national-statistics-site-20261127/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

An original national statistics site for Indonesia, built for the
[make.fun bounty](https://make.fun/bounty/best-national-statistics-site-20261126-0539):
real figures with their source and year, working charts, tables, search,
and per-year views — as plain static files under `app/` with no build step
and no network requests.

## What it is

- **Home** — 8 headline indicators (population, GDP, GDP per capita,
  inflation, unemployment, poverty, HDI, life expectancy), each with its
  source and year, plus a live indicator search.
- **Penduduk** — population 2015–2024 line chart, age-structure bars, and a
  searchable, sortable province table.
- **Ekonomi** — year picker (2019–2024) that re-renders the figures, GDP
  growth chart with a bar/line switch, GDP by sector, trade, inflation.
- **Tenaga Kerja** — unemployment and poverty trends plus a labour
  indicators table.
- **Daerah** — compare 12 provinces; click any column header to sort.
- **Rilis** — release calendar with live search. **Sumber Data** — sources
  and method notes.

All figures come from published official sources (BPS, Bank Indonesia,
World Bank) and every chart and table names its source and year.

## Run it

```sh
node serve.ts        # serves app/ at http://localhost:8080
```

or open `app/index.html` through any static server. No build step, no
dependencies, no network requests: first load is 5 files, ~12.5 KB gzipped.

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and
writes `dossier.json` with the kit's vendored `vendor/makefun-frontend.ts`.

## Screenshots

`screenshots/` holds three real renders of the site running in Chromium:
home (desktop), economy (desktop), and regions (phone, 390×844).
