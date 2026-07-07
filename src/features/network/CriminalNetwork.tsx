import React, { useState, useRef } from 'react';
import { cases, accused, victims, units, courts, employees, districts } from '../../services/mockData';
import { Search, ZoomIn, ZoomOut, RotateCcw, Network } from 'lucide-react';

interface Node {
  id: string;
  label: string;
  type: 'case' | 'accused' | 'victim' | 'station' | 'court' | 'employee' | 'district';
  x: number;
  y: number;
  data: any;
}

interface Link {
  source: string;
  target: string;
}

export const CriminalNetwork: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 300, y: 220 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);

  // 1. Build Nodes & Links from Koramangala cases (1 and 2) to prevent clutter and keep visual clear
  const graphNodes: Node[] = [];
  const graphLinks: Link[] = [];

  // Add District Node
  graphNodes.push({ id: 'D-1', label: 'Bengaluru City', type: 'district', x: 200, y: 50, data: districts[0] });

  // Add Koramangala Station
  graphNodes.push({ id: 'S-101', label: 'Koramangala PS', type: 'station', x: 200, y: 180, data: units[0] });
  graphLinks.push({ source: 'D-1', target: 'S-101' });

  // Add Court
  graphNodes.push({ id: 'C-1', label: 'I ACMM Court', type: 'court', x: 200, y: 320, data: courts[0] });
  graphLinks.push({ source: 'S-101', target: 'C-1' });

  // Add Employees (IOs)
  graphNodes.push({ id: 'E-10', label: 'Kempegowda (PI)', type: 'employee', x: 40, y: 100, data: employees[2] });
  graphNodes.push({ id: 'E-11', label: 'Roopa D. R. (PSI)', type: 'employee', x: 40, y: 260, data: employees[3] });
  graphLinks.push({ source: 'S-101', target: 'E-10' });
  graphLinks.push({ source: 'S-101', target: 'E-11' });

  // Case 1
  const case1 = cases[0];
  graphNodes.push({ id: 'Case-1', label: 'KSP/KOR/0012/26', type: 'case', x: 400, y: 100, data: case1 });
  graphLinks.push({ source: 'S-101', target: 'Case-1' });
  graphLinks.push({ source: 'E-10', target: 'Case-1' });

  // Case 1 Accused & Victim
  const a1 = accused[0]; // Ramesh
  const v1 = victims[0]; // Prema
  graphNodes.push({ id: 'A-1', label: 'Ramesh (Accused)', type: 'accused', x: 550, y: 50, data: a1 });
  graphNodes.push({ id: 'V-1', label: 'Prema (Victim)', type: 'victim', x: 550, y: 150, data: v1 });
  graphLinks.push({ source: 'Case-1', target: 'A-1' });
  graphLinks.push({ source: 'Case-1', target: 'V-1' });

  // Case 2
  const case2 = cases[1];
  graphNodes.push({ id: 'Case-2', label: 'KSP/KOR/0034/26', type: 'case', x: 400, y: 260, data: case2 });
  graphLinks.push({ source: 'S-101', target: 'Case-2' });
  graphLinks.push({ source: 'E-11', target: 'Case-2' });

  // Case 2 Accused & Victim
  const a2 = accused[1]; // Manju
  const a3 = accused[2]; // Suresh
  const v2 = victims[1]; // Shaila
  graphNodes.push({ id: 'A-2', label: 'Manju (Accused)', type: 'accused', x: 550, y: 220, data: a2 });
  graphNodes.push({ id: 'A-3', label: 'Suresh (Accused)', type: 'accused', x: 550, y: 300, data: a3 });
  graphNodes.push({ id: 'V-2', label: 'Shaila (Victim)', type: 'victim', x: 400, y: 380, data: v2 });
  graphLinks.push({ source: 'Case-2', target: 'A-2' });
  graphLinks.push({ source: 'Case-2', target: 'A-3' });
  graphLinks.push({ source: 'Case-2', target: 'V-2' });

  // Cross links: Ramesh (A-1) is linked to Suresh (A-3) by crime co-association profile
  graphLinks.push({ source: 'A-1', target: 'A-2' });

  // Pan Zoom Drag Handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    dragStart.current = { x: e.clientX - pan.x, y: e.clientY - pan.y };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setPan({
      x: e.clientX - dragStart.current.x,
      y: e.clientY - dragStart.current.y
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const zoomFactor = 0.1;
    if (e.deltaY < 0) {
      setZoom(z => Math.min(z + zoomFactor, 2.5));
    } else {
      setZoom(z => Math.max(z - zoomFactor, 0.4));
    }
  };

  const resetView = () => {
    setZoom(1);
    setPan({ x: 300, y: 220 });
    setSelectedNode(null);
  };

  // Node Color Helper
  const getNodeColor = (type: string, isHighlighted: boolean) => {
    if (isHighlighted) return '#ff620a'; // Bright orange search highlight
    switch (type) {
      case 'case': return '#1d375a';      // Navy
      case 'accused': return '#b91c1c';   // Red
      case 'victim': return '#15803d';    // Green
      case 'station': return '#3b82f6';   // Blue
      case 'court': return '#7c3aed';     // Purple
      case 'employee': return '#d97706';  // Orange/Amber
      case 'district': return '#4b5563';  // Slate Gray
      default: return '#9ca3af';
    }
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-200 pb-4 no-print">
        <div>
          <h2 className="text-xl font-bold text-gov-blue-950">Relational Intelligence Graph</h2>
          <p className="text-xs text-gov-text-secondary">Spatial link analysis of Cases, Accused, Victims, and Judicial agencies</p>
        </div>
        
        {/* Controls */}
        <div className="flex items-center gap-2 no-print">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-gray-400" />
            <input
              type="text"
              placeholder="Search suspect/case..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="text-xs border border-gray-300 rounded pl-8 pr-3 py-2 bg-white text-gov-blue-950 w-48 outline-none"
            />
          </div>
          <button onClick={() => setZoom(z => Math.min(z + 0.1, 2.5))} className="p-2 border border-gray-300 rounded bg-white hover:bg-slate-50 cursor-pointer text-gray-700" title="Zoom In">
            <ZoomIn className="h-4 w-4" />
          </button>
          <button onClick={() => setZoom(z => Math.max(z - 0.1, 0.4))} className="p-2 border border-gray-300 rounded bg-white hover:bg-slate-50 cursor-pointer text-gray-700" title="Zoom Out">
            <ZoomOut className="h-4 w-4" />
          </button>
          <button onClick={resetView} className="p-2 border border-gray-300 rounded bg-white hover:bg-slate-50 cursor-pointer text-gray-700" title="Reset View">
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Main Canvas Board */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Graph Viewport */}
        <div className="lg:col-span-3 bg-slate-900 border border-slate-800 rounded h-[500px] overflow-hidden relative select-none">
          <div className="absolute top-3 left-3 z-10 bg-slate-850/80 backdrop-blur-sm p-3 border border-slate-700 rounded text-[10px] text-gray-300 space-y-1">
            <span className="font-bold text-[#eed64d] uppercase block mb-1">LEGEND INDICATORS</span>
            <div className="flex items-center gap-2"><div className="w-2.5 h-2.5 rounded-full bg-slate-500"></div><span>District Hub</span></div>
            <div className="flex items-center gap-2"><div className="w-2.5 h-2.5 rounded-full bg-blue-500"></div><span>Police Station</span></div>
            <div className="flex items-center gap-2"><div className="w-2.5 h-2.5 rounded-full bg-[#1d375a] border border-blue-400"></div><span>CaseMaster FIR</span></div>
            <div className="flex items-center gap-2"><div className="w-2.5 h-2.5 rounded-full bg-red-600"></div><span>Accused suspect</span></div>
            <div className="flex items-center gap-2"><div className="w-2.5 h-2.5 rounded-full bg-green-700"></div><span>Victim profile</span></div>
            <div className="flex items-center gap-2"><div className="w-2.5 h-2.5 rounded-full bg-amber-600"></div><span>Investigating Officer</span></div>
          </div>

          <div className="absolute bottom-3 left-3 z-10 text-[9px] font-mono text-slate-500">
            DRAG TO PAN • SCROLL WHEEL TO ZOOM
          </div>

          <svg
            className="w-full h-full cursor-grab active:cursor-grabbing"
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onWheel={handleWheel}
          >
            {/* Inner transformed group */}
            <g transform={`translate(${pan.x}, ${pan.y}) scale(${zoom})`}>
              
              {/* Link lines */}
              {graphLinks.map((link, idx) => {
                const sourceNode = graphNodes.find(n => n.id === link.source);
                const targetNode = graphNodes.find(n => n.id === link.target);
                if (!sourceNode || !targetNode) return null;
                return (
                  <line
                    key={idx}
                    x1={sourceNode.x}
                    y1={sourceNode.y}
                    x2={targetNode.x}
                    y2={targetNode.y}
                    stroke="#475569"
                    strokeWidth="1.5"
                    strokeDasharray={sourceNode.type === 'accused' && targetNode.type === 'accused' ? "4" : undefined}
                  />
                );
              })}

              {/* Node circles & labels */}
              {graphNodes.map((node) => {
                const isSearched = searchTerm && node.label.toLowerCase().includes(searchTerm.toLowerCase());
                const isSelected = selectedNode?.id === node.id;
                const strokeColor = isSelected ? '#ffffff' : (isSearched ? '#facc15' : 'transparent');
                
                return (
                  <g 
                    key={node.id} 
                    transform={`translate(${node.x}, ${node.y})`}
                    className="cursor-pointer"
                    onClick={() => setSelectedNode(node)}
                  >
                    <circle
                      r={node.type === 'case' ? 16 : 12}
                      fill={getNodeColor(node.type, !!isSearched)}
                      stroke={strokeColor}
                      strokeWidth={isSelected || isSearched ? 2.5 : 1}
                      className="transition-all duration-300 hover:scale-110"
                    />
                    
                    {/* SVG Label */}
                    <text
                      y={node.type === 'case' ? 24 : 20}
                      textAnchor="middle"
                      fill="#f1f5f9"
                      fontSize="9"
                      fontWeight={isSelected || isSearched ? 'bold' : 'normal'}
                      className="bg-slate-900 pointer-events-none select-none"
                    >
                      {node.label}
                    </text>
                  </g>
                );
              })}

            </g>
          </svg>
        </div>

        {/* Dynamic Detail Panel Drawer */}
        <div className="bg-white border border-gray-200 rounded shadow-sm p-4 card-print text-xs flex flex-col justify-between min-h-[500px]">
          <div>
            <div className="flex items-center gap-2 font-bold text-gov-blue-950 text-xs border-b border-gray-100 pb-2 mb-3">
              <Network className="h-4 w-4 text-[#cca115]" />
              <span>RELATIONAL DIGEST</span>
            </div>

            {selectedNode ? (
              <div className="space-y-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Node Entity</span>
                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded text-white`} style={{ backgroundColor: getNodeColor(selectedNode.type, false) }}>
                      {selectedNode.type.toUpperCase()}
                    </span>
                    <span className="font-bold text-gov-blue-950 text-sm">{selectedNode.label}</span>
                  </div>
                </div>

                {/* Case Info Node */}
                {selectedNode.type === 'case' && (
                  <div className="space-y-2 text-slate-700">
                    <div><b>FIR Number:</b> {selectedNode.data.crime_no}</div>
                    <div><b>Incident Date:</b> {new Date(selectedNode.data.incident_date).toLocaleDateString()}</div>
                    <div><b>Status:</b> {selectedNode.data.status}</div>
                    <div className="bg-slate-50 p-2 rounded italic text-[11px] mt-2">
                      "{selectedNode.data.brief_facts}"
                    </div>
                  </div>
                )}

                {/* Accused Info Node */}
                {selectedNode.type === 'accused' && (
                  <div className="space-y-2 text-slate-700">
                    <div><b>Name:</b> {selectedNode.data.name}</div>
                    <div><b>Age/Gender:</b> {selectedNode.data.age} Yrs / {selectedNode.data.gender}</div>
                    <div><b>Arrest Status:</b> {selectedNode.data.arrest_status}</div>
                    <div><b>Is Repeat Offender:</b> {selectedNode.data.is_repeat_offender ? 'YES' : 'NO'}</div>
                    <div className="p-2 border border-red-100 bg-red-50 text-red-700 font-bold rounded">
                      Intel Risk Rating: {selectedNode.data.risk_score}%
                    </div>
                  </div>
                )}

                {/* Victim Node */}
                {selectedNode.type === 'victim' && (
                  <div className="space-y-2 text-slate-700">
                    <div><b>Name:</b> {selectedNode.data.name}</div>
                    <div><b>Age/Gender:</b> {selectedNode.data.age > 0 ? `${selectedNode.data.age} Yrs / ` : ''}{selectedNode.data.gender}</div>
                    <div><b>Injury Type:</b> {selectedNode.data.injury_type}</div>
                    <div><b>Address:</b> {selectedNode.data.address}</div>
                  </div>
                )}

                {/* Station Node */}
                {selectedNode.type === 'station' && (
                  <div className="space-y-2 text-slate-700">
                    <div><b>Unit Name:</b> {selectedNode.data.unit_name}</div>
                    <div><b>Personnel Strength:</b> {selectedNode.data.officer_count} officers</div>
                    <div><b>Efficiency clearance score:</b> {selectedNode.data.performance_score}%</div>
                  </div>
                )}

                {/* Officer Node */}
                {selectedNode.type === 'employee' && (
                  <div className="space-y-2 text-slate-700">
                    <div><b>Name:</b> {selectedNode.data.name}</div>
                    <div><b>Rank:</b> {selectedNode.data.rank} ({selectedNode.data.designation})</div>
                    <div><b>Legacy Conviction Rate:</b> {selectedNode.data.conviction_rate}%</div>
                  </div>
                )}

                {/* Court Node */}
                {selectedNode.type === 'court' && (
                  <div className="space-y-2 text-slate-700">
                    <div><b>Court:</b> {selectedNode.data.court_name}</div>
                    <div><b>Active Cases:</b> {selectedNode.data.total_cases}</div>
                    <div><b>Pending Ratio:</b> {selectedNode.data.pending_cases} / {selectedNode.data.total_cases}</div>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center text-gray-400 py-16 font-semibold italic">
                Click any node on the relationship canvas to load details.
              </div>
            )}
          </div>

          <div className="bg-slate-50 p-2 rounded text-[10px] text-gray-500 border border-slate-200">
            Node-Link mapping visualizes connections between case databases instantly.
          </div>
        </div>

      </div>
    </div>
  );
};
