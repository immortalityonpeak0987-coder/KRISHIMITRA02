# Third-Party Licenses & Data Attribution — KRISHI-MITRA (KRISHIMITRA02)

This document catalogs all verified frontend and backend software dependencies, geospatial mapping providers, satellite/meteorological datasets, fonts, and visual assets used in **KRISHI-MITRA (`krishi-mitra`)**.

---

## 1. Project Licensing Status

- **Project Name:** KRISHI-MITRA (`krishi-mitra`)
- **Developed By:** Team INOVATRIX (Swami Vivekananda University, West Bengal)
- **Repository License Note:** While all software dependencies listed below are distributed under permissive open-source licenses (MIT, ISC, BSD-2-Clause, BSD-3-Clause, Apache-2.0), the KRISHI-MITRA repository itself should carry an explicit `LICENSE` file (e.g., MIT License) chosen by the project authors before claiming full open-source release status.

---

## 2. Direct Runtime Dependencies (`package.json`)

| Package | Version Constraint | License | Purpose & Attribution |
| :--- | :--- | :--- | :--- |
| `@tailwindcss/vite` | `^4.3.3` | MIT | Tailwind CSS v4 Vite integration (Tailwind Labs Inc.) |
| `@vitejs/plugin-react` | `4.3.4` | MIT | React plugin for Vite build toolchain ( Evan You & Vite Contributors) |
| `axios` | `^1.7.7` | MIT | Promise-based HTTP client (Matt Zabriskie & Contributors) |
| `cors` | `^2.8.5` | MIT | Express CORS middleware (Troy Goode) |
| `dotenv` | `^17.2.3` | BSD-2-Clause | Environment variable loader (Scott Motte) |
| `express` | `^4.21.2` | MIT | Node.js HTTP server framework (OpenJS Foundation) |
| `express-rate-limit` | `^8.7.4` | MIT | API rate-limiting middleware (Nathan Friedly) |
| `helmet` | `^8.3.0` | MIT | HTTP security headers middleware (Evan Hahn) |
| `leaflet` | `^1.9.4` | BSD-2-Clause | Interactive GIS mapping library (Volodymyr Agafonkin) |
| `lucide-react` | `^0.546.0` | ISC | Open-source SVG icon set derived from Feather Icons (Lucide Contributors) |
| `mongoose` | `^9.12.1` | MIT | MongoDB object modeling tool (Automattic) |
| `morgan` | `^1.12.1` | MIT | HTTP request logger middleware (Expressjs / Douglas Christopher Wilson) |
| `motion` | `^12.23.24` | MIT | Animation library for React / JavaScript (Motion Division) |
| `pdfkit` | `^0.20.2` | MIT | PDF document generation library for Advisory Reports (Devon Govett) |
| `react` | `18.3.1` | MIT | Core UI library (Meta Platforms, Inc. and affiliates) |
| `react-dom` | `18.3.1` | MIT | DOM renderer for React (Meta Platforms, Inc. and affiliates) |
| `react-leaflet` | `^4.2.1` | MIT | React wrapper components for Leaflet maps (Paul Le Cam) |
| `react-router-dom` | `^6.28.0` | MIT | Client-side routing for React (Remix Software Inc.) |
| `recharts` | `^2.13.3` | MIT | Composable charting library built on React and D3 sub-modules (Recharts Group) |
| `supertest` | `^7.3.2` | MIT | HTTP assertion library for backend API testing (TJ Holowaychuk) |
| `tsx` | `^4.21.0` | MIT | TypeScript execution runtime for Node.js powered by esbuild (Hiroki Osame) |
| `vite` | `6.0.1` | MIT | Frontend build tool and dev server (Evan You & Vite Contributors) |

---

## 3. Development Dependencies (`package.json`)

| Package | Version Constraint | License | Purpose |
| :--- | :--- | :--- | :--- |
| `@types/express` | `^4.17.21` | MIT | TypeScript definitions for Express (DefinitelyTyped) |
| `@types/node` | `^22.14.0` | MIT | TypeScript definitions for Node.js (DefinitelyTyped) |
| `@types/react` | `18.3.12` | MIT | TypeScript definitions for React (DefinitelyTyped) |
| `@types/react-dom` | `18.3.1` | MIT | TypeScript definitions for React DOM (DefinitelyTyped) |
| `autoprefixer` | `^10.4.21` | MIT | PostCSS vendor prefix plugin (Andrey Sitnik) |
| `esbuild` | `^0.25.0` | MIT | JavaScript/TypeScript bundler (Evan Wallace) |
| `tailwindcss` | `^4.3.3` | MIT | Utility-first CSS framework (Tailwind Labs Inc.) |
| `typescript` | `^7.0.2` | Apache-2.0 | TypeScript language compiler and typechecker (Microsoft Corp.) |

---

## 4. Transitive Dependency License Summary

All transitive packages installed via the dependencies above use permissive open-source licenses compatible with academic, civic, and commercial web deployment:
- **MIT / ISC:** `d3-scale`, `d3-shape`, `d3-array`, `d3-interpolate`, `d3-color`, `d3-format`, `d3-time`, `bson`, `mongodb`, `body-parser`, `cookie`, `debug`, `ms`, `postcss`, `rollup`
- **BSD-2-Clause / BSD-3-Clause:** `dotenv`, `leaflet`, `qs`, `depd`
- **Apache-2.0:** `typescript`

No GPL/AGPL copyleft dependencies are bundled in the client or server runtime.

---

## 5. Geospatial Map Tile Providers & Attribution Requirements

KRISHI-MITRA renders interactive maps via **Leaflet (`BSD-2-Clause`)** with the following tile sources and mandatory on-map attribution strings (preserved in `/src/components/map/FarmMap.jsx`):

1. **OpenStreetMap Standard Tiles (`https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png`)**
   - **License:** Open Data Commons Open Database License (**ODbL 1.0**) / Creative Commons Attribution-ShareAlike 2.0 (**CC BY-SA 2.0**)
   - **Required Attribution:** `© OpenStreetMap contributors`
2. **Esri World Imagery (`https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}`)**
   - **Terms of Use:** Esri ArcGIS Online Basemap Terms of Use (free for public-facing visualization with attribution)
   - **Required Attribution:** `Tiles © Esri — Source: Esri, Maxar, Earthstar Geographics, and the GIS User Community`
3. **Browser Geolocation API (`navigator.geolocation`)**
   - **Standard:** W3C Geolocation API Specification (client-side user-permissioned GPS coordinate acquisition)

---

## 6. Scientific, Meteorological, Satellite & Soil Data Sources

KRISHI-MITRA combines live agroclimatology API requests with calibrated regional baseline models for West Bengal agro-climatic zones (Coastal Saline Sundarbans, Old Alluvial Vindhya Loam, and Rarh Red & Lateritic Uplands):

1. **NASA POWER Agroclimatology API (`https://power.larc.nasa.gov/api/temporal/daily/point`)**
   - **Parameters Used:** `T2M` (2m Air Temperature), `T2M_MAX`, `T2M_MIN`, `PRECTOTCORR` (Corrected Precipitation), `RH2M` (2m Relative Humidity), `WS2M` (2m Wind Speed), `ALLSKY_SFC_SW_DWN` (All-Sky Surface Shortwave Downward Irradiance)
   - **License / Policy:** U.S. Government Public Domain / NASA Earth Science Data and Information Policy (Free and Open Data).
   - **Attribution:** *"These data were obtained from the NASA Langley Research Center (LaRC) POWER Project funded through the NASA Earth Science/Applied Science Program."*
2. **NASA GPM IMERG (Integrated Multi-satellitE Retrievals for GPM)**
   - **Usage:** Regional 0.1° (~10 km) 7-day and 30-day rainfall accumulation reference baselines.
   - **License / Policy:** NASA Open Data Policy (Public Domain).
3. **NASA SMAP L4 (Soil Moisture Active Passive Level-4 Surface & Root-Zone Soil Moisture)**
   - **Usage:** Regional 9 km surface (`0–5 cm`) and root-zone (`0–100 cm`) volumetric soil moisture reference (`m³/m³`).
   - **License / Policy:** NASA Open Data Policy (Public Domain).
4. **NASA MODIS / Harmonized Landsat Sentinel-2 (HLS) NDVI & EVI Reference Profiles**
   - **Usage:** Regional vegetation greenness temporal curves and phenology growth-stage baselines.
   - **License / Policy:** NASA / USGS / Copernicus Open Access Data Policy.
5. **ISRIC — World Soil Information (`SoilGrids 2.0` 250m Baseline)**
   - **Usage:** Modeled regional soil physical and chemical baseline properties (`pH(H₂O)`, Clay %, Sand %, Silt %, Cation Exchange Capacity `CEC`).
   - **License:** Creative Commons Attribution 4.0 International (**CC BY 4.0**).
   - **Attribution:** *Poggio et al. (2021), SoilGrids 2.0: producing soil information for the globe with quantified spatial uncertainty, ISRIC – World Soil Information.*
6. **ICAR-CSSRI & Bidhan Chandra Krishi Viswavidyalaya (BCKV) Regional Agronomic Thresholds**
   - **Usage:** Scientific rule-based thresholds for electrical conductivity (`EC` in `dS/m`), soil pH, available NPK (`kg/ha`), and Kharif/Rabi/Zaid crop rotation suitability in West Bengal.

---

## 7. Typography, Icons & Visual Assets

- **Icons:** `lucide-react` (`ISC License`)
- **Fonts:** System & Google Fonts (`Outfit`, `Plus Jakarta Sans`, `JetBrains Mono`) licensed under the **SIL Open Font License 1.1 (OFL-1.1)**.
- **Project Logo & UI Illustrations:** Custom project artwork created for KRISHI-MITRA by Team INOVATRIX (`public/assets/aistudio/WhatsApp_Image_2026-11-20_at_7.32.14_PM_ff841846.jpeg`).
