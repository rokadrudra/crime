import React, { useState } from 'react';
import ReactECharts from 'echarts-for-react';
import { LeafletMap } from '../../components/LeafletMap';
import { cases, districts, units, victims, accused } from '../../services/mockData';

export const DistrictDashboard: React.FC = () => {
  const [selectedDistrictId, setSelectedDistrictId] = useState<number>(1);
  const [activeChart, setActiveChart] = useState<'donut' | 'bar'>('donut');

  // Compute stats per district
  const districtList = districts.map(d => {
    const dCases = cases.filter(c => c.district_id === d.district_id);
    const dStations = units.filter(u => u.district_id === d.district_id);
    const dVictims = victims.filter(v => dCases.some(c => c.case_id === v.case_id)).length;
    const dAccused = accused.filter(a => dCases.some(c => c.case_id === a.case_id)).length;
    const dSolved = dCases.filter(c => c.status === 'Solved' || c.status === 'Chargesheeted').length;

    return {
      ...d,
      caseCount: dCases.length,
      stationCount: dStations.length,
      victimCount: dVictims,
      accusedCount: dAccused,
      solvedRatio: dCases.length > 0 ? Math.round((dSolved / dCases.length) * 100) : 0
    };
  });

  // Selected district metrics
  const selDistrict = districtList.find(d => d.district_id === selectedDistrictId) || districtList[0];

  // Map Markers of FIRs in the selected district
  const mapMarkers = cases
    .filter(c => c.district_id === selectedDistrictId)
    .map(c => {
      const station = units.find(u => u.unit_id === c.unit_id);
      return {
        lat: c.latitude,
        lng: c.longitude,
        title: c.crime_no,
        subtitle: `${station?.unit_name} • Status: ${c.status}`
      };
    });

  // Coordinates of District Centers to focus the map
  const districtCenters: Record<number, [number, number]> = {
    1: [12.9716, 77.5946], // Bengaluru
    2: [12.2958, 76.6394], // Mysuru
    3: [15.3647, 75.1240], // Hubballi
    4: [15.8497, 74.4977], // Belagavi
    5: [12.9141, 74.8560]  // Mangaluru
  };

  const center = districtCenters[selectedDistrictId] || [12.9716, 77.5946];

  // Chart 1: Crime rates comparison (Bar Chart)
  const barChartOption = {
    title: { text: 'Regional FIR Filing Volume', left: 'center', textStyle: { color: '#0f1d31', fontSize: 13 } },
    tooltip: { trigger: 'axis' },
    xAxis: { type: 'category', data: districtList.map(d => d.district_name), axisLabel: { fontSize: 10 } },
    yAxis: { type: 'value', minInterval: 1 },
    series: [{
      name: 'Cases',
      type: 'bar',
      data: districtList.map(d => d.caseCount),
      itemStyle: { color: '#cca115', borderRadius: [4, 4, 0, 0] }
    }]
  };

  // Chart 2: Crime Share Percentage (Donut Chart)
  const donutChartOption = {
    title: { text: 'Relative Crime Volume Share', left: 'center', textStyle: { color: '#0f1d31', fontSize: 13 } },
    tooltip: { trigger: 'item', formatter: '{b}: {c} ({d}%)' },
    series: [{
      name: 'District Share',
      type: 'pie',
      radius: ['50%', '70%'],
      data: districtList.map(d => ({ name: d.district_name, value: d.caseCount })),
      color: ['#1d375a', '#ff620a', '#cca115', '#15803d', '#4b5563']
    }]
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="border-b border-gray-200 pb-4 no-print">
        <h2 className="text-xl font-bold text-gov-blue-950">District Operations & Spatial Mapping</h2>
        <p className="text-xs text-gov-text-secondary">Analysis of district-wise operations, case densities, and personnel layouts</p>
      </div>

      {/* Selector & Small Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 items-start">
        <div className="bg-white p-4 border border-gray-200 rounded shadow-sm no-print space-y-3">
          <label className="text-xs font-bold text-gov-blue-950 block uppercase">Focus District</label>
          <div className="flex flex-col gap-2">
            {districtList.map(d => (
              <button
                key={d.district_id}
                onClick={() => setSelectedDistrictId(d.district_id)}
                className={`text-left text-xs px-3 py-2 rounded font-semibold cursor-pointer border transition-colors ${
                  selectedDistrictId === d.district_id
                    ? 'bg-gov-blue-900 border-gov-blue-900 text-white'
                    : 'bg-white hover:bg-slate-50 border-gray-300 text-slate-700'
                }`}
              >
                {d.district_name}
              </button>
            ))}
          </div>
        </div>

        {/* Selected District Details Cards */}
        <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div className="bg-white p-4 border border-gray-200 rounded shadow-sm text-center card-print">
            <span className="text-[10px] font-bold text-gray-400 uppercase block">Registered Cases</span>
            <span className="text-2xl font-bold text-gov-blue-950 font-mono block mt-1">{selDistrict.caseCount}</span>
          </div>
          <div className="bg-white p-4 border border-gray-200 rounded shadow-sm text-center card-print">
            <span className="text-[10px] font-bold text-gray-400 uppercase block">Active Stations</span>
            <span className="text-2xl font-bold text-gov-blue-950 font-mono block mt-1">{selDistrict.stationCount}</span>
          </div>
          <div className="bg-white p-4 border border-gray-200 rounded shadow-sm text-center card-print">
            <span className="text-[10px] font-bold text-gray-400 uppercase block">Victims Filed</span>
            <span className="text-2xl font-bold text-gov-blue-950 font-mono block mt-1">{selDistrict.victimCount}</span>
          </div>
          <div className="bg-white p-4 border border-gray-200 rounded shadow-sm text-center card-print">
            <span className="text-[10px] font-bold text-gray-400 uppercase block">Solved Ratio</span>
            <span className="text-2xl font-bold text-gov-green-700 font-mono block mt-1">{selDistrict.solvedRatio}%</span>
          </div>
        </div>
      </div>

      {/* Map & Comparison Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Leaflet map focusing on selected district */}
        <div className="lg:col-span-2 bg-white border border-gray-200 rounded shadow-sm overflow-hidden card-print">
          <div className="bg-gov-blue-900 text-white px-4 py-3 font-semibold text-xs flex justify-between items-center">
            <span>DISTRICT INCIDENT MAPPING ({selDistrict.district_name})</span>
            <span className="text-[10px] font-mono">PINS PLOTTED: {mapMarkers.length}</span>
          </div>
          <div className="h-[350px] relative">
            <LeafletMap
              latitude={center[0]}
              longitude={center[1]}
              zoom={11}
              markers={mapMarkers}
            />
          </div>
        </div>

        {/* Charts share panel */}
        <div className="bg-white p-4 border border-gray-200 rounded shadow-sm flex flex-col justify-between min-h-[350px] card-print no-print">
          <div className="flex border-b border-gray-200 mb-2">
            <button 
              onClick={() => setActiveChart('donut')} 
              className={`flex-1 text-center py-1.5 font-bold text-xs cursor-pointer transition-colors ${
                activeChart === 'donut' ? 'border-b-2 border-gov-blue-800 text-gov-blue-800' : 'text-gray-500'
              }`}
            >
              Share Ratio
            </button>
            <button 
              onClick={() => setActiveChart('bar')} 
              className={`flex-1 text-center py-1.5 font-bold text-xs cursor-pointer transition-colors ${
                activeChart === 'bar' ? 'border-b-2 border-gov-blue-800 text-gov-blue-800' : 'text-gray-500'
              }`}
            >
              Volume Graph
            </button>
          </div>
          <ReactECharts option={activeChart === 'donut' ? donutChartOption : barChartOption} style={{ width: '100%', height: '280px' }} />
        </div>
      </div>

      {/* District comparison table */}
      <div className="bg-white border border-gray-200 rounded shadow-sm card-print">
        <div className="bg-gov-blue-900 text-white px-4 py-3 font-semibold text-xs rounded-t">
          REGIONAL OPERATIONS & METRIC COMPARISON
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-gray-200 text-gov-blue-950 font-bold">
                <th className="p-3">District Name</th>
                <th className="p-3 text-center">Active Stations</th>
                <th className="p-3 text-center">Officer Force</th>
                <th className="p-3 text-center">Registered cases</th>
                <th className="p-3 text-center">Victims Logged</th>
                <th className="p-3 text-center">Accused Identified</th>
                <th className="p-3 text-center">Disposal Ratios</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {districtList.map((d) => (
                <tr 
                  key={d.district_id} 
                  className={`hover:bg-slate-50 transition-colors cursor-pointer ${
                    selectedDistrictId === d.district_id ? 'bg-blue-50/50' : ''
                  }`}
                  onClick={() => setSelectedDistrictId(d.district_id)}
                >
                  <td className="p-3 font-bold text-gov-blue-950">{d.district_name}</td>
                  <td className="p-3 text-center font-mono">{d.stationCount}</td>
                  <td className="p-3 text-center font-mono">{d.officers_count}</td>
                  <td className="p-3 text-center font-mono font-semibold text-gov-blue-800">{d.caseCount}</td>
                  <td className="p-3 text-center font-mono">{d.victimCount}</td>
                  <td className="p-3 text-center font-mono">{d.accusedCount}</td>
                  <td className="p-3 text-center">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      d.solvedRatio > 70 ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {d.solvedRatio}% Cleared
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
