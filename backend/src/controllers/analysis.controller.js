import { EnvironmentalStandardizationService } from '../services/environment/environmentalStandardizationService.js';
import { RecoveryRecord } from '../models/RecoveryRecord.js';
import { runtimeStore } from '../seed/runtimeStore.js';
import { config } from '../config/env.js';
import mongoose from 'mongoose';

const CLIMATE_PROFILES = {
  'farm-bardhaman-01': {
    locationName: 'Purba Bardhaman, WB',
    coordinates: '23.23° N, 87.86° E',
    currentSnapshot: {
      temperature: 26.4,
      maxTemperature: 31.8,
      minTemperature: 19.5,
      relativeHumidity: 68,
      rainfallMonthlyToDate: 14.2,
      solarRadiation: 18.4,
      windSpeed: 2.6,
      soilMoistureEstimate: 0.28,
      observationDate: '2025-11-14',
      status: 'NASA POWER Standardized Grid (0.5°)'
    },
    monthlyTrends: [
      { month: 'Jan', tempMean: 18.2, tempMax: 25.1, tempMin: 12.0, rainfall: 12.5, rainfallNormal: 14.0, rh: 62, solar: 15.8 },
      { month: 'Feb', tempMean: 22.4, tempMax: 29.8, tempMin: 15.6, rainfall: 18.2, rainfallNormal: 22.0, rh: 58, solar: 18.1 },
      { month: 'Mar', tempMean: 27.8, tempMax: 35.2, tempMin: 20.4, rainfall: 24.6, rainfallNormal: 26.5, rh: 52, solar: 21.4 },
      { month: 'Apr', tempMean: 31.5, tempMax: 38.6, tempMin: 24.8, rainfall: 48.0, rainfallNormal: 54.0, rh: 59, solar: 22.8 },
      { month: 'May', tempMean: 32.1, tempMax: 38.2, tempMin: 26.3, rainfall: 125.4, rainfallNormal: 118.0, rh: 71, solar: 21.9 },
      { month: 'Jun', tempMean: 30.6, tempMax: 35.4, tempMin: 26.8, rainfall: 242.0, rainfallNormal: 255.0, rh: 82, solar: 17.5 },
      { month: 'Jul', tempMean: 29.2, tempMax: 32.8, tempMin: 26.0, rainfall: 334.8, rainfallNormal: 315.0, rh: 88, solar: 15.2 },
      { month: 'Aug', tempMean: 29.0, tempMax: 32.4, tempMin: 25.8, rainfall: 312.4, rainfallNormal: 298.0, rh: 87, solar: 15.9 },
      { month: 'Sep', tempMean: 28.8, tempMax: 32.6, tempMin: 25.2, rainfall: 228.6, rainfallNormal: 245.0, rh: 84, solar: 16.4 },
      { month: 'Oct', tempMean: 26.8, tempMax: 31.7, tempMin: 22.1, rainfall: 112.0, rainfallNormal: 95.0, rh: 76, solar: 17.8 },
      { month: 'Nov', tempMean: 22.5, tempMax: 28.9, tempMin: 16.8, rainfall: 14.2, rainfallNormal: 16.0, rh: 66, solar: 17.2 },
      { month: 'Dec', tempMean: 18.8, tempMax: 25.6, tempMin: 12.4, rainfall: 4.8, rainfallNormal: 6.5, rh: 64, solar: 15.5 }
    ],
    anomalies: {
      monsoonStatus: 'Normal withdrawal (+4% seasonal cumulative total vs 10-yr baseline)',
      heatwaveRisk: 'Low (Winter Rabi sowing thermal envelope optimal: 19.5°C–31.8°C)',
      delayedSowingRisk: 'Moderate: October late rainfall (+17mm above normal) slightly delayed potato ridge drying.'
    }
  },
  'farm-hooghly-02': {
    locationName: 'Singur, Hooghly, WB',
    coordinates: '22.81° N, 88.23° E',
    currentSnapshot: {
      temperature: 27.1,
      maxTemperature: 32.2,
      minTemperature: 20.8,
      relativeHumidity: 71,
      rainfallMonthlyToDate: 16.0,
      solarRadiation: 17.8,
      windSpeed: 2.9,
      soilMoistureEstimate: 0.31,
      observationDate: '2025-11-14',
      status: 'NASA POWER Standardized Grid (0.5°)'
    },
    monthlyTrends: [
      { month: 'Jan', tempMean: 19.1, tempMax: 25.8, tempMin: 12.9, rainfall: 10.5, rainfallNormal: 13.0, rh: 64, solar: 16.0 },
      { month: 'Feb', tempMean: 23.2, tempMax: 30.2, tempMin: 16.8, rainfall: 19.4, rainfallNormal: 21.0, rh: 60, solar: 18.4 },
      { month: 'Mar', tempMean: 28.1, tempMax: 35.0, tempMin: 21.6, rainfall: 28.2, rainfallNormal: 29.0, rh: 56, solar: 21.1 },
      { month: 'Apr', tempMean: 31.2, tempMax: 37.8, tempMin: 25.1, rainfall: 56.4, rainfallNormal: 58.0, rh: 63, solar: 22.4 },
      { month: 'May', tempMean: 31.8, tempMax: 37.2, tempMin: 26.5, rainfall: 138.2, rainfallNormal: 130.0, rh: 74, solar: 21.2 },
      { month: 'Jun', tempMean: 30.4, tempMax: 34.8, tempMin: 26.7, rainfall: 268.0, rainfallNormal: 275.0, rh: 84, solar: 16.8 },
      { month: 'Jul', tempMean: 29.0, tempMax: 32.4, tempMin: 26.1, rainfall: 348.5, rainfallNormal: 330.0, rh: 89, solar: 14.9 },
      { month: 'Aug', tempMean: 28.8, tempMax: 32.1, tempMin: 25.9, rainfall: 324.0, rainfallNormal: 310.0, rh: 88, solar: 15.5 },
      { month: 'Sep', tempMean: 28.6, tempMax: 32.3, tempMin: 25.4, rainfall: 252.0, rainfallNormal: 260.0, rh: 85, solar: 16.1 },
      { month: 'Oct', tempMean: 27.1, tempMax: 31.9, tempMin: 22.8, rainfall: 118.4, rainfallNormal: 105.0, rh: 78, solar: 17.5 },
      { month: 'Nov', tempMean: 23.1, tempMax: 29.4, tempMin: 17.5, rainfall: 16.0, rainfallNormal: 18.0, rh: 68, solar: 17.0 },
      { month: 'Dec', tempMean: 19.4, tempMax: 26.1, tempMin: 13.2, rainfall: 5.2, rainfallNormal: 7.0, rh: 65, solar: 15.7 }
    ],
    anomalies: {
      monsoonStatus: 'Balanced (+3.2% seasonal total; optimal residual soil moisture)',
      heatwaveRisk: 'Low (Favorable night cooling supports mustard germination)',
      delayedSowingRisk: 'Low: Medium-upland plots drained on schedule by early November.'
    }
  },
  'farm-gosaba-03': {
    locationName: 'Gosaba, South 24 Parganas, WB',
    coordinates: '22.16° N, 88.81° E',
    currentSnapshot: {
      temperature: 28.2,
      maxTemperature: 32.6,
      minTemperature: 22.4,
      relativeHumidity: 79,
      rainfallMonthlyToDate: 28.6,
      solarRadiation: 17.1,
      windSpeed: 4.1,
      soilMoistureEstimate: 0.38,
      observationDate: '2025-11-14',
      status: 'NASA POWER Standardized Grid (0.5°)'
    },
    monthlyTrends: [
      { month: 'Jan', tempMean: 20.4, tempMax: 26.5, tempMin: 14.5, rainfall: 14.0, rainfallNormal: 15.0, rh: 69, solar: 16.2 },
      { month: 'Feb', tempMean: 24.1, tempMax: 30.4, tempMin: 18.2, rainfall: 24.5, rainfallNormal: 25.0, rh: 67, solar: 18.5 },
      { month: 'Mar', tempMean: 28.5, tempMax: 34.2, tempMin: 22.9, rainfall: 38.0, rainfallNormal: 35.0, rh: 68, solar: 21.0 },
      { month: 'Apr', tempMean: 30.8, tempMax: 35.6, tempMin: 26.0, rainfall: 68.5, rainfallNormal: 65.0, rh: 74, solar: 21.8 },
      { month: 'May', tempMean: 31.4, tempMax: 35.8, tempMin: 27.1, rainfall: 165.0, rainfallNormal: 150.0, rh: 79, solar: 20.4 },
      { month: 'Jun', tempMean: 30.2, tempMax: 33.9, tempMin: 26.9, rainfall: 320.4, rainfallNormal: 310.0, rh: 86, solar: 15.8 },
      { month: 'Jul', tempMean: 28.9, tempMax: 31.8, tempMin: 26.2, rainfall: 412.0, rainfallNormal: 390.0, rh: 90, solar: 14.1 },
      { month: 'Aug', tempMean: 28.7, tempMax: 31.5, tempMin: 26.0, rainfall: 385.6, rainfallNormal: 370.0, rh: 90, solar: 14.8 },
      { month: 'Sep', tempMean: 28.6, tempMax: 31.8, tempMin: 25.6, rainfall: 310.2, rainfallNormal: 295.0, rh: 88, solar: 15.6 },
      { month: 'Oct', tempMean: 27.6, tempMax: 31.5, tempMin: 23.8, rainfall: 168.0, rainfallNormal: 140.0, rh: 83, solar: 16.9 },
      { month: 'Nov', tempMean: 24.5, tempMax: 29.8, tempMin: 19.2, rainfall: 28.6, rainfallNormal: 24.0, rh: 75, solar: 16.5 },
      { month: 'Dec', tempMean: 20.8, tempMax: 26.9, tempMin: 14.9, rainfall: 8.4, rainfallNormal: 9.0, rh: 71, solar: 15.4 }
    ],
    anomalies: {
      monsoonStatus: 'Surplus coastal precipitation (+9.4% seasonal accumulation)',
      heatwaveRisk: 'Moderate dry-season evaporation starting January triggers capillary salt rise',
      delayedSowingRisk: 'High: Lowland clay plots remain saturated; relay sowing (Paira Khesari) required instead of deep tillage.'
    }
  }
};

const SATELLITE_PROFILES = {
  'farm-bardhaman-01': {
    gpmRainfall: {
      source: 'NASA GPM IMERG (V07B Final / Late Run)',
      spatialResolution: '0.1° x 0.1° (~10 km)',
      sevenDayAccumulation: 2.4,
      thirtyDayAccumulation: 58.2,
      rainfallRateMmHr: 0.0,
      floodRiskIndex: 'Low (Standing water unlikely on well-drained alluvial slope)',
      lastPass: '2025-11-14T06:00:00Z',
      observationDate: '2025-11-14',
      qualityFlag: 'GOOD',
      status: 'DEMO DATA'
    },
    smapSoilMoisture: {
      source: 'NASA SMAP L4 Global Surface & Root-Zone (SPL4SMGP)',
      spatialResolution: '9 km Equal-Area Scalable Earth Grid',
      surfaceMoisture: '0.28 cm³/cm³ (Sufficient)',
      surfaceMoistureNumeric: 0.28,
      rootZoneMoisture: '0.32 cm³/cm³ (Optimal)',
      rootZoneMoistureNumeric: 0.32,
      moistureAnomaly: '+0.04 cm³/cm³ vs 5-yr seasonal mean',
      qualityFlag: 'GOOD',
      disclaimer: 'SMAP L4 provides 9km regional moisture context (~8,100 ha pixel). It cannot resolve individual smallholder bunds or replace field tensiometer probes.',
      status: 'DEMO DATA'
    },
    vegetationNdvi: {
      source: 'MODIS (MOD13Q1 250m) & Harmonized Landsat-Sentinel HLS (30m)',
      currentNdvi: 0.68,
      minNdvi: 0.22,
      meanNdvi: 0.54,
      maxNdvi: 0.82,
      ndviHealth: 'Vigorous Green Canopy (Post-Aman Harvest / Early Rabi Emergence)',
      qualityFlag: 'GOOD (Cloud-Cleared Composite)',
      temporalCurve: [
        { date: 'Jun 15', isoDate: '2025-06-15', displayDate: 'Jun 15, 2025', ndvi: 0.22, evi: 0.16, stage: 'Fallow / Seedling', quality: 'GOOD', cloudCoverPct: 18, surfaceMoisture: '0.21 cm³/cm³ (Pre-Monsoon)', rootZoneMoisture: '0.25 cm³/cm³ (Moderate)', moistureAnomaly: '-0.02 cm³/cm³ vs seasonal mean', sevenDayRainfall: 28.5, thirtyDayRainfall: 112.0, ndviHealth: 'Bare Soil / Early Nursery Preparation' },
        { date: 'Jul 15', isoDate: '2025-07-15', displayDate: 'Jul 15, 2025', ndvi: 0.44, evi: 0.32, stage: 'Tillering (Paddy)', quality: 'CLOUD_INTERPOLATED', cloudCoverPct: 68, surfaceMoisture: '0.39 cm³/cm³ (Puddled)', rootZoneMoisture: '0.40 cm³/cm³ (Saturated)', moistureAnomaly: '+0.08 cm³/cm³ vs seasonal mean', sevenDayRainfall: 84.0, thirtyDayRainfall: 310.5, ndviHealth: 'Developing Kharif Paddy Stand (Monsoon Cloud-Interpolated)' },
        { date: 'Aug 15', isoDate: '2025-08-15', displayDate: 'Aug 15, 2025', ndvi: 0.76, evi: 0.58, stage: 'Peak Vegetative', quality: 'GOOD', cloudCoverPct: 24, surfaceMoisture: '0.37 cm³/cm³ (Wet)', rootZoneMoisture: '0.39 cm³/cm³ (Optimal)', moistureAnomaly: '+0.06 cm³/cm³ vs seasonal mean', sevenDayRainfall: 72.4, thirtyDayRainfall: 295.0, ndviHealth: 'Dense Vigorous Kharif Paddy Canopy' },
        { date: 'Sep 15', isoDate: '2025-09-15', displayDate: 'Sep 15, 2025', ndvi: 0.82, evi: 0.64, stage: 'Heading / Flowering', quality: 'GOOD', cloudCoverPct: 14, surfaceMoisture: '0.35 cm³/cm³ (Sufficient)', rootZoneMoisture: '0.37 cm³/cm³ (Optimal)', moistureAnomaly: '+0.05 cm³/cm³ vs seasonal mean', sevenDayRainfall: 48.0, thirtyDayRainfall: 224.0, ndviHealth: 'Peak Seasonal Biomass (Reproductive Flowering Stage)' },
        { date: 'Oct 15', isoDate: '2025-10-15', displayDate: 'Oct 15, 2025', ndvi: 0.58, evi: 0.41, stage: 'Maturity / Harvest', quality: 'GOOD', cloudCoverPct: 8, surfaceMoisture: '0.30 cm³/cm³ (Draining)', rootZoneMoisture: '0.34 cm³/cm³ (Optimal)', moistureAnomaly: '+0.03 cm³/cm³ vs seasonal mean', sevenDayRainfall: 14.2, thirtyDayRainfall: 118.4, ndviHealth: 'Senescing Grain-Maturity Canopy Prior to Harvest' },
        { date: 'Nov 01', isoDate: '2025-11-01', displayDate: 'Nov 01, 2025', ndvi: 0.32, evi: 0.21, stage: 'Land Prep (Potato)', quality: 'GOOD', cloudCoverPct: 4, surfaceMoisture: '0.26 cm³/cm³ (Tillage Ready)', rootZoneMoisture: '0.31 cm³/cm³ (Optimal)', moistureAnomaly: '+0.02 cm³/cm³ vs seasonal mean', sevenDayRainfall: 4.5, thirtyDayRainfall: 74.0, ndviHealth: 'Post-Harvest Stubble & Rabi Potato Ridging' },
        { date: 'Nov 14', isoDate: '2025-11-14', displayDate: 'Nov 14, 2025', ndvi: 0.68, evi: 0.49, stage: 'Early Rabi Emergence', quality: 'GOOD', cloudCoverPct: 3, surfaceMoisture: '0.28 cm³/cm³ (Sufficient)', rootZoneMoisture: '0.32 cm³/cm³ (Optimal)', moistureAnomaly: '+0.04 cm³/cm³ vs 5-yr seasonal mean', sevenDayRainfall: 2.4, thirtyDayRainfall: 58.2, ndviHealth: 'Vigorous Green Canopy (Post-Aman Harvest / Early Rabi Emergence)' }
      ],
      ndviDistribution: [
        { bin: '0.1–0.2', pct: 4 },
        { bin: '0.2–0.3', pct: 8 },
        { bin: '0.3–0.4', pct: 12 },
        { bin: '0.4–0.5', pct: 18 },
        { bin: '0.5–0.6', pct: 24 },
        { bin: '0.6–0.7', pct: 22 },
        { bin: '0.7–0.8', pct: 12 }
      ]
    }
  },
  'farm-hooghly-02': {
    gpmRainfall: {
      source: 'NASA GPM IMERG (V07B Final / Late Run)',
      spatialResolution: '0.1° x 0.1° (~10 km)',
      sevenDayAccumulation: 3.1,
      thirtyDayAccumulation: 64.0,
      rainfallRateMmHr: 0.0,
      floodRiskIndex: 'Low (Drained medium-upland topography)',
      lastPass: '2025-11-14T06:00:00Z',
      observationDate: '2025-11-14',
      qualityFlag: 'GOOD',
      status: 'DEMO DATA'
    },
    smapSoilMoisture: {
      source: 'NASA SMAP L4 Global Surface & Root-Zone (SPL4SMGP)',
      spatialResolution: '9 km Equal-Area Scalable Earth Grid',
      surfaceMoisture: '0.31 cm³/cm³ (Sufficient)',
      surfaceMoistureNumeric: 0.31,
      rootZoneMoisture: '0.34 cm³/cm³ (Optimal)',
      rootZoneMoistureNumeric: 0.34,
      moistureAnomaly: '+0.02 cm³/cm³ vs seasonal mean',
      qualityFlag: 'GOOD',
      disclaimer: 'SMAP L4 provides 9km regional moisture context. It does not replace field tensiometer probes.',
      status: 'DEMO DATA'
    },
    vegetationNdvi: {
      source: 'MODIS (MOD13Q1 250m) & Harmonized Landsat-Sentinel HLS (30m)',
      currentNdvi: 0.64,
      minNdvi: 0.28,
      meanNdvi: 0.55,
      maxNdvi: 0.80,
      ndviHealth: 'Healthy Green Biomass (Mustard Emergence)',
      qualityFlag: 'GOOD',
      temporalCurve: [
        { date: 'Jun 15', isoDate: '2025-06-15', displayDate: 'Jun 15, 2025', ndvi: 0.65, evi: 0.48, stage: 'Jute Maturity', quality: 'GOOD', cloudCoverPct: 16, surfaceMoisture: '0.29 cm³/cm³ (Sufficient)', rootZoneMoisture: '0.33 cm³/cm³ (Optimal)', moistureAnomaly: '+0.01 cm³/cm³ vs seasonal mean', sevenDayRainfall: 34.0, thirtyDayRainfall: 128.0, ndviHealth: 'Mature Pre-Kharif Jute Stand Before Retting' },
        { date: 'Jul 15', isoDate: '2025-07-15', displayDate: 'Jul 15, 2025', ndvi: 0.35, evi: 0.25, stage: 'Paddy Transplanting', quality: 'CLOUD_INTERPOLATED', cloudCoverPct: 72, surfaceMoisture: '0.38 cm³/cm³ (Puddled)', rootZoneMoisture: '0.39 cm³/cm³ (Saturated)', moistureAnomaly: '+0.06 cm³/cm³ vs seasonal mean', sevenDayRainfall: 91.0, thirtyDayRainfall: 325.0, ndviHealth: 'Newly Transplanted Aman Paddy (Monsoon Cloud-Interpolated)' },
        { date: 'Aug 15', isoDate: '2025-08-15', displayDate: 'Aug 15, 2025', ndvi: 0.74, evi: 0.56, stage: 'Paddy Tillering', quality: 'GOOD', cloudCoverPct: 22, surfaceMoisture: '0.36 cm³/cm³ (Wet)', rootZoneMoisture: '0.38 cm³/cm³ (Optimal)', moistureAnomaly: '+0.04 cm³/cm³ vs seasonal mean', sevenDayRainfall: 68.5, thirtyDayRainfall: 288.0, ndviHealth: 'Vigorous Kharif Paddy Vegetative Tillering' },
        { date: 'Sep 15', isoDate: '2025-09-15', displayDate: 'Sep 15, 2025', ndvi: 0.80, evi: 0.62, stage: 'Paddy Panicle', quality: 'GOOD', cloudCoverPct: 12, surfaceMoisture: '0.34 cm³/cm³ (Sufficient)', rootZoneMoisture: '0.36 cm³/cm³ (Optimal)', moistureAnomaly: '+0.03 cm³/cm³ vs seasonal mean', sevenDayRainfall: 45.0, thirtyDayRainfall: 215.0, ndviHealth: 'Peak Kharif Canopy at Panicle Initiation' },
        { date: 'Oct 15', isoDate: '2025-10-15', displayDate: 'Oct 15, 2025', ndvi: 0.52, evi: 0.38, stage: 'Harvest', quality: 'GOOD', cloudCoverPct: 9, surfaceMoisture: '0.29 cm³/cm³ (Draining)', rootZoneMoisture: '0.33 cm³/cm³ (Optimal)', moistureAnomaly: '+0.01 cm³/cm³ vs seasonal mean', sevenDayRainfall: 16.0, thirtyDayRainfall: 122.0, ndviHealth: 'Ripening Paddy Stand Entering Harvest Window' },
        { date: 'Nov 01', isoDate: '2025-11-01', displayDate: 'Nov 01, 2025', ndvi: 0.28, evi: 0.19, stage: 'Mustard Sowing', quality: 'GOOD', cloudCoverPct: 5, surfaceMoisture: '0.28 cm³/cm³ (Tillage Ready)', rootZoneMoisture: '0.32 cm³/cm³ (Optimal)', moistureAnomaly: '+0.01 cm³/cm³ vs seasonal mean', sevenDayRainfall: 5.2, thirtyDayRainfall: 78.5, ndviHealth: 'Seedbed Preparation & Early Mustard Sowing' },
        { date: 'Nov 14', isoDate: '2025-11-14', displayDate: 'Nov 14, 2025', ndvi: 0.64, evi: 0.45, stage: 'Mustard Emergence', quality: 'GOOD', cloudCoverPct: 4, surfaceMoisture: '0.31 cm³/cm³ (Sufficient)', rootZoneMoisture: '0.34 cm³/cm³ (Optimal)', moistureAnomaly: '+0.02 cm³/cm³ vs seasonal mean', sevenDayRainfall: 3.1, thirtyDayRainfall: 64.0, ndviHealth: 'Healthy Green Biomass (Mustard Emergence)' }
      ],
      ndviDistribution: [
        { bin: '0.1–0.2', pct: 5 },
        { bin: '0.2–0.3', pct: 10 },
        { bin: '0.3–0.4', pct: 15 },
        { bin: '0.4–0.5', pct: 20 },
        { bin: '0.5–0.6', pct: 25 },
        { bin: '0.6–0.7', pct: 17 },
        { bin: '0.7–0.8', pct: 8 }
      ]
    }
  },
  'farm-gosaba-03': {
    gpmRainfall: {
      source: 'NASA GPM IMERG (V07B Final / Late Run)',
      spatialResolution: '0.1° x 0.1° (~10 km)',
      sevenDayAccumulation: 12.8,
      thirtyDayAccumulation: 142.5,
      rainfallRateMmHr: 0.2,
      floodRiskIndex: 'Elevated Lowland Wetness (Sluice-gate drainage dependent)',
      lastPass: '2025-11-14T06:00:00Z',
      observationDate: '2025-11-14',
      qualityFlag: 'GOOD',
      status: 'DEMO DATA'
    },
    smapSoilMoisture: {
      source: 'NASA SMAP L4 Global Surface & Root-Zone (SPL4SMGP)',
      spatialResolution: '9 km Equal-Area Scalable Earth Grid',
      surfaceMoisture: '0.38 cm³/cm³ (Near Saturation)',
      surfaceMoistureNumeric: 0.38,
      rootZoneMoisture: '0.41 cm³/cm³ (Waterlogged Subsoil)',
      rootZoneMoistureNumeric: 0.41,
      moistureAnomaly: '+0.09 cm³/cm³ vs seasonal mean',
      qualityFlag: 'SUSPECT_COASTAL_WATER_FRACTION',
      disclaimer: 'Coastal L-band microwave brightness temperatures in Sundarbans are influenced by tidal estuaries within the 9km pixel.',
      status: 'DEMO DATA'
    },
    vegetationNdvi: {
      source: 'MODIS (MOD13Q1 250m) & Harmonized Landsat-Sentinel HLS (30m)',
      currentNdvi: 0.54,
      minNdvi: 0.20,
      meanNdvi: 0.51,
      maxNdvi: 0.72,
      ndviHealth: 'Moderate Canopy (Patchy salinity stress in lowland plots)',
      qualityFlag: 'GOOD',
      temporalCurve: [
        { date: 'Jun 15', isoDate: '2025-06-15', displayDate: 'Jun 15, 2025', ndvi: 0.20, evi: 0.14, stage: 'Saline Fallow', quality: 'GOOD', cloudCoverPct: 24, surfaceMoisture: '0.27 cm³/cm³ (Saline Crust)', rootZoneMoisture: '0.31 cm³/cm³ (Brackish)', moistureAnomaly: '-0.01 cm³/cm³ vs seasonal mean', sevenDayRainfall: 45.0, thirtyDayRainfall: 165.0, ndviHealth: 'Pre-Monsoon Leaching of Saline Topsoil' },
        { date: 'Jul 15', isoDate: '2025-07-15', displayDate: 'Jul 15, 2025', ndvi: 0.38, evi: 0.27, stage: 'Rainfed Paddy Seedling', quality: 'CLOUD_INTERPOLATED', cloudCoverPct: 78, surfaceMoisture: '0.43 cm³/cm³ (Inundated)', rootZoneMoisture: '0.45 cm³/cm³ (Saturated)', moistureAnomaly: '+0.11 cm³/cm³ vs seasonal mean', sevenDayRainfall: 118.0, thirtyDayRainfall: 412.0, ndviHealth: 'Rainfed Lowland Transplanting (Monsoon Cloud-Interpolated)' },
        { date: 'Aug 15', isoDate: '2025-08-15', displayDate: 'Aug 15, 2025', ndvi: 0.68, evi: 0.51, stage: 'Active Tillering', quality: 'GOOD', cloudCoverPct: 29, surfaceMoisture: '0.42 cm³/cm³ (Near Saturation)', rootZoneMoisture: '0.44 cm³/cm³ (Waterlogged)', moistureAnomaly: '+0.10 cm³/cm³ vs seasonal mean', sevenDayRainfall: 96.0, thirtyDayRainfall: 380.0, ndviHealth: 'Established Salt-Tolerant Aman Paddy Stand' },
        { date: 'Sep 15', isoDate: '2025-09-15', displayDate: 'Sep 15, 2025', ndvi: 0.72, evi: 0.54, stage: 'Heading', quality: 'GOOD', cloudCoverPct: 19, surfaceMoisture: '0.41 cm³/cm³ (Near Saturation)', rootZoneMoisture: '0.43 cm³/cm³ (Waterlogged)', moistureAnomaly: '+0.09 cm³/cm³ vs seasonal mean', sevenDayRainfall: 74.0, thirtyDayRainfall: 315.0, ndviHealth: 'Peak Coastal Paddy Canopy at Heading Stage' },
        { date: 'Oct 15', isoDate: '2025-10-15', displayDate: 'Oct 15, 2025', ndvi: 0.65, evi: 0.47, stage: 'Grain Filling', quality: 'GOOD', cloudCoverPct: 14, surfaceMoisture: '0.39 cm³/cm³ (Near Saturation)', rootZoneMoisture: '0.42 cm³/cm³ (Waterlogged)', moistureAnomaly: '+0.09 cm³/cm³ vs seasonal mean', sevenDayRainfall: 38.0, thirtyDayRainfall: 198.0, ndviHealth: 'Grain Filling Under Post-Monsoon Coastal Humidity' },
        { date: 'Nov 01', isoDate: '2025-11-01', displayDate: 'Nov 01, 2025', ndvi: 0.55, evi: 0.39, stage: 'Late Harvest', quality: 'GOOD', cloudCoverPct: 9, surfaceMoisture: '0.38 cm³/cm³ (Near Saturation)', rootZoneMoisture: '0.41 cm³/cm³ (Waterlogged Subsoil)', moistureAnomaly: '+0.09 cm³/cm³ vs seasonal mean', sevenDayRainfall: 19.5, thirtyDayRainfall: 158.0, ndviHealth: 'Late Aman Harvest & Residual Moisture Retention' },
        { date: 'Nov 14', isoDate: '2025-11-14', displayDate: 'Nov 14, 2025', ndvi: 0.54, evi: 0.38, stage: 'Relay Khesari Emergence', quality: 'GOOD', cloudCoverPct: 6, surfaceMoisture: '0.38 cm³/cm³ (Near Saturation)', rootZoneMoisture: '0.41 cm³/cm³ (Waterlogged Subsoil)', moistureAnomaly: '+0.09 cm³/cm³ vs seasonal mean', sevenDayRainfall: 12.8, thirtyDayRainfall: 142.5, ndviHealth: 'Moderate Canopy (Patchy salinity stress in lowland plots)' }
      ],
      ndviDistribution: [
        { bin: '0.1–0.2', pct: 11 },
        { bin: '0.2–0.3', pct: 16 },
        { bin: '0.3–0.4', pct: 22 },
        { bin: '0.4–0.5', pct: 24 },
        { bin: '0.5–0.6', pct: 16 },
        { bin: '0.6–0.7', pct: 8 },
        { bin: '0.7–0.8', pct: 3 }
      ]
    }
  }
};

// In-memory cache for live upstream endpoint data so requests remain fast and resilient
const liveEndpointCache = {
  powerByCoord: new Map(),
  powerOk: false,
  cmrOk: false,
  cmrCollection: null,
  appeearsOk: false,
  appeearsProductsCount: null,
  geeOk: false,
  geeDiscoveryRevision: null,
  lastProbedAt: 0,
  nominatimByQuery: new Map(),
  lastNominatimFetchAt: 0
};

function formatYyyyMmDd(dateObj) {
  const y = dateObj.getUTCFullYear();
  const m = String(dateObj.getUTCMonth() + 1).padStart(2, '0');
  const d = String(dateObj.getUTCDate()).padStart(2, '0');
  return `${y}${m}${d}`;
}

async function fetchLiveNasaPowerSnapshot(lat, lon) {
  const key = `${Number(lat).toFixed(2)},${Number(lon).toFixed(2)}`;
  const cached = liveEndpointCache.powerByCoord.get(key);
  if (cached && Date.now() - cached.ts < 3600_000) {
    return { ...cached.data, fromCache: true };
  }
  try {
    const endDate = new Date(Date.now() - 2 * 86400_000);
    const startDate = new Date(endDate.getTime() - 14 * 86400_000);
    const startStr = formatYyyyMmDd(startDate);
    const endStr = formatYyyyMmDd(endDate);

    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 3500);
    const url = `https://power.larc.nasa.gov/api/temporal/daily/point?parameters=T2M,T2M_MAX,T2M_MIN,PRECTOTCORR,RH2M,WS2M,ALLSKY_SFC_SW_DWN&community=AG&longitude=${lon}&latitude=${lat}&start=${startStr}&end=${endStr}&format=JSON`;
    const res = await fetch(url, { signal: ctrl.signal });
    clearTimeout(timer);
    if (!res.ok) return null;
    const json = await res.json();
    const param = json?.properties?.parameter || {};
    const pickValidWithDate = (obj, targetDateKey = null) => {
      if (!obj) return { val: null, dateKey: null };
      if (targetDateKey && obj[targetDateKey] !== undefined) {
        const num = Number(obj[targetDateKey]);
        if (!Number.isNaN(num) && num > -900) {
          return { val: num, dateKey: targetDateKey };
        }
      }
      const entries = Object.entries(obj)
        .map(([k, v]) => [k, Number(v)])
        .filter(([, v]) => !Number.isNaN(v) && v > -900);
      if (entries.length === 0) return { val: null, dateKey: null };
      const [dateKey, val] = entries[entries.length - 1];
      return { val, dateKey };
    };
    const t2mEntry = pickValidWithDate(param.T2M);
    if (t2mEntry.val === null) return null;
    const rawDate = t2mEntry.dateKey;
    const formattedObsDate =
      rawDate && rawDate.length === 8
        ? `${rawDate.slice(0, 4)}-${rawDate.slice(4, 6)}-${rawDate.slice(6, 8)}`
        : null;
    const parsed = {
      t2m: t2mEntry.val,
      t2mMax: pickValidWithDate(param.T2M_MAX, rawDate).val,
      t2mMin: pickValidWithDate(param.T2M_MIN, rawDate).val,
      precip: pickValidWithDate(param.PRECTOTCORR, rawDate).val,
      rh2m: pickValidWithDate(param.RH2M, rawDate).val,
      ws2m: pickValidWithDate(param.WS2M, rawDate).val,
      solar: pickValidWithDate(param.ALLSKY_SFC_SW_DWN, rawDate).val,
      observationDate: formattedObsDate,
      elevationMeters: json?.geometry?.coordinates?.[2] ?? null,
      fromCache: false
    };
    liveEndpointCache.powerOk = true;
    liveEndpointCache.powerByCoord.set(key, { ts: Date.now(), data: parsed });
    return parsed;
  } catch {
    return null;
  }
}

async function probeConfirmedCatalogEndpoints() {
  if (Date.now() - liveEndpointCache.lastProbedAt < 3600_000 && liveEndpointCache.lastProbedAt > 0) {
    return liveEndpointCache;
  }
  liveEndpointCache.lastProbedAt = Date.now();
  await Promise.allSettled([
    (async () => {
      try {
        const endDate = new Date(Date.now() - 2 * 86400_000);
        const startDate = new Date(endDate.getTime() - 7 * 86400_000);
        const ctrl = new AbortController();
        const t = setTimeout(() => ctrl.abort(), 3000);
        const r = await fetch(
          `https://power.larc.nasa.gov/api/temporal/daily/point?parameters=T2M&community=AG&longitude=87.86&latitude=23.23&start=${formatYyyyMmDd(startDate)}&end=${formatYyyyMmDd(endDate)}&format=JSON`,
          { signal: ctrl.signal }
        );
        clearTimeout(t);
        liveEndpointCache.powerOk = r.ok;
      } catch {
        liveEndpointCache.powerOk = false;
      }
    })(),
    (async () => {
      try {
        const ctrl = new AbortController();
        const t = setTimeout(() => ctrl.abort(), 3000);
        const r = await fetch('https://cmr.earthdata.nasa.gov/search/collections.json?short_name=MOD13Q1&page_size=1', { signal: ctrl.signal });
        clearTimeout(t);
        if (r.ok) {
          const j = await r.json();
          const entry = j?.feed?.entry?.[0];
          liveEndpointCache.cmrOk = true;
          liveEndpointCache.cmrCollection = entry ? `${entry.short_name} v${entry.version_id} (${entry.archive_center || 'LP DAAC'})` : null;
        } else {
          liveEndpointCache.cmrOk = false;
          liveEndpointCache.cmrCollection = null;
        }
      } catch {
        liveEndpointCache.cmrOk = false;
        liveEndpointCache.cmrCollection = null;
      }
    })(),
    (async () => {
      try {
        const ctrl = new AbortController();
        const t = setTimeout(() => ctrl.abort(), 3000);
        const r = await fetch('https://appeears.earthdatacloud.nasa.gov/api/product', { signal: ctrl.signal });
        clearTimeout(t);
        if (r.ok) {
          const j = await r.json();
          liveEndpointCache.appeearsOk = Array.isArray(j);
          liveEndpointCache.appeearsProductsCount = Array.isArray(j) ? j.length : null;
        } else {
          liveEndpointCache.appeearsOk = false;
          liveEndpointCache.appeearsProductsCount = null;
        }
      } catch {
        liveEndpointCache.appeearsOk = false;
        liveEndpointCache.appeearsProductsCount = null;
      }
    })(),
    (async () => {
      try {
        const ctrl = new AbortController();
        const t = setTimeout(() => ctrl.abort(), 3000);
        const r = await fetch('https://earthengine.googleapis.com/$discovery/rest?version=v1', { signal: ctrl.signal });
        clearTimeout(t);
        if (r.ok) {
          const j = await r.json();
          liveEndpointCache.geeOk = true;
          liveEndpointCache.geeDiscoveryRevision = j?.revision || null;
        } else {
          liveEndpointCache.geeOk = false;
          liveEndpointCache.geeDiscoveryRevision = null;
        }
      } catch {
        liveEndpointCache.geeOk = false;
        liveEndpointCache.geeDiscoveryRevision = null;
      }
    })()
  ]);
  return liveEndpointCache;
}

export async function getClimateByFarmId(req, res, next) {
  try {
    const { farmId } = req.params;
    const farm = runtimeStore.farms.find(f => f.id === farmId || f.demoId === farmId) || runtimeStore.farms[0];
    const isGosaba = String(farm.district || farmId).toLowerCase().includes('24 parganas') || String(farmId).includes('gosaba');
    const isHooghly = String(farm.district || farmId).toLowerCase().includes('hooghly') || String(farmId).includes('hooghly');

    const isSeededClimateFarm = Boolean(CLIMATE_PROFILES[farmId]);
    const fallbackRegionId = isSeededClimateFarm
      ? farmId
      : isGosaba
        ? 'farm-gosaba-03'
        : isHooghly
          ? 'farm-hooghly-02'
          : 'farm-bardhaman-01';
    const baseProfile = CLIMATE_PROFILES[fallbackRegionId];

    const envProfile = await EnvironmentalStandardizationService.getFarmEnvironmentalProfile(farmId);
    const livePower = await fetchLiveNasaPowerSnapshot(farm.coordinates.latitude, farm.coordinates.longitude);
    const hasLivePower = Boolean(livePower && livePower.t2m !== null);
    const hasEnvObs = (envProfile.observationsCount || 0) > 0;
    const hasLiveObs = hasLivePower || hasEnvObs;

    let currentSnapshot;
    let dataOriginLabel;

    if (hasLivePower) {
      dataOriginLabel = livePower.fromCache ? 'CACHED LIVE API' : 'LIVE API';
      currentSnapshot = {
        temperature: livePower.t2m,
        maxTemperature: livePower.t2mMax ?? null,
        minTemperature: livePower.t2mMin ?? null,
        relativeHumidity: livePower.rh2m ?? null,
        dailyRainfallMm: livePower.precip ?? null,
        rainfallMonthlyToDate: livePower.precip ?? null,
        windSpeed: livePower.ws2m ?? null,
        solarRadiation: livePower.solar ?? null,
        soilMoistureEstimate: null,
        observationDate: livePower.observationDate,
        elevationMeters: livePower.elevationMeters ?? null,
        status: livePower.fromCache
          ? 'CACHED — NASA POWER Daily Point API'
          : 'LIVE HTTP 200 — NASA POWER Daily Point API'
      };
    } else if (hasEnvObs) {
      dataOriginLabel = 'CALIBRATED REGIONAL BASELINE';
      const metrics = envProfile.aggregated?.metrics || {};
      currentSnapshot = {
        temperature: metrics.SURFACE_TEMPERATURE?.mean ?? null,
        maxTemperature: metrics.SURFACE_TEMPERATURE?.max ?? null,
        minTemperature: metrics.SURFACE_TEMPERATURE?.min ?? null,
        relativeHumidity: metrics.RELATIVE_HUMIDITY?.mean ?? null,
        dailyRainfallMm: metrics.RAINFALL_ACCUMULATION?.latest ?? null,
        rainfallMonthlyToDate: metrics.RAINFALL_ACCUMULATION?.sum ?? null,
        windSpeed: metrics.WIND_SPEED?.mean ?? null,
        solarRadiation: metrics.SOLAR_RADIATION?.mean ?? null,
        soilMoistureEstimate: metrics.SOIL_MOISTURE_SURFACE?.mean ?? null,
        observationDate: envProfile.lastUpdated ? String(envProfile.lastUpdated).slice(0, 10) : baseProfile.currentSnapshot.observationDate,
        elevationMeters: null,
        status: 'Standardized Farm Environmental Observations'
      };
    } else {
      dataOriginLabel = 'REGIONAL BASELINE';
      currentSnapshot = {
        temperature: baseProfile.currentSnapshot.temperature,
        maxTemperature: baseProfile.currentSnapshot.maxTemperature,
        minTemperature: baseProfile.currentSnapshot.minTemperature,
        relativeHumidity: baseProfile.currentSnapshot.relativeHumidity,
        dailyRainfallMm: null,
        rainfallMonthlyToDate: baseProfile.currentSnapshot.rainfallMonthlyToDate,
        windSpeed: baseProfile.currentSnapshot.windSpeed,
        solarRadiation: baseProfile.currentSnapshot.solarRadiation,
        soilMoistureEstimate: baseProfile.currentSnapshot.soilMoistureEstimate,
        observationDate: baseProfile.currentSnapshot.observationDate,
        elevationMeters: null,
        status: baseProfile.currentSnapshot.status
      };
    }

    return res.status(200).json({
      status: 'success',
      data: {
        farmId,
        locationName: `${farm.village ? farm.village + ', ' : ''}${farm.district}, WB`,
        coordinates: `${farm.coordinates.latitude.toFixed(2)}° N, ${farm.coordinates.longitude.toFixed(2)}° E`,
        isRegionalBaselineFallback: !isSeededClimateFarm,
        fallbackRegionId,
        currentSnapshot,
        monthlyTrends: baseProfile.monthlyTrends,
        anomalies: baseProfile.anomalies,
        historicalMetrics: envProfile.aggregated?.metrics || {}
      },
      metadata: {
        source: 'NASA Langley Research Center POWER Project (https://power.larc.nasa.gov/api/temporal/daily/point)',
        parameters: ['T2M', 'T2M_MAX', 'T2M_MIN', 'RH2M', 'PRECTOTCORR', 'WS2M', 'ALLSKY_SFC_SW_DWN'],
        spatialResolution: '0.5° x 0.5° (~50 km MERRA-2 Assimilation Grid)',
        temporalCoverage: '10-Year Climatological Normals + Live Point Query',
        dataState: hasLiveObs ? 'LIVE' : 'DEMO',
        dataOriginLabel,
        isCached: Boolean(livePower?.fromCache),
        isDemoData: !hasLiveObs,
        isRegionalBaselineFallback: !isSeededClimateFarm,
        fallbackRegionId,
        lastUpdated: new Date().toISOString(),
        caveat: 'NASA POWER values are model-derived 0.5° (~50km) gridded estimates, not on-farm weather stations. Micro-climates may vary locally.'
      }
    });
  } catch (err) {
    next(err);
  }
}

export async function getSatelliteByFarmId(req, res, next) {
  try {
    const { farmId } = req.params;
    const farm = runtimeStore.farms.find(f => f.id === farmId || f.demoId === farmId) || runtimeStore.farms[0];
    const isGosaba = String(farm.district || farmId).toLowerCase().includes('24 parganas') || String(farmId).includes('gosaba');
    const isHooghly = String(farm.district || farmId).toLowerCase().includes('hooghly') || String(farmId).includes('hooghly');

    const isSeededSatelliteFarm = Boolean(SATELLITE_PROFILES[farmId]);
    const fallbackRegionId = isSeededSatelliteFarm
      ? farmId
      : isGosaba
        ? 'farm-gosaba-03'
        : isHooghly
          ? 'farm-hooghly-02'
          : 'farm-bardhaman-01';
    const satProfile = SATELLITE_PROFILES[fallbackRegionId];

    const hasEarthdataToken = Boolean(config.satellite?.earthdataToken || config.satellite?.earthdataUsername);
    const hasImdKey = Boolean(config.imd?.apiKey || config.imd?.bearerToken);
    const hasGeeKey = Boolean(config.earthEngine?.projectId && config.earthEngine?.keyFilePath);
    const probe = await probeConfirmedCatalogEndpoints();

    return res.status(200).json({
      status: 'success',
      data: {
        ...satProfile,
        isDemoData: true,
        isRegionalBaselineFallback: !isSeededSatelliteFarm,
        fallbackRegionId,
        liveCatalogVerification: {
          nasaPowerEndpoint: probe.powerOk
            ? 'https://power.larc.nasa.gov/api/temporal/daily/point (LIVE)'
            : 'https://power.larc.nasa.gov/api/temporal/daily/point (UNAVAILABLE)',
          cmrCollectionsEndpoint: probe.cmrOk
            ? `https://cmr.earthdata.nasa.gov/search/collections.json (LIVE — ${probe.cmrCollection || 'Verified'})`
            : 'https://cmr.earthdata.nasa.gov/search/collections.json (UNAVAILABLE)',
          appeearsProductEndpoint: probe.appeearsOk
            ? `https://appeears.earthdatacloud.nasa.gov/api/product (LIVE — ${probe.appeearsProductsCount} Products Indexed)`
            : 'https://appeears.earthdatacloud.nasa.gov/api/product (UNAVAILABLE)',
          geeDiscoveryEndpoint: probe.geeOk
            ? `https://earthengine.googleapis.com/$discovery/rest?version=v1 (LIVE${probe.geeDiscoveryRevision ? ` — Revision ${probe.geeDiscoveryRevision}` : ''})`
            : 'https://earthengine.googleapis.com/$discovery/rest?version=v1 (UNAVAILABLE)',
          imdEndpoints: [
            'https://api.imd.gov.in/api/v1/current_wx',
            'https://api.imd.gov.in/api/v1/districtrainfall',
            'https://api.imd.gov.in/api/v1/staterainfall',
            'https://api.imd.gov.in/api/v1/aws_data'
          ],
          supportingPortals: [
            { name: 'BHOOMI Geoportal (ICAR-NBSS&LUP)', url: 'https://bhoomigeoportal-nbsslup.in/', role: 'Reference Soil Landform Portal (Non-API)' },
            { name: 'Matir Katha (Dept. of Agriculture, WB)', url: 'https://matirkatha.net/', role: 'State Crop Advisory Portal (Non-API)' },
            { name: 'Soil Health Card Portal (DAC&FW)', url: 'https://soilhealth.dac.gov.in/', role: 'Lab Soil Test Reference Portal (Non-API)' }
          ]
        },
        providerStatuses: [
          {
            provider: '1. NASA POWER (power.larc.nasa.gov/api/temporal/daily/point)',
            state: probe.powerOk ? 'LIVE' : 'UNAVAILABLE',
            authRequired: 'Public Open API (No Key Required)',
            resolution: '0.5° x 0.5° (~50 km)'
          },
          {
            provider: '6. NASA AppEEARS (appeears.earthdatacloud.nasa.gov/api/)',
            state: probe.appeearsOk
              ? hasEarthdataToken
                ? 'LIVE + TOKEN CONFIGURED'
                : `CATALOG LIVE (${probe.appeearsProductsCount} Products) • Task Submit Needs EARTHDATA_TOKEN`
              : 'UNAVAILABLE',
            authRequired: 'Public /product Catalog • Bearer Token for /task',
            resolution: '30m (HLS) / 250m (MODIS) / 9km (SMAP)'
          },
          {
            provider: '7. NASA CMR (cmr.earthdata.nasa.gov/search/collections.json)',
            state: probe.cmrOk ? `LIVE (${probe.cmrCollection || 'Verified'})` : 'UNAVAILABLE',
            authRequired: 'Public Collection & Granule Search',
            resolution: '250m (MOD13Q1) / 9km (SMAP) / 10km (GPM)'
          },
          {
            provider: '8. Google Earth Engine REST ($discovery/rest?version=v1)',
            state: probe.geeOk
              ? hasGeeKey
                ? 'LIVE + GCP SERVICE ACCOUNT'
                : `DISCOVERY LIVE${probe.geeDiscoveryRevision ? ` (rev ${probe.geeDiscoveryRevision})` : ''} • Compute Needs GCP Key`
              : 'UNAVAILABLE',
            authRequired: 'Public Discovery • GCP Service Account for Raster Compute',
            resolution: '10m–30m Optical/SAR'
          },
          {
            provider: '2–5. IMD APIs (current_wx, districtrainfall, staterainfall, aws_data)',
            state: hasImdKey ? 'CONFIGURED' : 'UNAVAILABLE (Awaiting IMD_API_KEY)',
            authRequired: 'IMD_API_KEY + Static IP Whitelist',
            resolution: 'District / State / AWS Station'
          }
        ]
      },
      metadata: {
        satellites: ['NASA POWER', 'NASA AppEEARS', 'NASA CMR', 'Google Earth Engine REST v1', 'IMD Mausam API v1'],
        dataState: 'DEMO',
        isDemoData: true,
        isRegionalBaselineFallback: !isSeededSatelliteFarm,
        fallbackRegionId,
        dataFreshness: 'Static regional satellite profile fixtures (DEMO); upstream catalog probes reported per endpoint.',
        missingDataPolicy: 'Fill values (-999, -3000, -9999.9) are preserved as MISSING quality flags and never coerced to zero.',
        disclaimer: 'NDVI is a canopy greenness indicator, not a specific crop disease diagnosis. SMAP (9km) and GPM (10km) reflect regional conditions.'
      }
    });
  } catch (err) {
    next(err);
  }
}

export async function getSoilByFarmId(req, res, next) {
  try {
    const { farmId } = req.params;
    const farm = runtimeStore.farms.find(f => f.id === farmId || f.demoId === farmId) || runtimeStore.farms[0];
    const isGosaba = String(farm.district || farmId).toLowerCase().includes('24 parganas') || String(farmId).includes('gosaba');
    const isHooghly = String(farm.district || farmId).toLowerCase().includes('hooghly') || String(farmId).includes('hooghly');

    const isSeededSoilFarm = Boolean(runtimeStore.soilTestsByFarm[farmId]);
    const fallbackRegionId = isSeededSoilFarm
      ? farmId
      : isGosaba
        ? 'farm-gosaba-03'
        : isHooghly
          ? 'farm-hooghly-02'
          : 'farm-bardhaman-01';

    const soilGridsByZone = isGosaba
      ? {
          source: 'SoilGrids 2.0 (ISRIC - 250m Gridded Statistical Model)',
          phH2O: 7.6,
          clayFraction: '46%',
          sandFraction: '18%',
          siltFraction: '36%',
          organicCarbonGKg: 7.0,
          cationExchangeCapacity: '26 cmol(+)/kg',
          dataState: 'DEMO',
          isDemoData: true,
          disclaimer: 'SoilGrids reflects regional coastal clay predictions at 250m resolution; it cannot measure dynamic dry-season tidal salinity surges.'
        }
      : isHooghly
        ? {
            source: 'SoilGrids 2.0 (ISRIC - 250m Gridded Statistical Model)',
            phH2O: 6.8,
            clayFraction: '32%',
            sandFraction: '30%',
            siltFraction: '38%',
            organicCarbonGKg: 9.5,
            cationExchangeCapacity: '22 cmol(+)/kg',
            dataState: 'DEMO',
            isDemoData: true,
            disclaimer: 'Statistical regional estimate at 250m resolution; does not replace plot-level chemical NPK testing.'
          }
        : {
            source: 'SoilGrids 2.0 (ISRIC - 250m Gridded Statistical Model)',
            phH2O: 6.4,
            clayFraction: '28%',
            sandFraction: '38%',
            siltFraction: '34%',
            organicCarbonGKg: 8.2,
            cationExchangeCapacity: '18 cmol(+)/kg',
            dataState: 'DEMO',
            isDemoData: true,
            disclaimer: 'SoilGrids values are machine-learning predictions at 250m resolution, not direct field sample tests.'
          };

    const latestLabTest = runtimeStore.soilTestsByFarm[fallbackRegionId];

    return res.status(200).json({
      status: 'success',
      data: {
        farmId,
        isDemoData: true,
        isRegionalBaselineFallback: !isSeededSoilFarm,
        fallbackRegionId,
        soilGridsModel: soilGridsByZone,
        latestLabTest: latestLabTest ? { ...latestLabTest, isDemoData: true, dataState: 'DEMO' } : null
      },
      metadata: {
        modeledSource: 'ISRIC SoilGrids 2.0 (250m Spatial Resolution)',
        laboratoryStandard: 'Govt. of West Bengal Soil Testing Laboratories / ICAR-CSSRI',
        dataState: 'DEMO',
        isDemoData: true,
        isRegionalBaselineFallback: !isSeededSoilFarm,
        fallbackRegionId,
        caveat: 'Satellites do not directly sense chemical N-P-K or soil EC. Direct laboratory soil testing is required every 2–3 years.'
      }
    });
  } catch (err) {
    next(err);
  }
}

export async function geocodeLocationProxy(req, res, next) {
  try {
    const rawQuery = String(req.query.q || '').trim();
    if (!rawQuery || rawQuery.length < 2) {
      return res.status(200).json({ status: 'success', data: [] });
    }

    const cacheKey = rawQuery.toLowerCase();
    const cached = liveEndpointCache.nominatimByQuery.get(cacheKey);
    if (cached && Date.now() - cached.ts < 3600_000) {
      return res.status(200).json({ status: 'success', data: cached.data, fromCache: true });
    }

    // Enforce >= 1 req/sec Nominatim usage policy
    const now = Date.now();
    const elapsed = now - liveEndpointCache.lastNominatimFetchAt;
    if (elapsed < 1050) {
      await new Promise(resolve => setTimeout(resolve, 1050 - elapsed));
    }
    liveEndpointCache.lastNominatimFetchAt = Date.now();

    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 3500);
    const nominatimUrl = `https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&polygon_geojson=1&limit=5&countrycodes=in&q=${encodeURIComponent(rawQuery)}`;
    const response = await fetch(nominatimUrl, {
      signal: ctrl.signal,
      headers: {
        Accept: 'application/json',
        'User-Agent': 'KrishiMitra02-AgroGIS/1.0 (https://github.com/inovatrix/krishimitra02; contact@krishimitra.org)'
      }
    });
    clearTimeout(timer);

    if (!response.ok) {
      return res.status(200).json({ status: 'success', data: [] });
    }

    const data = await response.json();
    const normalized = Array.isArray(data) ? data : [];
    liveEndpointCache.nominatimByQuery.set(cacheKey, { ts: Date.now(), data: normalized });
    return res.status(200).json({ status: 'success', data: normalized, fromCache: false });
  } catch (err) {
    if (err.name === 'AbortError') {
      return res.status(200).json({ status: 'success', data: [] });
    }
    return next(err);
  }
}

export async function getRecoveryTimeline(req, res, next) {
  try {
    const { farmId } = req.params;
    const farm = runtimeStore.farms.find(f => f.id === farmId || f.demoId === farmId) || runtimeStore.farms[0];
    const isGosaba = String(farm.district || farmId).toLowerCase().includes('24 parganas') || String(farmId).includes('gosaba');

    let events = [];
    if (mongoose.connection.readyState === 1 && mongoose.isValidObjectId(farmId)) {
      try {
        events = await RecoveryRecord.find({ farm: farmId }).sort({ eventDate: -1 }).lean();
      } catch {
        events = [];
      }
    }

    if (events.length === 0) {
      events = runtimeStore.observationsByFarm[farmId]
        || (isGosaba ? runtimeStore.observationsByFarm['farm-gosaba-03'] : runtimeStore.observationsByFarm['farm-bardhaman-01']);
    }

    const checklist = runtimeStore.checklistByFarm[farmId]
      || (isGosaba ? runtimeStore.checklistByFarm['farm-gosaba-03'] : runtimeStore.checklistByFarm['farm-bardhaman-01']);

    const fieldVisits = runtimeStore.fieldVisitsByFarm[farmId]
      || (isGosaba ? runtimeStore.fieldVisitsByFarm['farm-gosaba-03'] : runtimeStore.fieldVisitsByFarm['farm-bardhaman-01']);

    return res.status(200).json({
      status: 'success',
      data: {
        farmId,
        currentStatus: isGosaba ? 'Salinity Mitigation & Relay Sowing Active' : 'Post-Harvest Transition Ready (Optimal Moisture)',
        events,
        checklist,
        fieldVisits
      },
      metadata: {
        workflowStage: 'AFTER (Farm Recovery & Next-Crop Planning)',
        dataState: events.some(e => String(e.source).includes('Live')) ? 'LIVE' : 'DEMO',
        isDemoData: !events.some(e => String(e.source).includes('Live'))
      }
    });
  } catch (err) {
    next(err);
  }
}
