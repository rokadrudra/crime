import React from 'react';
import ReactECharts from 'echarts-for-react';
import { arrestSurrenders, cases, accused, employees } from '../../services/mockData';


export const ArrestDashboard: React.FC = () => {
  const totalArrests = arrestSurrenders.length;
  const inCustody = arrestSurrenders.filter(a => !a.bail_granted).length;
  const bailed = totalArrests - inCustody;

  // Chart: Arrest places (Bar Chart)
  const placeCounts: Record<string, number> = {};
  arrestSurrenders.forEach(a => {
    const place = a.arrest_place.split(',')[0].split(' (')[0];
    placeCounts[place] = (placeCounts[place] || 0) + 1;
  });

  const placesChartOption = {
    title: { text: 'Arrest Hotspots', left: 'center', textStyle: { color: '#0f1d31', fontSize: 13 } },
    tooltip: { trigger: 'axis' },
    xAxis: { type: 'category', data: Object.keys(placeCounts), axisLabel: { rotate: 20, fontSize: 9 } },
    yAxis: { type: 'value', minInterval: 1 },
    series: [{
      name: 'Arrests',
      type: 'bar',
      data: Object.values(placeCounts),
      itemStyle: { color: '#1d375a', borderRadius: [4, 4, 0, 0] }
    }]
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="border-b border-gray-200 pb-4 no-print">
        <h2 className="text-xl font-bold text-gov-blue-950">Arrest & Surrender Dashboard</h2>
        <p className="text-xs text-gov-text-secondary">Official ledger of custody, apprehension locales, and judicial production dates</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-4 border border-gray-200 border-l-4 border-l-gov-blue-950 rounded shadow-sm text-center card-print">
          <span className="text-[10px] font-bold text-gray-400 uppercase block">Total Apprehensions</span>
          <span className="text-2xl font-bold text-gov-blue-950 font-mono block mt-1">{totalArrests}</span>
        </div>
        <div className="bg-white p-4 border border-gray-200 border-l-4 border-l-red-600 rounded shadow-sm text-center card-print">
          <span className="text-[10px] font-bold text-gray-400 uppercase block">In Judicial Custody</span>
          <span className="text-2xl font-bold text-red-650 font-mono block mt-1">{inCustody}</span>
        </div>
        <div className="bg-white p-4 border border-gray-200 border-l-4 border-l-green-700 rounded shadow-sm text-center card-print">
          <span className="text-[10px] font-bold text-gray-400 uppercase block">Out on Bail</span>
          <span className="text-2xl font-bold text-green-755 font-mono block mt-1">{bailed}</span>
        </div>
      </div>

      {/* Hotspots Chart */}
      <div className="bg-white p-4 border border-gray-200 rounded shadow-sm flex flex-col justify-center min-h-[300px] card-print">
        <ReactECharts option={placesChartOption} style={{ width: '100%', height: '280px' }} />
      </div>

      {/* Arrest list table */}
      <div className="bg-white border border-gray-200 rounded shadow-sm card-print">
        <div className="bg-gov-blue-900 text-white px-4 py-3 font-semibold text-xs rounded-t">
          OFFICIAL ARREST LEDGER REGISTRY
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-gray-200 text-gov-blue-950 font-bold">
                <th className="p-3">Suspect Apprehended</th>
                <th className="p-3">FIR Case Ref</th>
                <th className="p-3">Arrest Date & Place</th>
                <th className="p-3">Arresting officer (IO)</th>
                <th className="p-3">Court Production Date</th>
                <th className="p-3">Bail Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {arrestSurrenders.map((a) => {
                const c = cases.find(cs => cs.case_id === a.case_id);
                const suspect = accused.find(ac => ac.accused_id === a.accused_id);
                const io = employees.find(e => e.employee_id === a.investigating_officer_id);

                return (
                  <tr key={a.arrest_id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-3 font-bold text-gov-blue-950">{suspect?.name || 'Unidentified'}</td>
                    <td className="p-3 font-mono font-semibold text-gov-blue-800">{c?.crime_no}</td>
                    <td className="p-3">
                      <div className="font-semibold text-slate-800">{a.arrest_place}</div>
                      <div className="text-[10px] text-gray-400 font-mono">{new Date(a.arrest_date).toLocaleString()}</div>
                    </td>
                    <td className="p-3 font-semibold text-slate-700">{io?.name.split(',')[0]} ({io?.rank})</td>
                    <td className="p-3 font-mono text-gray-600">{new Date(a.court_produced_date).toLocaleDateString()}</td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        a.bail_granted ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {a.bail_granted ? 'Bail Granted' : 'In Custody'}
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
