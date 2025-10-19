import React from 'react';
import { PCOD_RISK } from '../../types';
import Card from '../ui/Card';

interface PcodRiskCardProps {
    risk: PCOD_RISK;
}

const PcodRiskCard: React.FC<PcodRiskCardProps> = ({ risk }) => {
    const riskInfo = {
        [PCOD_RISK.LOW]: {
            color: 'text-status-healthy',
            text: 'Your current health patterns show minimal PCOD risk indicators.',
            actions: ['Maintain current healthy lifestyle', 'Continue regular exercise routine', 'Keep stress levels manageable'],
        },
        [PCOD_RISK.MEDIUM]: {
            color: 'text-status-attention',
            text: 'Some patterns suggest a medium PCOD risk. Paying attention to lifestyle factors is advised.',
            actions: ['Focus on a balanced, low-GI diet', 'Ensure 7-8 hours of quality sleep', 'Consider consulting a healthcare professional'],
        },
        [PCOD_RISK.HIGH]: {
            color: 'text-status-unbalanced',
            text: 'Multiple patterns align with high PCOD risk indicators. Proactive steps are recommended.',
            actions: ['Prioritize stress management techniques', 'Avoid processed foods and excess sugar', 'It is highly recommended to consult a doctor for a professional diagnosis'],
        },
    };

    const currentRisk = riskInfo[risk];

    return (
        <Card className="lg:col-span-2">
            <div className="flex items-center mb-2">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-status-healthy" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h3 className="text-lg font-bold text-brand-text-main ml-2">PCOD Risk Analysis</h3>
            </div>
            <p className="text-sm text-brand-text-secondary mb-6">AI-based hormonal health assessment</p>

            <div className="text-center mb-6">
                <p className={`text-3xl font-bold ${currentRisk.color}`}>{risk} Risk</p>
                <p className="mt-2 text-brand-text-secondary max-w-md mx-auto">{currentRisk.text}</p>
            </div>

            <div>
                <h4 className="font-semibold text-brand-text-main mb-3">Recommended Actions:</h4>
                <ul className="space-y-2">
                    {currentRisk.actions.map((action, index) => (
                        <li key={index} className="flex items-start">
                            <svg className="h-5 w-5 text-brand-primary flex-shrink-0 mr-2 mt-0.5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                            <span className="text-brand-text-secondary">{action}</span>
                        </li>
                    ))}
                </ul>
            </div>
            
            <div className="mt-6 bg-yellow-50 border border-yellow-200 text-yellow-800 text-sm rounded-lg p-3">
                <strong>Note:</strong> This is an AI-based assessment and not a medical diagnosis. Please consult healthcare professionals for accurate medical advice.
            </div>
        </Card>
    );
};

export default PcodRiskCard;