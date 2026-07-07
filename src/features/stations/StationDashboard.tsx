import React, { useState } from 'react';
import ReactECharts from 'echarts-for-react';
import { units, districts } from '../../services/mockData';
import { Shield, Users, CheckSquare, Trophy } from 'lucide-react';

export const StationDashboard: React.FC = () => {
  const [selectedDistrictId, setSelectedDistrictId] = useState<number | 'all'>('all');

  // Filter Units
  const filteredUnits = selectedDistrictId === 'all'
    ? units
    : units.filter(u => u.district_id === selectedDistrictId);

  // Compute Aggregated Totals
  const totalStations = filteredUnits.length;
  const totalOfficers = filteredUnits.reduce((acc, curr) => acc + curr.officer_count, 0);
  const totalSolved = filteredUnits.reduce((acc, curr) => acc + curr.solved_count, 0);
  const totalPending = filteredUnits.reduce((acc, curr) => acc + curr.pending_count, 0);
  const avgPerformance = Math.round(filteredUnits.reduce((acc, curr) => acc + curr.performance_score, 0) / totalStations);

  // Chart 1: Solved vs Pending Ratio (Stacked Bar Chart)
  const stationNames = filteredUnits.map(u => u.unit_name.replace(" PS", ""));
  const solvedData = filteredUnits.map(u => u.solved_count);
  const pendingData = filteredUnits.map(u => u.pending_count);

  const ratioChartOption = {
    title: { text: 'Solved vs Pending Case Index', left: 'center', textStyle: { color: '#0f1d31', fontSize: 13 } },
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    legend: { bottom: '0', data: ['Solved', 'Pending'] },
    grid: { left: '3%', right: '4%', bottom: '10%', top: '15%', containLabel: true },
    xAxis: { type: 'value', minInterval: 1 },
    yAxis: { type: 'category', data: stationNames },
    series: [
      {
        name: 'Solved',
        type: 'bar',
        stack: 'total',
        label: { show: true },
        emphasis: { focus: 'series' },
        data: solvedData,
        itemStyle: { color: '#15803d' }
      },
      {
        name: 'Pending',
        type: 'bar',
        stack: 'total',
        label: { show: true },
        emphasis: { focus: 'series' },
        data: pendingData,
        itemStyle: { color: '#ff620a' }
      }
    ]
  };

  // Chart 2: Officer Strength vs Total FIR load (Scatter or Dual Axis)
  const officerStrengthOption = {
    title: { text: 'Personnel vs Workload Matrix', left: 'center', textStyle: { color: '#0f1d31', fontSize: 13 } },
    tooltip: { trigger: 'axis', axisPointer: { type: 'cross' } },
    grid: { left: '3%', right: '4%', bottom: '10%', top: '15%', containLabel: true },
    xAxis: { type: 'category', data: stationNames },
    yAxis: [
      { type: 'value', name: 'Officers', min: 0, position: 'left' },
      { type: 'value', name: 'FIRs', min: 0, position: 'right' }
    ],
    series: [
      {
        name: 'Officer Count',
        type: 'bar',
        data: filteredUnits.map(u => u.officer_count),
        itemStyle: { color: '#1d375a' }
      },
      {
        name: 'FIR Registry Volume',
        type: 'line',
        yAxisIndex: 1,
        data: filteredUnits.map(u => u.total_firs),
        itemStyle: { color: '#cca115' },
        lineStyle: { width: 3 }
      }
    ]
  };

  return (
    <div className="space-y-6">
      {/* Header and filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-200 pb-4 no-print">
        <div>
          <h2 className="text-xl font-bold text-gov-blue-950">Police Station Operations Board</h2>
          <p className="text-xs text-gov-text-secondary">Monitoring station-wise metrics, personnel, and clearances</p>
        </div>
        <div className="flex items-center gap-2">
          <label className="text-xs font-semibold text-gray-700">Select District:</label>
          <select
            value={selectedDistrictId}
            onChange={(e) => setSelectedDistrictId(e.target.value === 'all' ? 'all' : Number(e.target.value))}
            className="text-xs border border-gray-300 rounded px-2.5 py-1.5 bg-white text-gov-blue-950 font-semibold cursor-pointer shadow-sm outline-none"
          >
            <option value="all">All Districts</option>
            {districts.map(d => (
              <option key={d.district_id} value={d.district_id}>{d.district_name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* KPI Cards Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Stations */}
        <div className="bg-white p-4 border border-gray-200 border-l-4 border-l-gov-blue-900 rounded shadow-sm flex items-center justify-between card-print">
          <div>
            <span className="text-[10px] font-bold text-gray-400 block uppercase">Active Stations</span>
            <span className="text-2xl font-bold text-gov-blue-950 font-mono">{totalStations}</span>
          </div>
          <div className="p-3 bg-gov-blue-50 text-gov-blue-900 rounded">
            <Shield className="h-5 w-5" />
          </div>
        </div>

        {/* Officers */}
        <div className="bg-white p-4 border border-gray-200 border-l-4 border-l-gov-blue-700 rounded shadow-sm flex items-center justify-between card-print">
          <div>
            <span className="text-[10px] font-bold text-gray-400 block uppercase">Total Personnel</span>
            <span className="text-2xl font-bold text-gov-blue-800 font-mono">{totalOfficers}</span>
          </div>
          <div className="p-3 bg-slate-50 text-slate-800 rounded">
            <Users className="h-5 w-5" />
          </div>
        </div>

        {/* Cases Solved */}
        <div className="bg-white p-4 border border-gray-200 border-l-4 border-l-gov-green-700 rounded shadow-sm flex items-center justify-between card-print">
          <div>
            <span className="text-[10px] font-bold text-gray-400 block uppercase">Case Disposals</span>
            <span className="text-2xl font-bold text-gov-green-700 font-mono">{totalSolved}</span>
            <span className="text-[10px] text-gray-500 font-semibold block mt-0.5">Pending: {totalPending}</span>
          </div>
          <div className="p-3 bg-gov-green-50 text-gov-green-700 rounded">
            <CheckSquare className="h-5 w-5" />
          </div>
        </div>

        {/* Avg Performance */}
        <div className="bg-white p-4 border border-gray-200 border-l-4 border-l-gov-gold-600 rounded shadow-sm flex items-center justify-between card-print">
          <div>
            <span className="text-[10px] font-bold text-gray-400 block uppercase">Clearance Rating</span>
            <span className="text-2xl font-bold text-gov-gold-600 font-mono">{avgPerformance}%</span>
          </div>
          <div className="p-3 bg-gov-gold-50 text-gov-gold-600 rounded">
            <Trophy className="h-5 w-5" />
          </div>
        </div>
      </div>

      {/* Visualizations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-4 border border-gray-200 rounded shadow-sm min-h-[300px] card-print">
          <ReactECharts option={ratioChartOption} style={{ width: '100%', height: '280px' }} />
        </div>
        <div className="bg-white p-4 border border-gray-200 rounded shadow-sm min-h-[300px] card-print">
          <ReactECharts option={officerStrengthOption} style={{ width: '100%', height: '280px' }} />
        </div>
      </div>

      {/* Station List Table */}
      <div className="bg-white border border-gray-200 rounded shadow-sm card-print">
        <div className="bg-gov-blue-900 text-white px-4 py-3 font-semibold text-xs rounded-t flex justify-between items-center">
          <span>OPERATIONAL PERFORMANCE INDEX (STATION LEVEL)</span>
          <span className="text-[10px] font-mono">COUNT: {filteredUnits.length}</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-gray-200 text-gov-blue-950 font-bold">
                <th className="p-3">Police Station (Unit)</th>
                <th className="p-3">District</th>
                <th className="p-3 text-center">Personnel Size</th>
                <th className="p-3 text-center">FIR Registry Volume</th>
                <th className="p-3 text-center">Cases Disposed</th>
                <th className="p-3 text-center">Cases Pending</th>
                <th className="p-3 text-center">Efficiency Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredUnits.map((u) => {
                const dist = districts.find(d => d.district_id === u.district_id);
                return (
                  <tr key={u.unit_id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-3 font-bold text-gov-blue-950">{u.unit_name}</td>
                    <td className="p-3 text-slate-600 font-semibold">{dist?.district_name || 'N/A'}</td>
                    <td className="p-3 text-center font-mono font-semibold">{u.officer_count}</td>
                    <td className="p-3 text-center font-mono font-semibold text-gov-blue-800">{u.total_firs}</td>
                    <td className="p-3 text-center font-mono text-green-750 font-bold">{u.solved_count}</td>
                    <td className="p-3 text-center font-mono text-red-600 font-bold">{u.pending_count}</td>
                    <td className="p-3 text-center">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        u.performance_score > 85 ? 'bg-green-100 text-green-700' :
                        u.performance_score > 78 ? 'bg-blue-100 text-blue-700' :
                        'bg-amber-100 text-amber-700'
                      }`}>
                        {u.performance_score}%
                      </span>
                    </td>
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
