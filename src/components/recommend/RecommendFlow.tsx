"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Destination, Itinerary } from "@/types";
import { getRecommendedDestinations, generateItinerary } from "@/services/itineraryService";
import { ItineraryView } from "@/components/itinerary/ItineraryView";
import { ItinerarySkeleton } from "@/components/itinerary/ItinerarySkeleton";
import { RefinementPanel } from "@/components/refinement/RefinementPanel";
import { MapView } from "@/components/map/MapView";
import { refineItinerary } from "@/services/itineraryService";
import { Sun, Snowflake, Thermometer, MapPin, ArrowLeft, Loader2 } from "lucide-react";

export function RecommendFlow() {
  const [step, setStep] = useState<"preference" | "destinations" | "itinerary">("preference");
  const [preference, setPreference] = useState<"warm" | "cold" | null>(null);
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [itinerary, setItinerary] = useState<Itinerary | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isRefining, setIsRefining] = useState(false);

  const currentMonth = new Date().toLocaleString("default", { month: "long" });

  const handlePreferenceSelect = async (pref: "warm" | "cold") => {
    setPreference(pref);
    setIsLoading(true);
    try {
      const results = await getRecommendedDestinations(pref);
      setDestinations(results);
      setStep("destinations");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGeneratePlan = async (dest: Destination) => {
    setIsLoading(true);
    try {
      const result = await generateItinerary({
        destination: `${dest.name}, ${dest.country}`,
        days: 5,
        month: currentMonth,
        travelStyle: "moderate",
        weather: preference || "warm",
      });
      setItinerary(result);
      setStep("itinerary");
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
        {step === "preference" && (
          <motion.div key="preference" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="mx-auto max-w-2xl space-y-8">
            <div className="text-center">
              <h1 className="mb-2 text-3xl font-bold">Not Sure Where to Go?</h1>
              <p className="text-muted-foreground">
                It&apos;s {currentMonth}. What kind of weather do you prefer?
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Card
                className="cursor-pointer border-2 transition-all hover:border-orange-500 hover:shadow-lg"
                onClick={() => handlePreferenceSelect("warm")}
              >
                <CardContent className="flex flex-col items-center gap-4 p-8">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-orange-100 dark:bg-orange-900/30">
                    <Sun className="h-8 w-8 text-orange-500" />
                  </div>
                  <div className="text-center">
                    <h3 className="text-lg font-semibold">Warm & Sunny</h3>
                    <p className="text-sm text-muted-foreground">Beaches, tropical islands, sunny cities</p>
                  </div>
                </CardContent>
              </Card>
              <Card
                className="cursor-pointer border-2 transition-all hover:border-blue-500 hover:shadow-lg"
                onClick={() => handlePreferenceSelect("cold")}
              >
                <CardContent className="flex flex-col items-center gap-4 p-8">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/30">
                    <Snowflake className="h-8 w-8 text-blue-500" />
                  </div>
                  <div className="text-center">
                    <h3 className="text-lg font-semibold">Cold & Snowy</h3>
                    <p className="text-sm text-muted-foreground">Mountains, ski resorts, winter wonderlands</p>
                  </div>
                </CardContent>
              </Card>
            </div>
            {isLoading && (
              <div className="flex items-center justify-center gap-2 text-muted-foreground">
                <Loader2 className="h-5 w-5 animate-spin" />
                Finding perfect destinations...
              </div>
            )}
          </motion.div>
        )}

        {step === "destinations" && (
          <motion.div key="destinations" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="mx-auto max-w-4xl space-y-6">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" onClick={() => setStep("preference")}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
              </Button>
              <div>
                <h2 className="text-2xl font-bold">Recommended for You</h2>
                <p className="text-sm text-muted-foreground">
                  Based on your {preference} weather preference in {currentMonth}
                </p>
              </div>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {destinations.map((dest, idx) => (
                <motion.div
                  key={dest.name}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.15 }}
                >
                  <Card className="group overflow-hidden border-2 transition-all hover:border-primary/50 hover:shadow-xl">
                    <div className="relative h-48 overflow-hidden bg-gradient-to-br from-blue-400 to-purple-500">
                      <div className="flex h-full items-center justify-center text-white">
                        <MapPin className="h-12 w-12 opacity-50" />
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                        <h3 className="text-lg font-bold text-white">{dest.name}</h3>
                        <p className="text-sm text-white/80">{dest.country}</p>
                      </div>
                    </div>
                    <CardContent className="space-y-3 p-4">
                      <div className="flex items-center gap-2">
                        <Thermometer className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">{dest.temperature}</span>
                        <Badge variant="outline" className="ml-auto">
                          {dest.type === "warm" ? "Tropical" : "Alpine"}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">{dest.description}</p>
                      <Button
                        className="w-full"
                        onClick={() => handleGeneratePlan(dest)}
                        disabled={isLoading}
                      >
                        {isLoading ? (
                          <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating...</>
                        ) : (
                          "Generate 5-Day Plan"
                        )}
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {step === "itinerary" && (
          <motion.div key="itinerary" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
            <Button variant="ghost" size="sm" className="mb-4" onClick={() => setStep("destinations")}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Recommendations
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
