"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MultiDestForm } from "@/components/multi-destination/MultiDestForm";
import { ItineraryView } from "@/components/itinerary/ItineraryView";
import { ItinerarySkeleton } from "@/components/itinerary/ItinerarySkeleton";
import { RefinementPanel } from "@/components/refinement/RefinementPanel";
import { MapView } from "@/components/map/MapView";
import { generateMultiCityItinerary, refineItinerary } from "@/services/itineraryService";
import { MultiCityItinerary, MultiDestFormData, Itinerary } from "@/types";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function MultiDestinationPage() {
  const [itinerary, setItinerary] = useState<MultiCityItinerary | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isRefining, setIsRefining] = useState(false);

  const handleSubmit = async (data: MultiDestFormData) => {
    setIsLoading(true);
    try {
      const result = await generateMultiCityItinerary(data);
      setItinerary(result);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRefine = async (text: string) => {
    if (!itinerary) return;
    setIsRefining(true);
    try {
      const adapted: Itinerary = {
        id: itinerary.id,
        destination: itinerary.cities.map((c) => c.city).join(", "),
        days: itinerary.totalDays,
        month: itinerary.season,
        travelStyle: "moderate",
        weather: "any",
        totalBudget: itinerary.totalBudget,
        currency: itinerary.currency,
        dayPlans: itinerary.dayPlans,
        createdAt: itinerary.createdAt,
      };
      const refined = await refineItinerary(adapted, text);
      setItinerary({
        ...itinerary,
        dayPlans: refined.dayPlans,
        totalBudget: refined.totalBudget,
        id: refined.id,
      });
    } finally {
      setIsRefining(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <AnimatePresence mode="wait">
        {!itinerary && !isLoading ? (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <div className="mb-8 text-center">
              <h1 className="mb-2 text-3xl font-bold">Multi-Destination Planner</h1>
              <p className="text-muted-foreground">
                Plan a multi-city adventure with optimized routes and itineraries
              </p>
            </div>
            <MultiDestForm onSubmit={handleSubmit} isLoading={isLoading} />
          </motion.div>
        ) : (
          <motion.div
            key="itinerary"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <Button
              variant="ghost"
              size="sm"
              className="mb-4"
              onClick={() => setItinerary(null)}
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              New Plan
            </Button>

            {isLoading ? (
              <ItinerarySkeleton />
            ) : itinerary ? (
              <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
                <div className="space-y-6">
                  <ItineraryView itinerary={itinerary} />
                  <MapView dayPlans={itinerary.dayPlans} cities={itinerary.cities} />
                </div>
                <RefinementPanel onRefine={handleRefine} isLoading={isRefining} />
              </div>
            ) : null}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
