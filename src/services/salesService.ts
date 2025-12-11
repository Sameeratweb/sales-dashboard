import { SalesData, YearlySalesData } from '@/types/sales';

// Mock data for sales from 2022 to 2024
const mockSalesData: SalesData = {
  2022: {
    year: 2022,
    totalSales: 1285000,
    monthlyData: [
      { month: 'Jan', sales: 95000, year: 2022 },
      { month: 'Feb', sales: 105000, year: 2022 },
      { month: 'Mar', sales: 98000, year: 2022 },
      { month: 'Apr', sales: 110000, year: 2022 },
      { month: 'May', sales: 120000, year: 2022 },
      { month: 'Jun', sales: 105000, year: 2022 },
      { month: 'Jul', sales: 115000, year: 2022 },
      { month: 'Aug', sales: 125000, year: 2022 },
      { month: 'Sep', sales: 118000, year: 2022 },
      { month: 'Oct', sales: 122000, year: 2022 },
      { month: 'Nov', sales: 135000, year: 2022 },
      { month: 'Dec', sales: 145000, year: 2022 },
    ],
  },
  2023: {
    year: 2023,
    totalSales: 1520000,
    monthlyData: [
      { month: 'Jan', sales: 125000, year: 2023 },
      { month: 'Feb', sales: 118000, year: 2023 },
      { month: 'Mar', sales: 132000, year: 2023 },
      { month: 'Apr', sales: 128000, year: 2023 },
      { month: 'May', sales: 142000, year: 2023 },
      { month: 'Jun', sales: 138000, year: 2023 },
      { month: 'Jul', sales: 145000, year: 2023 },
      { month: 'Aug', sales: 155000, year: 2023 },
      { month: 'Sep', sales: 148000, year: 2023 },
      { month: 'Oct', sales: 152000, year: 2023 },
      { month: 'Nov', sales: 165000, year: 2023 },
      { month: 'Dec', sales: 175000, year: 2023 },
    ],
  },
  2024: {
    year: 2024,
    totalSales: 1850000,
    monthlyData: [
      { month: 'Jan', sales: 155000, year: 2024 },
      { month: 'Feb', sales: 148000, year: 2024 },
      { month: 'Mar', sales: 162000, year: 2024 },
      { month: 'Apr', sales: 158000, year: 2024 },
      { month: 'May', sales: 172000, year: 2024 },
      { month: 'Jun', sales: 168000, year: 2024 },
      { month: 'Jul', sales: 175000, year: 2024 },
      { month: 'Aug', sales: 185000, year: 2024 },
      { month: 'Sep', sales: 178000, year: 2024 },
      { month: 'Oct', sales: 182000, year: 2024 },
      { month: 'Nov', sales: 195000, year: 2024 },
      { month: 'Dec', sales: 205000, year: 2024 },
    ],
  },
};

export const getSalesData = (): SalesData => {
  return mockSalesData;
};

export const getYearlySalesData = (year: number): YearlySalesData | null => {
  return mockSalesData[year] || null;
};

export const getAvailableYears = (): number[] => {
  return Object.keys(mockSalesData).map(Number).sort((a, b) => b - a);
};
