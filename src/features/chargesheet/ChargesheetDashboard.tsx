import React from 'react';
import ReactECharts from 'echarts-for-react';
import { chargesheets, cases } from '../../services/mockData';


export const ChargesheetDashboard: React.FC = () => {
  const totalCasesCount = cases.length;
  const totalChargesheets = chargesheets.filter(cs => cs.final_report_type === 'Charge Sheet').length;
  const falseCases = chargesheets.filter(cs => cs.is_false_case).length; // B-Report
  const undetectedCases = chargesheets.filter(cs => cs.is_undetected_case).length; // C-Report

  const chargesheetRate = totalCasesCount > 0 ? Math.round((totalChargesheets / totalCasesCount) * 100) : 0;

  // Chart: Final Report types distribution
  const reportChartOption = {
    title: { text: 'Prosecution Outcomes (Final Reports)', left: 'center', textStyle: { color: '#0f1d31', fontSize: 13 } },
    tooltip: { trigger: 'item', formatter: '{b}: {c} ({d}%)' },
    legend: { bottom: '0', left: 'center' },
    series: [{
      name: 'Report Type',
      type: 'pie',
      radius: ['50%', '70%'],
      data: [
        { name: 'Charge Sheets filed', value: totalChargesheets },
        { name: 'B-Reports (False complaints)', value: falseCases },
        { name: 'C-Reports (Undetected)', value: undetectedCases },
        { name: 'Pending Investigation', value: totalCasesCount - chargesheets.length }
      ],
      color: ['#15803d', '#b91c1c', '#d97706', '#94a3b8']
    }]
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="border-b border-gray-200 pb-4 no-print">
        <h2 className="text-xl font-bold text-gov-blue-950">Chargesheet & Prosecution Registry</h2>
        <p className="text-xs text-gov-text-secondary">Official database of B-Reports, C-Reports, and case closures submitted to judiciary</p>
      </div>

      {/* KPI Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-white p-4 border border-gray-200 border-l-4 border-l-gov-blue-900 rounded shadow-sm text-center card-print">
          <span className="text-[10px] font-bold text-gray-400 uppercase block">Prosecution rate</span>
          <span className="text-2xl font-bold text-gov-blue-950 font-mono block mt-1">{chargesheetRate}%</span>
        </div>
        <div className="bg-white p-4 border border-gray-200 border-l-4 border-l-gov-green-700 rounded shadow-sm text-center card-print">
          <span className="text-[10px] font-bold text-gray-400 uppercase block">Charge Sheets filed</span>
          <span className="text-2xl font-bold text-gov-green-700 font-mono block mt-1">{totalChargesheets}</span>
        </div>
        <div className="bg-white p-4 border border-gray-200 border-l-4 border-l-red-650 rounded shadow-sm text-center card-print">
          <span className="text-[10px] font-bold text-gray-400 uppercase block">False cases (B-Report)</span>
          <span className="text-2xl font-bold text-red-600 font-mono block mt-1">{falseCases}</span>
        </div>
        <div className="bg-white p-4 border border-gray-200 border-l-4 border-l-gov-gold-600 rounded shadow-sm text-center card-print">
          <span className="text-[10px] font-bold text-gray-400 uppercase block">Undetected (C-Report)</span>
          <span className="text-2xl font-bold text-gov-gold-600 font-mono block mt-1">{undetectedCases}</span>
        </div>
      </div>

      {/* Donut Chart */}
      <div className="bg-white p-4 border border-gray-200 rounded shadow-sm flex flex-col justify-center min-h-[300px] card-print">
        <ReactECharts option={reportChartOption} style={{ width: '100%', height: '280px' }} />
      </div>

      {/* Table list of filings */}
      <div className="bg-white border border-gray-200 rounded shadow-sm card-print">
        <div className="bg-gov-blue-900 text-white px-4 py-3 font-semibold text-xs rounded-t">
          CHARGESHEET SUBMISSION LEDGER REGISTER
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-gray-200 text-gov-blue-950 font-bold">
                <th className="p-3">Chargesheet / Report No</th>
                <th className="p-3">FIR Case Ref</th>
                <th className="p-3">Date Submitted</th>
                <th className="p-3">Prosecution Type</th>
                <th className="p-3">Applied Sections Summary</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {chargesheets.map((cs) => {
                const c = cases.find(csCase => csCase.case_id === cs.case_id);
                return (
                  <tr key={cs.chargesheet_id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-3 font-bold text-gov-blue-950">{cs.chargesheet_no}</td>
                    <td className="p-3 font-mono font-semibold text-gov-blue-800">{c?.crime_no}</td>
                    <td className="p-3 font-mono text-gray-600">{cs.chargesheet_date}</td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        cs.final_report_type === 'Charge Sheet' ? 'bg-green-100 text-green-700' :
                        cs.final_report_type === 'B-Report' ? 'bg-red-100 text-red-700' :
                        'bg-amber-100 text-amber-700'
                      }`}>
                        {cs.final_report_type}
                      </span>
                    </td>
                    <td className="p-3 text-slate-600 font-semibold">{cs.ipc_sections_applied}</td>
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
