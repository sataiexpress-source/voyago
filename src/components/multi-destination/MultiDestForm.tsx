"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MultiDestFormData } from "@/types";
import { Plus, X, Route, Loader2 } from "lucide-react";

interface MultiDestFormProps {
  onSubmit: (data: MultiDestFormData) => void;
  isLoading: boolean;
}

const seasons = ["Spring", "Summer", "Autumn", "Winter"];

export function MultiDestForm({ onSubmit, isLoading }: MultiDestFormProps) {
  const [cities, setCities] = useState<string[]>([""]);
  const [totalDays, setTotalDays] = useState(10);
  const [season, setSeason] = useState("Summer");
  const [newCity, setNewCity] = useState("");

  const addCity = () => {
    if (newCity.trim()) {
      setCities([...cities.filter(Boolean), newCity.trim()]);
      setNewCity("");
    } else {
      setCities([...cities, ""]);
    }
  };

  const removeCity = (idx: number) => {
    setCities(cities.filter((_, i) => i !== idx));
  };

  const updateCity = (idx: number, value: string) => {
    const updated = [...cities];
    updated[idx] = value;
    setCities(updated);
  };

  const validCities = cities.filter((c) => c.trim().length > 0);
  const canSubmit = validCities.length >= 2 && totalDays >= validCities.length;

  const handleSubmit = () => {
    onSubmit({ cities: validCities, totalDays, season: season.toLowerCase() });
  };

  return (
    <Card className="mx-auto w-full max-w-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Route className="h-5 w-5" />
          Multi-Destination Trip
        </CardTitle>
        <p className="text-sm text-muted-foreground">Add at least 2 cities to plan your route</p>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-3">
          <Label>Cities</Label>
          <AnimatePresence>
            {cities.map((city, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="flex items-center gap-2"
              >
                <Badge variant="outline" className="w-6 shrink-0 justify-center">
                  {idx + 1}
                </Badge>
                <Input
                  placeholder={`City ${idx + 1} (e.g., Paris)`}
                  value={city}
                  onChange={(e) => updateCity(idx, e.target.value)}
                />
                {cities.length > 1 && (
                  <Button variant="ghost" size="icon" onClick={() => removeCity(idx)}>
                    <X className="h-4 w-4" />
                  </Button>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
          <Button variant="outline" size="sm" onClick={addCity} className="w-full">
            <Plus className="mr-2 h-4 w-4" />
            Add City
          </Button>
        </div>

        <div className="space-y-2">
          <Label htmlFor="totalDays">Total Trip Days</Label>
          <Input
            id="totalDays"
            type="number"
            min={validCities.length || 2}
            max={60}
            value={totalDays}
            onChange={(e) => setTotalDays(parseInt(e.target.value) || 2)}
          />
          {validCities.length >= 2 && (
            <p className="text-xs text-muted-foreground">
              ~{Math.floor(totalDays / validCities.length)} days per city
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label>Season</Label>
          <Select value={season} onValueChange={setSeason}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {seasons.map((s) => (
                <SelectItem key={s} value={s}>{s}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Button onClick={handleSubmit} disabled={!canSubmit || isLoading} className="w-full">
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Planning Route...
            </>
          ) : (
            "Generate Multi-City Itinerary"
          )}
        </Button>
      </CardContent>
    </Card>
  );
}
