"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SearchFormData } from "@/types";
import { MapPin, Calendar, Palette, Cloud, ArrowRight, ArrowLeft, Loader2 } from "lucide-react";

const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const styles = ["Budget", "Moderate", "Luxury", "Adventure", "Cultural", "Romantic"];
const weatherPrefs = ["Warm & Sunny", "Cool & Mild", "Cold & Snowy", "Any"];

interface SearchFormProps {
  onSubmit: (data: SearchFormData) => void;
  isLoading: boolean;
}

const steps = [
  { title: "Where to?", icon: MapPin, description: "Enter your dream destination" },
  { title: "When & How Long?", icon: Calendar, description: "Choose your travel dates" },
  { title: "Your Style", icon: Palette, description: "Customize your experience" },
  { title: "Weather", icon: Cloud, description: "Set your preference" },
];

export function SearchForm({ onSubmit, isLoading }: SearchFormProps) {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState<SearchFormData>({
    destination: "",
    days: 3,
    month: months[new Date().getMonth()],
    travelStyle: "moderate",
    weather: "warm",
  });

  const canProceed = () => {
    if (step === 0) return formData.destination.trim().length > 0;
    if (step === 1) return formData.days > 0 && formData.month.length > 0;
    return true;
  };

  const handleSubmit = () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      onSubmit(formData);
    }
  };

  return (
    <Card className="mx-auto w-full max-w-lg">
      <CardHeader>
        <div className="mb-4 flex items-center justify-between">
          {steps.map((s, i) => (
            <div key={i} className="flex items-center">
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                  i <= step ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                }`}
              >
                {i + 1}
              </div>
              {i < steps.length - 1 && (
                <div className={`mx-1 h-0.5 w-8 transition-colors ${i < step ? "bg-primary" : "bg-muted"}`} />
              )}
            </div>
          ))}
        </div>
        <CardTitle className="flex items-center gap-2">
          {(() => { const StepIcon = steps[step].icon; return <StepIcon className="h-5 w-5" />; })()}
          {steps[step].title}
        </CardTitle>
        <p className="text-sm text-muted-foreground">{steps[step].description}</p>
      </CardHeader>
      <CardContent>
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-4"
          >
            {step === 0 && (
              <div className="space-y-2">
                <Label htmlFor="destination">Destination</Label>
                <Input
                  id="destination"
                  placeholder="e.g., Paris, Tokyo, New York..."
                  value={formData.destination}
                  onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                  className="text-lg"
                  autoFocus
                />
              </div>
            )}

            {step === 1 && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="days">Number of Days</Label>
                  <Input
                    id="days"
                    type="number"
                    min={1}
                    max={30}
                    value={formData.days}
                    onChange={(e) => setFormData({ ...formData, days: parseInt(e.target.value) || 1 })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Month</Label>
                  <Select value={formData.month} onValueChange={(value) => setFormData({ ...formData, month: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {months.map((m) => (
                        <SelectItem key={m} value={m}>{m}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </>
            )}

            {step === 2 && (
              <div className="space-y-2">
                <Label>Travel Style</Label>
                <div className="grid grid-cols-2 gap-2">
                  {styles.map((s) => (
                    <Button
                      key={s}
                      type="button"
                      variant={formData.travelStyle === s.toLowerCase() ? "default" : "outline"}
                      className="h-12"
                      onClick={() => setFormData({ ...formData, travelStyle: s.toLowerCase() })}
                    >
                      {s}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-2">
                <Label>Weather Preference</Label>
                <div className="grid grid-cols-2 gap-2">
                  {weatherPrefs.map((w) => (
                    <Button
                      key={w}
                      type="button"
                      variant={formData.weather === w.toLowerCase().split(" ")[0] ? "default" : "outline"}
                      className="h-12"
                      onClick={() => setFormData({ ...formData, weather: w.toLowerCase().split(" ")[0] })}
                    >
                      {w}
                    </Button>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="mt-6 flex justify-between">
          <Button
            variant="ghost"
            onClick={() => setStep(Math.max(0, step - 1))}
            disabled={step === 0}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
          <Button onClick={handleSubmit} disabled={!canProceed() || isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : step < steps.length - 1 ? (
              <>
                Next
                <ArrowRight className="ml-2 h-4 w-4" />
              </>
            ) : (
              "Generate Itinerary"
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
