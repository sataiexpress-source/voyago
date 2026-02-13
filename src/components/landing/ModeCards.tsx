"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Search, Sparkles, Map } from "lucide-react";
import { useRouter } from "next/navigation";

const modes = [
  {
    title: "Search by Location",
    description: "Know where you want to go? Enter your destination and preferences to get a detailed day-by-day itinerary.",
    icon: Search,
    href: "/search",
    gradient: "from-blue-500 to-cyan-500",
    bgGlow: "bg-blue-500/10",
  },
  {
    title: "I Don't Have a Plan",
    description: "Not sure where to go? Tell us your weather preference and we'll recommend the perfect destinations for you.",
    icon: Sparkles,
    href: "/recommend",
    gradient: "from-purple-500 to-pink-500",
    bgGlow: "bg-purple-500/10",
  },
  {
    title: "Multi-Destination Planner",
    description: "Planning a multi-city adventure? Add multiple stops and we'll create an optimized route with full itineraries.",
    icon: Map,
    href: "/multi-destination",
    gradient: "from-orange-500 to-red-500",
    bgGlow: "bg-orange-500/10",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

export function ModeCards() {
  const router = useRouter();

  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="mb-3 text-3xl font-bold">How would you like to plan?</h2>
          <p className="text-muted-foreground">Choose your planning style and get started</p>
        </motion.div>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid gap-6 md:grid-cols-3"
        >
          {modes.map((mode) => (
            <motion.div key={mode.title} variants={cardVariants}>
              <Card
                className="group relative cursor-pointer overflow-hidden border-2 transition-all duration-300 hover:border-primary/50 hover:shadow-xl"
                onClick={() => router.push(mode.href)}
              >
                <div className={`absolute inset-0 ${mode.bgGlow} opacity-0 transition-opacity duration-300 group-hover:opacity-100`} />
                <CardHeader className="relative pb-2">
                  <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${mode.gradient} text-white`}>
                    <mode.icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-xl">{mode.title}</CardTitle>
                </CardHeader>
                <CardContent className="relative">
                  <CardDescription className="mb-6 text-sm leading-relaxed">
                    {mode.description}
                  </CardDescription>
                  <Button className="w-full" variant="outline">
                    Get Started
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
