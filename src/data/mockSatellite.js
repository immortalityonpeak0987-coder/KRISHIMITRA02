// Open Satellite Earth Observation Datasets (Rainfall, Soil Moisture, Vegetation, Land Imagery)
// Clearly labelled as DEMONSTRATION SATELLITE DATASET with spatial resolution caveats

export const MOCK_SATELLITE_DATA = {
  'farm-bardhaman-01': {
    gpmRainfall: {
      source: 'Open satellite rainfall estimate',
      spatialResolution: '0.1° x 0.1° (~10 km)',
      sevenDayAccumulation: 2.4, // mm
      thirtyDayAccumulation: 58.2, // mm
      rainfallRateMmHr: 0.0,
      floodRiskIndex: 'Low (0.18 / 1.0)',
      lastPass: '2025-11-14T06:00:00Z',
      observationDate: '2025-11-14',
      status: 'DEMO DATA'
    },
    smapSoilMoisture: {
      source: 'Open satellite soil moisture estimate',
      spatialResolution: '9 km gridded',
      surfaceMoisture: '0.28 cm³/cm³ (Sufficient)',
      rootZoneMoisture: '0.32 cm³/cm³ (Optimal)',
      moistureAnomaly: '+0.04 vs 5-yr seasonal mean',
      disclaimer: 'Satellite moisture data provides regional context at about 9 km resolution. It does not replace field moisture checks or laboratory soil tests.',
      status: 'DEMO DATA'
    },
    vegetationNdvi: {
      source: 'Open vegetation & land imagery datasets',
      currentNdvi: 0.68,
      ndviHealth: 'Vigorous Green Canopy (Post-Aman Harvest / Early Potato)',
      qualityFlag: 'GOOD (Cloud-Cleared Composite)',
      temporalCurve: [
        { date: 'Jun 15', isoDate: '2025-06-15', displayDate: 'Jun 15, 2025', ndvi: 0.22, evi: 0.16, stage: 'Fallow / Seedling', quality: 'GOOD', cloudCoverPct: 18, surfaceMoisture: '0.21 cm³/cm³ (Pre-Monsoon)', rootZoneMoisture: '0.25 cm³/cm³ (Moderate)', moistureAnomaly: '-0.02 cm³/cm³ vs seasonal mean', sevenDayRainfall: 28.5, thirtyDayRainfall: 112.0, ndviHealth: 'Bare Soil / Early Nursery Preparation' },
        { date: 'Jul 15', isoDate: '2025-07-15', displayDate: 'Jul 15, 2025', ndvi: 0.44, evi: 0.32, stage: 'Tillering (Paddy)', quality: 'CLOUD_INTERPOLATED', cloudCoverPct: 68, surfaceMoisture: '0.39 cm³/cm³ (Puddled)', rootZoneMoisture: '0.40 cm³/cm³ (Saturated)', moistureAnomaly: '+0.08 cm³/cm³ vs seasonal mean', sevenDayRainfall: 84.0, thirtyDayRainfall: 310.5, ndviHealth: 'Developing Kharif Paddy Stand (Monsoon Cloud-Interpolated)' },
        { date: 'Aug 15', isoDate: '2025-08-15', displayDate: 'Aug 15, 2025', ndvi: 0.76, evi: 0.58, stage: 'Peak Vegetative', quality: 'GOOD', cloudCoverPct: 24, surfaceMoisture: '0.37 cm³/cm³ (Wet)', rootZoneMoisture: '0.39 cm³/cm³ (Optimal)', moistureAnomaly: '+0.06 cm³/cm³ vs seasonal mean', sevenDayRainfall: 72.4, thirtyDayRainfall: 295.0, ndviHealth: 'Dense Vigorous Kharif Paddy Canopy' },
        { date: 'Sep 15', isoDate: '2025-09-15', displayDate: 'Sep 15, 2025', ndvi: 0.82, evi: 0.64, stage: 'Heading / Flowering', quality: 'GOOD', cloudCoverPct: 14, surfaceMoisture: '0.35 cm³/cm³ (Sufficient)', rootZoneMoisture: '0.37 cm³/cm³ (Optimal)', moistureAnomaly: '+0.05 cm³/cm³ vs seasonal mean', sevenDayRainfall: 48.0, thirtyDayRainfall: 224.0, ndviHealth: 'Peak Seasonal Biomass (Reproductive Flowering Stage)' },
        { date: 'Oct 15', isoDate: '2025-10-15', displayDate: 'Oct 15, 2025', ndvi: 0.58, evi: 0.41, stage: 'Maturity / Harvest', quality: 'GOOD', cloudCoverPct: 8, surfaceMoisture: '0.30 cm³/cm³ (Draining)', rootZoneMoisture: '0.34 cm³/cm³ (Optimal)', moistureAnomaly: '+0.03 cm³/cm³ vs seasonal mean', sevenDayRainfall: 14.2, thirtyDayRainfall: 118.4, ndviHealth: 'Senescing Grain-Maturity Canopy Prior to Harvest' },
        { date: 'Nov 01', isoDate: '2025-11-01', displayDate: 'Nov 01, 2025', ndvi: 0.32, evi: 0.21, stage: 'Land Prep (Potato)', quality: 'GOOD', cloudCoverPct: 4, surfaceMoisture: '0.26 cm³/cm³ (Tillage Ready)', rootZoneMoisture: '0.31 cm³/cm³ (Optimal)', moistureAnomaly: '+0.02 cm³/cm³ vs seasonal mean', sevenDayRainfall: 4.5, thirtyDayRainfall: 74.0, ndviHealth: 'Post-Harvest Stubble & Rabi Potato Ridging' },
        { date: 'Nov 14', isoDate: '2025-11-14', displayDate: 'Nov 14, 2025', ndvi: 0.68, evi: 0.49, stage: 'Early Rabi Emergence', quality: 'GOOD', cloudCoverPct: 3, surfaceMoisture: '0.28 cm³/cm³ (Sufficient)', rootZoneMoisture: '0.32 cm³/cm³ (Optimal)', moistureAnomaly: '+0.04 cm³/cm³ vs 5-yr seasonal mean', sevenDayRainfall: 2.4, thirtyDayRainfall: 58.2, ndviHealth: 'Vigorous Green Canopy (Post-Aman Harvest / Early Rabi Emergence)' }
      ]
    }
  },
  'farm-hooghly-02': {
    gpmRainfall: {
      source: 'Open satellite rainfall estimate',
      spatialResolution: '0.1° x 0.1° (~10 km)',
      sevenDayAccumulation: 3.1,
      thirtyDayAccumulation: 64.0,
      rainfallRateMmHr: 0.0,
      floodRiskIndex: 'Low (0.15 / 1.0)',
      lastPass: '2025-11-14T06:00:00Z',
      observationDate: '2025-11-14',
      status: 'DEMO DATA'
    },
    smapSoilMoisture: {
      source: 'Open satellite soil moisture estimate',
      spatialResolution: '9 km gridded',
      surfaceMoisture: '0.31 cm³/cm³ (Sufficient)',
      rootZoneMoisture: '0.34 cm³/cm³ (Optimal)',
      moistureAnomaly: '+0.02 vs seasonal mean',
      disclaimer: 'Satellite moisture data provides regional context at about 9 km resolution. It does not replace field moisture checks.',
      status: 'DEMO DATA'
    },
    vegetationNdvi: {
      source: 'Open vegetation & land imagery datasets',
      currentNdvi: 0.64,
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
      ]
    }
  },
  'farm-gosaba-03': {
    gpmRainfall: {
      source: 'Open satellite rainfall estimate',
      spatialResolution: '0.1° x 0.1° (~10 km)',
      sevenDayAccumulation: 12.8,
      thirtyDayAccumulation: 142.5,
      rainfallRateMmHr: 0.2,
      floodRiskIndex: 'Moderate (0.52 / 1.0)',
      lastPass: '2025-11-14T06:00:00Z',
      observationDate: '2025-11-14',
      status: 'DEMO DATA'
    },
    smapSoilMoisture: {
      source: 'Open satellite soil moisture estimate',
      spatialResolution: '9 km gridded',
      surfaceMoisture: '0.38 cm³/cm³ (Near Saturation)',
      rootZoneMoisture: '0.41 cm³/cm³ (Waterlogged Subsoil)',
      moistureAnomaly: '+0.09 vs seasonal mean',
      disclaimer: 'Coastal wetness indices are affected by high tidal channels. Satellite radar reflects surface water presence rather than field soil moisture alone.',
      status: 'DEMO DATA'
    },
    vegetationNdvi: {
      source: 'Open vegetation & land imagery datasets',
      currentNdvi: 0.54,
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
      ]
    }
  }
};
