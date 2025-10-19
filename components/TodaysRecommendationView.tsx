

import React from 'react';
import Card from './ui/Card';
import { TodaysRecommendation } from '../types';

interface TodaysRecommendationViewProps {
  data: TodaysRecommendation | null;
  isLoading: boolean;
  error: string;
}

const RecommendationList: React.FC<{ recommendations: string }> = ({ recommendations }) => {
    if (!recommendations) return null;

    let recommendationItems = recommendations.split('\n').filter(item => item.trim().startsWith('-') || item.trim().startsWith('*'));

    // If no bullet points were found, check if it's a paragraph with multiple sentences.
    if (recommendationItems.length === 0) {
        const sentences = recommendations.match(/[^.!?]+[.!?]+/g);
        // If there are multiple sentences, treat them as list items. Otherwise, it will be rendered as a single paragraph below.
        if (sentences && sentences.length > 1) {
            recommendationItems = sentences.map(s => s.trim());
        }
    }
    
    // If it's still just a single line/sentence, render as a paragraph.
    if (recommendationItems.length === 0) {
        return (
             <p className="text-brand-text-secondary leading-relaxed">{recommendations}</p>
        )
    }

    return (
        <ul className="space-y-3 text-brand-text-secondary">
            {recommendationItems.map((rec, index) => {
                // If the item came from a bulleted list, remove the bullet. Otherwise, display as is.
                const text = rec.trim().startsWith('-') || rec.trim().startsWith('*') ? rec.substring(1).trim() : rec.trim();
                
                if (!text) return null; // Don't render empty items

                return (
                     <li key={index} className="flex items-start">
                        <svg className="h-5 w-5 text-green-500 flex-shrink-0 mr-2 mt-0.5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                       <span>{text}</span>
                    </li>
                );
            })}
        </ul>
    );
};

const MealPlanList: React.FC<{ mealPlan: string }> = ({ mealPlan }) => {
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


const TodaysRecommendationView: React.FC<TodaysRecommendationViewProps> = ({ data, isLoading, error }) => {
    if (isLoading) {
        return (
            <Card>
                <div className="text-center py-20">
                    <div className="flex justify-center items-center gap-2 text-brand-text-secondary">
                        <svg className="animate-spin h-6 w-6 text-brand-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <span>Generating your personalized plan...</span>
                    </div>
                </div>
            </Card>
        );
    }

    if (error) {
         return <div className="mt-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-xl" role="alert">{error}</div>
    }

    if (!data) {
        return (
          <Card>
            <div className="text-center py-20">
              <h3 className="text-lg font-semibold text-brand-text-main">Get Your Daily Recommendations</h3>
              <p className="text-brand-text-secondary mt-2">Submit your daily log in the 'Track' tab to get your personalized food and exercise recommendations for today.</p>
            </div>
          </Card>
        );
    }

    return (
        <div className="space-y-6 animate-fade-in">
            <Card>
                <div className="flex items-center gap-3 mb-3">
                     <div className="flex-shrink-0 bg-brand-primary-light p-2 rounded-full">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-brand-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                    </div>
                    <h3 className="text-xl font-bold text-brand-text-main">Today's AI Health Insight</h3>
                </div>
                <div className="bg-brand-primary-light/50 p-4 rounded-lg border-l-4 border-brand-primary">
                    <p className="text-brand-text-secondary leading-relaxed">{data.insight}</p>
                 </div>
            </Card>
            <Card>
                <div className="flex items-center gap-3 mb-3">
                    <div className="flex-shrink-0 bg-green-100 p-2 rounded-full">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                    </div>
                    <h3 className="text-xl font-bold text-brand-text-main">Personalized Recommendations</h3>
                </div>
                 <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
                    <RecommendationList recommendations={data.recommendations} />
                 </div>
            </Card>

            {data.mealPlan && (
                <Card>
                    <div className="flex items-center gap-3 mb-3">
                        <div className="flex-shrink-0 bg-blue-100 p-2 rounded-full">
                           <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold text-brand-text-main">AI Chef: Today's Meal Ideas</h3>
                    </div>
                    <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
                        <MealPlanList mealPlan={data.mealPlan} />
                    </div>
                </Card>
            )}
        </div>
    );
};

export default TodaysRecommendationView;