import React from 'react';
import Card from '../ui/Card';

interface HealthBalanceScoreCardProps {
    score: number;
}

const HealthBalanceScoreCard: React.FC<HealthBalanceScoreCardProps> = ({ score }) => {
    const getStatusInfo = () => {
        if (score >= 70) {
            return { text: 'Healthy', color: 'text-status-healthy', bgColor: 'bg-status-healthy' };
        }
        if (score >= 50) {
            return { text: 'Attention', color: 'text-status-attention', bgColor: 'bg-status-attention' };
        }
        return { text: 'Unbalanced', color: 'text-status-unbalanced', bgColor: 'bg-status-unbalanced' };
    };

    const status = getStatusInfo();

    return (
        <Card className="flex flex-col">
             <div className="flex items-center mb-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-brand-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
                <h3 className="text-lg font-bold text-brand-text-main ml-2">Health Balance Score</h3>
            </div>
            <p className="text-sm text-brand-text-secondary mb-4">Overall wellness indicator</p>

            <div className="text-center my-4">
                <span className={`text-5xl font-bold ${status.color}`}>{score}</span>
                <span className="text-lg text-brand-text-secondary"> out of 100</span>
                <p className={`font-semibold mt-1 ${status.color}`}>{status.text}</p>
            </div>
            
            <div className="w-full bg-gray-200 rounded-full h-2.5 mb-2">
                <div className={`${status.bgColor} h-2.5 rounded-full`} style={{ width: `${score}%` }}></div>
            </div>
            <p className="text-right text-sm font-medium text-brand-text-secondary">Progress: {score}%</p>
            
            <div className="mt-auto pt-4 flex justify-between text-xs text-brand-text-secondary">
                <span className="text-status-unbalanced font-medium">0-49 Unbalanced</span>
                <span className="text-status-attention font-medium">50-69 Attention</span>
                <span className="text-status-healthy font-medium">70-100 Healthy</span>
            </div>
        </Card>
    );
};

export default HealthBalanceScoreCard;