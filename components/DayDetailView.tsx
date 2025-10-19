

import React from 'react';
import Card from './ui/Card';
import { HistoricalData } from '../types';

interface DayDetailViewProps {
  dayData: HistoricalData | null;
}

const DetailItem: React.FC<{label: string, value: string | number}> = ({ label, value }) => (
    <div className="bg-gray-50 p-3 rounded-lg border border-gray-200">
        <p className="text-xs text-brand-text-secondary">{label}</p>
        <p className="font-semibold text-brand-text-main text-sm">{value}</p>
    </div>
);

const MealPlanDisplay: React.FC<{ mealPlan: string }> = ({ mealPlan }) => {
    if (!mealPlan) return null;

    const mealItems = mealPlan.split('\n').filter(item => item.trim().startsWith('-') || item.trim().startsWith('*'));

    if (mealItems.length === 0) {
        return <p className="text-brand-text-secondary leading-relaxed">{mealPlan}</p>;
    }

    const parseItem = (item: string) => {
        const cleanedItem = item.substring(1).trim().replace(/\*\*/g, '');
        const parts = cleanedItem.split(' (Reason:');
        const meal = parts[0];
        const reason = parts[1] ? `(Reason: ${parts[1]}` : '';
        return { meal, reason };
    }

    return (
        <ul className="space-y-3 text-brand-text-secondary">
            {mealItems.map((item, index) => {
                const { meal, reason } = parseItem(item);
                return (
                    <li key={index} className="flex items-start">
                        <svg className="h-5 w-5 text-blue-500 flex-shrink-0 mr-2 mt-0.5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                           <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <div>
                           <span>{meal}</span>
                           {reason && <span className="text-xs italic text-blue-700/80 block">{reason}</span>}
                        </div>
                    </li>
                )
            })}
        </ul>
    );
};


const DayDetailView: React.FC<DayDetailViewProps> = ({ dayData }) => {
  if (!dayData) {
    return (
      <Card>
        <div className="text-center py-20">
          <p className="text-brand-text-secondary">Select a day from the calendar to view its details.</p>
        </div>
      </Card>
    );
  }

  const recommendationList = dayData.recommendations.split('\n').filter(item => item.trim().startsWith('-') || item.trim().startsWith('*'));

  return (
    <Card>
        <h3 className="text-lg font-bold text-brand-text-main mb-4">
            Details for {new Date(dayData.date + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </h3>
        
        <div className="mb-6">
            <h4 className="font-semibold text-brand-text-main mb-2">Logged Metrics</h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
                <DetailItem label="Health Score" value={dayData.healthScore} />
                <DetailItem label="PCOD Risk" value={dayData.pcodRisk} />
                <DetailItem label="Hair Texture" value={dayData.hairTexture} />
                <DetailItem label="Skin Health" value={dayData.skinHealth} />
                <DetailItem label="Nail Condition" value={dayData.nailCondition} />
                <DetailItem label="Sleep" value={`${dayData.sleepDuration} hrs`} />
                <DetailItem label="Stress" value={`${dayData.stressLevel}/10`} />
                <DetailItem label="Water" value={`${dayData.waterIntake} L`} />
                <DetailItem label="Exercise" value={`${dayData.exerciseDuration} min`} />
                <DetailItem label="Cycle" value={dayData.cycleRegularity} />
            </div>
        </div>

        {dayData.insight && (
            <div className="mb-6">
                 <h4 className="font-semibold text-brand-text-main mb-2">AI Health Insight</h4>
                 <div className="bg-brand-primary-light p-4 rounded-lg">
                    <p className="text-brand-text-secondary leading-relaxed">{dayData.insight}</p>
                 </div>
            </div>
        )}

        {recommendationList.length > 0 && (
            <div className="mb-6">
                 <h4 className="font-semibold text-brand-text-main mb-2">Personalized Recommendations</h4>
                 <div className="bg-green-50 p-4 rounded-lg">
                    <ul className="space-y-3 text-brand-text-secondary">
                        {recommendationList.map((rec, index) => (
                             <li key={index} className="flex items-start">
                                <svg className="h-5 w-5 text-green-500 flex-shrink-0 mr-2 mt-0.5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                </svg>
                               <span>{rec.substring(1).trim()}</span>
                            </li>
                        ))}
                    </ul>
                 </div>
            </div>
        )}

        {dayData.mealPlan && (
            <div>
                 <h4 className="font-semibold text-brand-text-main mb-2">AI Suggested Meal Plan</h4>
                 <div className="bg-blue-50 p-4 rounded-lg">
                    <MealPlanDisplay mealPlan={dayData.mealPlan} />
                 </div>
            </div>
        )}
    </Card>
  );
};

export default DayDetailView;