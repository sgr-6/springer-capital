import { NextResponse } from 'next/server';
import type { SalesData } from '@/types';

const generateMockData = (): SalesData[] => {
  const years = [2022, 2023, 2024];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const data: SalesData[] = [];

  years.forEach(year => {
    months.forEach((month, index) => {
      data.push({
        id: `${year}-${index}`,
        month,
        year,
        sales: Math.floor(Math.random() * 8000) + 2000,
        revenue: Math.floor(Math.random() * 50000) + 10000,
      });
    });
  });

  return data;
};

export async function GET() {
  await new Promise((resolve) => setTimeout(resolve, 500));
  const data = generateMockData();
  return NextResponse.json(data);
}
