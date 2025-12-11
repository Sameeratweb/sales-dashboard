'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, PieLabelRenderProps } from 'recharts';
import { YearlySalesData } from '@/types/sales';
import { ChartType } from '@/types/chart';

interface PieDataPoint {
  name: string;
  value: number;
  [key: string]: any;
}

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899', '#14B8A6', '#F97316', '#6366F1', '#8B5CF6', '#EC4899', '#14B8A6'];

const textColor = '#1F2937';
const gridColor = '#E5E7EB';
const tooltipBg = '#FFFFFF';
const tooltipBorder = '#E5E7EB';

interface SalesChartProps {
  data: YearlySalesData;
  threshold: number;
  chartType: ChartType;
}

const SalesChart = ({ data, threshold, chartType }: SalesChartProps) => {
  const filteredData = data.monthlyData
    .filter(item => item.sales >= threshold)
    .map(item => ({
      ...item,
      value: item.sales,
      name: item.month
    }));

  const renderTooltip = (props: any) => {
    const { active, payload } = props;
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-gray-800 p-3 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg">
          <p className="font-medium text-gray-900 dark:text-white">{payload[0].payload.month} {data.year}</p>
          <p className="text-blue-600 dark:text-blue-400">
            ${payload[0].value.toLocaleString()}
          </p>
        </div>
      );
    }
    return null;
  };

  const renderChart = () => {
    switch (chartType) {
      case 'bar':
        return (
          <BarChart data={filteredData}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
            <XAxis 
              dataKey="month" 
              tick={{ fill: textColor, fontSize: 12 }}
              axisLine={{ stroke: gridColor }}
              tickLine={{ stroke: gridColor }}
            />
            <YAxis 
              tick={{ fill: textColor, fontSize: 12 }}
              axisLine={{ stroke: gridColor }}
              tickLine={{ stroke: gridColor }}
            />
            <Tooltip 
              content={renderTooltip}
              cursor={{ fill: 'rgba(59, 130, 246, 0.1)' }}
            />
            <Legend />
            <Bar 
              dataKey="sales" 
              name={`Sales (${data.year})`} 
              fill="#3B82F6" 
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        );
      case 'line':
        return (
          <LineChart data={filteredData}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
            <XAxis 
              dataKey="month" 
              tick={{ fill: textColor, fontSize: 12 }}
              axisLine={{ stroke: gridColor }}
              tickLine={{ stroke: gridColor }}
            />
            <YAxis 
              tick={{ fill: textColor, fontSize: 12 }}
              axisLine={{ stroke: gridColor }}
              tickLine={{ stroke: gridColor }}
            />
            <Tooltip 
              content={renderTooltip}
              cursor={{ stroke: '#3B82F6', strokeWidth: 1 }}
            />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="sales" 
              name={`Sales (${data.year})`} 
              stroke="#3B82F6" 
              strokeWidth={3}
              dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, fill: '#2563EB' }}
            />
          </LineChart>
        );
      case 'pie':
        return (
          <PieChart>
            <Pie
              data={filteredData as PieDataPoint[]}
              cx="50%"
              cy="50%"
              labelLine={false}
              outerRadius={120}
              dataKey="sales"
              nameKey="month"
              label={(props: PieLabelRenderProps) => {
                const { name = '', percent = 0 } = props;
                const percentage = (percent * 100).toFixed(0);
                return (
                  <text 
                    x={0} 
                    y={0} 
                    dy={8} 
                    textAnchor="middle" 
                    fill={textColor}
                    style={{
                      fontSize: '12px',
                      fontWeight: 500,
                      filter: 'drop-shadow(0 0 2px rgba(255,255,255,0.8))'
                    }}
                  >
                    {`${name}: ${percentage}%`}
                  </text>
                );
              }}
            >
              {filteredData.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={COLORS[index % COLORS.length]} 
                  stroke="#ffffff"
                  strokeWidth={1}
                />
              ))}
            </Pie>
            <Tooltip 
              content={({ payload }) => {
                if (payload && payload[0]) {
                  return (
                    <div className="bg-white dark:bg-gray-800 p-3 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg">
                      <p className="font-medium text-gray-900 dark:text-white">{payload[0].payload.month} {data.year}</p>
                      <p className="text-blue-600 dark:text-blue-400">
                        ${payload[0].value.toLocaleString()}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-300">
                        {((payload[0].payload.sales / data.totalSales) * 100).toFixed(1)}% of total
                      </p>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Legend 
              layout="horizontal"
              verticalAlign="bottom"
              align="center"
              wrapperStyle={{ paddingTop: '20px' }}
              formatter={(value, entry: any, index) => {
                return (
                  <span className="text-sm text-gray-700 dark:text-gray-300">
                    {value}
                  </span>
                );
              }}
            />
          </PieChart>
        );
      default:
        return null;
    }
  };

  return (
    <div className="w-full h-96 mt-4">
      <h3 className="text-lg font-semibold mb-2">{data.year} Sales Data</h3>
      <div className="w-full h-full">
        <ResponsiveContainer width="100%" height="100%">
          {renderChart()}
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default SalesChart;
