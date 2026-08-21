'use client';

import React, { useMemo } from 'react';
import { 
  BarChart, Bar, 
  LineChart, Line, 
  PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer 
} from 'recharts';
import type { SalesData } from '@/types';
import type { ChartType } from '../molecules/ChartControls';

interface SalesChartProps {
  data: SalesData[];
  chartType: ChartType;
  threshold: number;
}

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4', '#84cc16'];

export const SalesChart: React.FC<SalesChartProps> = ({ data, chartType, threshold }) => {
  // Apply threshold filter dynamically
  const filteredData = useMemo(() => {
    if (!threshold) return data;
    return data.filter(item => item.sales >= threshold);
  }, [data, threshold]);

  if (!filteredData.length) {
    return (
      <div className="flex items-center justify-center h-[400px] w-full border-2 border-dashed border-gray-200 rounded-xl bg-gray-50 text-gray-500">
        No data matches the current threshold ({threshold}).
      </div>
    );
  }

  const renderChart = () => {
    switch (chartType) {
      case 'bar':
        return (
          <BarChart data={filteredData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
            <XAxis dataKey="id" tickLine={false} axisLine={false} tick={{fill: '#6b7280', fontSize: 12}} />
            <YAxis tickLine={false} axisLine={false} tick={{fill: '#6b7280', fontSize: 12}} />
            <Tooltip 
              cursor={{fill: '#f3f4f6'}}
              contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
            />
            <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
            <Bar dataKey="sales" name="Sales Unit" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            <Bar dataKey="revenue" name="Revenue ($)" fill="#10b981" radius={[4, 4, 0, 0]} />
          </BarChart>
        );
      case 'line':
        return (
          <LineChart data={filteredData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
            <XAxis dataKey="id" tickLine={false} axisLine={false} tick={{fill: '#6b7280', fontSize: 12}} />
            <YAxis tickLine={false} axisLine={false} tick={{fill: '#6b7280', fontSize: 12}} />
            <Tooltip 
              contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
            />
            <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
            <Line type="monotone" dataKey="sales" name="Sales Unit" stroke="#3b82f6" strokeWidth={3} activeDot={{ r: 8 }} />
            <Line type="monotone" dataKey="revenue" name="Revenue ($)" stroke="#10b981" strokeWidth={3} />
          </LineChart>
        );
      case 'pie':
        const pieData = filteredData.reduce((acc, curr) => {
          const yearItem = acc.find(item => item.name === curr.year.toString());
          if (yearItem) {
            yearItem.value += curr.sales;
          } else {
            acc.push({ name: curr.year.toString(), value: curr.sales });
          }
          return acc;
        }, [] as { name: string; value: number }[]);

        return (
          <PieChart margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <Tooltip 
              contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
            />
            <Legend iconType="circle" />
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              innerRadius={80}
              outerRadius={120}
              paddingAngle={5}
              dataKey="value"
              nameKey="name"
              label
            >
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
          </PieChart>
        );
    }
  };

  return (
    <div className="w-full h-[400px] bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
      <h3 className="text-lg font-semibold text-gray-800 mb-6">Sales Performance Overview</h3>
      <ResponsiveContainer width="100%" height="85%">
        {renderChart()}
      </ResponsiveContainer>
    </div>
  );
};
