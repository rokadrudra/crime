import React from 'react';
import ReactECharts from 'echarts-for-react';
import { accused, cases, districts } from '../../services/mockData';
import { ShieldAlert, UserX, AlertTriangle, AlertCircle } from 'lucide-react';

export const AccusedAnalytics: React.FC = () => {
  // Aggregate Metrics
  const totalAccusedCount = accused.length;
  const repeatOffendersCount = accused.filter(a => a.is_repeat_offender).length;
  const avgRiskScore = Math.round(accused.reduce((acc, curr) => acc + curr.risk_score, 0) / totalAccusedCount);

  // Age Distribution
  const ageBuckets = { 'Under 18': 0, '18-25': 0, '26-35': 0, '36-50': 0, 'Over 50': 0, 'Corporate/Unknown': 0 };
  accused.forEach(a => {
    if (a.age === 0) ageBuckets['Corporate/Unknown']++;
    else if (a.age < 18) ageBuckets['Under 18']++;
    else if (a.age <= 25) ageBuckets['18-25']++;
    else if (a.age <= 35) ageBuckets['26-35']++;
    else if (a.age <= 50) ageBuckets['36-50']++;
    else ageBuckets['Over 50']++;
  });

  const ageChartOption = {
    title: { text: 'Accused Age Groups', left: 'center', textStyle: { color: '#0f1d31', fontSize: 13 } },
    tooltip: { trigger: 'axis' },
    xAxis: { type: 'category', data: Object.keys(ageBuckets), axisLabel: { rotate: 15 } },
    yAxis: { type: 'value', minInterval: 1 },
    series: [{
      name: 'Accused',
      type: 'bar',
      data: Object.values(ageBuckets),
      itemStyle: { color: '#8eafd6', borderRadius: [4, 4, 0, 0] }
    }]
  };

  // Arrest status
  const statusCounts: Record<string, number> = {};
  accused.forEach(a => {
    statusCounts[a.arrest_status] = (statusCounts[a.arrest_status] || 0) + 1;
  });

  const statusChartOption = {
    title: { text: 'Custody & Arrest Status', left: 'center', textStyle: { color: '#0f1d31', fontSize: 13 } },
    tooltip: { trigger: 'item' },
    legend: { bottom: '0', left: 'center' },
    series: [{
      name: 'Status',
      type: 'pie',
      radius: ['50%', '70%'],
      data: Object.entries(statusCounts).map(([name, value]) => ({ name, value })),
      color: ['#15803d', '#ff620a', '#cca115', '#b8860b', '#4b5563']
    }]
  };

  // District wise accused
  const districtAccused: Record<string, number> = {};
  accused.forEach(a => {
    const c = cases.find(cs => cs.case_id === a.case_id);
    if (c) {
      const d = districts.find(ds => ds.district_id === c.district_id);
      const name = d?.district_name || 'Other';
      districtAccused[name] = (districtAccused[name] || 0) + 1;
    }
  });

  const districtChartOption = {
    title: { text: 'Accused by District', left: 'center', textStyle: { color: '#0f1d31', fontSize: 13 } },
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    xAxis: { type: 'value', minInterval: 1 },
    yAxis: { type: 'category', data: Object.keys(districtAccused) },
    series: [{
      name: 'Accused count',
      type: 'bar',
      data: Object.values(districtAccused),
      itemStyle: { color: '#1d375a' }
    }]
  };

  // Risk Rating Grouping
  const highRiskAccused = [...accused]
    .filter(a => a.risk_score > 70)
    .sort((a, b) => b.risk_score - a.risk_score);

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="border-b border-gray-200 pb-4 no-print">
        <h2 className="text-xl font-bold text-gov-blue-950">Suspect & Accused Intelligence Ledger</h2>
        <p className="text-xs text-gov-text-secondary">Analysis of criminal demographics, risk profiling, and repeat offenders</p>
      </div>

      {/* KPI Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-4 border border-l-4 border-l-gov-blue-900 border-gray-200 rounded shadow-sm flex items-center justify-between card-print">
          <div>
            <span className="text-[10px] font-bold text-gray-500 block uppercase">Accused Catalogued</span>
            <span className="text-2xl font-bold text-gov-blue-950 font-mono">{totalAccusedCount}</span>
            <span className="text-[10px] text-gray-400 block mt-0.5">Total linked suspects</span>
          </div>
          <div className="p-3 bg-gov-blue-50 text-gov-blue-900 rounded">
            <UserX className="h-6 w-6" />
          </div>
        </div>

        <div className="bg-white p-4 border border-l-4 border-l-red-600 border-gray-200 rounded shadow-sm flex items-center justify-between card-print">
          <div>
            <span className="text-[10px] font-bold text-gray-500 block uppercase">Repeat Offenders</span>
            <span className="text-2xl font-bold text-red-600 font-mono">{repeatOffendersCount}</span>
            <span className="text-[10px] text-red-500 font-semibold block mt-0.5">Active monitoring required</span>
          </div>
          <div className="p-3 bg-red-50 text-red-600 rounded">
            <ShieldAlert className="h-6 w-6" />
          </div>
        </div>

        <div className="bg-white p-4 border border-l-4 border-l-gov-gold-600 border-gray-200 rounded shadow-sm flex items-center justify-between card-print">
          <div>
            <span className="text-[10px] font-bold text-gray-500 block uppercase">Average Risk Score</span>
            <span className="text-2xl font-bold text-gov-gold-600 font-mono">{avgRiskScore}%</span>
            <span className="text-[10px] text-gray-400 block mt-0.5">Based on recidivism MO</span>
          </div>
          <div className="p-3 bg-gov-gold-50 text-gov-gold-600 rounded">
            <AlertTriangle className="h-6 w-6" />
          </div>
        </div>
      </div>

      {/* Visualizations Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white p-4 border border-gray-200 rounded shadow-sm flex flex-col justify-center min-h-[300px] card-print">
          <ReactECharts option={ageChartOption} style={{ width: '100%', height: '280px' }} />
        </div>
        <div className="bg-white p-4 border border-gray-200 rounded shadow-sm flex flex-col justify-center min-h-[300px] card-print">
          <ReactECharts option={statusChartOption} style={{ width: '100%', height: '280px' }} />
        </div>
        <div className="bg-white p-4 border border-gray-200 rounded shadow-sm flex flex-col justify-center min-h-[300px] card-print">
          <ReactECharts option={districtChartOption} style={{ width: '100%', height: '280px' }} />
        </div>
      </div>

      {/* Lists Section: Repeat Offenders & High Risk Suspects */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* High Risk Offenders */}
        <div className="bg-white border border-gray-200 rounded shadow-sm card-print">
          <div className="bg-gov-blue-900 text-white px-4 py-3 font-semibold text-xs flex justify-between items-center rounded-t">
            <span>HIGH RISK OFFENDERS (RISK SCORE &gt; 70%)</span>
            <AlertCircle className="h-4.5 w-4.5 text-red-400" />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-gray-200 font-bold text-gov-blue-950">
                  <th className="p-3">Suspect Name</th>
                  <th className="p-3">Arrest Status</th>
                  <th className="p-3 text-center">Prior Cases</th>
                  <th className="p-3 text-center">Risk Index</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {highRiskAccused.map((a) => (
                  <tr key={a.accused_id} className="hover:bg-slate-50">
                    <td className="p-3 font-bold text-gov-blue-950">{a.name}</td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                        a.arrest_status === 'Arrested' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {a.arrest_status}
                      </span>
                    </td>
                    <td className="p-3 text-center font-bold">{a.prior_cases_count}</td>
                    <td className="p-3 text-center font-mono font-bold text-red-600">{a.risk_score}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Master Accused Registry */}
        <div className="bg-white border border-gray-200 rounded shadow-sm card-print">
          <div className="bg-gov-blue-900 text-white px-4 py-3 font-semibold text-xs rounded-t">
            ACCUSED PROFILE INDEX
          </div>
          <div className="overflow-y-auto max-h-[300px] divide-y divide-gray-100">
            {accused.map((a) => {
              const c = cases.find(cs => cs.case_id === a.case_id);
              return (
                <div key={a.accused_id} className="p-3 text-xs flex justify-between items-center hover:bg-slate-50">
                  <div>
                    <div className="font-bold text-gov-blue-950">{a.name}</div>
                    <div className="text-[10px] text-gray-500">
                      Age: {a.age > 0 ? a.age : 'N/A'} • Gender: {a.gender} • FIR: <span className="font-semibold text-gov-blue-700">{c?.crime_no}</span>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                      a.is_repeat_offender ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-600'
                    }`}>
                      {a.is_repeat_offender ? 'Repeat' : 'First Offender'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
