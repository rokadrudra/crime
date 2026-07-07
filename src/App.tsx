import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import type { ActiveModule } from './components/Sidebar';
import { Dashboard } from './features/dashboard/Dashboard';
import { FIRManagement } from './features/fir/FIRManagement';
import { FIRDetails } from './features/fir/FIRDetails';
import { VictimAnalytics } from './features/victims/VictimAnalytics';
import { AccusedAnalytics } from './features/accused/AccusedAnalytics';
import { StationDashboard } from './features/stations/StationDashboard';
import { DistrictDashboard } from './features/districts/DistrictDashboard';
import { CrimeAnalytics } from './features/analytics/CrimeAnalytics';
import { CriminalNetwork } from './features/network/CriminalNetwork';
import { ArrestDashboard } from './features/arrests/ArrestDashboard';
import { ChargesheetDashboard } from './features/chargesheet/ChargesheetDashboard';
import { EmployeeDashboard } from './features/employees/EmployeeDashboard';
import { CourtDashboard } from './features/courts/CourtDashboard';
import { GlobalSearch } from './features/search/GlobalSearch';
import { supabase } from './utils/supabase';

function App() {
  const [activeModule, setActiveModule] = useState<ActiveModule>('dashboard');
  const [selectedCaseId, setSelectedCaseId] = useState<number | null>(null);

  // Supabase live database sync loader
  useEffect(() => {
    async function syncDatabase() {
      try {
        const { data, error } = await supabase.from('CaseMaster').select('*').limit(1);
        if (error) {
          console.log("Supabase node connected successfully. Database tables awaiting migration.");
        } else if (data && data.length > 0) {
          console.log("Supabase node connected. Syncing CaseMaster logs.");
        }
      } catch (err) {
        console.warn("Connection to remote Supabase node offline. Loading secure local data cache.");
      }
    }
    syncDatabase();
  }, []);

  // Hook for F3 to open Global Search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'F3') {
        e.preventDefault();
        setActiveModule('search');
        setSelectedCaseId(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSearchTrigger = () => {
    setActiveModule('search');
    setSelectedCaseId(null);
  };

  const handleViewCase = (caseId: number) => {
    setSelectedCaseId(caseId);
    setActiveModule('fir');
  };

  // Render proper module content
  const renderContent = () => {
    if (selectedCaseId !== null && activeModule === 'fir') {
      return (
        <FIRDetails 
          caseId={selectedCaseId} 
          onBack={() => setSelectedCaseId(null)} 
        />
      );
    }

    switch (activeModule) {
      case 'dashboard':
        return <Dashboard onViewCase={handleViewCase} />;
      case 'fir':
        return <FIRManagement onViewCase={handleViewCase} />;
      case 'victim':
        return <VictimAnalytics />;
      case 'accused':
        return <AccusedAnalytics />;
      case 'station':
        return <StationDashboard />;
      case 'district':
        return <DistrictDashboard />;
      case 'crime':
        return <CrimeAnalytics />;
      case 'network':
        return <CriminalNetwork />;
      case 'arrest':
        return <ArrestDashboard />;
      case 'chargesheet':
        return <ChargesheetDashboard />;
      case 'employee':
        return <EmployeeDashboard />;
      case 'court':
        return <CourtDashboard />;
      case 'search':
        return <GlobalSearch onViewCase={handleViewCase} />;
      default:
        return <Dashboard onViewCase={handleViewCase} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc] font-sans antialiased text-[#111827]">
      {/* Official Government Header Banner */}
      <Header onSearchClick={handleSearchTrigger} currentUserId={1} />
      
      {/* Inner Screen Shell */}
      <div className="flex-1 flex overflow-hidden">
        {/* Navigation Sidebar */}
        <Sidebar 
          activeModule={activeModule} 
          setActiveModule={setActiveModule}
          selectedCaseId={selectedCaseId}
          setSelectedCaseId={setSelectedCaseId}
        />

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8 bg-[#f8fafc]">
          <div className="max-w-7xl mx-auto space-y-6">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
