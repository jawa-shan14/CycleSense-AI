import React from 'react';
import Card from './ui/Card';
// Fix: The HistoricalData type is exported from `../types.ts`, not `../App.tsx`.
import { HistoricalData } from '../types';


interface HistoryTableProps {
  data: HistoricalData[];
  selectedIndex: number | null;
  onRowClick: (index: number) => void;
}

const HistoryTable: React.FC<HistoryTableProps> = ({ data, selectedIndex, onRowClick }) => {
  return (
    <Card className="p-0 max-h-96 lg:max-h-full overflow-y-auto">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left text-gray-500">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50 sticky top-0">
            <tr>
              <th scope="col" className="px-6 py-3">Date</th>
              <th scope="col" className="px-6 py-3">Score</th>
              <th scope="col" className="px-6 py-3">PCOD Risk</th>
            </tr>
          </thead>
          <tbody>
            {data.length > 0 ? (
                data.slice().reverse().map((log, reverseIndex) => {
                    const originalIndex = data.length - 1 - reverseIndex;
                    return (
                        <tr
                            key={log.date + log.day}
                            onClick={() => onRowClick(originalIndex)}
                            className={`cursor-pointer hover:bg-brand-primary-light border-b ${selectedIndex === originalIndex ? 'bg-brand-primary-light' : 'bg-white'}`}
                        >
                            <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                                {new Date(log.date).toLocaleDateString('en-CA')}
                            </td>
                            <td className="px-6 py-4">{log.healthScore}</td>
                            <td className="px-6 py-4">{log.pcodRisk}</td>
                        </tr>
                    );
                })
            ) : (
                <tr>
                    <td colSpan={3} className="text-center p-8 text-brand-text-secondary">No history found.</td>
                </tr>
            )}
          </tbody>
        </table>
      </div>
    </Card>
  );
};

export default HistoryTable;