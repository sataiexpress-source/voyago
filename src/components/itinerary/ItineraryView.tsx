"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Itinerary, MultiCityItinerary } from "@/types";
import { DayCard } from "./DayCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { DollarSign, Calendar, MapPin, Save, Share2, Download, Check } from "lucide-react";
import { useLocalStorage } from "@/hooks/useLocalStorage";

interface ItineraryViewProps {
  itinerary: Itinerary | MultiCityItinerary;
}

export function ItineraryView({ itinerary }: ItineraryViewProps) {
  const [savedPlans, setSavedPlans] = useLocalStorage<(Itinerary | MultiCityItinerary)[]>("voyago-plans", []);
  const [saved, setSaved] = useState(false);
  const [shared, setShared] = useState(false);

  const isMultiCity = "cities" in itinerary;
  const title = isMultiCity
    ? (itinerary as MultiCityItinerary).cities.map((c) => c.city).join(" → ")
    : (itinerary as Itinerary).destination;

  const handleSave = () => {
    setSavedPlans((prev) => {
      const exists = prev.find((p) => p.id === itinerary.id);
      if (exists) return prev;
      return [...prev, itinerary];
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(
        `Check out my ${title} travel plan on Voyago! ${window.location.href}`
      );
      setShared(true);
      setTimeout(() => setShared(false), 2000);
    } catch {
      // Fallback
    }
  };

  const handleDownload = () => {
    const text = JSON.stringify(itinerary, null, 2);
    const blob = new Blob([text], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `voyago-${title.replace(/\s+/g, "-").toLowerCase()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const totalDays = isMultiCity ? (itinerary as MultiCityItinerary).totalDays : (itinerary as Itinerary).days;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold md:text-3xl">{title}</h2>
          <div className="mt-2 flex flex-wrap gap-2">
            <Badge variant="secondary" className="gap-1">
              <Calendar className="h-3 w-3" />
              {totalDays} Days
            </Badge>
            <Badge variant="secondary" className="gap-1">
              <DollarSign className="h-3 w-3" />
              ${itinerary.totalBudget.toLocaleString()} est.
            </Badge>
            {!isMultiCity && (
              <Badge variant="secondary" className="gap-1">
                <MapPin className="h-3 w-3" />
                {(itinerary as Itinerary).month}
              </Badge>
            )}
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={handleSave}>
            {saved ? <Check className="mr-1 h-4 w-4" /> : <Save className="mr-1 h-4 w-4" />}
            {saved ? "Saved!" : "Save"}
          </Button>
          <Button variant="outline" size="sm" onClick={handleShare}>
            {shared ? <Check className="mr-1 h-4 w-4" /> : <Share2 className="mr-1 h-4 w-4" />}
            {shared ? "Copied!" : "Share"}
          </Button>
          <Button variant="outline" size="sm" onClick={handleDownload}>
            <Download className="mr-1 h-4 w-4" />
            PDF
          </Button>
        </div>
      </div>

      <Separator />

      <div className="space-y-4">
        {itinerary.dayPlans.map((dayPlan, index) => (
          <motion.div
            key={dayPlan.day}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
          >
            <DayCard dayPlan={dayPlan} />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
