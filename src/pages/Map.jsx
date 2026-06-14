import { useEffect, useMemo, useState } from "react";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import L from "leaflet";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";
import Loader from "../components/Loader";
import { fetchEmployees, getCachedEmployees } from "../services/api";

const knownCities = {
  "new york": [40.7128, -74.006],
  "san francisco": [37.7749, -122.4194],
  "chicago": [41.8781, -87.6298],
  "dallas": [32.7767, -96.797],
  "seattle": [47.6062, -122.3321],
  "mumbai": [19.076, 72.8777],
  "delhi": [28.7041, 77.1025],
  "bengaluru": [12.9716, 77.5946],
  "hyderabad": [17.385, 78.4867],
  "pune": [18.5204, 73.8567],
  "edinburgh": [55.9533, -3.1883],
  "london": [51.5072, -0.1276],
  "tokyo": [35.6762, 139.6503],
  "singapore": [1.3521, 103.8198],
  "sidney": [-33.8688, 151.2093],
};

L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

const GEO_CACHE_KEY = "city_geo_cache_v1";

const getGeoCache = () => {
  const raw = localStorage.getItem(GEO_CACHE_KEY);
  if (!raw) return {};
  try {
    return JSON.parse(raw);
  } catch {
    return {};
  }
};

const setGeoCache = (cache) => {
  localStorage.setItem(GEO_CACHE_KEY, JSON.stringify(cache));
};

const fetchCoordinates = async (city) => {
  const normalized = city.trim().toLowerCase();
  if (!normalized) return null;
  if (knownCities[normalized]) return knownCities[normalized];

  const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
    normalized
  )}`;
  const response = await fetch(url, {
    headers: {
      "Accept-Language": "en",
    },
  });
  if (!response.ok) return null;
  const data = await response.json();
  if (!Array.isArray(data) || !data.length) return null;
  const match = data[0];
  return [Number(match.lat), Number(match.lon)];
};

const MapPage = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [geoLoading, setGeoLoading] = useState(false);
  const [geoCache, setGeoCacheState] = useState(() => getGeoCache());

  useEffect(() => {
    let isMounted = true;
    const load = async () => {
      try {
        setLoading(true);
        const cached = getCachedEmployees();
        if (cached.length) {
          setEmployees(cached);
        } else {
          const data = await fetchEmployees();
          if (isMounted) setEmployees(data);
        }
      } catch (err) {
        if (isMounted) setError("Unable to load map data.");
      } finally {
        if (isMounted) setLoading(false);
      }
    };
    load();
    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    let isMounted = true;
    const resolveCities = async () => {
      if (!employees.length) return;
      const cities = Array.from(
        new Set(employees.map((employee) => (employee.city || "").trim().toLowerCase()))
      ).filter(Boolean);

      const cache = { ...geoCache };
      const missing = cities.filter((city) => !cache[city] && !knownCities[city]);
      if (!missing.length) return;

      try {
        setGeoLoading(true);
        for (const city of missing) {
          // Nominatim rate limit friendly: small delay between requests
          // eslint-disable-next-line no-await-in-loop
          const coords = await fetchCoordinates(city);
          if (coords) cache[city] = coords;
          // eslint-disable-next-line no-await-in-loop
          await new Promise((resolve) => setTimeout(resolve, 300));
        }
        if (isMounted) {
          setGeoCacheState(cache);
          setGeoCache(cache);
        }
      } catch {
        // silently fall back to knownCities only
      } finally {
        if (isMounted) setGeoLoading(false);
      }
    };
    resolveCities();
    return () => {
      isMounted = false;
    };
  }, [employees, geoCache]);

  const markers = useMemo(
    () =>
      employees.map((employee) => ({
        ...employee,
        coordinates:
          knownCities[(employee.city || "").trim().toLowerCase()] ||
          geoCache[(employee.city || "").trim().toLowerCase()],
      })),
    [employees, geoCache]
  );

  const validMarkers = markers.filter((marker) => Array.isArray(marker.coordinates));
  const mapCenter = validMarkers.length ? validMarkers[0].coordinates : [20.5937, 78.9629];

  return (
    <div className="min-h-screen hero-gradient">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="glass-card rounded-3xl p-8 shadow-soft">
          <div className="space-y-2">
            <p className="text-sm uppercase tracking-[0.3em] text-brand-600">Geography</p>
            <h1 className="text-3xl font-semibold text-slate-900">Employee Locations</h1>
            <p className="text-slate-500">Interactive map of employee cities.</p>
          </div>

          {loading && <Loader label="Loading map" />}
          {!loading && geoLoading && (
            <div className="mt-4 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600">
              Refining city coordinates...
            </div>
          )}
          {!loading && error && (
            <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </div>
          )}

          {!loading && !error && (
            <div className="mt-8">
              <div className="mb-4 flex flex-wrap items-center gap-3 text-sm text-slate-600">
                <span className="rounded-full border border-slate-200 bg-white px-3 py-1">
                  Total markers: {validMarkers.length}
                </span>
                <span className="rounded-full border border-slate-200 bg-white px-3 py-1">
                  Cities: {new Set(employees.map((e) => e.city)).size}
                </span>
              </div>
              <MapContainer center={mapCenter} zoom={3} scrollWheelZoom={false}>
                <TileLayer
                  attribution='&copy; OpenStreetMap contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {validMarkers.map((employee) => (
                  <Marker key={employee.id} position={employee.coordinates}>
                    <Popup>
                      <div className="text-sm">
                        <p className="font-semibold text-slate-900">{employee.name}</p>
                        <p className="text-slate-500">{employee.city}</p>
                      </div>
                    </Popup>
                  </Marker>
                ))}
              </MapContainer>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MapPage;
