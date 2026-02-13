"use client";

import { useEffect, useState } from "react";
import { DayPlan, CityStop } from "@/types";

interface MapViewProps {
  dayPlans: DayPlan[];
  cities?: CityStop[];
}

export function MapView({ dayPlans, cities }: MapViewProps) {
  const [isClient, setIsClient] = useState(false);
  const [MapComponent, setMapComponent] = useState<React.ComponentType<MapViewProps> | null>(null);

  useEffect(() => {
    setIsClient(true);
    import("./MapClient").then((mod) => {
      setMapComponent(() => mod.MapClient);
    });
  }, []);

  if (!isClient || !MapComponent) {
    return (
      <div className="flex h-[400px] items-center justify-center rounded-lg border bg-muted">
        <p className="text-sm text-muted-foreground">Loading map...</p>
      </div>
    );
  }

  return <MapComponent dayPlans={dayPlans} cities={cities} />;
}
