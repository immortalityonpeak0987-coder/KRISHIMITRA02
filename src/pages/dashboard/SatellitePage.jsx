import React, { useState, useEffect, useMemo } from 'react';
import { useFarm } from '../../context/FarmContext';
import { satelliteService } from '../../services/satelliteService';
import { riskService } from '../../services/riskService';
import { MOCK_SATELLITE_DATA } from '../../data/mockSatellite';
import { MOCK_SOIL_DATA } from '../../data/mockSoil';
import DataSourceCard from '../../components/common/DataSourceCard';
import FarmMap from '../../components/map/FarmMap';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import {
  Droplets,
  Layers,
  Sprout,
  Info,
  Radio,
  Calendar,
  Compass,
  Leaf,
  LineChart as LineChartIcon
} from 'lucide-react';

const NDVI_COLOR_SCALE = [
  { val: '-0.23', color: '#C62828' },
  { val: '-0.11', color: '#B07525' },
  { val: '-0.03', color: '#DCC9A3' },
  { val: '0.05', color: '#DCC9A3' },
  { val: '0.18', color: '#A5D6A7' },
  { val: '0.34', color: '#A5D6A7' },
  { val: '0.52', color: '#2E7D32' },
  { val: '0.68', color: '#2E7D32' },
  { val: '0.78', color: '#1B5E20' },
  { val: '0.85', color: '#1B5E20' }
];

export default function SatellitePage() {
  const { activeFarm, farms, switchFarm, t } = useFarm();
  const [satData, setSatData] = useState(() => MOCK_SATELLITE_DATA[activeFarm?.id] || MOCK_SATELLITE_DATA['farm-bardhaman-01']);
  const [riskData, setRiskData] = useState(() => MOCK_SOIL_DATA[activeFarm?.id] || MOCK_SOIL_DATA['farm-bardhaman-01']);
  const [selectedPassIndex, setSelectedPassIndex] = useState(6);
  const [showDifferenceMode, setShowDifferenceMode] = useState(false);

  useEffect(() => {
    if (!activeFarm) return;
    let isMounted = true;

    const baselineSat = MOCK_SATELLITE_DATA[activeFarm.id] || MOCK_SATELLITE_DATA['farm-bardhaman-01'];
    setSatData(baselineSat);
    setRiskData(MOCK_SOIL_DATA[activeFarm.id] || MOCK_SOIL_DATA['farm-bardhaman-01']);

    satelliteService
      .getSatelliteObservations(activeFarm.id)
      .then((sRes) => {
        if (isMounted && sRes?.data) {
          setSatData(sRes.data);
        }
      })
      .catch((err) => console.error('Failed to load satellite data:', err));

    riskService
      .getRiskAssessment(activeFarm.id)
      .then((rRes) => {
        if (isMounted && rRes?.data) {
          setRiskData(rRes.data);
        }
      })
      .catch((err) => console.error('Failed to load risk data:', err));

    return () => {
      isMounted = false;
    };
  }, [activeFarm?.id]);

  const temporalCurve = satData?.vegetationNdvi?.temporalCurve || [
    { date: 'Jun 15', isoDate: '2025-06-15', displayDate: 'Jun 15, 2025', ndvi: 0.22, evi: 0.16, stage: 'Fallow / Seedling', quality: 'GOOD', cloudCoverPct: 18 },
    { date: 'Jul 15', isoDate: '2025-07-15', displayDate: 'Jul 15, 2025', ndvi: 0.44, evi: 0.32, stage: 'Tillering (Paddy)', quality: 'CLOUD_INTERPOLATED', cloudCoverPct: 68 },
    { date: 'Aug 15', isoDate: '2025-08-15', displayDate: 'Aug 15, 2025', ndvi: 0.76, evi: 0.58, stage: 'Peak Vegetative', quality: 'GOOD', cloudCoverPct: 24 },
    { date: 'Sep 15', isoDate: '2025-09-15', displayDate: 'Sep 15, 2025', ndvi: 0.82, evi: 0.64, stage: 'Heading / Flowering', quality: 'GOOD', cloudCoverPct: 14 },
    { date: 'Oct 15', isoDate: '2025-10-15', displayDate: 'Oct 15, 2025', ndvi: 0.58, evi: 0.41, stage: 'Maturity / Harvest', quality: 'GOOD', cloudCoverPct: 8 },
    { date: 'Nov 01', isoDate: '2025-11-01', displayDate: 'Nov 01, 2025', ndvi: 0.32, evi: 0.21, stage: 'Land Prep (Potato)', quality: 'GOOD', cloudCoverPct: 4 },
    { date: 'Nov 14', isoDate: '2025-11-14', displayDate: 'Nov 14, 2025', ndvi: 0.68, evi: 0.49, stage: 'Early Rabi Emergence', quality: 'GOOD', cloudCoverPct: 3 }
  ];

  const activePass = temporalCurve[selectedPassIndex] || temporalCurve[temporalCurve.length - 1];

  // Timezone-safe date label formatting (avoids new Date('YYYY-MM-DD') UTC offset shifts)
  const activeIsoDate = showDifferenceMode
    ? `${temporalCurve[0]?.isoDate || '2025-06-15'} → ${temporalCurve[temporalCurve.length - 1]?.isoDate || '2025-11-14'}`
    : (activePass?.isoDate || satData?.gpmRainfall?.observationDate || '2025-11-14');

  const activeDisplayDate = showDifferenceMode
    ? 'Jun 15 – Nov 14, 2025 (Δ Seasonal Change)'
    : (activePass?.displayDate || `${activePass?.date || 'Nov 14'}, 2025`);

  const seasonalDeltaNdvi = useMemo(() => {
    const first = Number(temporalCurve[0]?.ndvi ?? 0.22);
    const last = Number(temporalCurve[temporalCurve.length - 1]?.ndvi ?? 0.68);
    return +(last - first).toFixed(2);
  }, [temporalCurve]);

  const histogramData = useMemo(() => {
    const centerVal = showDifferenceMode ? Math.max(0.14, Math.abs(seasonalDeltaNdvi)) : Number(activePass?.ndvi || 0.68);
    return [
      { bin: '-0.19', pct: 2, color: '#D97706' },
      { bin: '-0.07', pct: 4, color: '#EAB308' },
      { bin: '0.05', pct: Math.max(4, Math.round((1 - centerVal) * 18)), color: '#A3E635' },
      { bin: '0.21', pct: Math.max(8, Math.round((1 - centerVal) * 28)), color: '#4ADE80' },
      { bin: '0.38', pct: Math.round(centerVal * 32), color: '#22C55E' },
      { bin: '0.52', pct: Math.round(centerVal * 46), color: '#10B981' },
      { bin: '0.68', pct: Math.round(centerVal * 54), color: '#06B6D4' },
      { bin: '0.78', pct: Math.round(centerVal * 26), color: '#3B82F6' },
      { bin: '0.85', pct: Math.round(centerVal * 12), color: '#6366F1' }
    ];
  }, [activePass, showDifferenceMode, seasonalDeltaNdvi]);

  const mapStats = useMemo(() => {
    const mean = showDifferenceMode
      ? seasonalDeltaNdvi
      : Number(activePass?.ndvi || satData?.vegetationNdvi?.currentNdvi || 0.68);
    const min = Math.max(0.08, +(mean - 0.22).toFixed(2));
    const max = Math.min(0.92, +(mean + 0.14).toFixed(2));
    const affectedPct = mean < 0.35 ? 24 : mean < 0.5 ? 14 : mean < 0.65 ? 7 : 2;
    return {
      min,
      mean: mean.toFixed(2),
      max,
      evi: activePass?.evi !== undefined ? Number(activePass.evi).toFixed(2) : (+(mean * 0.73).toFixed(2)),
      affectedPct
    };
  }, [activePass, satData, showDifferenceMode, seasonalDeltaNdvi]);

  if (!activeFarm || !satData) {
    return (
      <div className="card" style={{ padding: '2.5rem', textAlign: 'center', color: 'var(--color-text)' }}>
        {t('Loading crop health map...', 'ফলের স্বাস্থ্য মানচিত্র লোড করা হচ্ছে...')}
      </div>
    );
  }

  const { gpmRainfall, smapSoilMoisture, vegetationNdvi } = satData;

  const activeSurfaceMoisture = activePass?.surfaceMoisture ?? smapSoilMoisture?.surfaceMoisture ?? '--';
  const activeRootZoneMoisture = activePass?.rootZoneMoisture ?? smapSoilMoisture?.rootZoneMoisture ?? '--';
  const activeSevenDayRain = activePass?.sevenDayRainfall ?? gpmRainfall?.sevenDayAccumulation ?? '--';
  const activeThirtyDayRain = activePass?.thirtyDayRainfall ?? gpmRainfall?.thirtyDayAccumulation ?? '--';
  const activeNdviHealth = showDifferenceMode
    ? `Seasonal Net Canopy Gain (${seasonalDeltaNdvi >= 0 ? '+' : ''}${seasonalDeltaNdvi} NDVI from Jun to Nov)`
    : (activePass?.ndviHealth || vegetationNdvi?.ndviHealth || 'Healthy Canopy');
  const activeMoistureAnomaly = activePass?.moistureAnomaly || smapSoilMoisture?.moistureAnomaly || 'Normal';
  const activeQualityFlag = activePass?.quality || vegetationNdvi?.qualityFlag || 'GOOD';

  const selectedStepForMap = showDifferenceMode
    ? {
        ...activePass,
        date: 'Δ Seasonal Change',
        isoDate: activeIsoDate,
        displayDate: activeDisplayDate,
        ndvi: seasonalDeltaNdvi,
        stage: 'Seasonal Change (Jun → Nov)',
        surfaceMoisture: activeSurfaceMoisture,
        rootZoneMoisture: activeRootZoneMoisture,
        sevenDayRainfall: activeSevenDayRain,
        thirtyDayRainfall: activeThirtyDayRain,
        ndviHealth: activeNdviHealth,
        quality: activeQualityFlag,
        isDifferenceMode: true
      }
    : {
        ...activePass,
        isoDate: activeIsoDate,
        displayDate: activeDisplayDate,
        surfaceMoisture: activeSurfaceMoisture,
        rootZoneMoisture: activeRootZoneMoisture,
        sevenDayRainfall: activeSevenDayRain,
        thirtyDayRainfall: activeThirtyDayRain,
        ndviHealth: activeNdviHealth,
        quality: activeQualityFlag
      };

  return (
    <div>
      {/* Header */}
      <div
        className="flex items-center justify-between"
        style={{ marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.75rem' }}
      >
        <div>
          <h1 style={{ fontSize: '1.85rem', color: 'var(--color-text)', marginBottom: '0.2rem' }}>
            {t('Crop Health Map', 'ফলের স্বাস্থ্য মানচিত্র')}
          </h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', margin: 0 }}>
            {t('Satellite-based crop greenness, soil moisture, and rainfall context for ', 'উপগ্রভ-ভিত্তিক ফলের সবুজতা, মাটির আর্দ্রতা ও বৃষ্টিপাতের প্রেক্ষাপট — ')}
            <strong style={{ color: 'var(--color-primary)' }}>{activeFarm.name}</strong>
            {' • '}
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem' }}>
              {t('Selected Pass:', 'নির্বাচিত পাস:')} <strong data-testid="active-observation-iso-date">{activeIsoDate}</strong>
            </span>
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="badge badge-success">OPEN DATA</span>
          <span className="badge badge-success">REGIONAL GRID</span>
        </div>
      </div>

      {/* Full-Width Interactive GIS Map */}
      <div
        className="card"
        style={{
          padding: '1rem',
          marginBottom: '1.5rem',
          border: '1px solid var(--color-border)'
        }}
      >
        {/* Observation date selector */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.65rem',
            marginBottom: activeQualityFlag === 'CLOUD_INTERPOLATED' ? '0.55rem' : '0.85rem',
            padding: '0.6rem 0.85rem',
            background: 'var(--color-secondary)',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--color-border)'
          }}
        >
          <div className="flex items-center gap-2" style={{ flexWrap: 'wrap' }}>
            <Calendar size={16} style={{ color: 'var(--color-primary)' }} />
            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-text)' }}>
              {t('Observation Date (Historical Pass Metric & Overlay Scrub):', 'পর্যবেক্ষণের তারিখ (ঐতিহাসিক পাস ও ওভারলে):', 'अवलोकन तिथि (ऐतिहासिक पास मेट्रिक और ओवरले):')}
            </span>
            <span style={{ fontSize: '0.72rem', color: 'var(--color-text-muted)' }}>
              {t('(Basemap tiles show static reference imagery)', '(বেসম্যাপ স্থির রেফারেন্স চিত্র দেখায়)', '(बेसमैप स्थिर संदर्भ इमेजरी दिखाता है)')}
            </span>
          </div>

          <div className="flex items-center gap-2" style={{ flexWrap: 'wrap' }}>
            {temporalCurve.map((pass, idx) => {
              const isSelected = !showDifferenceMode && selectedPassIndex === idx;
              return (
                <button
                  key={pass.isoDate || pass.date}
                  type="button"
                  data-testid={`obs-date-btn-${pass.isoDate || pass.date}`}
                  title={`${pass.isoDate || pass.date} — ${pass.stage} (${pass.quality || 'GOOD'})`}
                  onClick={() => {
                    setShowDifferenceMode(false);
                    setSelectedPassIndex(idx);
                  }}
                  style={{
                    padding: '0.35rem 0.7rem',
                    borderRadius: '6px',
                    fontSize: '0.75rem',
                    fontFamily: 'var(--font-mono)',
                    fontWeight: 700,
                    cursor: 'pointer',
                    background: isSelected ? 'var(--color-primary)' : 'transparent',
                    border: isSelected ? '1px solid var(--color-primary)' : '1px solid var(--color-border)',
                    color: isSelected ? '#FFFFFF' : 'var(--color-text-muted)'
                  }}
                >
                  {pass.date} ({pass.ndvi})
                </button>
              );
            })}

            <button
              type="button"
              data-testid="obs-date-btn-seasonal-delta"
              onClick={() => setShowDifferenceMode(true)}
              style={{
                padding: '0.35rem 0.75rem',
                borderRadius: '6px',
                fontSize: '0.75rem',
                fontFamily: 'var(--font-mono)',
                fontWeight: 700,
                cursor: 'pointer',
                background: showDifferenceMode ? 'var(--color-success-bg)' : 'transparent',
                border: showDifferenceMode ? '1px solid var(--color-primary)' : '1px solid var(--color-border)',
                color: showDifferenceMode ? 'var(--color-primary)' : 'var(--color-text-muted)'
              }}
            >
              Δ {t('Seasonal Change', 'মৌসুমীয় পরিবর্তন')}
            </button>
          </div>
        </div>

        {/* Cloud-Cover / Monsoon Optical Interpolation Notice when applicable */}
        {!showDifferenceMode && activeQualityFlag === 'CLOUD_INTERPOLATED' && (
          <div
            data-testid="cloud-interpolated-notice"
            style={{
              marginBottom: '0.85rem',
              padding: '0.55rem 0.85rem',
              background: 'var(--color-warning-bg)',
              border: '1px solid rgba(176, 117, 37, 0.35)',
              borderRadius: 'var(--radius-sm)',
              fontSize: '0.76rem',
              color: 'var(--color-text)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '0.5rem'
            }}
          >
            <span>
              <strong style={{ color: '#B07525' }}>
                {t('Monsoon Cloud-Cover Notice:', 'বর্ষার মেঘের সতর্কতা:')}
              </strong>{' '}
              {t(
                `Optical cloud cover on ${activeIsoDate} was ${activePass?.cloudCoverPct ?? 68}%. Crop greenness (NDVI ${activePass?.ndvi}) uses 16-day cloud-cleared temporal composite; L-band SMAP soil moisture and GPM radar rainfall remain unaffected.`,
                `${activeIsoDate} তারিখে মেঘের আবরণ ছিল ${activePass?.cloudCoverPct ?? 68}%। সবুজতা (NDVI ${activePass?.ndvi}) ১৬-দিনের কম্পোজিট থেকে নেওয়া হয়েছে।`
              )}
            </span>
            <span className="badge badge-warning">CLOUD_INTERPOLATED</span>
          </div>
        )}

        {/* Full-Width Interactive GIS Map */}
        <FarmMap
          farms={farms}
          activeFarm={activeFarm}
          onSelectFarm={switchFarm}
          satelliteData={satData}
          riskData={riskData}
          selectedTemporalStep={selectedStepForMap}
          height={510}
        />

        {/* NDVI Color Scale */}
        <div
          style={{
            marginTop: '0.75rem',
            background: 'var(--color-surface)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-md)',
            padding: '0.55rem 0.9rem',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.35rem'
          }}
        >
          <div style={{ fontSize: '0.74rem', fontWeight: 600, color: 'var(--color-text)' }}>
            {t('Crop Greenness Scale — Selected Date:', 'ফলের সবুজতা স্কেল — নির্বাচিত তারিখ:')}{' '}
            <span style={{ color: 'var(--color-primary)', fontFamily: 'var(--font-mono)' }}>
              {showDifferenceMode
                ? `${activeDisplayDate} (${seasonalDeltaNdvi >= 0 ? '+' : ''}${seasonalDeltaNdvi} NDVI)`
                : `${activeDisplayDate} (${activeIsoDate} • ${activePass?.stage})`}
            </span>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(10, 1fr)',
              gap: '0.35rem',
              width: '100%'
            }}
          >
            {NDVI_COLOR_SCALE.map((item) => (
              <div key={item.val} style={{ textAlign: 'center' }}>
                <div
                  style={{
                    height: '8px',
                    borderRadius: '999px',
                    background: item.color,
                    marginBottom: '2px'
                  }}
                />
                <span
                  style={{
                    fontSize: '0.63rem',
                    fontFamily: 'var(--font-mono)',
                    color: 'var(--color-text-muted)'
                  }}
                >
                  {item.val}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-3 gap-6" style={{ marginTop: '0.9rem' }}>
          {/* Card 1: NDVI Pixel Distribution */}
          <div
            className="card"
            style={{ padding: '0.85rem' }}
          >
            <div className="flex items-center justify-between" style={{ marginBottom: '0.25rem' }}>
              <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--color-text)' }}>
                {t('Crop Pixel Distribution (%)', 'ফলের পিক্সেল বিন্যাস (%)')}
              </span>
              <span
                style={{
                  fontSize: '0.68rem',
                  fontFamily: 'var(--font-mono)',
                  color: 'var(--color-primary)'
                }}
              >
                {showDifferenceMode ? 'Δ Seasonal Change' : activePass?.stage}
              </span>
            </div>
            <div style={{ fontSize: '0.73rem', color: 'var(--color-text-muted)', marginBottom: '0.45rem' }}>
              {t('Est. Stress / Affected Area:', 'অনুমানিক চাপ / প্রভাবিত এলাকা:')}{' '}
              <strong style={{ color: 'var(--color-primary)' }}>{mapStats.affectedPct}%</strong>
            </div>
            <div style={{ height: '125px', width: '100%' }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={histogramData} margin={{ top: 4, right: 4, left: -26, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(120,132,123,0.12)" />
                  <XAxis dataKey="bin" stroke="rgba(120,132,123,0.5)" fontSize={10} />
                  <YAxis stroke="rgba(120,132,123,0.5)" fontSize={10} />
                  <Tooltip
                    contentStyle={{
                      background: 'var(--color-surface)',
                      borderRadius: '8px',
                      border: '1px solid var(--color-border)',
                      color: 'var(--color-text)',
                      fontSize: '11px'
                    }}
                    formatter={(val) => [`${val}% of plot pixels`, 'Coverage']}
                  />
                  <Bar dataKey="pct" radius={[3, 3, 0, 0]}>
                    {histogramData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Card 2: Map Statistics */}
          <div
            className="card"
            style={{
              padding: '0.85rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}
          >
            <div>
              <div
                className="flex items-center justify-between"
                style={{
                  marginBottom: '0.5rem',
                  paddingBottom: '0.35rem',
                  borderBottom: '1px solid var(--color-border)',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  color: 'var(--color-text)'
                }}
              >
                <span className="flex items-center gap-1">
                  <Compass size={14} style={{ color: 'var(--color-primary)' }} />
                  <span>{t('Map Statistics', 'মানচিত্র পরিসংখ্যান')}</span>
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-primary)' }}>
                  {activeIsoDate}
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.78rem' }}>
                <div
                  className="flex items-center justify-between"
                  style={{ borderBottom: '1px solid var(--color-border)', paddingBottom: '0.3rem' }}
                >
                  <span style={{ color: 'var(--color-text-muted)' }}>{t('Min. Greenness (NDVI)', 'সর্বনিম্ন সবুজতা')}</span>
                  <strong style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-text)' }}>{mapStats.min}</strong>
                </div>
                <div
                  className="flex items-center justify-between"
                  style={{ borderBottom: '1px solid var(--color-border)', paddingBottom: '0.3rem' }}
                >
                  <span style={{ color: 'var(--color-text-muted)' }}>{t('Mean Greenness (NDVI)', 'গড় সবুজতা')}</span>
                  <strong style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-text)' }}>{mapStats.mean}</strong>
                </div>
                <div
                  className="flex items-center justify-between"
                  style={{ borderBottom: '1px solid var(--color-border)', paddingBottom: '0.3rem' }}
                >
                  <span style={{ color: 'var(--color-text-muted)' }}>{t('Max. Greenness (NDVI)', 'সর্বোচ্চ সবুজতা')}</span>
                  <strong style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-text)' }}>{mapStats.max}</strong>
                </div>
                <div
                  className="flex items-center justify-between"
                  style={{ paddingTop: '0.2rem' }}
                >
                  <span style={{ color: 'var(--color-text-muted)' }}>{t('Enhanced Veg. Index (EVI)', 'উন্নত উদ্ভিদ সূচক (EVI)')}</span>
                  <strong style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-primary)' }}>{mapStats.evi}</strong>
                </div>
              </div>
            </div>
            <div
              style={{
                marginTop: 'auto',
                paddingTop: '0.6rem',
                borderTop: '1px solid var(--color-border)',
                fontSize: '0.72rem',
                color: 'var(--color-text-muted)'
              }}
            >
              {t('Regional satellite pixel context — not plot-level measurement.', 'অঞ্চলীয় উপগ্রহ পিক্সেল প্রেক্ষাপট — প্লট-স্তরের পরিমাপ নয়।')}
            </div>
          </div>

          {/* Card 3: Weather & Moisture Context */}
          <div className="card" style={{ padding: '0.85rem' }}>
            <div className="flex items-center justify-between" style={{ marginBottom: '0.5rem' }}>
              <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--color-text)' }}>
                {t('Weather & Moisture Context', 'আবহাওয়া ও আর্দ্রতা প্রেক্ষাপট')}
              </span>
              <Leaf size={16} style={{ color: 'var(--color-primary)' }} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.55rem', marginBottom: '0.6rem' }}>
              <div
                style={{
                  padding: '0.55rem 0.65rem',
                  background: 'var(--color-surface)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--color-border)'
                }}
              >
                <div style={{ fontSize: '0.68rem', color: 'var(--color-text-muted)' }}>
                  {t('Surface Moisture (0-5cm)', 'পৃষ্ঠের আর্দ্রতা (০-৫ সেমি)')}
                </div>
                <div
                  style={{
                    fontSize: '0.92rem',
                    fontWeight: 800,
                    color: 'var(--color-primary)',
                    fontVariantNumeric: 'tabular-nums'
                  }}
                >
                  {typeof activeSurfaceMoisture === 'number'
                    ? `${activeSurfaceMoisture} m³/m³`
                    : activeSurfaceMoisture}
                </div>
              </div>

              <div
                style={{
                  padding: '0.55rem 0.65rem',
                  background: 'var(--color-surface)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--color-border)'
                }}
              >
                <div style={{ fontSize: '0.68rem', color: 'var(--color-text-muted)' }}>
                  {t('Root-Zone Moisture (0-100cm)', 'মূল-অঞ্চলের আর্দ্রতা (০-১০০ সেমি)')}
                </div>
                <div
                  style={{
                    fontSize: '0.92rem',
                    fontWeight: 800,
                    color: 'var(--color-primary)',
                    fontVariantNumeric: 'tabular-nums'
                  }}
                >
                  {typeof activeRootZoneMoisture === 'number'
                    ? `${activeRootZoneMoisture} m³/m³`
                    : activeRootZoneMoisture}
                </div>
              </div>

              <div
                style={{
                  padding: '0.55rem 0.65rem',
                  background: 'var(--color-surface)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--color-border)'
                }}
              >
                <div style={{ fontSize: '0.68rem', color: 'var(--color-text-muted)' }}>
                  {t('Rainfall (7d / 30d)', 'বৃষ্টিপাত (৭ দিন / ৩০ দিন)')}
                </div>
                <div
                  style={{
                    fontSize: '0.95rem',
                    fontWeight: 800,
                    color: 'var(--color-primary)',
                    fontVariantNumeric: 'tabular-nums'
                  }}
                >
                  {activeSevenDayRain} / {activeThirtyDayRain} mm
                </div>
              </div>

              <div
                style={{
                  padding: '0.55rem 0.65rem',
                  background: 'var(--color-surface)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--color-border)'
                }}
              >
                <div style={{ fontSize: '0.68rem', color: 'var(--color-text-muted)' }}>
                  {t('Vegetation Health Verdict', 'উদ্ভিদের স্বাস্থ্য মূল্যায়ন')}
                </div>
                <div
                  style={{
                    fontSize: '0.8rem',
                    fontWeight: 800,
                    color: 'var(--color-text)'
                  }}
                >
                  {t(activeNdviHealth, activeNdviHealth)}
                </div>
              </div>
            </div>

            <div style={{ fontSize: '0.72rem', color: 'var(--color-text-muted)' }}>
              {t('Moisture Anomaly:', 'আর্দ্রতার বিচ্যুতি:')}{' '}
              <strong style={{ color: 'var(--color-text)' }}>
                {t(activeMoistureAnomaly, activeMoistureAnomaly)}
              </strong>
              {' • '}
              {t('Quality:', 'গুণমান:')}{' '}
              <strong style={{ color: activeQualityFlag === 'CLOUD_INTERPOLATED' ? '#B07525' : 'var(--color-text)' }}>
                {t(activeQualityFlag, activeQualityFlag)}
              </strong>
            </div>
          </div>
        </div>

        {/* NDVI Temporal Curve */}
        <div
          className="card"
          style={{
            marginTop: '1.5rem',
            padding: '1rem'
          }}
        >
          <div className="card-header">
            <h3 className="card-title">
              <LineChartIcon size={18} style={{ color: 'var(--color-primary)' }} />
              <span>{t('Crop Greenness Over Time', 'সময়ের সাথে ফলের সবুজতা')}</span>
            </h3>
          </div>

          <div style={{ height: '260px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={temporalCurve} margin={{ top: 20, right: 20, left: 20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(120,132,123,0.12)" />
                <XAxis dataKey="date" stroke="rgba(120,132,123,0.5)" fontSize={12} />
                <YAxis stroke="rgba(120,132,123,0.5)" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    background: 'var(--color-surface)',
                    borderRadius: '8px',
                    border: '1px solid var(--color-border)',
                    color: 'var(--color-text)',
                    fontSize: '12px'
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="ndvi"
                  name={t('Crop greenness', 'ফসলের সবুজতা')}
                  stroke="var(--color-primary)"
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: 'var(--color-primary)', stroke: '#FFFFFF', strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <DataSourceCard
          sourceName={satData?.metadata?.source || 'NASA GPM IMERG + NASA SMAP L4 + MODIS/HLS NDVI'}
          product="Regional Gridded Crop Greenness, Surface & Root-Zone Soil Moisture, and Precipitation"
          resolution={satData?.metadata?.spatialResolution || 'Regional Grid (30m–9km)'}
          observationDate={activeIsoDate}
          coverage={activeFarm.district}
          dataState={satData?.metadata?.dataState || 'REGIONAL SATELLITE GRID'}
          caveat={satData?.metadata?.limitationNote || 'Satellite greenness shows plant vigor, not specific pest or nutrient names. Cloud cover may block optical views during monsoon months.'}
        />
      </div>
    </div>
  );
}
