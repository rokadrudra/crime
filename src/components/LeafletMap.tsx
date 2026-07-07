import React, { useEffect, useRef } from 'react';

interface MapMarker {
  lat: number;
  lng: number;
  title: string;
  subtitle?: string;
  onClick?: () => void;
}

interface LeafletMapProps {
  latitude: number;
  longitude: number;
  zoom?: number;
  markerTitle?: string;
  markers?: MapMarker[];
}

export const LeafletMap: React.FC<LeafletMapProps> = ({
  latitude,
  longitude,
  zoom = 12,
  markerTitle = 'Incident Location',
  markers = []
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Check for global Leaflet L object
    const L = (window as any).L;
    if (!L) {
      console.warn("Leaflet script not found on window. Map cannot be rendered.");
      return;
    }

    // Cleanup existing instance
    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }

    try {
      // Initialize map
      const map = L.map(mapContainerRef.current).setView([latitude, longitude], zoom);
      mapInstanceRef.current = map;

      // Add OpenStreetMap tiles
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }).addTo(map);

      // Customize Default Marker Icons to avoid standard Vite asset loading issues
      const DefaultIcon = L.icon({
        iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
        shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34],
        shadowSize: [41, 41]
      });
      L.Marker.prototype.options.icon = DefaultIcon;

      // Add Markers
      if (markers && markers.length > 0) {
        const markerGroup = L.featureGroup();
        markers.forEach((m) => {
          if (!m.lat || !m.lng) return;
          const marker = L.marker([m.lat, m.lng], { icon: DefaultIcon }).addTo(map);
          
          let popupContent = `<div class="p-1 font-sans text-xs">
            <b class="text-gov-blue-950 font-bold block mb-1">${m.title}</b>`;
          if (m.subtitle) {
            popupContent += `<span class="text-gray-600">${m.subtitle}</span>`;
          }
          popupContent += `</div>`;

          marker.bindPopup(popupContent);
          markerGroup.addLayer(marker);
          if (m.onClick) {
            marker.on('click', m.onClick);
          }
        });
        
        // Auto-fit to bounds if multiple markers exist
        if (markers.length > 1) {
          map.fitBounds(markerGroup.getBounds(), { padding: [40, 40] });
        }
      } else {
        // Fallback to single center marker
        L.marker([latitude, longitude], { icon: DefaultIcon })
          .addTo(map)
          .bindPopup(`
            <div class="p-1 font-sans text-xs">
              <b class="text-gov-blue-950 block">${markerTitle}</b>
              <span class="text-gray-500 font-mono text-[10px] block mt-1">Coordinates: ${latitude}, ${longitude}</span>
            </div>
          `)
          .openPopup();
      }

    } catch (err) {
      console.error("Error setting up Leaflet Map:", err);
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [latitude, longitude, zoom, markers, markerTitle]);

  return (
    <div className="w-full h-full relative" style={{ minHeight: '300px' }}>
      <div 
        ref={mapContainerRef} 
        className="w-full h-full absolute inset-0 bg-slate-100 border border-slate-200 rounded"
        style={{ zIndex: 1 }}
      />
    </div>
  );
};
