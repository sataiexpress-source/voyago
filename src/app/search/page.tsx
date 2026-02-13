"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SearchForm } from "@/components/search/SearchForm";
import { ItineraryView } from "@/components/itinerary/ItineraryView";
import { ItinerarySkeleton } from "@/components/itinerary/ItinerarySkeleton";
import { RefinementPanel } from "@/components/refinement/RefinementPanel";
import { MapView } from "@/components/map/MapView";
import { generateItinerary, refineItinerary } from "@/services/itineraryService";
import { Itinerary, SearchFormData } from "@/types";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function SearchPage() {
  const [itinerary, setItinerary] = useState<Itinerary | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isRefining, setIsRefining] = useState(false);

  const handleSubmit = async (data: SearchFormData) => {
    setIsLoading(true);
    try {
      const result = await generateItinerary(data);
      setItinerary(result);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRefine = async (text: string) => {
    if (!itinerary) return;
    setIsRefining(true);
    try {
      const refined = await refineItinerary(itinerary, text);
      setItinerary(refined);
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
              <h1 className="mb-2 text-3xl font-bold">Search by Location</h1>
              <p className="text-muted-foreground">
                Enter your destination and preferences to generate a custom itinerary
              </p>
            </div>
            <SearchForm onSubmit={handleSubmit} isLoading={isLoading} />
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
              New Search
            </Button>

            {isLoading ? (
              <ItinerarySkeleton />
            ) : itinerary ? (
              <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
                <div className="space-y-6">
                  <ItineraryView itinerary={itinerary} />
                  <MapView dayPlans={itinerary.dayPlans} />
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
