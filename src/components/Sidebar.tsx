import React from 'react';
import { 
  LayoutDashboard, Search, FileText, Users, AlertTriangle, 
  Shield, Landmark, TrendingUp, Network, BookOpen, 
  Briefcase, Scale, UserCheck 
} from 'lucide-react';

export type ActiveModule = 
  | 'dashboard' | 'search' | 'fir' | 'victim' | 'accused' 
  | 'station' | 'district' | 'crime' | 'network' | 'arrest' 
  | 'chargesheet' | 'employee' | 'court';

interface SidebarProps {
  activeModule: ActiveModule;
  setActiveModule: (module: ActiveModule) => void;
  selectedCaseId: number | null;
  setSelectedCaseId: (id: number | null) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  activeModule, 
  setActiveModule,
  setSelectedCaseId
}) => {
  
  const handleNav = (module: ActiveModule) => {
    setActiveModule(module);
    if (module !== 'fir') {
      setSelectedCaseId(null);
    }
  };

  const navGroups = [
    {
      title: "CORE CONSOLE",
      items: [
        { id: 'dashboard', name: 'Executive Dashboard', icon: LayoutDashboard },
        { id: 'search', name: 'Global Database Search', icon: Search }
      ]
    },
    {
      title: "OPERATIONAL REGISTRIES",
      items: [
        { id: 'fir', name: 'Case Register (CaseMaster)', icon: FileText },
        { id: 'station', name: 'Police Station Ledger', icon: Shield },
        { id: 'district', name: 'District Operations & Maps', icon: Landmark },
        { id: 'employee', name: 'Police Personnel Records', icon: UserCheck }
      ]
    },
    {
      title: "CRIME INTELLIGENCE",
      items: [
        { id: 'victim', name: 'Victim Profiles & Demographics', icon: Users },
        { id: 'accused', name: 'Accused Profile & Risk Index', icon: AlertTriangle },
        { id: 'crime', name: 'Crime Trends & Forecasting', icon: TrendingUp },
        { id: 'network', name: 'Relational Intelligence Graph', icon: Network }
      ]
    },
    {
      title: "LEGAL & JUDICIAL OUTCOMES",
      items: [
        { id: 'arrest', name: 'Arrest & Surrender Registry', icon: BookOpen },
        { id: 'chargesheet', name: 'Chargesheet (CS) Registry', icon: Briefcase },
        { id: 'court', name: 'Judicial Proceedings (Courts)', icon: Scale }
      ]
    }
  ];

  return (
    <aside className="w-64 bg-[#1d375a] text-gray-300 flex flex-col border-r border-[#0f1d31] no-print shrink-0">
      {/* Platform Title */}
      <div className="p-4 bg-[#0f1d31] border-b border-slate-700 flex flex-col gap-1">
        <span className="text-[11px] font-bold text-[#eed64d] tracking-widest uppercase">OFFICIAL SYSTEM</span>
        <span className="text-sm font-bold text-white tracking-tight">KSP INTELLIGENCE PORTAL</span>
        <div className="flex items-center gap-1.5 mt-2">
          <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-[10px] font-mono text-gray-400">Node-KSP-SCRB-01</span>
        </div>
      </div>

      {/* Nav List */}
      <nav className="flex-1 overflow-y-auto p-3 space-y-4">
        {navGroups.map((group, gIdx) => (
          <div key={gIdx} className="space-y-1">
            <h3 className="px-3 text-[10px] font-bold text-[#cca115] tracking-wider uppercase mb-1">
              {group.title}
            </h3>
            {group.items.map((item) => {
              const Icon = item.icon;
              const isActive = activeModule === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id as ActiveModule)}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded text-xs font-medium cursor-pointer transition-colors text-left ${
                    isActive 
                      ? 'bg-[#15803d] text-white font-bold shadow' 
                      : 'hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <Icon className={`h-4.5 w-4.5 ${isActive ? 'text-[#eed64d]' : 'text-gray-400'}`} />
                  <span>{item.name}</span>
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Footer Info */}
      <div className="p-3 bg-[#0f1d31] border-t border-slate-800 text-[10px] text-gray-400 flex flex-col gap-1">
        <div>National Crime Records Bureau (NCRB)</div>
        <div>Standard Schema compliance v2.4</div>
        <div className="text-[9px] text-slate-500 mt-1">© 2026 NIC - Government of India</div>
      </div>
    </aside>
  );
};
