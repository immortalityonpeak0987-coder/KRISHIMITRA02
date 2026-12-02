import React, { useState, useEffect } from 'react';
import { useFarm } from '../../context/FarmContext';
import { cropService } from '../../services/cropService';
import DataSourceCard from '../../components/common/DataSourceCard';
import {
  Repeat,
  Sliders,
  Calendar,
  CheckCircle2,
  Sun
} from 'lucide-react';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export default function CropPlannerPage() {
  const { activeFarm, updateActiveFarmRotation, t } = useFarm();
  const [recommendations, setRecommendations] = useState([]);
  const [currentRotation, setCurrentRotation] = useState([]);
  const [appliedPlanId, setAppliedPlanId] = useState(null);

  // Simulator inputs stored as strings so the user can clear them completely without forcing 0
  const [delayDaysInput, setDelayDaysInput] = useState('');
  const [tempOffsetInput, setTempOffsetInput] = useState('');
  const [rainOffsetInput, setRainOffsetInput] = useState('');
  const [irrigationInput, setIrrigationInput] = useState('');
  const [fertilizerScenario, setFertilizerScenario] = useState('balanced');
  const [soilCondition, setSoilCondition] = useState('baseline');
  const [simulationResult, setSimulationResult] = useState(null);
  const [simError, setSimError] = useState('');
  const [showSimulation, setShowSimulation] = useState(true);

  useEffect(() => {
    if (!activeFarm) return;

    const initialRot = MONTHS.map((m, idx) => {
      if (Array.isArray(activeFarm.currentRotation) && activeFarm.currentRotation[idx]) {
        return { ...activeFarm.currentRotation[idx], month: m };
      }
      const cropFromMap = activeFarm.monthlyRotation?.[m] || 'Fallow';
      return {
        month: m,
        crop: cropFromMap,
        stage: cropFromMap === 'Fallow' ? 'Resting' : 'Active Stand'
      };
    });
    setCurrentRotation(initialRot);

    async function fetchRecs() {
      const res = await cropService.getRotationRecommendations(activeFarm.id, initialRot);
      setRecommendations(res.data || []);
    }
    fetchRecs();
  }, [activeFarm]);

  const runSimulation = async (overrideParams = null) => {
    if (!activeFarm) return;
    const rawDelay = overrideParams?.delayDaysInput !== undefined ? overrideParams.delayDaysInput : delayDaysInput;
    const rawTemp = overrideParams?.tempOffsetInput !== undefined ? overrideParams.tempOffsetInput : tempOffsetInput;
    const rawRain = overrideParams?.rainOffsetInput !== undefined ? overrideParams.rainOffsetInput : rainOffsetInput;
    const rawIrrig = overrideParams?.irrigationInput !== undefined ? overrideParams.irrigationInput : irrigationInput;
    const fert = overrideParams?.fertilizerScenario ?? fertilizerScenario;
    const soilCond = overrideParams?.soilCondition ?? soilCondition;

    const delay = String(rawDelay).trim() === '' ? 0 : Number(rawDelay);
    const temp = String(rawTemp).trim() === '' ? 0 : parseFloat(rawTemp);
    const rain = String(rawRain).trim() === '' ? 0 : Number(rawRain);
    const irrig = String(rawIrrig).trim() === '' ? 0 : Number(rawIrrig);

    if (
      Number.isNaN(delay) ||
      Number.isNaN(temp) ||
      Number.isNaN(rain) ||
      Number.isNaN(irrig)
    ) {
      setSimError('Please enter valid numeric values for the simulation inputs.');
      setSimulationResult(null);
      return;
    }

    if (delay < 0 || delay > 60) {
      setSimError('Sowing delay must be between 0 and 60 days.');
      setSimulationResult(null);
      return;
    }
    if (temp < -5 || temp > 8) {
      setSimError('Temperature offset must be between -5.0°C and +8.0°C.');
      setSimulationResult(null);
      return;
    }
    if (rain < -80 || rain > 150) {
      setSimError('Rainfall offset must be between -80% and +150%.');
      setSimulationResult(null);
      return;
    }
    if (irrig < -50 || irrig > 100) {
      setSimError('Irrigation adjustment must be between -50% and +100%.');
      setSimulationResult(null);
      return;
    }

    setSimError('');

    try {
      const res = await cropService.simulateClimateScenario({
        farmId: activeFarm.id,
        sowingDelayDays: delay,
        tempOffsetCelsius: temp,
        rainfallOffsetPercent: rain,
        irrigationChangePercent: irrig,
        fertilizerScenario: fert,
        soilCondition: soilCond,
        targetCrop: activeFarm.currentCrop || activeFarm.mainCrop || 'Potato'
      });
      setSimulationResult(res);
    } catch (err) {
      setSimError(err.message || 'Could not run weather simulation.');
    }
  };

  const handleRotationChange = async (monthIndex, newCrop) => {
    const normalized = MONTHS.map((m, idx) => {
      const existing = currentRotation[idx];
      return existing ? { ...existing } : { month: m, crop: 'Fallow', stage: 'Resting' };
    });
    normalized[monthIndex] = {
      ...normalized[monthIndex],
      month: MONTHS[monthIndex],
      crop: newCrop,
      stage: newCrop === 'Fallow' ? 'Resting' : 'Scheduled'
    };
    setCurrentRotation(normalized);
    if (updateActiveFarmRotation) {
      updateActiveFarmRotation(normalized);
    }
    const res = await cropService.getRotationRecommendations(activeFarm.id, normalized);
    setRecommendations(res.data || []);
  };

  const handleApplyPlanToCalendar = (plan) => {
    const seqText = plan.sequence || '';
    const isCoastalPlan = seqText.includes('Khesari') || seqText.includes('Luna');
    const isMustardPlan = seqText.includes('Mustard');
    const isLentilPlan = seqText.includes('Lentil');
    const isSesamePlan = seqText.includes('Sesame');

    const newRot = MONTHS.map((m) => {
      if (['Jul', 'Aug', 'Sep', 'Oct'].includes(m)) {
        return { month: m, crop: 'Aman Paddy', stage: 'Kharif Stand' };
      }
      if (['Nov', 'Dec', 'Jan', 'Feb'].includes(m)) {
        const rabiCrop = isCoastalPlan
          ? 'Khesari'
          : isLentilPlan
          ? 'Lentil'
          : isMustardPlan
          ? 'Mustard'
          : 'Potato';
        return { month: m, crop: rabiCrop, stage: 'Rabi Window' };
      }
      if (['Mar', 'Apr', 'May'].includes(m)) {
        const summerCrop = isSesamePlan ? 'Sesame' : 'Moong';
        return { month: m, crop: summerCrop, stage: 'Summer N-Fixation' };
      }
      return { month: m, crop: 'Fallow', stage: 'Pre-Monsoon Rest' };
    });

    setCurrentRotation(newRot);
    if (updateActiveFarmRotation) {
      updateActiveFarmRotation(newRot);
    }
    setAppliedPlanId(plan.id);
    setTimeout(() => setAppliedPlanId(null), 4000);
  };

  if (!activeFarm) {
    return (
      <div className="card" style={{ padding: '2.5rem', textAlign: 'center', color: 'var(--color-text)' }}>
        {t('Loading crop rotation planner...', 'ফসল পরিকল্পক লোড করা হচ্ছে...', 'फसल रोटेशन प्लानर लोड हो रहा है...')}
      </div>
    );
  }

  const cropColors = {
    Paddy: { bg: 'rgba(46, 125, 50, 0.12)', border: 'var(--color-primary)', color: 'var(--color-primary)' },
    Potato: { bg: 'rgba(176, 117, 37, 0.12)', border: '#B07525', color: '#B07525' },
    Mustard: { bg: 'rgba(220, 201, 163, 0.12)', border: '#DCC9A3', color: '#B07525' },
    Sesame: { bg: 'rgba(220, 201, 163, 0.12)', border: '#DCC9A3', color: '#B07525' },
    Moong: { bg: 'rgba(46, 125, 50, 0.12)', border: 'var(--color-primary)', color: 'var(--color-primary)' },
    Lentil: { bg: 'rgba(46, 125, 50, 0.12)', border: 'var(--color-primary)', color: 'var(--color-primary)' },
    Khesari: { bg: 'rgba(46, 125, 50, 0.12)', border: 'var(--color-primary)', color: 'var(--color-primary)' },
    Jute: { bg: 'rgba(46, 125, 50, 0.12)', border: 'var(--color-primary)', color: 'var(--color-primary)' },
    Fallow: { bg: 'transparent', border: 'var(--color-border)', color: 'var(--color-text-muted)' }
  };

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: '1.35rem' }}>
        <h1 style={{ fontSize: '1.85rem', color: 'var(--color-text)', marginBottom: '0.25rem' }}>
          {t('Crop Planner & 12-Month Calendar', 'ফসল পরিকল্পনা ও ১২ মাসের ক্যালেন্ডার', 'फसल योजना और 12-महीने का कैलेंडर')}
        </h1>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', margin: 0 }}>
          {t(
            'Plan your 12-month cropping calendar with weather and soil context for ',
            'আবহাওয়া ও মাটির প্রেক্ষাপটে আপনার ১২ মাসের ফসল ক্যালেন্ডার পরিকল্পনা করুন — ',
            'मौसम और मिट्टी के अनुसार अपना 12-महीने का फसल कैलेंडर बनाएं — '
          )}
          <strong style={{ color: 'var(--color-primary)' }}>{activeFarm.name}</strong>.
        </p>
      </div>

      {/* 1. 12-Month Calendar */}
      <div className="card" style={{ marginBottom: '1.75rem' }}>
        <div className="card-header">
          <h3 className="card-title">
            <Calendar size={20} style={{ color: 'var(--color-primary)' }} />
            <span>{t('12-Month Cropping Calendar', '১২ মাসের ফসল ক্যালেন্ডার', '12-महीने का फसल कैलेंडर')}</span>
          </h3>
          <span style={{ fontSize: '0.76rem', fontFamily: 'var(--font-mono)', color: 'var(--color-primary)' }}>
            {t('Click any month to adjust crop', 'যেকোনো মাসে ক্লিক করে ফসল পরিবর্তন করুন', 'फसल बदलने के लिए किसी भी महीने पर क्लिक करें')}
          </span>
        </div>

        <p style={{ fontSize: '0.84rem', color: 'var(--color-text-muted)', marginBottom: '1.15rem' }}>
          {t(
            'Select the standing crop for each month (Jan–Dec). Changes update your farm profile immediately.',
            'প্রতি মাসের জন্য (জান–ডিসেম্বর) দাঁড়ানো ফসল বেছে নিন। পরিবর্তনগুলি তাত্ক্ষণিকভাবে আপনার খামার প্রোফাইল আপডেট করে।',
            'प्रत्येक महीने (जनवरी–दिसंबर) के लिए खड़ी फसल चुनें। बदलाव तुरंत आपकी खेत प्रोफ़ाइल में अपडेट हो जाते हैं।'
          )}
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(135px, 1fr))',
            gap: '0.6rem',
            paddingBottom: '0.5rem'
          }}
        >
          {MONTHS.map((m, idx) => {
            const currentItem = currentRotation[idx] || { month: m, crop: 'Fallow' };
            const cropName = currentItem.crop || 'Fallow';
            const styleKey = Object.keys(cropColors).find((k) => cropName.includes(k)) || 'Fallow';
            const c = cropColors[styleKey];

            return (
              <div
                key={m}
                style={{
                  background: c.bg,
                  border: `1.5px solid ${c.border}`,
                  borderRadius: 'var(--radius-md)',
                  padding: '0.6rem 0.45rem',
                  textAlign: 'center'
                }}
              >
                <div
                  style={{
                    fontSize: '0.76rem',
                    fontFamily: 'var(--font-mono)',
                    fontWeight: 700,
                    color: c.color,
                    marginBottom: '0.35rem'
                  }}
                >
                  {m}
                </div>
                <select
                  aria-label={`Select crop for ${m}`}
                  value={cropName}
                  onChange={(e) => handleRotationChange(idx, e.target.value)}
                  style={{
                    width: '100%',
                    fontSize: '0.73rem',
                    padding: '0.28rem 0.2rem',
                    borderRadius: '6px',
                    border: '1px solid var(--color-border)',
                    background: 'var(--color-surface)',
                    fontWeight: 600,
                    color: 'var(--color-text)',
                    cursor: 'pointer'
                  }}
                >
                  <option value="Aman Paddy">Aman Paddy</option>
                  <option value="Boro Paddy">Boro Paddy</option>
                  <option value="Potato">Potato</option>
                  <option value="Mustard">Mustard</option>
                  <option value="Moong">Moong</option>
                  <option value="Sesame">Sesame</option>
                  <option value="Jute">Jute</option>
                  <option value="Khesari">Khesari</option>
                  <option value="Lentil">Lentil</option>
                  <option value="Fallow">Fallow / Rest</option>
                </select>
                <div
                  style={{
                    fontSize: '0.66rem',
                    color: 'var(--color-text-muted)',
                    marginTop: '0.35rem',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis'
                  }}
                >
                  {currentItem.stage || 'Standing'}
                </div>
              </div>
            );
          })}
        </div>

        <div
          className="flex items-center gap-4"
          style={{
            marginTop: '0.9rem',
            paddingTop: '0.75rem',
            borderTop: '1px solid var(--color-border)',
            fontSize: '0.75rem',
            color: 'var(--color-text-muted)',
            flexWrap: 'wrap'
          }}
        >
          <span className="flex items-center gap-1">
            <span style={{ width: 10, height: 10, background: 'var(--color-primary)', borderRadius: 2 }} /> {t('Cereals', 'ধান', 'अनाज')}
          </span>
          <span className="flex items-center gap-1">
            <span style={{ width: 10, height: 10, background: '#B07525', borderRadius: 2 }} /> {t('Tubers', 'কন্দ', 'कंद')}
          </span>
          <span className="flex items-center gap-1">
            <span style={{ width: 10, height: 10, background: '#DCC9A3', borderRadius: 2 }} /> {t('Oilseeds', 'তিলহান', 'तिलहन')}
          </span>
          <span className="flex items-center gap-1">
            <span style={{ width: 10, height: 10, background: 'var(--color-primary)', borderRadius: 2 }} /> {t('Legumes', 'ডাল', 'दालें')}
          </span>
        </div>
      </div>

      {/* 2. Recommended Crop Rotation Plans */}
      <div style={{ marginBottom: '2rem' }}>
        <div
          className="flex items-center justify-between"
          style={{ marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}
        >
          <div>
            <h2 style={{ fontSize: '1.4rem', color: 'var(--color-text)', marginBottom: '0.2rem' }}>
              {t('Recommended Crop Rotation Plans', 'প্রস্তাবিত ফসল আবর্তন পরিকল্পনা', 'अनुशंसित फसल चक्र योजनाएं')}
            </h2>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.86rem', margin: 0 }}>
              {t(
                'Regional crop rotation plans optimized for water savings, soil nitrogen, and pest control.',
                'জল সাশ্রয়, মাটির নাইট্রোজেন এবং পোকা নিয়ন্ত্রণের জন্য উপযোগী আঞ্চলিক ফসল আবর্তন পরিকল্পনা।',
                'जल की बचत, मिट्टी के नाइट्रोजन और कीट नियंत्रण के लिए अनुकूलित क्षेत्रीय फसल चक्र योजनाएं।'
              )}
            </p>
          </div>
          <div className="flex items-center gap-2" style={{ flexWrap: 'wrap' }}>
            <span className="badge badge-success">
              {recommendations.length} {t('FEASIBLE CYCLES', 'সুবিধাজনক চক্র', 'उपयुक्त चक्र')}
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {/* Existing 2 Recommended Plans */}
          {recommendations.map((plan, idx) => (
            <div
              key={plan.id || idx}
              className="card"
              style={{
                borderLeft: `4px solid ${idx === 0 ? 'var(--color-primary)' : 'rgba(120, 132, 123, 0.5)'}`
              }}
            >
              <div
                className="flex items-center justify-between"
                style={{ marginBottom: '0.85rem', flexWrap: 'wrap', gap: '0.65rem' }}
              >
                <div>
                  <span
                    style={{
                      fontSize: '0.72rem',
                      fontFamily: 'var(--font-mono)',
                      fontWeight: 700,
                      color: idx === 0 ? 'var(--color-primary)' : 'var(--color-text-muted)',
                      letterSpacing: '0.06em'
                    }}
                  >
                    OPTION 0{idx + 1} • {idx === 0 ? t('PRIMARY RECOMMENDED', 'প্রাথমিক সুপারিশকৃত', 'प्राथमिक अनुशंसित') : t('ALTERNATIVE STRATEGY', 'বিকল্প কৌশল', 'वैकल्पिक रणनीति')}
                  </span>
                  <h3 style={{ fontSize: '1.25rem', color: 'var(--color-text)', marginTop: '0.15rem', marginBottom: 0 }}>
                    {plan.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2" style={{ flexWrap: 'wrap' }}>
                  <div
                    style={{
                      padding: '0.38rem 0.8rem',
                      background: 'var(--color-success-bg)',
                      border: '1px solid rgba(46, 125, 50, 0.3)',
                      borderRadius: 'var(--radius-md)',
                      fontWeight: 700,
                      fontSize: '0.8rem',
                      color: 'var(--color-primary)'
                    }}
                  >
                    {plan.sequence}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleApplyPlanToCalendar(plan)}
                    className="btn btn-xs btn-primary"
                  >
                    <CheckCircle2 size={13} />
                    <span>
                      {appliedPlanId === plan.id ? t('Applied to Calendar!', 'ক্যালেন্ডারে প্রয়োগ করা!', 'कैलेंडर में लागू!') : t('Apply to Calendar', 'ক্যালেন্ডারে প্রয়োগ করুন', 'कैलेंडर में लागू करें')}
                    </span>
                  </button>
                </div>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                  gap: '0.6rem',
                  marginBottom: '1.1rem'
                }}
              >
                {(plan.timing || []).map((tItem, tIdx) => (
                  <div
                    key={tIdx}
                    style={{
                      padding: '0.65rem 0.8rem',
                      background: 'var(--color-surface)',
                      borderRadius: 'var(--radius-md)',
                      border: '1px solid var(--color-border)'
                    }}
                  >
                    <div
                      style={{
                        fontSize: '0.72rem',
                        fontFamily: 'var(--font-mono)',
                        color: 'var(--color-primary)',
                        fontWeight: 700
                      }}
                    >
                      {tItem.window} ({tItem.duration})
                    </div>
                    <strong style={{ fontSize: '0.88rem', color: 'var(--color-text)', display: 'block', marginTop: '2px' }}>
                      {tItem.crop}
                    </strong>
                    <div style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)' }}>
                      {tItem.type}
                    </div>
                  </div>
                ))}
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                  gap: '0.9rem',
                  marginBottom: plan.limitations ? '0.75rem' : '0.2rem'
                }}
              >
                <div
                  style={{
                    padding: '0.8rem',
                    background: 'var(--color-success-bg)',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid rgba(46, 125, 50, 0.3)',
                    fontSize: '0.82rem',
                    color: 'var(--color-text)'
                  }}
                >
                  <strong style={{ color: 'var(--color-primary)', display: 'block', marginBottom: '0.2rem' }}>
                    {t('Water Saving', 'জল সাশ্রয়', 'जल की बचत')}
                  </strong>
                  {plan.waterBalance?.estimatedSavings || t('Reduced irrigation demand', 'সেচের চাহিদা হ্রাস', 'सिंचाई की मांग में कमी')}
                </div>
                <div
                  style={{
                    padding: '0.8rem',
                    background: 'var(--color-success-bg)',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid rgba(46, 125, 50, 0.3)',
                    fontSize: '0.82rem',
                    color: 'var(--color-text)'
                  }}
                >
                  <strong style={{ color: 'var(--color-primary)', display: 'block', marginBottom: '0.2rem' }}>
                    {t('Soil Nitrogen', 'মাটির নাইট্রোজেন', 'मिट्टी नाइट्रोजन')}
                  </strong>
                  {plan.soilBenefit?.nitrogenContribution || t('Legume rotation adds nitrogen', 'ডাল শস্য নাইট্রোজেন যোগ করে', 'दलहनी फसल नाइट्रोजन जोड़ती है')}
                  {plan.soilBenefit?.organicCarbon ? ` • ${plan.soilBenefit.organicCarbon}` : ''}
                </div>
                <div
                  style={{
                    padding: '0.8rem',
                    background: 'var(--color-surface)',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--color-border)',
                    fontSize: '0.82rem',
                    color: 'var(--color-text)'
                  }}
                >
                  <strong style={{ color: 'var(--color-primary)', display: 'block', marginBottom: '0.2rem' }}>
                    {t('Pest Cycle Break', 'পোকা-চক্র ভঙ্গ', 'कीट-चक्र नियंत्रण')}
                  </strong>
                  {plan.pestCycleBreak || t('Rotating crops disrupts pest buildup', 'ফসল আবর্তন পোকা বৃদ্ধি রোধ করে', 'फसल चक्र कीटों को रोकता है')}
                </div>
              </div>

              {plan.limitations && (
                <div
                  style={{
                    padding: '0.55rem 0.85rem',
                    background: 'var(--color-warning-bg)',
                    border: '1px solid rgba(176, 117, 37, 0.3)',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '0.78rem',
                    color: 'var(--color-text)'
                  }}
                >
                  <strong style={{ color: '#B07525' }}>{t('Agronomic Caveat:', 'কৃষি সতর্কতা:', 'कृषि सावधानी:')}</strong> {plan.limitations}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 3. Interactive What-If Climate, Irrigation & Soil Simulator */}
      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <div
          className="flex items-center justify-between"
          style={{ marginBottom: '1rem', cursor: 'pointer' }}
          onClick={() => setShowSimulation(!showSimulation)}
        >
          <div className="flex items-center gap-2">
            <Sliders size={20} style={{ color: 'var(--color-primary)' }} />
            <span style={{ fontWeight: 700, color: 'var(--color-text)' }}>
              {t('Test Weather Scenarios (What-If Simulator)', 'আবহাওয়া পরিস্থিতি পরীক্ষা (সিমুলেটর)', 'मौसम परिदृश्य सिम्युलेटर (What-If)')}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="badge badge-info" style={{ fontSize: '0.68rem' }}>
              {t('SENSITIVITY MODEL', 'সংবেদনশীলতা মডেল', 'संवेदनशीलता मॉडल')}
            </span>
            <span
              style={{
                fontSize: '0.7rem',
                fontWeight: 700,
                color: showSimulation ? 'var(--color-primary)' : 'var(--color-text-muted)'
              }}
            >
              {showSimulation ? '▲' : '▼'}
            </span>
          </div>
        </div>

        {showSimulation && (
          <>
            <p style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)', marginBottom: '0.85rem' }}>
              {t(
                'Enter custom simulation numbers below (fields can be cleared completely) to evaluate sowing delay, temperature, rainfall, irrigation, fertilizer, and soil salinity scenarios for ',
                'নিচে আপনার সিমুলেশন সংখ্যা লিখুন (ঘরগুলো সম্পূর্ণ খালি রাখা যাবে) — ',
                'नीचे अपने सिमुलेशन नंबर दर्ज करें (बॉक्स को पूरी तरह खाली भी रख सकते हैं) — '
              )}
              <strong>{activeFarm.name} ({activeFarm.district})</strong>.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label" htmlFor="sim-sowing-delay">
                  {t('Sowing Delay (days)', 'বপন বিলম্ব (দিন)', 'बुवाई में देरी (दिन)')}
                </label>
                <input
                  id="sim-sowing-delay"
                  type="text"
                  inputMode="numeric"
                  placeholder="e.g., 12 (0 to 60, empty = 0)"
                  className="form-input"
                  value={delayDaysInput}
                  onChange={(e) => setDelayDaysInput(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="sim-temp-offset">
                  {t('Temperature Offset (°C)', 'তাপমাত্রা পার্থক্য (°C)', 'तापमान अंतर (°C)')}
                </label>
                <input
                  id="sim-temp-offset"
                  type="text"
                  inputMode="decimal"
                  placeholder="e.g., 1.5 (-5 to +8, empty = 0)"
                  className="form-input"
                  value={tempOffsetInput}
                  onChange={(e) => setTempOffsetInput(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="sim-rain-offset">
                  {t('Rainfall Offset (%)', 'বৃষ্টিপাত পার্থক্য (%)', 'वर्षा अंतर (%)')}
                </label>
                <input
                  id="sim-rain-offset"
                  type="text"
                  inputMode="numeric"
                  placeholder="e.g., -25 (-80 to +150, empty = 0)"
                  className="form-input"
                  value={rainOffsetInput}
                  onChange={(e) => setRainOffsetInput(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="sim-irrigation-offset">
                  {t('Irrigation Change (%)', 'সেচের পরিবর্তন (%)', 'सिंचाई में बदलाव (%)')}
                </label>
                <input
                  id="sim-irrigation-offset"
                  type="text"
                  inputMode="numeric"
                  placeholder="e.g., 20 (-50 to +100, empty = 0)"
                  className="form-input"
                  value={irrigationInput}
                  onChange={(e) => setIrrigationInput(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="sim-fertilizer-scenario">
                  {t('Fertilizer & Nutrient Scenario', 'সার ও পুষ্টি পরিস্থিতি', 'उर्वरक और पोषक परिदृश्य')}
                </label>
                <select
                  id="sim-fertilizer-scenario"
                  className="form-select"
                  value={fertilizerScenario}
                  onChange={(e) => setFertilizerScenario(e.target.value)}
                >
                  <option value="balanced">{t('Balanced NPK Baseline', 'সুষম NPK বেসলাইন', 'संतुलित NPK बेसलाइन')}</option>
                  <option value="legume_compost">{t('Legume N-Fixation + Organic Compost', 'ডাল শস্য নাইট্রোজেন + জৈব সার', 'दलहन नाइट्रोजन + जैविक खाद')}</option>
                  <option value="low_nitrogen">{t('Low Nitrogen (<200 kg/ha)', 'কম নাইট্রোজেন (<২০০ কেজি/হেক্টর)', 'कम नाइट्रोजन (<200 kg/ha)')}</option>
                  <option value="excess_urea">{t('Excess Chemical Urea', 'অতিরিক্ত রাসায়নিক ইউরিয়া', 'अधिक रासायनिक यूरिया')}</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="sim-soil-condition">
                  {t('Soil Salinity / Drainage Condition', 'মাটির লবণাক্ততা / নিষ্কাশন অবস্থা', 'मिट्टी लवणता / जल निकासी स्थिति')}
                </label>
                <select
                  id="sim-soil-condition"
                  className="form-select"
                  value={soilCondition}
                  onChange={(e) => setSoilCondition(e.target.value)}
                >
                  <option value="baseline">{t('Normal Non-Saline (EC < 2.0 dS/m)', 'স্বাভাবিক অ-লবণাক্ত (EC < 2.0 dS/m)', 'सामान्य गैर-लवणीय (EC < 2.0 dS/m)')}</option>
                  <option value="mild_saline">{t('Mild Salinity (EC 2.0–4.0 dS/m)', 'মৃদু লবণাক্ততা (EC 2.0–4.0 dS/m)', 'हल्की लवणता (EC 2.0–4.0 dS/m)')}</option>
                  <option value="high_saline">{t('High Coastal Salinity (EC ≥ 4.0 dS/m)', 'উচ্চ উপকূলীয় লবণাক্ততা (EC ≥ 4.0 dS/m)', 'उच्च तटीय लवणता (EC ≥ 4.0 dS/m)')}</option>
                  <option value="waterlogged">{t('Waterlogged Lowland Clay', 'জলমগ্ন নিচু এঁটেল মাটি', 'जलभराव वाली निचली मिट्टी')}</option>
                </select>
              </div>
            </div>
            <div className="flex items-center gap-2" style={{ marginTop: '0.75rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => runSimulation()}
                className="btn btn-primary"
              >
                <Sun size={16} />
                <span>
                  {t('Run Weather Simulation', 'সিমুলেশন চালান', 'सिमुलेशन चलाएं')}
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setDelayDaysInput('');
                  setTempOffsetInput('');
                  setRainOffsetInput('');
                  setIrrigationInput('');
                  setFertilizerScenario('balanced');
                  setSoilCondition('baseline');
                  setSimulationResult(null);
                  setSimError('');
                }}
                className="btn btn-secondary"
              >
                {t('Reset to Baseline', 'বেসলাইনে রিসেট করুন', 'बेसलाइन पर रीसेट करें')}
              </button>
            </div>

            {simError && (
              <div
                role="alert"
                style={{
                  marginTop: '0.75rem',
                  padding: '0.65rem 0.85rem',
                  background: 'var(--color-danger-bg)',
                  border: '1px solid #C62828',
                  borderRadius: 'var(--radius-sm)',
                  color: '#C62828',
                  fontSize: '0.82rem',
                  fontWeight: 600
                }}
              >
                {simError}
              </div>
            )}

            {simulationResult && (
              <div
                style={{
                  marginTop: '1.1rem',
                  padding: '1.15rem',
                  background: 'var(--color-surface)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--color-border)',
                  fontSize: '0.85rem',
                  color: 'var(--color-text)'
                }}
              >
                <div
                  className="flex items-center justify-between"
                  style={{ marginBottom: '0.85rem', flexWrap: 'wrap', gap: '0.5rem' }}
                >
                  <div>
                    <strong style={{ color: 'var(--color-primary)', fontSize: '0.96rem', display: 'block' }}>
                      {t('Simulation Result', 'সিমুলেশন ফলাফল', 'सिमुलेशन परिणाम')}: {simulationResult.scenarioLabel}
                    </strong>
                    <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                      {t('Before-vs-After Comparison against Farm Baseline', 'খামারের বেসলাইনের সাথে পূর্ব-পরবর্তী তুলনা', 'खेत की बेसलाइन के साथ पहले और बाद की तुलना')}
                    </span>
                  </div>
                  <span
                    style={{
                      padding: '0.28rem 0.7rem',
                      borderRadius: 'var(--radius-sm)',
                      fontSize: '0.76rem',
                      fontFamily: 'var(--font-mono)',
                      fontWeight: 700,
                      background:
                        simulationResult.vulnerabilityIndex > 50
                          ? 'var(--color-danger-bg)'
                          : 'var(--color-success-bg)',
                      color:
                        simulationResult.vulnerabilityIndex > 50
                          ? '#C62828'
                          : 'var(--color-primary)',
                      border: `1px solid ${
                        simulationResult.vulnerabilityIndex > 50
                          ? '#C62828'
                          : 'rgba(46, 125, 50, 0.35)'
                      }`
                    }}
                  >
                    {t('Weather Stress Level:', 'আবহাওয়া চাপের মাত্রা:', 'मौसम तनाव स्तर:')} {simulationResult.vulnerabilityIndex} / 100
                  </span>
                </div>

                {/* Before-vs-After Quantitative Metrics Grid */}
                {simulationResult.baselineComparison && (
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                      gap: '0.85rem',
                      marginBottom: '1rem'
                    }}
                  >
                    <div
                      style={{
                        padding: '0.75rem',
                        background: 'var(--color-secondary)',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--color-border)'
                      }}
                    >
                      <div style={{ fontSize: '0.72rem', color: 'var(--color-text-muted)' }}>
                        {t('Stress Score (Before → After)', 'চাপের স্কোর (আগে → পরে)', 'तनाव स्कोर (पहले → बाद में)')}
                      </div>
                      <div style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--color-text)', marginTop: '0.2rem' }}>
                        {simulationResult.baselineComparison.baselineVulnerability} →{' '}
                        <span style={{ color: simulationResult.vulnerabilityIndex > 50 ? '#C62828' : 'var(--color-primary)' }}>
                          {simulationResult.baselineComparison.simulatedVulnerability}
                        </span>{' '}
                        <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)' }}>
                          ({simulationResult.baselineComparison.vulnerabilityDelta >= 0 ? '+' : ''}
                          {simulationResult.baselineComparison.vulnerabilityDelta})
                        </span>
                      </div>
                    </div>

                    <div
                      style={{
                        padding: '0.75rem',
                        background: 'var(--color-secondary)',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--color-border)'
                      }}
                    >
                      <div style={{ fontSize: '0.72rem', color: 'var(--color-text-muted)' }}>
                        {t('Projected Yield Potential (Before → After)', 'সম্ভাব্য ফলন (আগে → পরে)', 'अनुमानित उपज क्षमता (पहले → बाद में)')}
                      </div>
                      <div style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--color-text)', marginTop: '0.2rem' }}>
                        {simulationResult.baselineComparison.baselineYieldIndexPct}% →{' '}
                        <span
                          style={{
                            color:
                              simulationResult.baselineComparison.projectedYieldIndexPct < 85
                                ? '#C62828'
                                : 'var(--color-primary)'
                          }}
                        >
                          {simulationResult.baselineComparison.projectedYieldIndexPct}%
                        </span>{' '}
                        <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)' }}>
                          ({simulationResult.baselineComparison.yieldDeltaPct >= 0 ? '+' : ''}
                          {simulationResult.baselineComparison.yieldDeltaPct}%)
                        </span>
                      </div>
                    </div>

                    <div
                      style={{
                        padding: '0.75rem',
                        background: 'var(--color-secondary)',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--color-border)'
                      }}
                    >
                      <div style={{ fontSize: '0.72rem', color: 'var(--color-text-muted)' }}>
                        {t('Irrigation Demand (Before → After)', 'সেচের চাহিদা (আগে → পরে)', 'सिंचाई की मांग (पहले → बाद में)')}
                      </div>
                      <div style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--color-text)', marginTop: '0.2rem' }}>
                        {simulationResult.baselineComparison.baselineIrrigationMm} mm →{' '}
                        <span style={{ color: 'var(--color-primary)' }}>
                          {simulationResult.baselineComparison.simulatedIrrigationMm} mm
                        </span>{' '}
                        <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)' }}>
                          ({simulationResult.baselineComparison.irrigationDeltaMm >= 0 ? '+' : ''}
                          {simulationResult.baselineComparison.irrigationDeltaMm} mm)
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Agronomic Impact Breakdown */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                    gap: '0.9rem',
                    marginBottom: '0.85rem'
                  }}
                >
                  <div
                    style={{
                      padding: '0.75rem',
                      background: 'var(--color-secondary)',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--color-border)'
                    }}
                  >
                    <span style={{ color: 'var(--color-text-muted)', fontSize: '0.76rem', display: 'block' }}>
                      {t('Harvest Timing Impact:', 'ফসল কাটার সময়ের প্রভাব:', 'कटाई के समय पर प्रभाव:')}
                    </span>
                    <strong style={{ color: 'var(--color-text)', fontSize: '0.83rem' }}>
                      {simulationResult.harvestWindowVerdict}
                    </strong>
                  </div>

                  <div
                    style={{
                      padding: '0.75rem',
                      background: 'var(--color-secondary)',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--color-border)'
                    }}
                  >
                    <span style={{ color: 'var(--color-text-muted)', fontSize: '0.76rem', display: 'block' }}>
                      {t('Water & Irrigation Impact:', 'জল ও সেচের প্রভাব:', 'जल और सिंचाई पर प्रभाव:')}
                    </span>
                    <strong style={{ color: 'var(--color-text)', fontSize: '0.83rem' }}>
                      {simulationResult.waterStressVerdict}
                    </strong>
                  </div>

                  {simulationResult.soilAndNutrientVerdict && (
                    <div
                      style={{
                        padding: '0.75rem',
                        background: 'var(--color-secondary)',
                        borderRadius: 'var(--radius-sm)',
                        border: '1px solid var(--color-border)'
                      }}
                    >
                      <span style={{ color: 'var(--color-text-muted)', fontSize: '0.76rem', display: 'block' }}>
                        {t('Soil & Fertilizer Response:', 'মাটি ও সারের প্রতিক্রিয়া:', 'मिट्टी और उर्वरक प्रतिक्रिया:')}
                      </span>
                      <strong style={{ color: 'var(--color-text)', fontSize: '0.83rem' }}>
                        {simulationResult.soilAndNutrientVerdict}
                      </strong>
                    </div>
                  )}
                </div>

                <div
                  style={{
                    padding: '0.75rem 0.9rem',
                    background: 'var(--color-success-bg)',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid rgba(46, 125, 50, 0.3)',
                    color: 'var(--color-text)',
                    marginBottom: '0.75rem'
                  }}
                >
                  <strong style={{ color: 'var(--color-primary)' }}>
                    {t('Recommended Action:', 'প্রস্তাবিত পদক্ষেপ:', 'अनुशंसित कदम:')}{' '}
                  </strong>
                  {simulationResult.suggestedAdjustment}
                </div>

                {/* Scientific Assumptions & Limitations */}
                <div
                  style={{
                    paddingTop: '0.65rem',
                    borderTop: '1px solid var(--color-border)',
                    fontSize: '0.74rem',
                    color: 'var(--color-text-muted)',
                    lineHeight: 1.5
                  }}
                >
                  <strong style={{ color: 'var(--color-text)' }}>
                    {t('Scientific Assumptions & Prediction Limitations:', 'বৈজ্ঞানিক অনুমান ও সীমাবদ্ধতা:', 'वैज्ञानिक मान्यताएं और पूर्वानुमान सीमाएं:')}
                  </strong>
                  <ul style={{ margin: '0.3rem 0 0', paddingLeft: '1.1rem' }}>
                    {(simulationResult.assumptions || []).map((item, aIdx) => (
                      <li key={aIdx}>{item}</li>
                    ))}
                    <li>{simulationResult.disclaimer}</li>
                  </ul>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      <DataSourceCard
        sourceName="Open Weather & Crop Calendar Sources"
        product="Seasonal Crop Rotation Planner"
        resolution="District Level"
        observationDate="Current Season"
        coverage={activeFarm.district}
        dataState="SAMPLE DATA"
        caveat="Crop plans are agronomic recommendations based on regional calendars. Always check local market demand and certified seed availability before planting."
      />
    </div>
  );
}
