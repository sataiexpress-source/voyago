"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Wand2, MessageSquare } from "lucide-react";

interface RefinementPanelProps {
  onRefine: (text: string) => void;
  isLoading: boolean;
}

const suggestions = [
  "Add more local food experiences",
  "Include more outdoor activities",
  "Make it more budget-friendly",
  "Add cultural experiences",
  "Include family-friendly options",
  "Add nightlife suggestions",
];

export function RefinementPanel({ onRefine, isLoading }: RefinementPanelProps) {
  const [text, setText] = useState("");

  const handleSubmit = () => {
    if (text.trim()) {
      onRefine(text);
      setText("");
    }
  };

  return (
    <Card className="sticky top-20">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Wand2 className="h-5 w-5" />
          Refine Your Plan
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Textarea
            placeholder="Tell us how to improve your itinerary..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="min-h-[100px] resize-none"
          />
          <Button onClick={handleSubmit} disabled={!text.trim() || isLoading} className="w-full">
            <AnimatePresence mode="wait">
              {isLoading ? (
                <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Regenerating...
                </motion.div>
              ) : (
                <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2">
                  <MessageSquare className="h-4 w-4" />
                  Refine Plan
                </motion.div>
              )}
            </AnimatePresence>
          </Button>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-medium text-muted-foreground">Quick suggestions:</p>
          <div className="flex flex-wrap gap-1.5">
            {suggestions.map((s) => (
              <Button
                key={s}
                variant="outline"
                size="sm"
                className="h-auto px-2 py-1 text-xs"
                onClick={() => setText(s)}
              >
                {s}
              </Button>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
