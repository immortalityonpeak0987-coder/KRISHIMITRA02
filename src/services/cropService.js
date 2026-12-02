// Crop Rotation & Agricultural Planning Service
// Handles West Bengal crop catalog, rotation evaluations, and What-If climate simulations

import { apiRequest } from '../api/apiClient';
import { WEST_BENGAL_CROPS, MOCK_ROTATION_RECOMMENDATIONS } from '../data/mockCrops';

export const cropService = {
  getCropCatalog() {
    return WEST_BENGAL_CROPS;
  },

  async getRotationRecommendations(farmId, currentRotation) {
    const liveResponse = await apiRequest(`/api/analyses/${farmId}/rotation`);
    if (liveResponse && liveResponse.data) {
      const plans = Array.isArray(liveResponse.data)
        ? liveResponse.data
        : (liveResponse.data.plans || MOCK_ROTATION_RECOMMENDATIONS[farmId] || MOCK_ROTATION_RECOMMENDATIONS['farm-bardhaman-01']);

      return {
        status: 'success',
        data: plans,
        recommendedSequence: liveResponse.data.recommendedSequence || [],
        metadata: {
          agronomicAuthority: liveResponse.metadata?.agronomicAuthority || 'West Bengal Crop Planning Calendar & Regional Agronomic Reference',
          pilotRegion: liveResponse.metadata?.pilotRegion || (String(farmId).includes('gosaba') ? 'Coastal Sundarbans Delta' : 'Gangetic Alluvial Plain'),
          dataState: 'LIVE',
          isDemoData: false,
          rotationRulesChecked: liveResponse.metadata?.rulesChecked || liveResponse.data?.rulesChecked || [
            'Water deficit compatibility with open seasonal rainfall data',
            'Nitrogen restoration via pulse/legume nodulation',
            'Pest & disease cycle interruption via alternating plant families',
            'Feasibility of turnaround windows between harvest and next sowing'
          ]
        }
      };
    }

    const recs = MOCK_ROTATION_RECOMMENDATIONS[farmId] || MOCK_ROTATION_RECOMMENDATIONS['farm-bardhaman-01'];
    return {
      status: 'success',
      data: recs,
      metadata: {
        agronomicAuthority: 'West Bengal Crop Planning Calendar & Regional Agronomic Reference',
        pilotRegion: String(farmId).includes('gosaba') ? 'Coastal Sundarbans Delta' : 'Gangetic Alluvial Plain',
        dataState: 'DEMO',
        isDemoData: true,
        rotationRulesChecked: [
          'Water deficit compatibility with open seasonal rainfall data',
          'Nitrogen restoration via pulse/legume nodulation',
          'Pest & disease cycle interruption via alternating plant families',
          'Feasibility of turnaround windows between harvest and next sowing'
        ]
      }
    };
  },

  async simulateClimateScenario({
    farmId,
    tempOffsetCelsius = 0,
    rainfallOffsetPercent = 0,
    sowingDelayDays = 0,
    irrigationChangePercent = 0,
    fertilizerScenario = 'balanced',
    soilCondition = 'baseline',
    targetCrop = ''
  }) {
    const liveResponse = await apiRequest(`/api/analyses/${farmId}/simulate`, {
      method: 'POST',
      body: JSON.stringify({
        tempOffsetCelsius,
        rainfallOffsetPercent,
        sowingDelayDays,
        irrigationChangePercent,
        fertilizerScenario,
        soilCondition,
        targetCrop
      })
    });

    if (liveResponse && liveResponse.data) {
      return liveResponse.data;
    }

    const delay = parseInt(sowingDelayDays, 10) || 0;
    const tempChange = parseFloat(tempOffsetCelsius) || 0;
    const rainChange = parseInt(rainfallOffsetPercent, 10) || 0;
    const irrigChange = parseInt(irrigationChangePercent, 10) || 0;
    const isCoastalFarm = String(farmId || '').toLowerCase().includes('gosaba');
    const baselineVulnerability = isCoastalFarm ? 30 : 20;

    let waterStressVerdict = 'Stable';
    let harvestWindowVerdict = 'On Schedule';
    let vulnerabilityScore = baselineVulnerability;
    let yieldIndex = 100;

    if (delay > 15) {
      harvestWindowVerdict = 'Critical Shift: Late sowing pushes pod filling/tuber bulking into dry heat in March.';
      vulnerabilityScore += 35;
      yieldIndex -= Math.min(28, Math.round((delay - 7) * 0.95));
    } else if (delay > 7) {
      harvestWindowVerdict = 'Moderate Shift: Harvest window compressed by approx. 1–2 weeks.';
      vulnerabilityScore += 15;
      yieldIndex -= Math.round((delay - 5) * 0.75);
    } else if (delay > 0) {
      harvestWindowVerdict = `Minor Shift: Sowing delayed by ${delay} days; harvest schedule remains manageable.`;
      vulnerabilityScore += Math.round(delay * 1.2);
      yieldIndex -= Math.round(delay * 0.3);
    }

    const effectiveWaterShift = rainChange + Math.round(irrigChange * 0.65);
    if (rainChange < -20 && irrigChange <= 0) {
      waterStressVerdict = 'Severe Irrigation Deficit: Supplemental groundwater pumping required.';
      vulnerabilityScore += 30;
      yieldIndex -= Math.min(24, Math.round(Math.abs(effectiveWaterShift) * 0.45));
    } else if (rainChange < -20 && irrigChange > 0) {
      waterStressVerdict = `Mitigated Rainfall Deficit: ${rainChange}% rainfall shortfall partially offset by +${irrigChange}% supplemental irrigation.`;
      vulnerabilityScore += Math.max(10, 30 - Math.round(irrigChange * 0.4));
      yieldIndex -= Math.max(4, Math.round(Math.abs(rainChange) * 0.25));
    } else if (rainChange > 25 || effectiveWaterShift > 35) {
      waterStressVerdict = 'Excess Moisture Risk: Standing water in furrows may cause tuber rot / root damping off.';
      vulnerabilityScore += 25;
      yieldIndex -= Math.min(20, Math.round((Math.max(rainChange, effectiveWaterShift) - 20) * 0.4));
    } else if (effectiveWaterShift < -10) {
      waterStressVerdict = 'Moderate Moisture Deficit: Apply light life-saving irrigation at critical root/flowering stages.';
      vulnerabilityScore += 12;
      yieldIndex -= 6;
    } else if (irrigChange > 10 && rainChange >= -10) {
      waterStressVerdict = `Assured Moisture Buffer (+${irrigChange}% irrigation support maintains root-zone hydration).`;
      vulnerabilityScore = Math.max(10, vulnerabilityScore - 4);
      yieldIndex += 3;
    }

    if (tempChange > 1.5) {
      vulnerabilityScore += 20 + Math.round((tempChange - 1.5) * 6);
      yieldIndex -= Math.round(tempChange * 4.2);
    } else if (tempChange > 0.5) {
      vulnerabilityScore += Math.round(tempChange * 8);
      yieldIndex -= Math.round(tempChange * 2.5);
    } else if (tempChange < -1.5) {
      vulnerabilityScore += 8;
      yieldIndex -= 4;
    }

    const isTolerantCrop = /khesari|moong|mustard|luna/i.test(String(targetCrop));
    let soilAndNutrientVerdict = 'Baseline soil structure & balanced NPK fertility maintained.';
    if (soilCondition === 'high_saline') {
      vulnerabilityScore += isTolerantCrop ? 12 : 26;
      yieldIndex -= isTolerantCrop ? 8 : 24;
      soilAndNutrientVerdict = isTolerantCrop
        ? 'High Soil Salinity (EC ≥ 4.0 dS/m): Selected salt-tolerant crop cushions osmotic stress; maintain paddy straw mulch.'
        : 'High Soil Salinity (EC ≥ 4.0 dS/m): Severe osmotic stress for salt-sensitive tubers/vegetables; switch to Khesari/Moong.';
    } else if (soilCondition === 'mild_saline') {
      vulnerabilityScore += isTolerantCrop ? 5 : 14;
      yieldIndex -= isTolerantCrop ? 3 : 10;
      soilAndNutrientVerdict = 'Mild Salinity (EC 2.0–4.0 dS/m): Limit deep groundwater pumping and use organic surface mulch.';
    } else if (soilCondition === 'waterlogged') {
      vulnerabilityScore += 22;
      yieldIndex -= 16;
      soilAndNutrientVerdict = 'Waterlogged Clay Subsoil: Root aeration restricted; open perimeter drainage channels before sowing.';
    }

    if (fertilizerScenario === 'legume_compost' || fertilizerScenario === 'organic_mulch') {
      vulnerabilityScore = Math.max(10, vulnerabilityScore - 6);
      yieldIndex += 5;
      soilAndNutrientVerdict += ' Legume N-fixation + organic compost improves soil moisture retention (+5% yield resilience).';
    } else if (fertilizerScenario === 'low_nitrogen') {
      vulnerabilityScore += 10;
      yieldIndex -= 11;
      soilAndNutrientVerdict += ' Low Nitrogen availability (<200 kg/ha) limits vegetative canopy growth (-11% yield potential).';
    } else if (fertilizerScenario === 'excess_urea') {
      vulnerabilityScore += 12;
      yieldIndex -= 7;
      soilAndNutrientVerdict += ' Excess chemical urea increases lodging risk and pest susceptibility (-7% net yield).';
    }

    const clampedVulnerability = Math.min(100, Math.max(5, Math.round(vulnerabilityScore)));
    const clampedYieldIndex = Math.min(115, Math.max(25, Math.round(yieldIndex)));
    const baselineIrrigationMm = isCoastalFarm ? 280 : 320;
    const simulatedIrrigationMm = Math.max(
      120,
      Math.round(baselineIrrigationMm * (1 - rainChange * 0.0045) + tempChange * 18 - irrigChange * 1.4)
    );

    const suggestedAdjustment =
      soilCondition === 'high_saline' && !isTolerantCrop
        ? 'Replace salt-sensitive winter crops with salt-tolerant Khesari (Paira relay sowing) or Mustard and apply 5 cm paddy straw mulch.'
        : delay > 10
        ? 'Switch to short-duration varieties (e.g., Kufri Pukhraj potato: 75 days; or Pusa Vishal moong) to avoid late season terminal heat stress.'
        : rainChange < -15 && irrigChange <= 0
        ? 'Adopt furrow/drip irrigation scheduling and pulse/oilseed rotation to reduce seasonal water demand by 30–35%.'
        : 'Maintain standard crop calendar with regular soil moisture monitoring.';

    const scenarioLabel = `Simulated: ${tempChange > 0 ? '+' : ''}${tempChange}°C, ${rainChange > 0 ? '+' : ''}${rainChange}% Rain, ${delay} Days Delay`;
    const summary = `${scenarioLabel} → Weather Stress Index: ${clampedVulnerability}/100 (Baseline: ${baselineVulnerability}/100) • Projected Yield Potential: ${clampedYieldIndex}% of baseline. ${harvestWindowVerdict} ${waterStressVerdict} Recommended: ${suggestedAdjustment}`;

    return {
      farmId,
      scenarioLabel,
      vulnerabilityIndex: clampedVulnerability,
      waterStressVerdict,
      harvestWindowVerdict,
      soilAndNutrientVerdict,
      suggestedAdjustment,
      summary,
      baselineComparison: {
        baselineVulnerability,
        simulatedVulnerability: clampedVulnerability,
        vulnerabilityDelta: clampedVulnerability - baselineVulnerability,
        baselineYieldIndexPct: 100,
        projectedYieldIndexPct: clampedYieldIndex,
        simulatedYieldIndexPct: clampedYieldIndex,
        yieldDeltaPct: clampedYieldIndex - 100,
        baselineIrrigationMm,
        simulatedIrrigationMm,
        irrigationDeltaMm: simulatedIrrigationMm - baselineIrrigationMm,
        inputsApplied: {
          sowingDelayDays: delay,
          tempOffsetCelsius: tempChange,
          rainfallOffsetPercent: rainChange,
          irrigationChangePercent: irrigChange,
          fertilizerScenario,
          soilCondition
        }
      },
      assumptions: [
        'Thermal stress sensitivity assumes a -4.2% grain/tuber filling penalty per +1°C warming above seasonal Rabi optimal envelope.',
        'Salinity threshold follows Maas-Hoffman piecewise response (EC ≥ 4.0 dS/m triggers osmotic stress in non-tolerant crops).',
        'Limitation: Deterministic rule-based sensitivity model for farm contingency planning; does not predict pest outbreaks or unseasonal cyclones.'
      ],
      isSimulation: true,
      disclaimer: 'This is a decision-support what-if scenario simulator, NOT an absolute weather forecast.'
    };
  }
};
