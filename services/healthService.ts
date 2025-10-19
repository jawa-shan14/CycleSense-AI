
import { DailyLog, HealthMetrics, PCOD_RISK, HAIR_TEXTURE, SKIN_HEALTH, NAIL_CONDITION, CYCLE_REGULARITY, JUNK_FOOD_FREQUENCY, PAIN_LEVEL } from '../types';

// Scoring system - very simplified for demonstration
const SCORING = {
  hair: { [HAIR_TEXTURE.SMOOTH]: 10, [HAIR_TEXTURE.DULL]: 5, [HAIR_TEXTURE.FRIZZY]: 2 },
  skin: { [SKIN_HEALTH.NORMAL]: 10, [SKIN_HEALTH.DRY]: 6, [SKIN_HEALTH.OILY]: 4, [SKIN_HEALTH.ACNE_PRONE]: 2 },
  nail: { [NAIL_CONDITION.HEALTHY]: 10, [NAIL_CONDITION.PALE]: 5, [NAIL_CONDITION.BRITTLE]: 2 },
  sleep: (val: number) => (val >= 7 ? 15 : val >= 5 ? 8 : 2),
  stress: (val: number) => (val <= 3 ? 15 : val <= 6 ? 8 : 2),
  water: (val: number) => (val >= 2 ? 10 : val >= 1 ? 5 : 2),
  exercise: (val: number) => (val >= 30 ? 10 : val >= 15 ? 6 : 2),
  cycle: { [CYCLE_REGULARITY.REGULAR]: 10, [CYCLE_REGULARITY.SLIGHTLY_IRREGULAR]: 6, [CYCLE_REGULARITY.IRREGULAR]: 2, [CYCLE_REGULARITY.NOT_TRACKING]: 5 },
  junk: { [JUNK_FOOD_FREQUENCY.RARELY]: 10, [JUNK_FOOD_FREQUENCY.OCCASIONALLY]: 5, [JUNK_FOOD_FREQUENCY.FREQUENTLY]: 1 },
};

const MAX_SCORE = Object.values(SCORING).reduce((acc, val) => {
    if (typeof val === 'function') {
        return acc + 15; // Max possible for sleep/stress
    }
    return acc + Math.max(...Object.values(val as object));
}, 0);


export const calculateHealthMetrics = (log: DailyLog): HealthMetrics => {
  let score = 0;
  score += SCORING.hair[log.hairTexture];
  score += SCORING.skin[log.skinHealth];
  score += SCORING.nail[log.nailCondition];
  score += SCORING.sleep(log.sleepDuration);
  score += SCORING.stress(log.stressLevel);
  score += SCORING.water(log.waterIntake);
  score += SCORING.exercise(log.exerciseDuration);
  score += SCORING.cycle[log.cycleRegularity];
  score += SCORING.junk[log.junkFoodFrequency];

  const healthScore = Math.round((score / MAX_SCORE) * 100);

  // PCOD Risk Logic
  let pcodRisk = PCOD_RISK.LOW;
  const riskFactors = [];
  if (log.cycleRegularity === CYCLE_REGULARITY.IRREGULAR) riskFactors.push('cycle');
  if (log.skinHealth === SKIN_HEALTH.OILY || log.skinHealth === SKIN_HEALTH.ACNE_PRONE) riskFactors.push('skin');
  if (log.stressLevel > 6) riskFactors.push('stress');
  if (log.sleepDuration < 6) riskFactors.push('sleep');
  if (log.junkFoodFrequency === JUNK_FOOD_FREQUENCY.FREQUENTLY) riskFactors.push('junk');


  if (riskFactors.length >= 3 && riskFactors.includes('cycle')) {
    pcodRisk = PCOD_RISK.HIGH;
  } else if (riskFactors.length >= 2) {
    pcodRisk = PCOD_RISK.MEDIUM;
  }

  return { healthScore, pcodRisk };
};
