import React from 'react';
import { courts, districts } from '../../services/mockData';
import { Landmark } from 'lucide-react';

export const CourtDashboard: React.FC = () => {
  const totalCases = courts.reduce((acc, curr) => acc + curr.total_cases, 0);
  const totalPending = courts.reduce((acc, curr) => acc + curr.pending_cases, 0);
  const totalDisposed = courts.reduce((acc, curr) => acc + curr.disposed_cases, 0);

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="border-b border-gray-200 pb-4 no-print">
        <h2 className="text-xl font-bold text-gov-blue-950">Judicial Proceedings (Courts) Ledger</h2>
        <p className="text-xs text-gov-text-secondary">Summary of case logs, pending hearings, and court disposals</p>
      </div>

      {/* KPI Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-white p-4 border border-gray-200 border-l-4 border-l-gov-blue-900 rounded shadow-sm text-center card-print">
          <span className="text-[10px] font-bold text-gray-400 uppercase block">Total Sub-judice Cases</span>
          <span className="text-2xl font-bold text-gov-blue-950 font-mono block mt-1">{totalCases}</span>
        </div>
        <div className="bg-white p-4 border border-gray-200 border-l-4 border-l-gov-gold-600 rounded shadow-sm text-center card-print">
          <span className="text-[10px] font-bold text-gray-400 uppercase block">Pending Trials</span>
          <span className="text-2xl font-bold text-gov-gold-600 font-mono block mt-1">{totalPending}</span>
        </div>
        <div className="bg-white p-4 border border-gray-200 border-l-4 border-l-gov-green-700 rounded shadow-sm text-center card-print">
          <span className="text-[10px] font-bold text-gray-400 uppercase block">Disposed Cases</span>
          <span className="text-2xl font-bold text-gov-green-700 font-mono block mt-1">{totalDisposed}</span>
        </div>
        <div className="bg-white p-4 border border-gray-200 border-l-4 border-l-slate-400 rounded shadow-sm text-center card-print">
          <span className="text-[10px] font-bold text-gray-400 uppercase block">Disposal Index</span>
          <span className="text-2xl font-bold text-slate-700 font-mono block mt-1">
            {totalCases > 0 ? `${Math.round((totalDisposed / totalCases) * 100)}%` : '0%'}
          </span>
        </div>
      </div>

      {/* Roster of Courts */}
      <div className="bg-white border border-gray-200 rounded shadow-sm card-print">
        <div className="bg-gov-blue-900 text-white px-4 py-3 font-semibold text-xs flex justify-between items-center rounded-t">
          <span>COURT REGISTER JURISDICTIONS</span>
          <Landmark className="h-4.5 w-4.5 text-[#eed64d]" />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-gray-200 text-gov-blue-950 font-bold">
                <th className="p-3">Court Name</th>
                <th className="p-3">District</th>
                <th className="p-3 text-center">Total Referred Cases</th>
                <th className="p-3 text-center">Pending Trial</th>
                <th className="p-3 text-center">Cases Disposed</th>
                <th className="p-3 text-right pr-6">Progress Ratio</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {courts.map((crt) => {
                const dist = districts.find(d => d.district_id === crt.district_id);
                const percent = Math.round((crt.disposed_cases / crt.total_cases) * 100);

                return (
                  <tr key={crt.court_id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-3 font-bold text-gov-blue-950">{crt.court_name}</td>
                    <td className="p-3 font-semibold text-slate-600">{dist?.district_name}</td>
                    <td className="p-3 text-center font-mono font-semibold text-gov-blue-800">{crt.total_cases}</td>
                    <td className="p-3 text-center font-mono text-gov-gold-700 font-bold">{crt.pending_cases}</td>
                    <td className="p-3 text-center font-mono text-gov-green-755 font-bold">{crt.disposed_cases}</td>
                    <td className="p-3 text-right pr-6">
                      <div className="flex items-center justify-end gap-2">
                        <div className="w-24 bg-gray-200 h-2 rounded overflow-hidden">
                          <div className="bg-gov-green-700 h-full" style={{ width: `${percent}%` }} />
                        </div>
                        <span className="font-mono font-bold text-slate-700">{percent}%</span>
                      </div>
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
