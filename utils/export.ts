
import { HistoricalData } from '../types';

export const exportToCSV = (data: HistoricalData[]) => {
  if (data.length === 0) return;

  const headers = [
    'date', 'day', 'healthScore', 'pcodRisk',
    'hairTexture', 'skinHealth', 'nailCondition',
    'sleepDuration', 'stressLevel', 'waterIntake', 'exerciseDuration',
    'menstrualFlow', 'cycleRegularity', 'dietType', 'junkFoodFrequency',
    'insight', 'recommendations'
  ];

  const csvRows = [headers.join(',')];

  data.forEach(row => {
    const values = headers.map(header => {
      // Ensure the property exists before trying to access it
      const value = header in row ? row[header as keyof typeof row] : '';
      const escaped = ('' + value)
        .replace(/"/g, '""') // Escape double quotes
        .replace(/\n/g, ' '); // Replace newlines with spaces
      return `"${escaped}"`;
    });
    csvRows.push(values.join(','));
  });

  const csvString = csvRows.join('\n');
  const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  
  const a = document.createElement('a');
  a.setAttribute('hidden', '');
  a.setAttribute('href', url);
  a.setAttribute('download', `cyclesense_health_data_${new Date().toISOString().split('T')[0]}.csv`);
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};
