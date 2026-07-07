import React from 'react';

interface HeaderProps {
  onSearchClick: () => void;
  currentUserId: number;
}

export const Header: React.FC<HeaderProps> = ({ onSearchClick }) => {
  return (
    <header className="w-full bg-[#0f1d31] text-white flex flex-col no-print border-b-4 border-[#cca115]">
      {/* Top Tricolor Strip */}
      <div className="h-1.5 w-full flex">
        <div className="bg-[#ff620a] flex-1"></div>
        <div className="bg-white flex-1"></div>
        <div className="bg-[#15803d] flex-1"></div>
      </div>

      {/* Main Header Row */}
      <div className="px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
        {/* Logo and Titles */}
        <div className="flex items-center gap-4">
          {/* Government Emblem Styled SVG */}
          <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center p-1 shadow-md border border-[#cca115] shrink-0">
            <svg viewBox="0 0 100 100" className="w-full h-full text-[#cca115]" fill="currentColor">
              {/* Central Pillar Representation */}
              <rect x="46" y="20" width="8" height="50" rx="2" />
              {/* Lion Heads Representation */}
              <circle cx="50" cy="20" r="12" />
              <circle cx="38" cy="22" r="10" />
              <circle cx="62" cy="22" r="10" />
              {/* Base */}
              <rect x="30" y="65" width="40" height="8" rx="1" />
              {/* Wheel/Chakra */}
              <circle cx="50" cy="69" r="6" stroke="#0f1d31" strokeWidth="2" fill="white" />
              {/* Text Arc */}
              <path id="curve" d="M 20 85 A 35 35 0 0 0 80 85" fill="none" />
              <text fontSize="7" fontWeight="bold" textAnchor="middle" fill="#0f1d31">
                <textPath href="#curve" startOffset="50%">
                  सत्यमेव जयते
                </textPath>
              </text>
            </svg>
          </div>

          <div className="text-left">
            <div className="flex items-center gap-2">
              <span className="text-[#ff620a] font-bold text-xs tracking-wider">GOVERNMENT OF KARNATAKA</span>
              <span className="text-gray-400 text-xs">|</span>
              <span className="text-gray-300 text-xs font-semibold">ಕಾನೂನು ಮತ್ತು ಸುವ್ಯವಸ್ಥೆ</span>
            </div>
            <h1 className="text-xl md:text-2xl font-bold tracking-tight text-white flex flex-col md:flex-row md:items-center gap-1 md:gap-2">
              <span>ಕರ್ನಾಟಕ ರಾಜ್ಯ ಪೊಲೀಸ್</span>
              <span className="hidden md:inline text-gray-500 font-normal">/</span>
              <span className="text-lg md:text-xl font-medium text-gray-200">Karnataka State Police</span>
            </h1>
            <p className="text-xs text-[#eed64d] font-semibold tracking-wide">
              State Crime Records Bureau (SCRB) • Crime Intelligence & Analytics Platform
            </p>
          </div>
        </div>

        {/* Right side info & actions */}
        <div className="flex items-center gap-4 text-right">
          <div className="hidden lg:block text-xs text-gray-300 border-r border-gray-700 pr-4">
            <div className="font-semibold text-white">OFFICER CONTEXT</div>
            <div>Dr. K. Maheshwari, IPS</div>
            <div className="text-[#eed64d] font-semibold">DGP & Director, SCRB</div>
          </div>
          
          <div className="flex flex-col items-end text-xs text-gray-300">
            <div className="text-white font-mono">IP: 10.145.22.84</div>
            <div className="font-mono">SYS TIME: 2026-07-07 10:05:43</div>
            <div className="bg-[#15803d] text-white px-2 py-0.5 rounded-full text-[10px] font-bold mt-1 inline-block animate-pulse">
              SECURE LAN (NIC)
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={onSearchClick}
              className="bg-slate-800 hover:bg-slate-700 text-gray-200 hover:text-white px-3 py-2 rounded border border-slate-700 flex items-center gap-2 text-xs font-semibold cursor-pointer transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <span>Global Search (F3)</span>
            </button>
            
            <button 
              onClick={() => window.print()}
              className="bg-slate-800 hover:bg-slate-700 text-gray-200 hover:text-white p-2 rounded border border-slate-700 cursor-pointer transition-colors"
              title="Print Document"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
