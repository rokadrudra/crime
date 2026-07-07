import React from 'react';
import ReactECharts from 'echarts-for-react';
import { victims, cases, districts, crimeHeads } from '../../services/mockData';
import { Users, ShieldAlert, Heart } from 'lucide-react';

export const VictimAnalytics: React.FC = () => {
  // Aggregate Age Groups
  const ageBuckets = { 'Under 18': 0, '18-30': 0, '31-45': 0, '46-60': 0, 'Over 60': 0, 'Unknown/Corporate': 0 };
  victims.forEach(v => {
    if (v.age === 0) ageBuckets['Unknown/Corporate']++;
    else if (v.age < 18) ageBuckets['Under 18']++;
    else if (v.age <= 30) ageBuckets['18-30']++;
    else if (v.age <= 45) ageBuckets['31-45']++;
    else if (v.age <= 60) ageBuckets['46-60']++;
    else ageBuckets['Over 60']++;
  });

  const ageChartOption = {
    title: { text: 'Victim Age Distribution', left: 'center', textStyle: { color: '#0f1d31', fontSize: 13 } },
    tooltip: { trigger: 'axis' },
    xAxis: { type: 'category', data: Object.keys(ageBuckets), axisLabel: { rotate: 20 } },
    yAxis: { type: 'value', minInterval: 1 },
    series: [{
      name: 'Victims',
      type: 'bar',
      data: Object.values(ageBuckets),
      itemStyle: { color: '#284f85', borderRadius: [4, 4, 0, 0] }
    }]
  };

  // Gender Distribution
  const genderCounts: Record<string, number> = {};
  victims.forEach(v => {
    genderCounts[v.gender] = (genderCounts[v.gender] || 0) + 1;
  });

  const genderChartOption = {
    title: { text: 'Victim Gender Split', left: 'center', textStyle: { color: '#0f1d31', fontSize: 13 } },
    tooltip: { trigger: 'item' },
    legend: { bottom: '0', left: 'center' },
    series: [{
      name: 'Gender',
      type: 'pie',
      radius: ['50%', '70%'],
      data: Object.entries(genderCounts).map(([name, value]) => ({ name, value })),
      color: ['#ff620a', '#1d375a', '#cca115']
    }]
  };

  // District wise victims
  const districtVictimCounts: Record<string, number> = {};
  victims.forEach(v => {
    const c = cases.find(cs => cs.case_id === v.case_id);
    if (c) {
      const d = districts.find(ds => ds.district_id === c.district_id);
      const name = d?.district_name || 'Other';
      districtVictimCounts[name] = (districtVictimCounts[name] || 0) + 1;
    }
  });

  const districtChartOption = {
    title: { text: 'Victims by District', left: 'center', textStyle: { color: '#0f1d31', fontSize: 13 } },
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    yAxis: { type: 'category', data: Object.keys(districtVictimCounts) },
    xAxis: { type: 'value', minInterval: 1 },
    series: [{
      name: 'Victims',
      type: 'bar',
      data: Object.values(districtVictimCounts),
      itemStyle: { color: '#cca115' }
    }]
  };

  // Crime Type vs Victims
  const crimeTypeVictims: Record<string, number> = {};
  victims.forEach(v => {
    const c = cases.find(cs => cs.case_id === v.case_id);
    if (c) {
      const ch = crimeHeads.find(h => h.crime_head_id === c.crime_head_id);
      const name = ch?.crime_head_name.split(' (')[0] || 'Other';
      crimeTypeVictims[name] = (crimeTypeVictims[name] || 0) + 1;
    }
  });

  const crimeChartOption = {
    title: { text: 'Victim Ratios by Crime Head', left: 'center', textStyle: { color: '#0f1d31', fontSize: 13 } },
    tooltip: { trigger: 'item' },
    series: [{
      name: 'Crime Head',
      type: 'pie',
      roseType: 'area',
      radius: [15, 80],
      data: Object.entries(crimeTypeVictims).map(([name, value]) => ({ name, value })),
      color: ['#1d375a', '#ff620a', '#cca115', '#15803d', '#4b5563', '#8eafd6']
    }]
  };

  // Injury severity count
  const fatalCount = victims.filter(v => v.injury_type === 'Fatal').length;
  const grievousCount = victims.filter(v => v.injury_type === 'Grievous').length;
  const simpleCount = victims.filter(v => v.injury_type === 'Simple').length;

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="border-b border-gray-200 pb-4 no-print">
        <h2 className="text-xl font-bold text-gov-blue-950">State Victim Analytics Ledger</h2>
        <p className="text-xs text-gov-text-secondary">Analysis of victim demographics, safety, and crime impacts</p>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-4 border border-red-200 border-l-4 border-l-red-600 rounded shadow-sm flex items-center justify-between card-print">
          <div>
            <span className="text-[10px] font-bold text-gray-500 block uppercase">Fatal Casualties</span>
            <span className="text-2xl font-bold text-red-600 font-mono">{fatalCount}</span>
            <span className="text-[10px] text-gray-400 block mt-0.5">High severity case files</span>
          </div>
          <div className="p-3 bg-red-50 text-red-600 rounded">
            <ShieldAlert className="h-6 w-6" />
          </div>
        </div>

        <div className="bg-white p-4 border border-amber-200 border-l-4 border-l-amber-500 rounded shadow-sm flex items-center justify-between card-print">
          <div>
            <span className="text-[10px] font-bold text-gray-500 block uppercase">Grievous Injuries</span>
            <span className="text-2xl font-bold text-amber-600 font-mono">{grievousCount}</span>
            <span className="text-[10px] text-gray-400 block mt-0.5">Medical reports filed</span>
          </div>
          <div className="p-3 bg-amber-50 text-amber-600 rounded">
            <Heart className="h-6 w-6" />
          </div>
        </div>

        <div className="bg-white p-4 border border-blue-200 border-l-4 border-l-blue-600 rounded shadow-sm flex items-center justify-between card-print">
          <div>
            <span className="text-[10px] font-bold text-gray-500 block uppercase">Simple Injuries / Minor</span>
            <span className="text-2xl font-bold text-blue-600 font-mono">{simpleCount}</span>
            <span className="text-[10px] text-gray-400 block mt-0.5">Outpatient treatments</span>
          </div>
          <div className="p-3 bg-blue-50 text-blue-600 rounded">
            <Users className="h-6 w-6" />
          </div>
        </div>
      </div>

      {/* Visualizations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-4 border border-gray-200 rounded shadow-sm flex flex-col justify-center min-h-[300px] card-print">
          <ReactECharts option={ageChartOption} style={{ width: '100%', height: '280px' }} />
        </div>
        <div className="bg-white p-4 border border-gray-200 rounded shadow-sm flex flex-col justify-center min-h-[300px] card-print">
          <ReactECharts option={genderChartOption} style={{ width: '100%', height: '280px' }} />
        </div>
        <div className="bg-white p-4 border border-gray-200 rounded shadow-sm flex flex-col justify-center min-h-[300px] card-print">
          <ReactECharts option={districtChartOption} style={{ width: '100%', height: '280px' }} />
        </div>
        <div className="bg-white p-4 border border-gray-200 rounded shadow-sm flex flex-col justify-center min-h-[300px] card-print">
          <ReactECharts option={crimeChartOption} style={{ width: '100%', height: '280px' }} />
        </div>
      </div>

      {/* Victim Demographics Table */}
      <div className="bg-white border border-gray-200 rounded shadow-sm card-print">
        <div className="bg-gov-blue-900 text-white px-4 py-3 font-semibold text-xs rounded-t">
          VICTIM DEMOGRAPHIC RECORD LISTING
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-100 border-b border-gray-200 text-gov-blue-950 font-bold">
                <th className="p-3">Victim Name</th>
                <th className="p-3">Age / Gender</th>
                <th className="p-3">Case Association</th>
                <th className="p-3">Injury Level</th>
                <th className="p-3">Registered Address</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {victims.map((v) => {
                const c = cases.find(cs => cs.case_id === v.case_id);
                return (
                  <tr key={v.victim_id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-3 font-bold text-gov-blue-950">{v.name}</td>
                    <td className="p-3">{v.age > 0 ? `${v.age} Yrs` : 'N/A'} / {v.gender}</td>
                    <td className="p-3 font-mono font-semibold text-gov-blue-800">{c?.crime_no || 'State Claim'}</td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        v.injury_type === 'Fatal' ? 'bg-red-100 text-red-700' :
                        v.injury_type === 'Grievous' ? 'bg-amber-100 text-amber-700' :
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {v.injury_type}
                      </span>
                    </td>
                    <td className="p-3 text-gray-500">{v.address || 'Not Disclosed'}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
