import React from 'react';
import ReactECharts from 'echarts-for-react';
import { cases, crimeHeads, gravityOffences } from '../../services/mockData';
import { Sparkles, AlertOctagon, TrendingDown } from 'lucide-react';

export const CrimeAnalytics: React.FC = () => {
  // Heinous vs Non-Heinous (based on gravity)
  const heinousCount = cases.filter(c => {
    const grav = gravityOffences.find(g => g.gravity_id === c.gravity_id);
    return grav?.gravity_name === 'Heinous';
  }).length;
  
  const nonHeinousCount = cases.length - heinousCount;

  // Heinous vs Non-Heinous Donut Option
  const heinousDonutOption = {
    title: { text: 'Heinous vs Non-Heinous Ratios', left: 'center', textStyle: { color: '#0f1d31', fontSize: 13 } },
    tooltip: { trigger: 'item' },
    legend: { bottom: '0', left: 'center' },
    series: [{
      name: 'Gravity',
      type: 'pie',
      radius: ['45%', '70%'],
      data: [
        { name: 'Heinous Offences', value: heinousCount },
        { name: 'Non-Heinous Offences', value: nonHeinousCount }
      ],
      color: ['#ff620a', '#1d375a']
    }]
  };

  // Major Crime Heads breakdown
  const headCounts: Record<string, number> = {};
  cases.forEach(c => {
    const ch = crimeHeads.find(h => h.crime_head_id === c.crime_head_id);
    const name = ch?.crime_head_name.split(' (')[0] || 'Other';
    headCounts[name] = (headCounts[name] || 0) + 1;
  });

  const majorHeadsChartOption = {
    title: { text: 'Crime Volume by Head', left: 'center', textStyle: { color: '#0f1d31', fontSize: 13 } },
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    grid: { left: '3%', right: '4%', bottom: '5%', top: '15%', containLabel: true },
    xAxis: { type: 'value', minInterval: 1 },
    yAxis: { type: 'category', data: Object.keys(headCounts) },
    series: [{
      name: 'Cases',
      type: 'bar',
      data: Object.values(headCounts),
      itemStyle: { color: '#cca115' }
    }]
  };

  // Trend analysis (Monthly history + AI Forecasting dotted prediction)
  const months = ['Jan 2026', 'Feb 2026', 'Mar 2026', 'Apr 2026 (Est)', 'May 2026 (Est)', 'Jun 2026 (Est)'];
  const actualTrend = [5, 6, 7, null, null, null];
  const projectedTrend = [5, 6, 7, 6.2, 5.8, 5.0];

  const trendLineOption = {
    title: { text: 'Crime Trend & AI Forecasting Model', left: 'center', textStyle: { color: '#0f1d31', fontSize: 13 } },
    tooltip: { trigger: 'axis' },
    legend: { bottom: '0', data: ['Actual Filings', 'AI Projection'] },
    xAxis: { type: 'category', data: months },
    yAxis: { type: 'value', minInterval: 1 },
    series: [
      {
        name: 'Actual Filings',
        type: 'line',
        data: actualTrend,
        lineStyle: { width: 3 },
        itemStyle: { color: '#1d375a' }
      },
      {
        name: 'AI Projection',
        type: 'line',
        data: projectedTrend,
        lineStyle: { width: 2, type: 'dashed' },
        itemStyle: { color: '#ff620a' }
      }
    ]
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="border-b border-gray-200 pb-4 no-print">
        <h2 className="text-xl font-bold text-gov-blue-950">Crime Pattern & Forecasting Analytics</h2>
        <p className="text-xs text-gov-text-secondary">Predictive analysis, statistical modeling, and growth forecasting</p>
      </div>

      {/* Grid of widgets */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Heinous/Non-heinous donut */}
        <div className="bg-white p-4 border border-gray-200 rounded shadow-sm flex flex-col justify-center min-h-[300px] card-print">
          <ReactECharts option={heinousDonutOption} style={{ width: '100%', height: '280px' }} />
        </div>

        {/* Major heads bar */}
        <div className="bg-white p-4 border border-gray-200 rounded shadow-sm flex flex-col justify-center min-h-[300px] card-print">
          <ReactECharts option={majorHeadsChartOption} style={{ width: '100%', height: '280px' }} />
        </div>

        {/* AI Trend and Projection */}
        <div className="bg-white p-4 border border-gray-200 rounded shadow-sm flex flex-col justify-center min-h-[300px] card-print">
          <ReactECharts option={trendLineOption} style={{ width: '100%', height: '280px' }} />
        </div>
      </div>

      {/* AI Anomaly & Predictions Summary */}
      <div className="bg-[#f0f4f9] border border-blue-200 p-4 rounded shadow-sm card-print">
        <div className="flex items-center gap-2 font-bold text-gov-blue-950 text-xs border-b border-blue-200 pb-2 mb-2">
          <Sparkles className="h-4.5 w-4.5 text-[#cca115]" />
          <span>SCRB PREDICTIVE INTELLIGENCE & FORECASTING DIGEST</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-gov-blue-900 font-bold">
              <TrendingDown className="h-4 w-4 text-green-600 animate-pulse" />
              <span>Projected Trend: Decline In Property Offenses</span>
            </div>
            <p className="text-slate-700 leading-relaxed">
              Based on historical data (2025-2026), property-related crimes are projected to experience a <b>12% reduction</b> over the next quarter due to winter shift and heightened patrol deployment in Bengaluru City limits.
            </p>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-gov-blue-900 font-bold">
              <AlertOctagon className="h-4 w-4 text-red-500 animate-bounce" />
              <span>Cyber extortion surge alert</span>
            </div>
            <p className="text-slate-700 leading-relaxed">
              UPI payment and identity phishing records in Koramangala PS and Indiranagar PS indicate an anomaly (density spike). High probability of repetitive digital fraud groups operating in proximity. Multi-station coordinated surveillance advised.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
