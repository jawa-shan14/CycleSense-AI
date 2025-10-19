import React, { useState } from 'react';
import Card from './ui/Card';
import Select from './ui/Select';
import Input from './ui/Input';
import { DailyLog, HAIR_TEXTURE, SKIN_HEALTH, NAIL_CONDITION, DIET_TYPE, JUNK_FOOD_FREQUENCY, CYCLE_REGULARITY, PAIN_LEVEL } from '../types';
import { HAIR_TEXTURE_OPTIONS, SKIN_HEALTH_OPTIONS, NAIL_CONDITION_OPTIONS, DIET_TYPE_OPTIONS, JUNK_FOOD_FREQUENCY_OPTIONS, CYCLE_REGULARITY_OPTIONS, PAIN_LEVEL_OPTIONS } from '../constants';

interface DailyLogFormProps {
  onSubmit: (log: Omit<DailyLog, 'day' | 'date'>) => void;
  isLoading: boolean;
}

const DailyLogForm: React.FC<DailyLogFormProps> = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState<Omit<DailyLog, 'day' | 'date'>>({
    hairTexture: HAIR_TEXTURE.SMOOTH,
    skinHealth: SKIN_HEALTH.NORMAL,
    nailCondition: NAIL_CONDITION.HEALTHY,
    sleepDuration: 8,
    stressLevel: 3,
    waterIntake: 2,
    exerciseDuration: 30,
    menstrualFlow: PAIN_LEVEL.NONE,
    cycleRegularity: CYCLE_REGULARITY.REGULAR,
    dietType: DIET_TYPE.VEGETARIAN,
    junkFoodFrequency: JUNK_FOOD_FREQUENCY.RARELY,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: e.target.type === 'number' ? Number(value) : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <Card>
      <h2 className="text-3xl font-bold text-brand-secondary mb-2 text-center">How are you feeling today?</h2>
      <p className="text-brand-text/70 mb-8 text-center">Log your daily signs to uncover the story your body is telling.</p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <Select label="Hair Texture" name="hairTexture" options={HAIR_TEXTURE_OPTIONS} value={formData.hairTexture} onChange={handleChange} />
          <Select label="Skin Health" name="skinHealth" options={SKIN_HEALTH_OPTIONS} value={formData.skinHealth} onChange={handleChange} />
          <Select label="Nail Condition" name="nailCondition" options={NAIL_CONDITION_OPTIONS} value={formData.nailCondition} onChange={handleChange} />
          <Select label="Cycle Regularity" name="cycleRegularity" options={CYCLE_REGULARITY_OPTIONS} value={formData.cycleRegularity} onChange={handleChange} />
          <Select label="Menstrual Pain/Flow" name="menstrualFlow" options={PAIN_LEVEL_OPTIONS} value={formData.menstrualFlow} onChange={handleChange} />
          <Input label="Sleep (hours)" name="sleepDuration" type="number" value={formData.sleepDuration} onChange={handleChange} min="0" max="24" step="0.5" />
          <Input label="Stress Level (1-10)" name="stressLevel" type="number" value={formData.stressLevel} onChange={handleChange} min="1" max="10" />
          <Input label="Water Intake (litres)" name="waterIntake" type="number" value={formData.waterIntake} onChange={handleChange} min="0" max="10" step="0.1" />
          <Input label="Exercise (minutes)" name="exerciseDuration" type="number" value={formData.exerciseDuration} onChange={handleChange} min="0" max="300" step="5" />
          <Select label="Primary Diet" name="dietType" options={DIET_TYPE_OPTIONS} value={formData.dietType} onChange={handleChange} />
          <Select label="Junk Food Frequency" name="junkFoodFrequency" options={JUNK_FOOD_FREQUENCY_OPTIONS} value={formData.junkFoodFrequency} onChange={handleChange} />
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className="w-full mt-6 bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-bold py-3 px-4 rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Analyzing...
            </>
          ) : 'Analyze My Day'}
        </button>
      </form>
    </Card>
  );
};

export default DailyLogForm;