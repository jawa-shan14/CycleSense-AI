

export enum HAIR_TEXTURE {
  SMOOTH = 'Smooth',
  DULL = 'Dull',
  FRIZZY = 'Frizzy',
}

export enum SKIN_HEALTH {
  NORMAL = 'Normal',
  OILY = 'Oily',
  DRY = 'Dry',
  ACNE_PRONE = 'Acne-Prone',
}

export enum NAIL_CONDITION {
  HEALTHY = 'Healthy',
  BRITTLE = 'Brittle',
  PALE = 'Pale',
}

export enum DIET_TYPE {
  VEGETARIAN = 'Vegetarian',
  NON_VEGETARIAN = 'Non-Vegetarian',
  VEGAN = 'Vegan',
}

export enum JUNK_FOOD_FREQUENCY {
    RARELY = 'Rarely',
    OCCASIONALLY = 'Occasionally',
    FREQUENTLY = 'Frequently',
}

export enum CYCLE_REGULARITY {
    REGULAR = 'Regular',
    SLIGHTLY_IRREGULAR = 'Slightly Irregular',
    IRREGULAR = 'Irregular',
    NOT_TRACKING = 'Not Tracking'
}

export enum PAIN_LEVEL {
    NONE = 'None',
    MILD = 'Mild',
    MODERATE = 'Moderate',
    SEVERE = 'Severe'
}

export interface DailyLog {
  day: number;
  date: string;
  hairTexture: HAIR_TEXTURE;
  skinHealth: SKIN_HEALTH;
  nailCondition: NAIL_CONDITION;
  sleepDuration: number; // hrs
  stressLevel: number; // 1-10
  waterIntake: number; // litres
  exerciseDuration: number; // minutes
  menstrualFlow: PAIN_LEVEL; // using pain level as proxy
  cycleRegularity: CYCLE_REGULARITY;
  dietType: DIET_TYPE;
  junkFoodFrequency: JUNK_FOOD_FREQUENCY;
}

// Firestore record for DailyLog (includes optional id and userId)
export interface DailyLogRecord extends DailyLog {
  id?: string;
  userId?: string;
}

export enum PCOD_RISK {
    LOW = 'Low',
    MEDIUM = 'Medium',
    HIGH = 'High',
}

export interface HealthMetrics {
    healthScore: number; // 0-100
    pcodRisk: PCOD_RISK;
}

export type HistoricalData = DailyLog & HealthMetrics & {
  insight: string;
  recommendations: string;
  mealPlan?: string;
};

export interface TodaysRecommendation {
  insight: string;
  recommendations: string;
  mealPlan?: string;
}