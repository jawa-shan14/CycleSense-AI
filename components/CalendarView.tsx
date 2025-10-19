
import React, { useState, useMemo } from 'react';
import { HistoricalData, PCOD_RISK } from '../types';
import Card from './ui/Card';

interface CalendarViewProps {
  data: HistoricalData[];
  selectedDate: string | null;
  onDateSelect: (date: string) => void;
}

const CalendarView: React.FC<CalendarViewProps> = ({ data, selectedDate, onDateSelect }) => {
  const [displayDate, setDisplayDate] = useState(() => {
    if (selectedDate) {
        return new Date(selectedDate + 'T00:00:00');
    }
    if (data.length > 0) {
      const lastDate = data[data.length - 1].date;
      return new Date(lastDate + 'T00:00:00');
    }
    return new Date();
  });

  const loggedDataMap = useMemo(() => {
    const map = new Map<string, { risk: PCOD_RISK }>();
    data.forEach(log => map.set(log.date, { risk: log.pcodRisk }));
    return map;
  }, [data]);

  const handlePrevMonth = () => {
    setDisplayDate(new Date(displayDate.getFullYear(), displayDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setDisplayDate(new Date(displayDate.getFullYear(), displayDate.getMonth() + 1, 1));
  };

  const renderCalendar = () => {
    const month = displayDate.getMonth();
    const year = displayDate.getFullYear();
    const firstDayOfMonth = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const days = [];
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(<div key={`empty-${i}`} className="w-10 h-10"></div>);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const dateString = date.toISOString().split('T')[0];
      const logData = loggedDataMap.get(dateString);
      const hasLog = !!logData;
      const isSelected = selectedDate === dateString;
      
      let buttonClass = 'relative w-10 h-10 flex items-center justify-center rounded-full transition-colors';
      if (hasLog) {
        if (isSelected) {
          buttonClass += ' bg-brand-primary text-white font-bold';
        } else {
          buttonClass += ' bg-brand-primary-light text-brand-primary hover:bg-brand-primary/20 cursor-pointer';
        }
      } else {
        buttonClass += ' text-gray-400 cursor-default';
      }

      days.push(
        <button
          key={day}
          disabled={!hasLog}
          onClick={() => onDateSelect(dateString)}
          className={buttonClass}
          aria-label={`Data for ${date.toLocaleDateString()}`}
        >
          {day}
          {hasLog && (logData.risk === PCOD_RISK.MEDIUM || logData.risk === PCOD_RISK.HIGH) && (
            <span className={`absolute bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full ${
                logData.risk === PCOD_RISK.HIGH ? 'bg-status-unbalanced' : 'bg-status-attention'
            }`}></span>
          )}
        </button>
      );
    }
    return days;
  };

  return (
    <Card>
      <div className="flex justify-between items-center mb-4">
        <button onClick={handlePrevMonth} className="p-2 rounded-full hover:bg-gray-100" aria-label="Previous month">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
        </button>
        <h3 className="font-semibold text-brand-text-main">
          {displayDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
        </h3>
        <button onClick={handleNextMonth} className="p-2 rounded-full hover:bg-gray-100" aria-label="Next month">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" /></svg>
        </button>
      </div>
      <div className="grid grid-cols-7 gap-y-2 text-center text-sm text-brand-text-secondary mb-2">
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(day => <div key={day}>{day}</div>)}
      </div>
      <div className="grid grid-cols-7 gap-y-2 place-items-center">
        {renderCalendar()}
      </div>
    </Card>
  );
};

export default CalendarView;
