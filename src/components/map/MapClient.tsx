"use client";

import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from "react-leaflet";
import { useEffect, useMemo } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { DayPlan, CityStop } from "@/types";

// Fix default marker icons
// eslint-disable-next-line @typescript-eslint/no-explicit-any
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

function FitBounds({ positions }: { positions: [number, number][] }) {
  const map = useMap();

  useEffect(() => {
    if (positions.length > 0) {
      const bounds = L.latLngBounds(positions.map((p) => L.latLng(p[0], p[1])));
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [map, positions]);

  return null;
}

interface MapClientProps {
  dayPlans: DayPlan[];
  cities?: CityStop[];
}

export function MapClient({ dayPlans, cities }: MapClientProps) {
  const allPositions = useMemo(() => {
    const positions: { pos: [number, number]; label: string }[] = [];

    if (cities && cities.length > 0) {
      cities.forEach((city) => {
        positions.push({ pos: city.coordinates, label: `${city.city} (${city.days} days)` });
      });
    }

    dayPlans.forEach((day) => {
      const allActivities = [...day.morning, ...day.afternoon, ...day.evening, ...(day.hotel ? [day.hotel] : [])];
      allActivities.forEach((a) => {
        if (a.coordinates) {
          positions.push({ pos: a.coordinates, label: `Day ${day.day}: ${a.title}` });
        }
      });
    });

    return positions;
  }, [dayPlans, cities]);

  const routeLine = useMemo(() => {
    if (cities && cities.length > 1) {
      return cities.map((c) => c.coordinates);
    }
    return [];
  }, [cities]);

  const center: [number, number] = allPositions.length > 0 ? allPositions[0].pos : [48.8566, 2.3522];

  return (
    <div className="h-[400px] w-full overflow-hidden rounded-lg border">
      <MapContainer center={center} zoom={12} className="h-full w-full" scrollWheelZoom>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <FitBounds positions={allPositions.map((p) => p.pos)} />
        {allPositions.map((p, idx) => (
          <Marker key={idx} position={p.pos}>
            <Popup>{p.label}</Popup>
          </Marker>
        ))}
        {routeLine.length > 1 && (
          <Polyline positions={routeLine} color="#6366f1" weight={3} dashArray="10, 6" />
        )}
      </MapContainer>
    </div>
  );
}
