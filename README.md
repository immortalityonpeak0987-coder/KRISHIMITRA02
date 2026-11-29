<div align="center">
  <img src="public/assets/aistudio/WhatsApp_Image_2026-11-20_at_7.32.14_PM_ff841846.jpeg" alt="KRISHI-MITRA Logo — Smart Kisan • Samriddh Bharat" width="420" />
</div>

# 🌾 KRISHI-MITRA — Smart Agriculture & Allied Sector Monitoring System

> **Smart Kisan • Samriddh Bharat** 🌱  
> **Built by Team INOVATRIX** 🚀

[![React 18](https://img.shields.io/badge/Frontend-React_18_%2B_Vite_6-2E7D32)](https://react.dev/)
[![Express 4](https://img.shields.io/badge/Backend-Node.js_%2B_Express_4-1B5E20)](https://expressjs.com/)
[![Leaflet GIS](https://img.shields.io/badge/GIS-Leaflet_%2B_OpenStreetMap-388E3C)](https://leafletjs.com/)
[![Trilingual](https://img.shields.io/badge/Languages-English_%7C_%E0%A6%AC%E0%A6%BE%E0%A6%82%E0%A6%B2%E0%A6%BE_%7C_%E0%A4%B9%E0%A4%BF%E0%A4%82%E0%A4%A6%E0%A5%80-F57C00)](#)
[![Vercel Ready](https://img.shields.io/badge/Deploy-GitHub_%26_Vercel_Ready-000000)](https://vercel.com/)

---

## 📖 Project Overview & Vision

**KRISHI-MITRA** is a comprehensive, farmer-first **Smart Agriculture & Allied Sector Monitoring System** engineered specifically for smallholder and marginal farming communities across **West Bengal, India** (spanning the **Gangetic Alluvial Zone** such as Purba Bardhaman, Hooghly, and Nadia, as well as the **Coastal Saline Sundarbans Zone** in South & North 24 Parganas).

Smallholder farmers frequently struggle with unpredictable monsoon shifts, post-monsoon waterlogging, dry-season soil salinity spikes, monocropping fatigue, and fragmented access to actionable soil-test interpretations. **KRISHI-MITRA** bridges the gap between complex agro-environmental telemetry and everyday farm decision-making by translating weather patterns, vegetation greenness (NDVI), root-zone soil moisture, and laboratory soil chemistry (`pH`, `EC`, `N-P-K`) into clear, trilingual (**English, বাংলা, हिंदी**) guidance—**100% self-contained without requiring paid third-party APIs**.

---

## 👨‍💻👩‍💻 Team INOVATRIX — Core Contributors

| Role / Responsibility | Team Member | Key Contributions |
| :--- | :--- | :--- |
| 🎨 **Frontend Developer** | **Gourav Mondal** | Interactive React 18 dashboards, Leaflet GIS map components, responsive mobile/desktop views, and trilingual state management |
| ⚙️ **Backend Developer** | **Supriyo Karmakar** | Express.js REST architecture, agronomic rule engines, dual-storage persistence (MongoDB + local JSON), and serverless deployment |
| ✨ **UI/UX Development** | **Jitesh Hati** | Farmer-centric interface design, light/dark agricultural theme system, visual hierarchy, and mobile usability optimization |
| 🔗 **API Integration** | **Adrija Dey** | Agro-meteorological data pipelines, soil & satellite telemetry integration, and frontend-backend service orchestration |
| 🎤 **Communicator & Main Representer** | **Swati Suman** | Product vision, agronomic domain research, user workflow validation, documentation, and main project representation |

---

## 🌟 Key Features & Functional Modules

### 1. 🏡 My Farm Summary (`/app/overview`)
- **At-a-Glance Telemetry Cards**: Displays real-time/seasonal temperature, 30-day & 7-day rainfall accumulation, root-zone soil moisture (`cm³/cm³`), and crop canopy greenness (`NDVI`).
- **Interactive Multi-Plot GIS Map**: Powered by **Leaflet**, allowing farmers to inspect plot coordinates, switch active farm plots with a single click, and compare regional clusters.
- **Soil Profile & 12-Month Calendar Preview**: Quick summary of soil `pH`, electrical conductivity (`EC` in `dS/m`), organic carbon (`%`), and the active 12-month cropping schedule.

### 2. 📍 Live GPS Farm Plot Registration & Dual Persistence (`/app/register-farm`)
- **Live GPS Tracking**: Uses HTML5 high-accuracy geolocation (`watchPosition` + `getCurrentPosition`) with a deterministic district-centroid fallback so farmers can lock their exact field coordinates in the field.
- **Interactive Draggable Map Pin**: Farmers can click anywhere on the map or drag the marker to fine-tune their plot boundary center.
- **Dual Persistence (MongoDB + Local JSON Folder)**:
  - Preserves the full **MongoDB / Mongoose** persistence layer when `MONGODB_URI` is configured.
  - Automatically writes every registered or updated farmer record as a structured `.json` file inside the local **`farmer_records/`** directory (`farmer_records/<farm-id>.json` and `farmer_records/all_Registered_farms.json`) for instant local inspection and offline durability.

### 3. 🌦️ Weather & Seasonal Insights (`/app/climate`)
- **Season-Wise Filtering**: Toggle seamlessly between **Full Year**, **Monsoon / Kharif (Jun–Oct)**, **Winter / Rabi (Nov–Feb)**, and **Summer / Pre-Kharif (Mar–May)**.
- **Interactive Recharts Visualizations**:
  - **Rainfall vs. Normal Baseline (`mm`)** bar chart to spot monsoon deficits or unseasonal excess rain.
  - **Thermal Envelope (`Max / Mean / Min °C`)** line chart to identify terminal heat-stress windows during crop flowering and grain filling.
- **Actionable Anomaly Advisories**: Highlights monsoon onset status, heatwave risk, and sowing window alerts.

### 4. 📅 12-Month Crop Planner & What-If Weather Simulator (`/app/crop-planner`)
- **Interactive 12-Month Cropping Calendar**: Adjust standing crops for any month (`Jan–Dec`) across cereals (*Aman/Boro Paddy*), tubers (*Potato*), oilseeds (*Mustard, Sesame*), and nitrogen-fixing pulses (*Moong, Lentil, Khesari*).
- **Recommended Crop Rotation Plans**: Compare feasible multi-season crop rotation cycles (*Option 01 Primary Recommended* and *Option 02 Alternative Strategy*) showing water savings, natural soil nitrogen addition, and pest-cycle break benefits, with one-click **"Apply to Calendar"**.
- **What-If Weather Scenario Simulator**:
  - Clean, empty-capable input fields (never forces `0` when cleared) to test custom **Sowing Delay (days)**, **Temperature Offset (°C)**, and **Rainfall Offset (%)**.
  - Evaluates yield-risk and maturity shifts using a deterministic agronomic model tailored to the active farm plot.

### 5. 🧪 Soil Test Simulator & Multi-Hazard Risk Screening (`/app/risk`)
- **Multi-Hazard Risk Cards**: Evaluates flood/waterlogging exposure, dry-season salinity intrusion, heat stress, and groundwater dependency with clear *"What we noticed"* and *"What you can do"* guidance.
- **Interactive Soil Lab & Sample Simulator**:
  - Test custom **Soil pH (`3.0 – 10.5`)**, **Salinity EC (`0.0 – 30.0 dS/m`)**, and **Nitrogen (`kg/ha`)** values in either **Sample Simulation** or **Verified Lab Record** mode.
  - Generates an instant plain-language breakdown explaining acidity/alkalinity, salt toxicity thresholds (`4.0 dS/m`), and fertilizer/legume adjustments.
- **Ground-Truth Field Observation Logger**: Upload field photos and log observations directly into the farm's recovery record.

### 6. 🛠️ 4-Stage Farm Recovery Tracker (`/app/recovery`)
- **Structured 4-Stage Timeline**: Tracks farm recovery across **1. Before the Problem**, **2. During the Problem**, **3. Recovery Period**, and **4. Current Condition**.
- **Interactive Recovery Checklist**: Toggle task statuses (*Pending → In Progress → Completed*) for grain drying, perimeter drainage clearing, paddy-straw mulching, and certified seed preparation.

### 7. 🛰️ Satellite Crop Health Map (`/app/satellite`) & 📄 Printable Reports (`/app/reports`)
- **Satellite Workbench**: Inspect vegetation vigor (`NDVI`), surface vs. root-zone soil moisture, and 30-day rainfall accumulation with historical trend charts.
- **Print-Ready Dossier**: Generate clean, printable farm advisory summaries and downloadable PDF reports for Panchayat or Krishi Vigyan Kendra (KVK) consultations.

### 8. 🌐 Trilingual Interface & Adaptive Theme System (`/app/settings`)
- **3 Languages Supported**: Switch anytime between **English (`EN`)**, **Bengali (`বাংলা`)**, and **Hindi (`हिंदी`)**.
- **Local Land Unit Conversion**: Instant conversion across **Bigha (বিঘা)**, **Acre (একর)**, and **Hectare (হেক্টর)**.
- **Responsive Mobile & Desktop UI**: Optimized for `375px` mobile screens up to wide desktop monitors with Light and Dark modes.

---

## 🏗️ System Architecture & Folder Structure

```text
krishi-mitra/
├── api/
│   └── index.js                 # Vercel serverless entry point wrapping the Express app
├── backend/
│   └── src/
│       ├── app.js               # Express 4 REST API gateway & route mounting
│       ├── controllers/         # Farm, Analysis, Crop, Risk, Environment & Report controllers
│       ├── routes/              # Dual-mounted (/api/* and /api/v1/*) REST endpoints
│       ├── services/            # Agronomic rule engines, climate/soil calculators & JSON persistence
│       └── models/              # Mongoose schemas (used when MONGODB_URI is provided)
├── farmer_records/              # Local JSON storage folder for registered farmer plots
├── public/
│   └── assets/                  # KRISHI-MITRA brand logo and static assets
├── src/
│   ├── components/              # Navbar, Sidebar, Breadcrumbs, FarmMap, DataSourceCard
│   ├── context/                 # FarmContext (plots, units, EN/BN/HI) & ThemeContext
│   ├── layouts/                 # MainLayout & DashboardLayout
│   ├── pages/                   # HomePage, AboutPage & 10 Dashboard feature pages
│   ├── services/                # Frontend API client & deterministic fallback engines
│   └── styles/                  # Responsive CSS variables, global resets & mobile media queries
├── server.ts                    # Unified full-stack server (Express API + Vite middleware/dist)
├── vercel.json                  # Vercel build & `/api/*` + SPA rewrite configuration
└── package.json
```

---

## 🚀 Local Setup & Installation

### Prerequisites
- **Node.js** `>= 20.x`
- **npm** `>= 9.x`

### 1. Clone & Install Dependencies
```bash
git clone <your-github-repo-url>
cd krishi-mitra
npm install
```

### 2. Configure Environment Variables (Optional)
Copy `.env.example` to `.env` if you want to customize settings. **No external API keys are required**—the platform runs out-of-the-box with built-in deterministic agro-environmental datasets and local JSON persistence:
```bash
cp .env.example .env
```

| Variable | Required | Description |
| :--- | :---: | :--- |
| `MONGODB_URI` | Optional | MongoDB connection string (falls back to in-memory + `farmer_records/` JSON files if omitted) |
| `PORT` | Optional | Server port (defaults to `3000`) |

### 3. Run the Application
```bash
# Start full-stack development server (Frontend + Backend on http://localhost:3000)
npm run dev

# Build production frontend bundle
npm run build

# Start production server
npm start
```

---

## ☁️ Deploying to GitHub & Vercel

1. **Push to GitHub**:
   - Commit the repository to GitHub. Temporary runtime folders (`node_modules/`, `dist/`) are already excluded in `.gitignore`.
2. **Import into Vercel**:
   - In Vercel, click **Add New Project** and select your GitHub repository.
   - `vercel.json` automatically configures:
     - **Build Command**: `npm run build`
     - **Output Directory**: `dist`
     - **API Serverless Routing**: Routes `/api/*` and `/api/v1/*` to `api/index.js`.
     - **SPA Fallback**: Routes all frontend paths (`/app/*`) to `index.html`.

---

<p align="center">
  <strong>🌾 KRISHI-MITRA • Built with Dedication by Team INOVATRIX 🚀</strong>
</p>
