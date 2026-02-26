import { Itinerary, MultiCityItinerary, Destination, SearchFormData, MultiDestFormData, DayPlan, Activity } from "@/types";

// ── n8n Configuration ───────────────────────────────────────────────
// Set this to your n8n webhook URL. When n8n is running, the app will
// use the AI agent. When it's not reachable, it falls back to mock data.
const N8N_WEBHOOK_URL = process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL || "http://localhost:5678/webhook/voyago-plan";

async function callN8n(payload: Record<string, unknown>): Promise<unknown | null> {
  try {
    const res = await fetch(N8N_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(60000), // 60s timeout for AI generation
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    console.warn("n8n not reachable, falling back to mock data");
    return null;
  }
}

// ── Mock Data Fallback ──────────────────────────────────────────────

const CITY_COORDINATES: Record<string, [number, number]> = {
  "Paris": [48.8566, 2.3522],
  "Tokyo": [35.6762, 139.6503],
  "New York": [40.7128, -74.0060],
  "London": [51.5074, -0.1278],
  "Rome": [41.9028, 12.4964],
  "Barcelona": [41.3874, 2.1686],
  "Bali": [-8.3405, 115.0920],
  "Sydney": [-33.8688, 151.2093],
  "Dubai": [25.2048, 55.2708],
  "Bangkok": [13.7563, 100.5018],
  "Istanbul": [41.0082, 28.9784],
  "Marrakech": [31.6295, -7.9811],
  "Reykjavik": [64.1466, -21.9426],
  "Queenstown": [-45.0312, 168.6626],
  "Zermatt": [46.0207, 7.7491],
  "Kyoto": [35.0116, 135.7681],
  "Santorini": [36.3932, 25.4615],
  "Machu Picchu": [-13.1631, -72.5450],
  "Cape Town": [-33.9249, 18.4241],
  "Amsterdam": [52.3676, 4.9041],
};

function getCoordinates(city: string): [number, number] {
  const key = Object.keys(CITY_COORDINATES).find(
    (k) => city.toLowerCase().includes(k.toLowerCase()) || k.toLowerCase().includes(city.toLowerCase())
  );
  return key ? CITY_COORDINATES[key] : [48.8566, 2.3522];
}

function generateActivities(destination: string, style: string): { morning: Activity[]; afternoon: Activity[]; evening: Activity[] } {
  const coords = getCoordinates(destination);
  const offset = () => (Math.random() - 0.5) * 0.02;

  const morningOptions: Activity[][] = [
    [
      { time: "8:00 AM", title: "Breakfast at Local Cafe", description: `Start your day with authentic local breakfast in ${destination}`, duration: "1 hour", type: "restaurant", cost: 15, coordinates: [coords[0] + offset(), coords[1] + offset()] },
      { time: "9:30 AM", title: "Historic District Walking Tour", description: "Explore the old town with a guided walking tour through cobblestone streets", duration: "2.5 hours", type: "attraction", cost: 35, coordinates: [coords[0] + offset(), coords[1] + offset()] },
    ],
    [
      { time: "7:30 AM", title: "Sunrise Viewpoint", description: "Catch the sunrise from the most iconic viewpoint in the city", duration: "1 hour", type: "activity", cost: 0, coordinates: [coords[0] + offset(), coords[1] + offset()] },
      { time: "9:00 AM", title: "Market Breakfast Tour", description: "Taste local flavors at the morning food market", duration: "2 hours", type: "restaurant", cost: 25, coordinates: [coords[0] + offset(), coords[1] + offset()] },
    ],
    [
      { time: "8:30 AM", title: "Museum Visit", description: "Explore world-class art and history at the city's premier museum", duration: "2.5 hours", type: "attraction", cost: 20, coordinates: [coords[0] + offset(), coords[1] + offset()] },
      { time: "11:30 AM", title: "Brunch at Rooftop Restaurant", description: "Enjoy brunch with panoramic city views", duration: "1 hour", type: "restaurant", cost: 30, coordinates: [coords[0] + offset(), coords[1] + offset()] },
    ],
  ];

  const afternoonOptions: Activity[][] = [
    [
      { time: "1:00 PM", title: "Landmark Visit", description: `Visit the most iconic landmark of ${destination}`, duration: "2 hours", type: "attraction", cost: 25, coordinates: [coords[0] + offset(), coords[1] + offset()] },
      { time: "3:30 PM", title: "Local Artisan Workshop", description: "Learn traditional crafts from local artisans", duration: "1.5 hours", type: "activity", cost: 40, coordinates: [coords[0] + offset(), coords[1] + offset()] },
    ],
    [
      { time: "12:30 PM", title: "Scenic Boat Ride", description: "Cruise along the waterfront and see the city from the water", duration: "1.5 hours", type: "activity", cost: 30, coordinates: [coords[0] + offset(), coords[1] + offset()] },
      { time: "2:30 PM", title: "Garden & Park Exploration", description: "Stroll through beautifully maintained public gardens", duration: "2 hours", type: "attraction", cost: 5, coordinates: [coords[0] + offset(), coords[1] + offset()] },
    ],
    [
      { time: "1:00 PM", title: "Street Food Tour", description: "Sample the best street food with a local guide", duration: "2 hours", type: "restaurant", cost: 35, coordinates: [coords[0] + offset(), coords[1] + offset()] },
      { time: "3:30 PM", title: "Shopping District", description: "Browse local boutiques and souvenir shops", duration: "2 hours", type: "activity", cost: 50, coordinates: [coords[0] + offset(), coords[1] + offset()] },
    ],
  ];

  const eveningOptions: Activity[][] = [
    [
      { time: "6:00 PM", title: "Sunset Cocktails", description: "Watch the sunset from a rooftop bar", duration: "1 hour", type: "restaurant", cost: 20, coordinates: [coords[0] + offset(), coords[1] + offset()] },
      { time: "7:30 PM", title: "Fine Dining Experience", description: `Savor a multi-course dinner at a top-rated restaurant in ${destination}`, duration: "2 hours", type: "restaurant", cost: 75, coordinates: [coords[0] + offset(), coords[1] + offset()] },
    ],
    [
      { time: "5:30 PM", title: "Cultural Performance", description: "Enjoy a traditional music or dance performance", duration: "1.5 hours", type: "activity", cost: 40, coordinates: [coords[0] + offset(), coords[1] + offset()] },
      { time: "7:30 PM", title: "Local Cuisine Dinner", description: "Dine at a highly-rated local restaurant", duration: "1.5 hours", type: "restaurant", cost: 45, coordinates: [coords[0] + offset(), coords[1] + offset()] },
    ],
    [
      { time: "6:00 PM", title: "Night Market Exploration", description: "Experience the vibrant night market scene", duration: "2 hours", type: "activity", cost: 30, coordinates: [coords[0] + offset(), coords[1] + offset()] },
      { time: "8:30 PM", title: "Dinner with a View", description: "End your day with dinner overlooking the city", duration: "1.5 hours", type: "restaurant", cost: 60, coordinates: [coords[0] + offset(), coords[1] + offset()] },
    ],
  ];

  void style;
  const idx = () => Math.floor(Math.random() * 3);
  return {
    morning: morningOptions[idx()],
    afternoon: afternoonOptions[idx()],
    evening: eveningOptions[idx()],
  };
}

function generateDayPlan(day: number, destination: string, style: string): DayPlan {
  const activities = generateActivities(destination, style);
  const coords = getCoordinates(destination);
  const offset = () => (Math.random() - 0.5) * 0.02;

  const allActivities = [...activities.morning, ...activities.afternoon, ...activities.evening];
  const dayCost = allActivities.reduce((sum, a) => sum + (a.cost || 0), 0);

  return {
    day,
    city: destination,
    morning: activities.morning,
    afternoon: activities.afternoon,
    evening: activities.evening,
    hotel: {
      time: "10:00 PM",
      title: `Hotel in ${destination}`,
      description: "Comfortable accommodation in the heart of the city",
      duration: "overnight",
      type: "hotel",
      cost: style === "luxury" ? 250 : style === "budget" ? 50 : 120,
      coordinates: [coords[0] + offset(), coords[1] + offset()],
    },
    estimatedCost: dayCost + (style === "luxury" ? 250 : style === "budget" ? 50 : 120),
  };
}

function generateMockItinerary(formData: SearchFormData): Itinerary {
  const dayPlans: DayPlan[] = [];
  for (let i = 1; i <= formData.days; i++) {
    dayPlans.push(generateDayPlan(i, formData.destination, formData.travelStyle));
  }
  const totalBudget = dayPlans.reduce((sum, d) => sum + d.estimatedCost, 0);
  return {
    id: crypto.randomUUID(),
    destination: formData.destination,
    days: formData.days,
    month: formData.month,
    travelStyle: formData.travelStyle,
    weather: formData.weather,
    totalBudget,
    currency: "USD",
    dayPlans,
    createdAt: new Date().toISOString(),
  };
}

// ── Public API ───────────────────────────────────────────────────────

export async function generateItinerary(formData: SearchFormData): Promise<Itinerary> {
  const n8nResult = await callN8n({
    mode: "search",
    destination: formData.destination,
    days: formData.days,
    month: formData.month,
    travelStyle: formData.travelStyle,
    weather: formData.weather,
  });

  if (n8nResult && typeof n8nResult === "object" && "dayPlans" in (n8nResult as Record<string, unknown>)) {
    const data = n8nResult as Record<string, unknown>;
    return {
      id: (data.id as string) || crypto.randomUUID(),
      destination: formData.destination,
      days: formData.days,
      month: formData.month,
      travelStyle: formData.travelStyle,
      weather: formData.weather,
      totalBudget: (data.totalBudget as number) || 0,
      currency: "USD",
      dayPlans: data.dayPlans as DayPlan[],
      createdAt: (data.createdAt as string) || new Date().toISOString(),
    };
  }

  // Fallback to mock
  await new Promise((resolve) => setTimeout(resolve, 2000));
  return generateMockItinerary(formData);
}

export async function generateMultiCityItinerary(formData: MultiDestFormData): Promise<MultiCityItinerary> {
  const n8nResult = await callN8n({
    mode: "multi",
    cities: formData.cities,
    totalDays: formData.totalDays,
    season: formData.season,
  });

  if (n8nResult && typeof n8nResult === "object" && "dayPlans" in (n8nResult as Record<string, unknown>)) {
    const data = n8nResult as Record<string, unknown>;
    return {
      id: (data.id as string) || crypto.randomUUID(),
      cities: (data.cities as MultiCityItinerary["cities"]) || [],
      totalDays: formData.totalDays,
      season: formData.season,
      totalBudget: (data.totalBudget as number) || 0,
      currency: "USD",
      dayPlans: data.dayPlans as DayPlan[],
      createdAt: (data.createdAt as string) || new Date().toISOString(),
    };
  }

  // Fallback to mock
  await new Promise((resolve) => setTimeout(resolve, 2500));
  const daysPerCity = Math.max(1, Math.floor(formData.totalDays / formData.cities.length));
  const remainder = formData.totalDays - daysPerCity * formData.cities.length;

  const cities = formData.cities.map((city, idx) => ({
    city,
    days: daysPerCity + (idx === 0 ? remainder : 0),
    coordinates: getCoordinates(city),
  }));

  const dayPlans: DayPlan[] = [];
  let dayCounter = 1;
  for (const city of cities) {
    for (let i = 0; i < city.days; i++) {
      dayPlans.push({ ...generateDayPlan(dayCounter, city.city, "moderate"), city: city.city });
      dayCounter++;
    }
  }

  const totalBudget = dayPlans.reduce((sum, d) => sum + d.estimatedCost, 0);
  return {
    id: crypto.randomUUID(),
    cities,
    totalDays: formData.totalDays,
    season: formData.season,
    totalBudget,
    currency: "USD",
    dayPlans,
    createdAt: new Date().toISOString(),
  };
}

export async function getRecommendedDestinations(preference: "warm" | "cold"): Promise<Destination[]> {
  const currentMonth = new Date().toLocaleString("default", { month: "long" });

  const n8nResult = await callN8n({
    mode: "recommend",
    month: currentMonth,
    weather: preference,
  });

  if (n8nResult && typeof n8nResult === "object" && "destinations" in (n8nResult as Record<string, unknown>)) {
    const data = n8nResult as Record<string, unknown>;
    const destinations = data.destinations as Destination[];
    return destinations.map((d) => ({
      ...d,
      imageUrl: d.imageUrl || `/images/${d.name?.toLowerCase()}.jpg`,
      type: preference,
    }));
  }

  // Fallback to mock
  await new Promise((resolve) => setTimeout(resolve, 1500));

  const warmDestinations: Destination[] = [
    { name: "Bali", country: "Indonesia", description: "Tropical paradise with stunning temples, rice terraces, and pristine beaches. Perfect for relaxation and cultural exploration.", imageUrl: "/images/bali.jpg", temperature: "28-33°C", type: "warm", coordinates: [-8.3405, 115.0920] },
    { name: "Santorini", country: "Greece", description: "Iconic white-washed buildings overlooking the Aegean Sea. Famous for breathtaking sunsets and Mediterranean cuisine.", imageUrl: "/images/santorini.jpg", temperature: "25-30°C", type: "warm", coordinates: [36.3932, 25.4615] },
    { name: "Bangkok", country: "Thailand", description: "Vibrant city with ornate temples, floating markets, and world-renowned street food scene.", imageUrl: "/images/bangkok.jpg", temperature: "30-35°C", type: "warm", coordinates: [13.7563, 100.5018] },
  ];

  const coldDestinations: Destination[] = [
    { name: "Zermatt", country: "Switzerland", description: "Iconic alpine village at the foot of the Matterhorn. World-class skiing and charming car-free streets.", imageUrl: "/images/zermatt.jpg", temperature: "-5 to 5°C", type: "cold", coordinates: [46.0207, 7.7491] },
    { name: "Reykjavik", country: "Iceland", description: "Gateway to Northern Lights, geothermal hot springs, and dramatic volcanic landscapes.", imageUrl: "/images/reykjavik.jpg", temperature: "-3 to 3°C", type: "cold", coordinates: [64.1466, -21.9426] },
    { name: "Queenstown", country: "New Zealand", description: "Adventure capital surrounded by mountains and lakes. Skiing, bungee jumping, and stunning fjords.", imageUrl: "/images/queenstown.jpg", temperature: "0-10°C", type: "cold", coordinates: [-45.0312, 168.6626] },
  ];

  return preference === "warm" ? warmDestinations : coldDestinations;
}

export async function refineItinerary(itinerary: Itinerary, refinement: string): Promise<Itinerary> {
  const n8nResult = await callN8n({
    mode: "refine",
    refinement,
    previousPlan: JSON.stringify({
      destination: itinerary.destination,
      days: itinerary.days,
      month: itinerary.month,
      travelStyle: itinerary.travelStyle,
      dayPlans: itinerary.dayPlans,
    }),
    destination: itinerary.destination,
    days: itinerary.days,
    month: itinerary.month,
    travelStyle: itinerary.travelStyle,
  });

  if (n8nResult && typeof n8nResult === "object" && "dayPlans" in (n8nResult as Record<string, unknown>)) {
    const data = n8nResult as Record<string, unknown>;
    return {
      ...itinerary,
      id: (data.id as string) || crypto.randomUUID(),
      dayPlans: data.dayPlans as DayPlan[],
      totalBudget: (data.totalBudget as number) || 0,
      createdAt: new Date().toISOString(),
    };
  }

  // Fallback to mock
  await new Promise((resolve) => setTimeout(resolve, 2000));
  const newDayPlans = itinerary.dayPlans.map((day) => ({
    ...generateDayPlan(day.day, itinerary.destination, itinerary.travelStyle),
    city: day.city,
  }));
  const totalBudget = newDayPlans.reduce((sum, d) => sum + d.estimatedCost, 0);

  return {
    ...itinerary,
    id: crypto.randomUUID(),
    dayPlans: newDayPlans,
    totalBudget,
    createdAt: new Date().toISOString(),
  };
}
