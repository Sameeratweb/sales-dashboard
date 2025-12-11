export interface MonthlySales {
  month: string;
  sales: number;
  year: number;
}

export interface YearlySalesData {
  year: number;
  totalSales: number;
  monthlyData: MonthlySales[];
}

export interface SalesData {
  [year: number]: YearlySalesData;
}
