import React, { useState } from 'react';
import ReactECharts from 'echarts-for-react';
import { 
  cases, victims, accused, units, districts, crimeHeads, 
  caseCategories, arrestSurrenders, employees 
} from '../../services/mockData';
import { FileText, AlertTriangle, Activity, CheckCircle } from 'lucide-react';

interface DashboardProps {
  onViewCase: (caseId: number) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onViewCase }) => {
  const [selectedDistrict, setSelectedDistrict] = useState<string>('all');
  
  // Apply District Filter
  const filteredCases = selectedDistrict === 'all' 
    ? cases 
    : cases.filter(c => {
        const dist = districts.find(d => d.district_id === c.district_id);
        return dist?.district_name === selectedDistrict;
      });

  // Basic Metrics
  const totalFIRs = filteredCases.length;
  const activeInvestigations = filteredCases.filter(c => c.status === 'Investigation').length;
  const solvedCases = filteredCases.filter(c => c.status === 'Solved' || c.status === 'Chargesheeted').length;
  const pendingCases = filteredCases.filter(c => c.status === 'Pending').length;
  const chargesheeted = filteredCases.filter(c => c.status === 'Chargesheeted').length;

  const totalVictimsCount = victims.filter(v => filteredCases.some(c => c.case_id === v.case_id)).length;
  const totalAccusedCount = accused.filter(a => filteredCases.some(c => c.case_id === a.case_id)).length;

  // Chart 1: Crime Category Distribution (Pie Chart)
  const categoryCounts: Record<string, number> = {};
  filteredCases.forEach(c => {
    const cat = caseCategories.find(cat => cat.category_id === c.category_id);
    const catName = cat?.category_name || 'Other';
    categoryCounts[catName] = (categoryCounts[catName] || 0) + 1;
  });

  const categoryChartOption = {
    title: {
      text: 'Crime Category Distribution',
      left: 'center',
      textStyle: { color: '#1d375a', fontSize: 13, fontWeight: 'bold' }
    },
    tooltip: { trigger: 'item', formatter: '{b}: {c} ({d}%)' },
    legend: { bottom: '0', left: 'center', textStyle: { fontSize: 10 } },
    series: [
      {
        name: 'Categories',
        type: 'pie',
        radius: ['40%', '70%'],
        avoidLabelOverlap: false,
        itemStyle: { borderRadius: 6, borderColor: '#fff', borderWidth: 2 },
        label: { show: false },
        emphasis: { label: { show: true, fontSize: 11, fontWeight: 'bold' } },
        data: Object.entries(categoryCounts).map(([name, value]) => ({ name, value })),
        color: ['#1d375a', '#ff620a', '#cca115', '#15803d', '#4b5563', '#8eafd6']
      }
    ]
  };

  // Chart 2: Crime Head Distribution (Bar Chart)
  const headCounts: Record<string, number> = {};
  filteredCases.forEach(c => {
    const head = crimeHeads.find(h => h.crime_head_id === c.crime_head_id);
    const headName = head?.crime_head_name.split(' (')[0] || 'Other';
    headCounts[headName] = (headCounts[headName] || 0) + 1;
  });

  const headChartOption = {
    title: {
      text: 'Distribution by Crime Head',
      left: 'center',
      textStyle: { color: '#1d375a', fontSize: 13, fontWeight: 'bold' }
    },
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    grid: { left: '3%', right: '4%', bottom: '8%', top: '15%', containLabel: true },
    xAxis: {
      type: 'category',
      data: Object.keys(headCounts),
      axisLabel: { interval: 0, rotate: 20, fontSize: 9 }
    },
    yAxis: { type: 'value', minInterval: 1 },
    series: [
      {
        name: 'Cases',
        type: 'bar',
        barWidth: '50%',
        data: Object.values(headCounts),
        itemStyle: { color: '#284f85', borderRadius: [4, 4, 0, 0] }
      }
    ]
  };

  // Chart 3: Top Crime Districts (Horizontal Bar Chart)
  const districtCounts: Record<string, number> = {};
  cases.forEach(c => {
    const dist = districts.find(d => d.district_id === c.district_id);
    const name = dist?.district_name || 'Unknown';
    districtCounts[name] = (districtCounts[name] || 0) + 1;
  });

  const districtChartOption = {
    title: {
      text: 'FIR Filings by District',
      left: 'center',
      textStyle: { color: '#1d375a', fontSize: 13, fontWeight: 'bold' }
    },
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    grid: { left: '3%', right: '4%', bottom: '5%', top: '15%', containLabel: true },
    xAxis: { type: 'value', minInterval: 1 },
    yAxis: {
      type: 'category',
      data: Object.keys(districtCounts),
      axisLabel: { fontSize: 10 }
    },
    series: [
      {
        name: 'FIRs',
        type: 'bar',
        data: Object.values(districtCounts),
        itemStyle: { color: '#cca115' }
      }
    ]
  };

  // Timeline / Recent Registered FIRs (last 5)
  const recentCases = [...filteredCases]
    .sort((a, b) => new Date(b.crime_registered_date).getTime() - new Date(a.crime_registered_date).getTime())
    .slice(0, 5);

  // Recent Arrests (last 5)
  const recentArrests = [...arrestSurrenders]
    .sort((a, b) => new Date(b.arrest_date).getTime() - new Date(a.arrest_date).getTime())
    .slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Title section with Filter */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-200 pb-4 no-print">
        <div>
          <h2 className="text-xl font-bold text-gov-blue-950">Karnataka State Crime Dashboard</h2>
          <p className="text-xs text-gov-text-secondary">Executive Command & Control Room summary indicators</p>
        </div>
        <div className="flex items-center gap-2">
          <label className="text-xs font-semibold text-gray-700">Filter District:</label>
          <select 
            value={selectedDistrict}
            onChange={(e) => setSelectedDistrict(e.target.value)}
            className="text-xs border border-gray-300 rounded px-2.5 py-1.5 bg-white text-gov-blue-950 font-semibold cursor-pointer shadow-sm outline-none focus:border-gov-blue-600"
          >
            <option value="all">ALL DISTRICTS</option>
            {districts.map(d => (
              <option key={d.district_id} value={d.district_name}>{d.district_name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* KPI Cards Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total FIRs */}
        <div className="bg-white p-4 border-l-4 border-gov-blue-700 rounded shadow-sm border border-gray-100 flex items-center justify-between card-print">
          <div>
            <span className="text-[10px] font-bold text-gray-500 tracking-wider uppercase block">Total FIRs</span>
            <span className="text-2xl font-bold text-gov-blue-950 font-mono mt-0.5 block">{totalFIRs}</span>
            <span className="text-[10px] text-gray-400 mt-1 block">Registered in 2026</span>
          </div>
          <div className="p-3 bg-gov-blue-50 text-gov-blue-700 rounded">
            <FileText className="h-6 w-6" />
          </div>
        </div>

        {/* Active Investigations */}
        <div className="bg-white p-4 border-l-4 border-gov-saffron-500 rounded shadow-sm border border-gray-100 flex items-center justify-between card-print">
          <div>
            <span className="text-[10px] font-bold text-gray-500 tracking-wider uppercase block">Active Investigations</span>
            <span className="text-2xl font-bold text-gov-saffron-600 font-mono mt-0.5 block">{activeInvestigations}</span>
            <span className="text-[10px] text-gov-saffron-600 font-semibold mt-1 block">IO Assigned</span>
          </div>
          <div className="p-3 bg-gov-saffron-50 text-gov-saffron-600 rounded">
            <Activity className="h-6 w-6" />
          </div>
        </div>

        {/* Solved Cases */}
        <div className="bg-white p-4 border-l-4 border-gov-green-700 rounded shadow-sm border border-gray-100 flex items-center justify-between card-print">
          <div>
            <span className="text-[10px] font-bold text-gray-500 tracking-wider uppercase block">Cases Disposed / Solved</span>
            <span className="text-2xl font-bold text-gov-green-700 font-mono mt-0.5 block">{solvedCases}</span>
            <span className="text-[10px] text-gov-green-700 font-semibold mt-1 block">Chargesheeted ({chargesheeted})</span>
          </div>
          <div className="p-3 bg-gov-green-50 text-gov-green-700 rounded">
            <CheckCircle className="h-6 w-6" />
          </div>
        </div>

        {/* Pending Cases */}
        <div className="bg-white p-4 border-l-4 border-gov-gold-500 rounded shadow-sm border border-gray-100 flex items-center justify-between card-print">
          <div>
            <span className="text-[10px] font-bold text-gray-500 tracking-wider uppercase block">Pending Arrests/Detection</span>
            <span className="text-2xl font-bold text-gov-gold-600 font-mono mt-0.5 block">{pendingCases}</span>
            <span className="text-[10px] text-red-500 font-semibold mt-1 block">High Priority</span>
          </div>
          <div className="p-3 bg-gov-gold-50 text-gov-gold-600 rounded">
            <AlertTriangle className="h-6 w-6" />
          </div>
        </div>
      </div>

      {/* Demographics Small Card Panel */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-3 border border-gray-100 rounded text-center card-print">
          <div className="text-[10px] font-bold text-gray-400 uppercase">Victims Catalogued</div>
          <div className="text-lg font-bold text-gov-blue-900 font-mono">{totalVictimsCount}</div>
        </div>
        <div className="bg-white p-3 border border-gray-100 rounded text-center card-print">
          <div className="text-[10px] font-bold text-gray-400 uppercase">Accused Identified</div>
          <div className="text-lg font-bold text-gov-blue-900 font-mono">{totalAccusedCount}</div>
        </div>
        <div className="bg-white p-3 border border-gray-100 rounded text-center card-print">
          <div className="text-[10px] font-bold text-gray-400 uppercase">Active Police Stations</div>
          <div className="text-lg font-bold text-gov-blue-900 font-mono">{units.length}</div>
        </div>
        <div className="bg-white p-3 border border-gray-100 rounded text-center card-print">
          <div className="text-[10px] font-bold text-gray-400 uppercase">Chargesheet Rate</div>
          <div className="text-lg font-bold text-gov-green-700 font-mono">
            {totalFIRs > 0 ? `${Math.round((chargesheeted / totalFIRs) * 100)}%` : '0%'}
          </div>
        </div>
      </div>

      {/* Main Charts & Feeds Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Crime Category Pie */}
        <div className="bg-white p-4 border border-gray-200 rounded shadow-sm flex flex-col items-center justify-center min-h-[300px] card-print">
          <ReactECharts option={categoryChartOption} style={{ width: '100%', height: '280px' }} />
        </div>

        {/* Crime Head Bar */}
        <div className="bg-white p-4 border border-gray-200 rounded shadow-sm flex flex-col items-center justify-center min-h-[300px] card-print">
          <ReactECharts option={headChartOption} style={{ width: '100%', height: '280px' }} />
        </div>

        {/* District Chart */}
        <div className="bg-white p-4 border border-gray-200 rounded shadow-sm flex flex-col items-center justify-center min-h-[300px] card-print">
          <ReactECharts option={districtChartOption} style={{ width: '100%', height: '280px' }} />
        </div>
      </div>

      {/* Tickers / Lists Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Registered FIRs */}
        <div className="bg-white border border-gray-200 rounded shadow-sm card-print">
          <div className="bg-gov-blue-900 text-white px-4 py-3 font-semibold text-xs flex justify-between items-center rounded-t">
            <span>RECENT FIR REGISTRATIONS</span>
            <span className="bg-[#cca115] text-[#0f1d31] font-bold px-2 py-0.5 rounded text-[9px]">LIVE</span>
          </div>
          <div className="divide-y divide-gray-100 max-h-[320px] overflow-y-auto">
            {recentCases.map((c) => {
              const station = units.find(u => u.unit_id === c.unit_id);
              const district = districts.find(d => d.district_id === c.district_id);
              const head = crimeHeads.find(h => h.crime_head_id === c.crime_head_id);
              
              return (
                <div 
                  key={c.case_id} 
                  onClick={() => onViewCase(c.case_id)}
                  className="p-3 hover:bg-slate-50 cursor-pointer transition-colors text-xs flex justify-between items-start gap-4"
                >
                  <div className="space-y-1">
                    <div className="font-bold text-gov-blue-950">{c.crime_no}</div>
                    <div className="text-[10px] text-gray-500">
                      {station?.unit_name}, {district?.district_name} • {head?.crime_head_name.split(' (')[0]}
                    </div>
                    <div className="text-gray-600 line-clamp-1">{c.brief_facts}</div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase inline-block mb-1 ${
                      c.status === 'Investigation' ? 'bg-orange-100 text-orange-700' :
                      c.status === 'Solved' || c.status === 'Chargesheeted' ? 'bg-green-100 text-green-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {c.status}
                    </span>
                    <div className="text-[9px] text-gray-400 font-mono">
                      {new Date(c.crime_registered_date).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Arrests */}
        <div className="bg-white border border-gray-200 rounded shadow-sm card-print">
          <div className="bg-gov-blue-900 text-white px-4 py-3 font-semibold text-xs flex justify-between items-center rounded-t">
            <span>RECENT ARRESTS & COURT PRODUCTIONS</span>
            <span className="bg-[#cca115] text-[#0f1d31] font-bold px-2 py-0.5 rounded text-[9px]">COMPLIANT</span>
          </div>
          <div className="divide-y divide-gray-100 max-h-[320px] overflow-y-auto">
            {recentArrests.map((a) => {
              const c = cases.find(cs => cs.case_id === a.case_id);
              const suspect = accused.find(ac => ac.accused_id === a.accused_id);
              const officer = employees.find(e => e.employee_id === a.investigating_officer_id);
              
              return (
                <div key={a.arrest_id} className="p-3 text-xs flex justify-between items-start gap-4">
                  <div className="space-y-1">
                    <div className="font-bold text-gov-blue-950">Accused: {suspect?.name || 'Unidentified'}</div>
                    <div className="text-[10px] text-gray-500">
                      FIR Ref: <span className="font-semibold text-gov-blue-700">{c?.crime_no}</span>
                    </div>
                    <div className="text-gray-600">
                      Place of Arrest: <span className="font-semibold text-slate-800">{a.arrest_place}</span>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-[10px] font-bold text-gov-gold-700">IO: {officer?.name.split(',')[0]}</div>
                    <div className="text-[9px] text-gray-400 font-mono mt-1">
                      Arrest: {new Date(a.arrest_date).toLocaleDateString()}
                    </div>
                    <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded mt-1 inline-block ${
                      a.bail_granted ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {a.bail_granted ? 'Bail Granted' : 'In Custody'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
