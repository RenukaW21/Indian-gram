import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import Sidebar from "@/components/Sidebar";
import BottomNav from "@/components/BottomNav";

const Map = () => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (mapRef.current) return;
    if (!mapContainer.current) return;

    // Initialize Leaflet map
    mapRef.current = L.map(mapContainer.current).setView([40, -74.5], 9);

    // Add OpenStreetMap tile layer (Free)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors',
    }).addTo(mapRef.current);

    // Add some sample markers
    const sampleLocations = [
      { lat: 40, lng: -74.5, title: 'Location 1' },
      { lat: 40.1, lng: -74.3, title: 'Location 2' },
      { lat: 39.9, lng: -74.7, title: 'Location 3' },
    ];

    sampleLocations.forEach((loc) => {
      L.marker([loc.lat, loc.lng])
        .addTo(mapRef.current!)
        .bindPopup(`<h3>${loc.title}</h3>`);
    });

    return () => {
      mapRef.current?.remove();
    };
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />

      <div className="lg:ml-64 pb-16 lg:pb-0">
        <div className="sticky top-0 z-40 bg-card border-b">
          <div className="px-4 py-3">
            <h1 className="text-xl font-bold lg:text-2xl">Map</h1>
          </div>
        </div>

        <div className="h-[calc(100vh-57px-4rem)] lg:h-[calc(100vh-57px)]">
          <div ref={mapContainer} className="w-full h-full" />
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default Map;
