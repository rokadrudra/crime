import React, { useState } from 'react';
import { cases, accused, victims, employees, units } from '../../services/mockData';
import { Search, FileText, User, UserCheck } from 'lucide-react';

interface GlobalSearchProps {
  onViewCase: (caseId: number) => void;
}

export const GlobalSearch: React.FC<GlobalSearchProps> = ({ onViewCase }) => {
  const [query, setQuery] = useState('');

  // Result collections
  const matchedCases = query ? cases.filter(c => 
    c.crime_no.toLowerCase().includes(query.toLowerCase()) ||
    (c.case_no && c.case_no.toLowerCase().includes(query.toLowerCase())) ||
    c.brief_facts.toLowerCase().includes(query.toLowerCase())
  ) : [];

  const matchedAccused = query ? accused.filter(a => 
    a.name.toLowerCase().includes(query.toLowerCase())
  ) : [];

  const matchedVictims = query ? victims.filter(v => 
    v.name.toLowerCase().includes(query.toLowerCase())
  ) : [];

  const matchedOfficers = query ? employees.filter(e => 
    e.name.toLowerCase().includes(query.toLowerCase()) ||
    e.rank.toLowerCase().includes(query.toLowerCase())
  ) : [];

  const totalResults = matchedCases.length + matchedAccused.length + matchedVictims.length + matchedOfficers.length;

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="border-b border-gray-200 pb-4 no-print">
        <h2 className="text-xl font-bold text-gov-blue-950">Secure Global Intelligence Search</h2>
        <p className="text-xs text-gov-text-secondary">Cross-reference all CaseMaster, Complainants, Victims, Accused, and Officer records</p>
      </div>

      {/* Large Input Box */}
      <div className="bg-white p-6 border border-gray-200 rounded shadow-sm flex flex-col items-center justify-center max-w-2xl mx-auto card-print no-print">
        <div className="w-full relative">
          <Search className="absolute left-3.5 top-3.5 h-5 w-5 text-gray-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type search parameters (e.g. Koramangala, Ramesh, IPC 302, KSP/KOR/...)"
            className="w-full text-sm border border-gray-300 rounded pl-12 pr-4 py-3 bg-white text-gov-blue-950 font-semibold focus:border-gov-blue-600 outline-none shadow-sm"
            autoFocus
          />
        </div>
        {query && (
          <div className="text-xs text-gray-500 font-semibold mt-3">
            Search returned <span className="text-gov-blue-700 font-bold">{totalResults}</span> database records matches
          </div>
        )}
      </div>

      {/* Results Panel */}
      {query ? (
        <div className="space-y-6 max-w-4xl mx-auto">
          {/* Cases Matches */}
          {matchedCases.length > 0 && (
            <div className="bg-white border border-gray-200 rounded shadow-sm overflow-hidden card-print">
              <div className="bg-gov-blue-900 text-white px-4 py-2 text-xs font-bold flex items-center gap-2">
                <FileText className="h-4 w-4 text-[#eed64d]" />
                <span>CASEMASTER MATCHES ({matchedCases.length})</span>
              </div>
              <div className="divide-y divide-gray-100 text-xs">
                {matchedCases.map(c => {
                  const ps = units.find(u => u.unit_id === c.unit_id);
                  return (
                    <div 
                      key={c.case_id} 
                      onClick={() => onViewCase(c.case_id)}
                      className="p-3 hover:bg-slate-50 cursor-pointer flex justify-between items-start gap-4 transition-colors"
                    >
                      <div className="space-y-1">
                        <div className="font-bold text-gov-blue-950">{c.crime_no} {c.case_no ? `(CC: ${c.case_no})` : ''}</div>
                        <div className="text-[10px] text-gray-500">{ps?.unit_name} • Registered: {new Date(c.crime_registered_date).toLocaleDateString()}</div>
                        <div className="text-gray-600 line-clamp-2">"{c.brief_facts}"</div>
                      </div>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-700 shrink-0">
                        View File
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Accused Matches */}
          {matchedAccused.length > 0 && (
            <div className="bg-white border border-gray-200 rounded shadow-sm overflow-hidden card-print">
              <div className="bg-gov-blue-900 text-white px-4 py-2 text-xs font-bold flex items-center gap-2">
                <User className="h-4 w-4 text-[#eed64d]" />
                <span>ACCUSED RECORD MATCHES ({matchedAccused.length})</span>
              </div>
              <div className="divide-y divide-gray-100 text-xs">
                {matchedAccused.map(a => {
                  const c = cases.find(cs => cs.case_id === a.case_id);
                  return (
                    <div 
                      key={a.accused_id} 
                      onClick={() => c && onViewCase(c.case_id)}
                      className="p-3 hover:bg-slate-50 cursor-pointer flex justify-between items-center transition-colors"
                    >
                      <div>
                        <div className="font-bold text-gov-blue-950">{a.name}</div>
                        <div className="text-[10px] text-gray-500">
                          Age: {a.age > 0 ? a.age : 'N/A'} • Gender: {a.gender} • Custody: {a.arrest_status}
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-[10px] text-gray-400 font-semibold block mb-1">FIR: {c?.crime_no}</span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#f0f4f9] text-gov-blue-800">
                          Inspect case file
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Victims Matches */}
          {matchedVictims.length > 0 && (
            <div className="bg-white border border-gray-200 rounded shadow-sm overflow-hidden card-print">
              <div className="bg-gov-blue-900 text-white px-4 py-2 text-xs font-bold flex items-center gap-2">
                <User className="h-4 w-4 text-[#eed64d]" />
                <span>VICTIM RECORD MATCHES ({matchedVictims.length})</span>
              </div>
              <div className="divide-y divide-gray-100 text-xs">
                {matchedVictims.map(v => {
                  const c = cases.find(cs => cs.case_id === v.case_id);
                  return (
                    <div 
                      key={v.victim_id} 
                      onClick={() => c && onViewCase(c.case_id)}
                      className="p-3 hover:bg-slate-50 cursor-pointer flex justify-between items-center transition-colors"
                    >
                      <div>
                        <div className="font-bold text-gov-blue-950">{v.name}</div>
                        <div className="text-[10px] text-gray-500">
                          Age: {v.age > 0 ? v.age : 'N/A'} • Gender: {v.gender} • Injury: {v.injury_type}
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-[10px] text-gray-400 font-semibold block mb-1">FIR: {c?.crime_no}</span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#f0f4f9] text-gov-blue-800">
                          Inspect case file
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Officer Matches */}
          {matchedOfficers.length > 0 && (
            <div className="bg-white border border-gray-200 rounded shadow-sm overflow-hidden card-print">
              <div className="bg-gov-blue-900 text-white px-4 py-2 text-xs font-bold flex items-center gap-2">
                <UserCheck className="h-4 w-4 text-[#eed64d]" />
                <span>INVESTIGATING OFFICER MATCHES ({matchedOfficers.length})</span>
              </div>
              <div className="divide-y divide-gray-100 text-xs">
                {matchedOfficers.map(e => {
                  const ps = units.find(u => u.unit_id === e.unit_id);
                  return (
                    <div key={e.employee_id} className="p-3 flex justify-between items-center">
                      <div>
                        <div className="font-bold text-gov-blue-950">{e.name}</div>
                        <div className="text-[10px] text-gray-500">Rank: {e.rank} • Assignment: {ps?.unit_name}</div>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-[10px] text-slate-600 block">Conviction index: <b>{e.conviction_rate}%</b></span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {totalResults === 0 && (
            <div className="bg-white border border-gray-200 rounded p-12 text-center text-gray-400 font-semibold italic card-print">
              No matching records found across SCRB entity tables.
            </div>
          )}
        </div>
      ) : (
        <div className="bg-white border border-gray-200 rounded p-16 text-center text-gray-400 font-semibold max-w-2xl mx-auto card-print">
          Please input a keyword, criminal name, FIR number, or IPC section to execute the query.
        </div>
      )}
    </div>
  );
};
