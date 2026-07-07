import React, { useState } from 'react';
import { employees, units, districts } from '../../services/mockData';
import { Shield, Medal, Search, BadgeAlert } from 'lucide-react';

export const EmployeeDashboard: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  // Filter employees
  const filteredEmployees = employees.filter(e => 
    e.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.rank.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.designation.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Group metrics
  const totalEmployees = employees.length;
  const avgConviction = Math.round(employees.reduce((acc, curr) => acc + curr.conviction_rate, 0) / totalEmployees);

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-200 pb-4 no-print">
        <div>
          <h2 className="text-xl font-bold text-gov-blue-950">Police Personnel Directory & Roster</h2>
          <p className="text-xs text-gov-text-secondary">Official database of active investigating officers and legacy case analytics</p>
        </div>
        <div className="relative no-print">
          <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name/rank..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="text-xs border border-gray-300 rounded pl-8 pr-3 py-2 bg-white text-gov-blue-950 w-48 outline-none"
          />
        </div>
      </div>

      {/* KPI Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-4 border border-gray-200 border-l-4 border-l-gov-blue-900 rounded shadow-sm flex items-center justify-between card-print">
          <div>
            <span className="text-[10px] font-bold text-gray-400 block uppercase">Active Roster Size</span>
            <span className="text-2xl font-bold text-gov-blue-950 font-mono mt-1">{totalEmployees}</span>
          </div>
          <div className="p-3 bg-gov-blue-50 text-gov-blue-900 rounded">
            <Shield className="h-5 w-5" />
          </div>
        </div>

        <div className="bg-white p-4 border border-gray-200 border-l-4 border-l-gov-gold-600 rounded shadow-sm flex items-center justify-between card-print">
          <div>
            <span className="text-[10px] font-bold text-gray-400 block uppercase">Mean Conviction Rate</span>
            <span className="text-2xl font-bold text-gov-gold-600 font-mono mt-1">{avgConviction}%</span>
          </div>
          <div className="p-3 bg-gov-gold-50 text-gov-gold-600 rounded">
            <Medal className="h-5 w-5" />
          </div>
        </div>

        <div className="bg-white p-4 border border-gray-200 border-l-4 border-l-gov-green-700 rounded shadow-sm flex items-center justify-between card-print">
          <div>
            <span className="text-[10px] font-bold text-gray-400 block uppercase">System Status</span>
            <span className="text-sm font-bold text-gov-green-700 mt-2 block">ALL CREDENTIALS COMPLIANT</span>
          </div>
          <div className="p-3 bg-gov-green-50 text-gov-green-700 rounded">
            <BadgeAlert className="h-5 w-5" />
          </div>
        </div>
      </div>

      {/* Roster Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredEmployees.map((e) => {
          const ps = units.find(u => u.unit_id === e.unit_id);
          const dist = districts.find(d => d.district_id === e.district_id);
          
          return (
            <div key={e.employee_id} className="bg-white border border-gray-200 rounded p-4 space-y-3 shadow-sm card-print">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-slate-100 border flex items-center justify-center font-bold text-gov-blue-900 text-xs">
                  {e.rank}
                </div>
                <div>
                  <h4 className="font-bold text-gov-blue-950 text-xs">{e.name}</h4>
                  <p className="text-[10px] text-gray-400 font-semibold">{e.designation}</p>
                </div>
              </div>

              <div className="text-[11px] space-y-1 text-slate-700 border-t border-gray-100 pt-2">
                <div><b>Post Location:</b> {ps?.unit_name || 'State HQ'}, {dist?.district_name}</div>
                <div><b>FIR Registry Load:</b> {e.registered_fir_count} filings</div>
                <div><b>Active Investigation files:</b> {e.investigation_count} cases</div>
                <div className="pt-1 flex items-center justify-between">
                  <span>Conviction Index:</span>
                  <span className="font-mono font-bold text-gov-green-755">{e.conviction_rate}%</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
