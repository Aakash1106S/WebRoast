import { useState, useEffect, useContext } from 'react';
import { ComposableMap, Geographies, Geography, Marker } from 'react-simple-maps';
import { Globe, Loader2 } from 'lucide-react';
import AuthContext from '../context/AuthContext';
import axios from 'axios';

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

// Remove static markers
export default function GeoInsights() {
  const { user } = useContext(AuthContext);
  const [markers, setMarkers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGeo = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/analytics/geo');
        setMarkers(data);
      } catch (error) {
        console.error('Error fetching geo insights', error);
      } finally {
        setLoading(false);
      }
    };

    if (user) fetchGeo();
  }, [user]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full mt-20">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6 flex flex-col h-full mt-4">
      <div className="flex items-center gap-3 mb-2">
        <div className="p-2 bg-primary/20 rounded-lg">
          <Globe className="w-6 h-6 text-primary" />
        </div>
        <h1 className="text-2xl font-bold text-white">Geographic Insights</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Map View */}
        <div className="lg:col-span-2 glass rounded-xl border border-white/10 p-6 flex flex-col items-center justify-center min-h-[500px]">
          <h3 className="text-lg font-semibold text-white mb-6 w-full text-left">Global User Distribution</h3>
          <div className="w-full h-full max-w-3xl">
            <ComposableMap projection="geoMercator" projectionConfig={{ scale: 120 }}>
              <Geographies geography={geoUrl}>
                {({ geographies }) =>
                  geographies.map((geo) => (
                    <Geography
                      key={geo.rsmKey}
                      geography={geo}
                      fill="#1E1E2D"
                      stroke="#3B82F6"
                      strokeWidth={0.5}
                      style={{
                        default: { outline: "none" },
                        hover: { fill: "#2D2D42", outline: "none" },
                        pressed: { fill: "#1E1E2D", outline: "none" },
                      }}
                    />
                  ))
                }
              </Geographies>
              {markers.map(({ name, coordinates }) => (
                <Marker key={name} coordinates={coordinates}>
                  <circle r={6} fill="#8B5CF6" className="animate-pulse" />
                  <circle r={3} fill="#fff" />
                </Marker>
              ))}
            </ComposableMap>
          </div>
        </div>

        {/* Top Countries List */}
        <div className="glass rounded-xl border border-white/10 p-6">
          <h3 className="text-lg font-semibold text-white mb-6">Top Regions</h3>
          <div className="space-y-4">
            {[...markers].sort((a,b) => b.value - a.value).map((marker, index) => (
              <div key={marker.name} className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/5">
                <div className="flex items-center gap-3">
                  <span className="text-gray-500 font-mono text-sm">{index + 1}</span>
                  <span className="text-white font-medium">{marker.name}</span>
                </div>
                <div className="text-primary font-bold">{marker.value.toLocaleString()}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
