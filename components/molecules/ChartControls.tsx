import React from 'react';
import { Button } from '../atoms/Button';
import { Input } from '../atoms/Input';
import { BarChart3, LineChart, PieChart, Filter } from 'lucide-react';

export type ChartType = 'bar' | 'line' | 'pie';

interface ChartControlsProps {
  currentChartType: ChartType;
  onChartTypeChange: (type: ChartType) => void;
  threshold: string;
  onThresholdChange: (value: string) => void;
}

export const ChartControls: React.FC<ChartControlsProps> = ({
  currentChartType,
  onChartTypeChange,
  threshold,
  onThresholdChange
}) => {
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 p-4 bg-white border border-gray-200 rounded-xl shadow-sm mb-6">
      <div className="flex flex-col gap-2 w-full sm:w-auto">
        <label className="text-sm font-medium text-gray-700 flex items-center gap-1.5">
          <Filter size={16} className="text-gray-500" />
          Visualization Type
        </label>
        <div className="flex bg-gray-100 p-1 rounded-lg">
          <Button 
            variant="ghost" 
            size="sm" 
            active={currentChartType === 'bar'} 
            onClick={() => onChartTypeChange('bar')}
            className={currentChartType === 'bar' ? 'bg-white shadow-sm' : ''}
          >
            <BarChart3 size={16} className="mr-2" /> Bar
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            active={currentChartType === 'line'} 
            onClick={() => onChartTypeChange('line')}
            className={currentChartType === 'line' ? 'bg-white shadow-sm' : ''}
          >
            <LineChart size={16} className="mr-2" /> Line
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            active={currentChartType === 'pie'} 
            onClick={() => onChartTypeChange('pie')}
            className={currentChartType === 'pie' ? 'bg-white shadow-sm' : ''}
          >
            <PieChart size={16} className="mr-2" /> Pie
          </Button>
        </div>
      </div>

      <div className="w-full sm:w-64">
        <Input
          type="number"
          label="Sales Threshold Filter"
          placeholder="e.g. 5000"
          value={threshold}
          onChange={(e) => onThresholdChange(e.target.value)}
        />
      </div>
    </div>
  );
};
