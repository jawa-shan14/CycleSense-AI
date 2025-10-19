
import React from 'react';
import Card from './ui/Card';
import DayDetailView from './DayDetailView';
import CalendarView from './CalendarView';
import { exportToCSV } from '../utils/export';
import { HistoricalData } from '../types';

interface InsightsViewProps {
  data: HistoricalData[];
  selectedDate: string | null;
  onSelectDate: (date: string | null) => void;
}

const InsightsView: React.FC<InsightsViewProps> = ({ data, selectedDate, onSelectDate }) => {
  const selectedDayData = selectedDate ? data.find(d => d.date === selectedDate) ?? null : null;

  const handleExport = () => {
    exportToCSV(data);
  };

  return (
    <div className="space-y-6">
      <Card>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
                <h2 className="text-xl font-bold text-brand-text-main">Your Health History</h2>
                <p className="text-brand-text-secondary text-sm">Review your past logs and insights. Select a day to see details.</p>
            </div>
            <button
                onClick={handleExport}
                className="bg-brand-primary text-white font-semibold py-2 px-4 rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center gap-2"
                disabled={data.length === 0}
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
                Export to CSV
            </button>
        </div>
      </Card>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <CalendarView data={data} selectedDate={selectedDate} onDateSelect={onSelectDate} />
        </div>
        <div className="lg:col-span-2">
          <DayDetailView dayData={selectedDayData} />
        </div>
      </div>
    </div>
  );
};

export default InsightsView;
