import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { DailyLog, HealthMetrics } from '../../types';

interface HealthTrendChartProps {
  data: (DailyLog & HealthMetrics)[];
}

const HealthTrendChart: React.FC<HealthTrendChartProps> = ({ data }) => {
  const chartData = data.slice(-7).map(log => ({
    name: new Date(log.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    'Health Score': log.healthScore,
  }));

  return (
    <div style={{ width: '100%', height: 250 }}>
        <ResponsiveContainer>
            <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                    <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#7c3aed" stopOpacity={0}/>
                    </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.3} />
                <XAxis dataKey="name" stroke="#6b7280" />
                <YAxis stroke="#6b7280" domain={[Math.min(...chartData.map(d => d['Health Score'])) - 10, 100]}/>
                <Tooltip />
                <Area type="monotone" dataKey="Health Score" stroke="#7c3aed" fillOpacity={1} fill="url(#colorScore)" strokeWidth={2} />
            </AreaChart>
        </ResponsiveContainer>
    </div>
  );
};

export default HealthTrendChart;