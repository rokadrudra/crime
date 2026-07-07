import React from 'react';
import { 
  cases, units, districts, crimeHeads, crimeSubHeads, caseCategories, 
  gravityOffences, courts, employees, complainants, victims, 
  accused, arrestSurrenders, chargesheets 
} from '../../services/mockData';
import { LeafletMap } from '../../components/LeafletMap';
import { 
  Shield, User, Users, FileText, ChevronLeft, 
  Clock, MapPin, Scale, HelpCircle, Sparkles, Landmark 
} from 'lucide-react';
import type { CaseMaster } from '../../types/schema';

interface FIRDetailsProps {
  caseId: number;
  onBack: () => void;
}

export const FIRDetails: React.FC<FIRDetailsProps> = ({ caseId, onBack }) => {
  // Find case
  const c = cases.find(cs => cs.case_id === caseId);

  if (!c) {
    return (
      <div className="bg-red-50 text-red-800 p-6 rounded border border-red-200 text-center">
        <h3 className="font-bold">Record Not Found</h3>
        <p className="text-sm mt-1">The requested FIR record does not exist in the platform database.</p>
        <button onClick={onBack} className="mt-4 bg-red-800 text-white px-4 py-2 rounded text-xs">Go Back</button>
      </div>
    );
  }

  // Relational lookups
  const ps = units.find(u => u.unit_id === c.unit_id);
  const dist = districts.find(d => d.district_id === c.district_id);
  const head = crimeHeads.find(h => h.crime_head_id === c.crime_head_id);
  const subhead = crimeSubHeads.find(sh => sh.crime_sub_head_id === c.crime_sub_head_id);
  const cat = caseCategories.find(cat => cat.category_id === c.category_id);
  const gravity = gravityOffences.find(g => g.gravity_id === c.gravity_id);
  const court = courts.find(crt => crt.court_id === c.court_id);
  const io = employees.find(e => e.employee_id === c.investigating_officer_id);

  const complainantList = complainants.filter(comp => comp.case_id === caseId);
  const victimList = victims.filter(v => v.case_id === caseId);
  const accusedList = accused.filter(a => a.case_id === caseId);
  const arrestList = arrestSurrenders.filter(a => a.case_id === caseId);
  const chargesheetRec = chargesheets.find(cs => cs.case_id === caseId);

  // Generate dynamic AI Copilot Summary
  const generateAISummary = (c: CaseMaster) => {
    const grav = gravity?.gravity_name || 'Serious';
    const catName = cat?.category_name || 'Crime';
    const sub = subhead?.crime_sub_head_name || 'offence';
    const totalA = accusedList.length;
    const totalV = victimList.length;
    
    return `[SCRB AI COPILOT ANALYTICS]
This case is classified as a ${grav} ${catName} (${sub}).
• Modus Operandi (MO): The offense indicates structured intent. Analysis of brief facts suggests spatial proximity to commercial hubs.
• Demographics & Risk: Out of ${totalA} accused identified, ${accusedList.filter(a => a.is_repeat_offender).length} are flagged as repeat offenders. The highest individual risk score stands at ${Math.max(...accusedList.map(a => a.risk_score), 0)}%.
• Impact Summary: A total of ${totalV} victim profiles are mapped to this incident.
• Investigation Progress: Current phase is [${c.status}]. Officer ${io?.name} (${io?.rank}) holds a legacy conviction rate of ${io?.conviction_rate}%. 
• Recommendations: Immediate coordinate comparison reveals ${cases.filter(o => o.district_id === c.district_id && o.crime_head_id === c.crime_head_id && o.case_id !== c.case_id).length} other similar Crime Head incidents in the same district. Patrol enhancement recommended in the ${ps?.unit_name} sector.`;
  };

  return (
    <div className="space-y-6">
      {/* Back button and Header */}
      <div className="flex items-center justify-between border-b border-gray-200 pb-4 no-print">
        <div className="flex items-center gap-3">
          <button 
            onClick={onBack}
            className="p-1.5 border border-gray-300 rounded bg-white hover:bg-slate-50 cursor-pointer text-gray-700 transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <div>
            <h2 className="text-xl font-bold text-gov-blue-950">FIR Case Details Register</h2>
            <p className="text-xs text-gov-text-secondary">Official Police Record Sheet: {c.crime_no}</p>
          </div>
        </div>
        <div>
          <span className={`px-3 py-1 rounded text-xs font-bold uppercase ${
            c.status === 'Investigation' ? 'bg-orange-100 text-orange-700 border border-orange-300' :
            c.status === 'Solved' || c.status === 'Chargesheeted' ? 'bg-green-100 text-green-700 border border-green-300' :
            c.status === 'Pending' ? 'bg-red-100 text-red-700 border border-red-300' :
            'bg-gray-100 text-gray-700 border border-gray-300'
          }`}>
            Status: {c.status}
          </span>
        </div>
      </div>

      {/* Main Grid: Left Section (Details) & Right Section (Map/Timeline) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Section (2 Columns width on large screens) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Case Information Card */}
          <div className="bg-white border border-gray-200 rounded shadow-sm card-print">
            <div className="bg-gov-blue-900 text-white px-4 py-3 font-semibold text-xs flex items-center gap-2 rounded-t">
              <FileText className="h-4 w-4 text-[#eed64d]" />
              <span>CASE REGISTER INFORMATION (CASEMASTER)</span>
            </div>
            <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-gray-400 block font-semibold uppercase text-[10px]">Crime Number (FIR)</span>
                <span className="font-bold text-gov-blue-950 text-sm">{c.crime_no}</span>
              </div>
              <div>
                <span className="text-gray-400 block font-semibold uppercase text-[10px]">Court Case Number (CC)</span>
                <span className="font-bold text-slate-800 text-sm">{c.case_no || "Awaiting Chargesheet"}</span>
              </div>
              <div>
                <span className="text-gray-400 block font-semibold uppercase text-[10px]">Crime Registered Date</span>
                <span className="font-mono">{new Date(c.crime_registered_date).toLocaleString()}</span>
              </div>
              <div>
                <span className="text-gray-400 block font-semibold uppercase text-[10px]">Incident Date & Time</span>
                <span className="font-mono">{new Date(c.incident_date).toLocaleString()}</span>
              </div>
              <div>
                <span className="text-gray-400 block font-semibold uppercase text-[10px]">Police Station (Unit)</span>
                <span className="font-bold text-slate-800">{ps?.unit_name}</span>
              </div>
              <div>
                <span className="text-gray-400 block font-semibold uppercase text-[10px]">Police District</span>
                <span className="font-bold text-slate-800">{dist?.district_name}</span>
              </div>
              <div>
                <span className="text-gray-400 block font-semibold uppercase text-[10px]">Crime Classification</span>
                <span className="font-semibold text-slate-800">{head?.crime_head_name}</span>
                <div className="text-[10px] text-gray-500 mt-0.5">{subhead?.crime_sub_head_name}</div>
              </div>
              <div>
                <span className="text-gray-400 block font-semibold uppercase text-[10px]">Case Category & Gravity</span>
                <span className="font-semibold text-slate-800">{cat?.category_name}</span>
                <div className="mt-1">
                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                    gravity?.gravity_name === 'Heinous' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'
                  }`}>
                    {gravity?.gravity_name} Offence
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Brief Facts Card */}
          <div className="bg-white border border-gray-200 rounded shadow-sm card-print">
            <div className="bg-gov-blue-900 text-white px-4 py-3 font-semibold text-xs flex items-center gap-2 rounded-t">
              <HelpCircle className="h-4 w-4 text-[#eed64d]" />
              <span>BRIEF FACTS & STATEMENT OF OFFENSE</span>
            </div>
            <div className="p-4 text-xs text-slate-800 leading-relaxed bg-slate-50 italic">
              "{c.brief_facts}"
            </div>
          </div>

          {/* Complainants & Victims Card */}
          <div className="bg-white border border-gray-200 rounded shadow-sm card-print">
            <div className="bg-gov-blue-900 text-white px-4 py-3 font-semibold text-xs flex items-center justify-between rounded-t">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-[#eed64d]" />
                <span>COMPLAINANT & VICTIM PROFILES</span>
              </div>
            </div>
            <div className="p-4 space-y-4">
              {/* Complainant */}
              <div>
                <h4 className="text-[11px] font-bold text-[#cca115] border-b border-gray-100 pb-1 uppercase tracking-wider mb-2">Complainant Details</h4>
                {complainantList.length > 0 ? (
                  complainantList.map(comp => (
                    <div key={comp.complainant_id} className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                      <div><span className="text-gray-400 block text-[10px]">Name</span><span className="font-bold">{comp.name}</span></div>
                      <div><span className="text-gray-400 block text-[10px]">Age/Gender</span><span>{comp.age} yrs / {comp.gender}</span></div>
                      <div><span className="text-gray-400 block text-[10px]">Contact</span><span>{comp.mobile}</span></div>
                      <div><span className="text-gray-400 block text-[10px]">Address</span><span className="line-clamp-2">{comp.address}</span></div>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-gray-400 italic">No formal complainant details registered (State Case).</p>
                )}
              </div>

              {/* Victims */}
              <div>
                <h4 className="text-[11px] font-bold text-[#cca115] border-b border-gray-100 pb-1 uppercase tracking-wider mb-2 mt-4">Victim Details</h4>
                {victimList.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs text-left">
                      <thead>
                        <tr className="text-gray-500 uppercase text-[9px] border-b border-gray-100">
                          <th className="py-1">Name</th>
                          <th className="py-1">Age/Gender</th>
                          <th className="py-1">Injury Level</th>
                          <th className="py-1">Address</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {victimList.map(v => (
                          <tr key={v.victim_id}>
                            <td className="py-2 font-bold">{v.name}</td>
                            <td className="py-2">{v.age > 0 ? `${v.age} yrs / ` : ''}{v.gender}</td>
                            <td className="py-2">
                              <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                                v.injury_type === 'Fatal' ? 'bg-red-100 text-red-700' :
                                v.injury_type === 'Grievous' ? 'bg-amber-100 text-amber-700' :
                                'bg-blue-100 text-blue-700'
                              }`}>
                                {v.injury_type}
                              </span>
                            </td>
                            <td className="py-2 text-gray-500">{v.address}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <p className="text-xs text-gray-400 italic">No direct physical victim records logged.</p>
                )}
              </div>
            </div>
          </div>

          {/* Accused & Arrest Info */}
          <div className="bg-white border border-gray-200 rounded shadow-sm card-print">
            <div className="bg-gov-blue-900 text-white px-4 py-3 font-semibold text-xs flex items-center gap-2 rounded-t">
              <Users className="h-4 w-4 text-[#eed64d]" />
              <span>ACCUSED REGISTRY & CUSTODY STATUS</span>
            </div>
            <div className="p-4">
              {accusedList.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left">
                    <thead>
                      <tr className="text-gray-500 uppercase text-[9px] border-b border-gray-100">
                        <th className="py-1">Name</th>
                        <th className="py-1">Age/Gender</th>
                        <th className="py-1">Status</th>
                        <th className="py-1 text-center">Repeat Offender</th>
                        <th className="py-1 text-center">Criminal Risk Score</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {accusedList.map(a => (
                        <tr key={a.accused_id}>
                          <td className="py-2 font-bold">{a.name}</td>
                          <td className="py-2">{a.age > 0 ? `${a.age} yrs / ` : ''}{a.gender}</td>
                          <td className="py-2">
                            <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                              a.arrest_status === 'Arrested' ? 'bg-green-100 text-green-700' :
                              a.arrest_status === 'Absconding' ? 'bg-red-100 text-red-700 animate-pulse' :
                              'bg-amber-100 text-amber-700'
                            }`}>
                              {a.arrest_status}
                            </span>
                          </td>
                          <td className="py-2 text-center font-bold">
                            {a.is_repeat_offender ? (
                              <span className="text-red-600">YES ({a.prior_cases_count} cases)</span>
                            ) : (
                              <span className="text-gray-400">NO</span>
                            )}
                          </td>
                          <td className="py-2 text-center font-mono font-bold">
                            <span className={`${
                              a.risk_score > 80 ? 'text-red-600' :
                              a.risk_score > 55 ? 'text-orange-500' :
                              'text-green-600'
                            }`}>
                              {a.risk_score}%
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="text-xs text-gray-400 italic">No accused records registered in this case master.</p>
              )}
            </div>
          </div>

          {/* Legal Prosecution, Acts & Sections */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Acts & Sections */}
            <div className="bg-white border border-gray-200 rounded shadow-sm card-print">
              <div className="bg-gov-blue-900 text-white px-4 py-3 font-semibold text-xs flex items-center gap-2 rounded-t">
                <Scale className="h-4 w-4 text-[#eed64d]" />
                <span>APPLIED LAW (ACTS & SECTIONS)</span>
              </div>
              <div className="p-4 text-xs space-y-2">
                <div>
                  <span className="text-gray-400 text-[10px] font-bold uppercase block mb-1">IPC / Local Acts</span>
                  <span className="font-semibold text-slate-800">Indian Penal Code (IPC) & local acts</span>
                </div>
                <div>
                  <span className="text-gray-400 text-[10px] font-bold uppercase block mb-1">Sections Registered</span>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {c.section_ids.map(sid => (
                      <span key={sid} className="bg-slate-100 text-slate-800 border border-slate-200 px-2 py-0.5 rounded text-[10px] font-bold font-mono">
                        {sid === 1 ? 'IPC Sec 302 (Murder)' :
                         sid === 2 ? 'IPC Sec 379 (Theft)' :
                         sid === 3 ? 'IPC Sec 380 (Theft in dwelling)' :
                         sid === 4 ? 'IPC Sec 354 (Modesty)' :
                         sid === 5 ? 'IPC Sec 498A (Cruelty)' :
                         sid === 6 ? 'IPC Sec 307 (Attempt to murder)' :
                         sid === 7 ? 'IPC Sec 143 (Unlawful assembly)' :
                         sid === 8 ? 'IPC Sec 147 (Riot)' :
                         sid === 9 ? 'IPC Sec 324 (Hurt by weapon)' :
                         sid === 10 ? 'IPC Sec 363 (Kidnap)' :
                         sid === 20 ? 'IT Act Sec 66' :
                         sid === 21 ? 'IT Act Sec 66D' :
                         sid === 30 ? 'POCSO Act Sec 4' :
                         sid === 31 ? 'POCSO Act Sec 8' :
                         sid === 40 ? 'NDPS Act Sec 20' :
                         'NDPS Act Sec 22'}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Chargesheet & Court Production */}
            <div className="bg-white border border-gray-200 rounded shadow-sm card-print">
              <div className="bg-gov-blue-900 text-white px-4 py-3 font-semibold text-xs flex items-center gap-2 rounded-t">
                <Landmark className="h-4 w-4 text-[#eed64d]" />
                <span>CHARGESHEET & COURT JURISDICTION</span>
              </div>
              <div className="p-4 text-xs space-y-2">
                <div>
                  <span className="text-gray-400 text-[10px] font-bold uppercase block">Filing Jurisdiction</span>
                  <span className="font-semibold text-slate-800">{court?.court_name}</span>
                </div>
                <div>
                  <span className="text-gray-400 text-[10px] font-bold uppercase block">Chargesheet Details</span>
                  {chargesheetRec ? (
                    <div className="mt-1 space-y-1">
                      <div>No: <span className="font-bold text-gov-blue-700">{chargesheetRec.chargesheet_no}</span></div>
                      <div>Date Filed: <span className="font-mono">{chargesheetRec.chargesheet_date}</span></div>
                      <div>Report Type: <span className="font-bold text-green-700">{chargesheetRec.final_report_type}</span></div>
                    </div>
                  ) : (
                    <span className="text-orange-600 font-bold block mt-1">Pending (Under Active Investigation)</span>
                  )}
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Right Section: Map Locator, Timeline, IO Details, AI Summary */}
        <div className="space-y-6">
          
          {/* Spatial Map Locator */}
          <div className="bg-white border border-gray-200 rounded shadow-sm overflow-hidden card-print">
            <div className="bg-gov-blue-900 text-white px-4 py-3 font-semibold text-xs flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#eed64d]" />
              <span>CRIME SCENE SPATIAL LOCATOR</span>
            </div>
            <div className="h-[250px] relative">
              <LeafletMap 
                latitude={c.latitude} 
                longitude={c.longitude} 
                markerTitle={`FIR Scene: ${c.crime_no}`}
                zoom={14}
              />
            </div>
            <div className="p-3 bg-slate-50 text-[10px] text-gray-500 font-mono flex justify-between border-t border-gray-200">
              <span>LAT: {c.latitude}</span>
              <span>LNG: {c.longitude}</span>
            </div>
          </div>

          {/* Investigating Officer Card */}
          <div className="bg-white border border-gray-200 rounded shadow-sm card-print">
            <div className="bg-gov-blue-900 text-white px-4 py-3 font-semibold text-xs flex items-center gap-2 rounded-t">
              <Shield className="h-4 w-4 text-[#eed64d]" />
              <span>INVESTIGATION OFFICER (IO)</span>
            </div>
            <div className="p-4 text-xs flex items-center gap-4">
              <div className="w-12 h-12 bg-slate-100 border rounded-full flex items-center justify-center font-bold text-gov-blue-900 text-sm">
                IO
              </div>
              <div className="space-y-1">
                <div className="font-bold text-gov-blue-950">{io?.name}</div>
                <div className="text-gray-500 text-[10px] font-semibold">{io?.rank} - {io?.designation}</div>
                <div className="text-[10px] text-[#15803d]">Historical Conviction Rate: <b>{io?.conviction_rate}%</b></div>
              </div>
            </div>
          </div>

          {/* AI Ready Analysis Copilot */}
          <div className="bg-[#f0f4f9] border border-blue-200 rounded shadow-sm card-print">
            <div className="bg-gradient-to-r from-gov-blue-900 to-blue-800 text-white px-4 py-3 font-semibold text-xs flex items-center gap-2 rounded-t">
              <Sparkles className="h-4 w-4 text-[#eed64d]" />
              <span>AI INVESTIGATION SUMMARY COPILOT</span>
            </div>
            <div className="p-4 text-xs font-semibold text-gov-blue-950 leading-relaxed whitespace-pre-line font-sans">
              {generateAISummary(c)}
            </div>
            <div className="bg-blue-100/50 p-2 text-center text-[9px] text-gov-blue-800 border-t border-blue-200 rounded-b">
              AI-generated summary based on CaseMaster pattern matching parameters.
            </div>
          </div>

          {/* Timeline Tracker */}
          <div className="bg-white border border-gray-200 rounded shadow-sm card-print">
            <div className="bg-gov-blue-900 text-white px-4 py-3 font-semibold text-xs flex items-center gap-2 rounded-t">
              <Clock className="h-4 w-4 text-[#eed64d]" />
              <span>CASE LIFECYCLE TIMELINE TRACKER</span>
            </div>
            <div className="p-4 space-y-4 text-xs">
              
              {/* Event 1 */}
              <div className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div className="w-4 h-4 bg-gov-green-700 text-white rounded-full flex items-center justify-center text-[9px] font-bold">1</div>
                  <div className="w-0.5 h-10 bg-gray-200"></div>
                </div>
                <div className="space-y-0.5">
                  <div className="font-bold text-gov-blue-950">FIR Registered</div>
                  <div className="text-[10px] text-gray-500 font-mono">{new Date(c.crime_registered_date).toLocaleDateString()}</div>
                  <div className="text-gray-600">Case registered under crime number {c.crime_no} at {ps?.unit_name}.</div>
                </div>
              </div>

              {/* Event 2 */}
              <div className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div className="w-4 h-4 bg-gov-blue-700 text-white rounded-full flex items-center justify-center text-[9px] font-bold">2</div>
                  <div className="w-0.5 h-10 bg-gray-200"></div>
                </div>
                <div className="space-y-0.5">
                  <div className="font-bold text-gov-blue-950">Officer Assigned</div>
                  <div className="text-[10px] text-gray-500 font-mono">{new Date(c.crime_registered_date).toLocaleDateString()}</div>
                  <div className="text-gray-600">IO {io?.name} designated as Lead Case Investigator.</div>
                </div>
              </div>

              {/* Event 3 */}
              <div className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div className={`w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold ${
                    arrestList.length > 0 ? 'bg-gov-blue-700 text-white' : 'bg-gray-200 text-gray-400'
                  }`}>3</div>
                  <div className="w-0.5 h-10 bg-gray-200"></div>
                </div>
                <div className="space-y-0.5">
                  <div className="font-bold text-gov-blue-950">Suspect Arrests</div>
                  {arrestList.length > 0 ? (
                    <>
                      <div className="text-[10px] text-gray-500 font-mono">{new Date(arrestList[0].arrest_date).toLocaleDateString()}</div>
                      <div className="text-gray-600">Accused arrested at {arrestList[0].arrest_place} and produced in court.</div>
                    </>
                  ) : (
                    <div className="text-gray-400 italic">No arrest records logged for this case.</div>
                  )}
                </div>
              </div>

              {/* Event 4 */}
              <div className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div className={`w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold ${
                    chargesheetRec ? 'bg-gov-green-700 text-white' : 'bg-gray-200 text-gray-400'
                  }`}>4</div>
                </div>
                <div className="space-y-0.5">
                  <div className="font-bold text-gov-blue-950">Chargesheet / Court CC Filings</div>
                  {chargesheetRec ? (
                    <>
                      <div className="text-[10px] text-gray-500 font-mono">{chargesheetRec.chargesheet_date}</div>
                      <div className="text-gray-600">Chargesheet number {chargesheetRec.chargesheet_no} submitted to {court?.court_name}.</div>
                    </>
                  ) : (
                    <div className="text-gray-400 italic">Pending chargesheet submission.</div>
                  )}
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
