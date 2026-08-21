'use client';

import React, { useState, useEffect } from 'react';
import { DashboardLayout } from '@/components/templates/DashboardLayout';
import { ChartControls, type ChartType } from '@/components/molecules/ChartControls';
import { SalesChart } from '@/components/organisms/SalesChart';
import type { SalesData } from '@/types';
import { Loader2, AlertCircle } from 'lucide-react';

export default function DashboardPage() {
  const [data, setData] = useState<SalesData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const [chartType, setChartType] = useState<ChartType>('bar');
  const [thresholdInput, setThresholdInput] = useState('');

  useEffect(() => {
    const fetchSalesData = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const response = await fetch('/api/sales');
        if (!response.ok) {
          throw new Error('Failed to fetch sales data');
        }
        const jsonData = await response.json();
        setData(jsonData);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An unknown error occurred');
      } finally {
        setIsLoading(false);
      }
    };

    fetchSalesData();
  }, []);

  const parsedThreshold = thresholdInput ? parseInt(thresholdInput, 10) : 0;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <ChartControls
          currentChartType={chartType}
          onChartTypeChange={setChartType}
          threshold={thresholdInput}
          onThresholdChange={setThresholdInput}
        />

        {isLoading ? (
          <div className="w-full h-[400px] bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col items-center justify-center gap-3">
            <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
            <p className="text-gray-500 font-medium animate-pulse">Loading sales insights...</p>
          </div>
        ) : error ? (
          <div className="w-full bg-red-50 border border-red-200 rounded-xl p-6 flex items-start gap-4">
            <AlertCircle className="h-6 w-6 text-red-500 shrink-0" />
            <div>
              <h3 className="text-red-800 font-semibold text-lg">Data Fetching Failed</h3>
              <p className="text-red-600 mt-1">{error}</p>
              <button 
                onClick={() => window.location.reload()}
                className="mt-4 px-4 py-2 bg-red-100 hover:bg-red-200 text-red-800 rounded-md font-medium transition-colors text-sm"
              >
                Try Again
              </button>
            </div>
          </div>
        ) : (
          <SalesChart 
            data={data}
            chartType={chartType}
            threshold={parsedThreshold}
          />
        )}
      </div>
    </DashboardLayout>
  );
}
