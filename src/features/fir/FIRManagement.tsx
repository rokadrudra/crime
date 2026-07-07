import React, { useState } from 'react';
import { 
  cases, units, districts, crimeHeads, crimeSubHeads, 
  caseCategories, gravityOffences
} from '../../services/mockData';
import { Download, Printer, Filter, ChevronLeft, ChevronRight } from 'lucide-react';
import type { CaseMaster } from '../../types/schema';

interface FIRManagementProps {
  onViewCase: (caseId: number) => void;
}

export const FIRManagement: React.FC<FIRManagementProps> = ({ onViewCase }) => {
  // Filter States
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDistrict, setFilterDistrict] = useState('all');
  const [filterStation, setFilterStation] = useState('all');
  const [filterGravity, setFilterGravity] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  // Sorting States
  const [sortKey, setSortKey] = useState<keyof CaseMaster>('crime_registered_date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  // Pagination States
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Filter Logic
  const filteredCases = cases.filter(c => {
    const station = units.find(u => u.unit_id === c.unit_id);
    const district = districts.find(d => d.district_id === c.district_id);
    const gravity = gravityOffences.find(g => g.gravity_id === c.gravity_id);

    const matchesSearch = 
      c.crime_no.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (c.case_no && c.case_no.toLowerCase().includes(searchTerm.toLowerCase())) ||
      c.brief_facts.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesDistrict = filterDistrict === 'all' || district?.district_name === filterDistrict;
    const matchesStation = filterStation === 'all' || station?.unit_name === filterStation;
    const matchesGravity = filterGravity === 'all' || gravity?.gravity_name === filterGravity;
    const matchesStatus = filterStatus === 'all' || c.status === filterStatus;

    return matchesSearch && matchesDistrict && matchesStation && matchesGravity && matchesStatus;
  });

  // Sorting Logic
  const sortedCases = [...filteredCases].sort((a, b) => {
    let valA = a[sortKey];
    let valB = b[sortKey];

    if (typeof valA === 'string' && typeof valB === 'string') {
      return sortOrder === 'asc' 
        ? valA.localeCompare(valB)
        : valB.localeCompare(valA);
    } else if (typeof valA === 'number' && typeof valB === 'number') {
      return sortOrder === 'asc' ? valA - valB : valB - valA;
    }
    return 0;
  });

  // Pagination Logic
  const totalItems = sortedCases.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedCases = sortedCases.slice(startIndex, startIndex + itemsPerPage);

  const toggleSort = (key: keyof CaseMaster) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortOrder('asc');
    }
    setCurrentPage(1);
  };

  // CSV Export
  const exportToCSV = () => {
    const headers = [
      "Crime Number", "Case Number", "Registered Date", "Incident Date", 
      "Police Station", "District", "Crime Category", "Gravity", "Status", 
      "Latitude", "Longitude", "Brief Facts"
    ];

    const rows = sortedCases.map(c => {
      const ps = units.find(u => u.unit_id === c.unit_id)?.unit_name || '';
      const dist = districts.find(d => d.district_id === c.district_id)?.district_name || '';
      const cat = caseCategories.find(cat => cat.category_id === c.category_id)?.category_name || '';
      const grav = gravityOffences.find(g => g.gravity_id === c.gravity_id)?.gravity_name || '';
      
      return [
        c.crime_no,
        c.case_no || '',
        c.crime_registered_date,
        c.incident_date,
        ps,
        dist,
        cat,
        grav,
        c.status,
        c.latitude,
        c.longitude,
        `"${c.brief_facts.replace(/"/g, '""')}"`
      ];
    });

    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `ksp_fir_register_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-200 pb-4 no-print">
        <div>
          <h2 className="text-xl font-bold text-gov-blue-950">Integrated FIR Registry Ledger</h2>
          <p className="text-xs text-gov-text-secondary">Official records ledger matching SCRB standards</p>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={exportToCSV}
            className="bg-white hover:bg-gray-100 text-gov-blue-950 border border-gray-300 font-bold px-3 py-1.5 rounded text-xs flex items-center gap-2 cursor-pointer transition-colors shadow-sm"
          >
            <Download className="h-4 w-4 text-gov-blue-700" />
            <span>Export CSV</span>
          </button>
          <button 
            onClick={() => window.print()}
            className="bg-white hover:bg-gray-100 text-gov-blue-950 border border-gray-300 font-bold px-3 py-1.5 rounded text-xs flex items-center gap-2 cursor-pointer transition-colors shadow-sm"
          >
            <Printer className="h-4 w-4 text-gov-gold-700" />
            <span>Print Register</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Panel */}
      <div className="bg-white p-4 border border-gray-200 rounded shadow-sm no-print space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold text-gov-blue-950 border-b border-gray-100 pb-2">
          <Filter className="h-4 w-4 text-[#cca115]" />
          <span>ADVANCED REGISTRY SEARCH FILTERS</span>
        </div>

        {/* Filters Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {/* Global text search */}
          <div className="space-y-1 col-span-1 md:col-span-2 lg:col-span-2">
            <label className="text-[10px] font-bold text-gray-500 uppercase">Search Details/FIR/Case No</label>
            <input 
              type="text"
              placeholder="Enter keywords..."
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
              className="w-full text-xs border border-gray-300 rounded px-2 py-1.5 bg-white text-gov-blue-950 outline-none focus:border-gov-blue-600"
            />
          </div>

          {/* District */}
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-gray-500 uppercase">District</label>
            <select 
              value={filterDistrict}
              onChange={(e) => { setFilterDistrict(e.target.value); setCurrentPage(1); }}
              className="w-full text-xs border border-gray-300 rounded px-2 py-1.5 bg-white text-gov-blue-950 outline-none focus:border-gov-blue-600 font-semibold"
            >
              <option value="all">All Districts</option>
              {districts.map(d => (
                <option key={d.district_id} value={d.district_name}>{d.district_name}</option>
              ))}
            </select>
          </div>

          {/* Station */}
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-gray-500 uppercase">Police Station</label>
            <select 
              value={filterStation}
              onChange={(e) => { setFilterStation(e.target.value); setCurrentPage(1); }}
              className="w-full text-xs border border-gray-300 rounded px-2 py-1.5 bg-white text-gov-blue-950 outline-none focus:border-gov-blue-600 font-semibold"
            >
              <option value="all">All Stations</option>
              {units.map(u => (
                <option key={u.unit_id} value={u.unit_name}>{u.unit_name}</option>
              ))}
            </select>
          </div>

          {/* Gravity */}
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-gray-500 uppercase">Gravity</label>
            <select 
              value={filterGravity}
              onChange={(e) => { setFilterGravity(e.target.value); setCurrentPage(1); }}
              className="w-full text-xs border border-gray-300 rounded px-2 py-1.5 bg-white text-gov-blue-950 outline-none focus:border-gov-blue-600 font-semibold"
            >
              <option value="all">All Gravity</option>
              {gravityOffences.map(g => (
                <option key={g.gravity_id} value={g.gravity_name}>{g.gravity_name}</option>
              ))}
            </select>
          </div>

          {/* Status */}
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-gray-500 uppercase">Status</label>
            <select 
              value={filterStatus}
              onChange={(e) => { setFilterStatus(e.target.value); setCurrentPage(1); }}
              className="w-full text-xs border border-gray-300 rounded px-2 py-1.5 bg-white text-gov-blue-950 outline-none focus:border-gov-blue-600 font-semibold"
            >
              <option value="all">All Status</option>
              <option value="Investigation">Investigation</option>
              <option value="Chargesheeted">Chargesheeted</option>
              <option value="Solved">Solved</option>
              <option value="Pending">Pending</option>
              <option value="False">False Complaint</option>
              <option value="Undetected">Undetected</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Ledger Table */}
      <div className="bg-white border border-gray-200 rounded shadow-sm overflow-hidden card-print">
        <div className="bg-gov-blue-900 text-white px-4 py-3 font-semibold text-xs flex justify-between items-center rounded-t">
          <span>FIR LEDGER REGISTER</span>
          <span className="font-mono text-[10px]">RECORD COUNT: {filteredCases.length}</span>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-100 text-gov-blue-950 border-b border-gray-200 select-none">
                <th className="p-3 font-bold cursor-pointer hover:bg-slate-200" onClick={() => toggleSort('crime_no')}>
                  FIR Number {sortKey === 'crime_no' && (sortOrder === 'asc' ? '▲' : '▼')}
                </th>
                <th className="p-3 font-bold cursor-pointer hover:bg-slate-200" onClick={() => toggleSort('crime_registered_date')}>
                  Date Registered {sortKey === 'crime_registered_date' && (sortOrder === 'asc' ? '▲' : '▼')}
                </th>
                <th className="p-3 font-bold">Police Station / District</th>
                <th className="p-3 font-bold">Crime Head / Sub-Head</th>
                <th className="p-3 font-bold cursor-pointer hover:bg-slate-200" onClick={() => toggleSort('gravity_id')}>
                  Gravity {sortKey === 'gravity_id' && (sortOrder === 'asc' ? '▲' : '▼')}
                </th>
                <th className="p-3 font-bold">Status</th>
                <th className="p-3 font-bold text-center no-print">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {paginatedCases.length > 0 ? (
                paginatedCases.map((c) => {
                  const ps = units.find(u => u.unit_id === c.unit_id)?.unit_name || '';
                  const dist = districts.find(d => d.district_id === c.district_id)?.district_name || '';
                  const head = crimeHeads.find(h => h.crime_head_id === c.crime_head_id)?.crime_head_name.split(' (')[0] || '';
                  const subhead = crimeSubHeads.find(sh => sh.crime_sub_head_id === c.crime_sub_head_id)?.crime_sub_head_name || '';
                  const gravity = gravityOffences.find(g => g.gravity_id === c.gravity_id)?.gravity_name || '';

                  return (
                    <tr 
                      key={c.case_id} 
                      className="hover:bg-slate-50 transition-colors border-b border-gray-100 cursor-pointer"
                      onClick={() => onViewCase(c.case_id)}
                    >
                      <td className="p-3 font-bold text-gov-blue-950">
                        {c.crime_no}
                        {c.case_no && <div className="text-[10px] text-gray-500 font-normal">CC: {c.case_no}</div>}
                      </td>
                      <td className="p-3 font-mono text-gray-600">
                        {new Date(c.crime_registered_date).toLocaleDateString()}
                        <div className="text-[9px] text-gray-400 font-mono">Reg: {new Date(c.crime_registered_date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>
                      </td>
                      <td className="p-3">
                        <div className="font-semibold text-slate-800">{ps}</div>
                        <div className="text-[10px] text-gray-500">{dist}</div>
                      </td>
                      <td className="p-3">
                        <div className="font-semibold text-slate-800">{head}</div>
                        <div className="text-[10px] text-gray-500">{subhead}</div>
                      </td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          gravity === 'Heinous' ? 'bg-red-100 text-red-700' :
                          gravity === 'Serious' ? 'bg-amber-100 text-amber-700' :
                          'bg-blue-100 text-blue-700'
                        }`}>
                          {gravity}
                        </span>
                      </td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase inline-block ${
                          c.status === 'Investigation' ? 'bg-orange-100 text-orange-700' :
                          c.status === 'Solved' || c.status === 'Chargesheeted' ? 'bg-green-100 text-green-700' :
                          c.status === 'Pending' ? 'bg-red-100 text-red-700' :
                          'bg-gray-100 text-gray-600'
                        }`}>
                          {c.status}
                        </span>
                      </td>
                      <td className="p-3 text-center no-print" onClick={(e) => e.stopPropagation()}>
                        <button 
                          onClick={() => onViewCase(c.case_id)}
                          className="bg-gov-blue-700 hover:bg-gov-blue-800 text-white font-bold px-3 py-1 rounded text-[11px] cursor-pointer transition-colors shadow-sm"
                        >
                          Details
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-gray-400 font-semibold">
                    No matching FIR records found in the SCRB ledger.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Bar */}
        {totalPages > 1 && (
          <div className="bg-slate-50 border-t border-gray-200 px-4 py-3 flex items-center justify-between no-print">
            <div className="text-xs text-gray-500">
              Showing <span className="font-semibold">{startIndex + 1}</span> to{' '}
              <span className="font-semibold">{Math.min(startIndex + itemsPerPage, totalItems)}</span> of{' '}
              <span className="font-semibold">{totalItems}</span> cases
            </div>
            <div className="flex items-center gap-1">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(prev => prev - 1)}
                className="p-1 border border-gray-300 rounded hover:bg-white text-gray-600 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="text-xs font-bold px-3 text-gov-blue-950">
                Page {currentPage} of {totalPages}
              </span>
              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(prev => prev + 1)}
                className="p-1 border border-gray-300 rounded hover:bg-white text-gray-600 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
