export interface Activity {
  time: string;
  title: string;
  description: string;
  duration: string;
  type: "attraction" | "restaurant" | "transport" | "hotel" | "activity";
  cost?: number;
  imageUrl?: string;
  coordinates?: [number, number];
}

export interface DayPlan {
  day: number;
  date?: string;
  city?: string;
  morning: Activity[];
  afternoon: Activity[];
  evening: Activity[];
  hotel?: Activity;
  estimatedCost: number;
}

export interface Itinerary {
  id: string;
  destination: string;
  days: number;
  month: string;
  travelStyle: string;
  weather: string;
  totalBudget: number;
  currency: string;
  dayPlans: DayPlan[];
  createdAt: string;
}

export interface MultiCityItinerary {
  id: string;
  cities: CityStop[];
  totalDays: number;
  season: string;
  totalBudget: number;
  currency: string;
  dayPlans: DayPlan[];
  createdAt: string;
}

export interface CityStop {
  city: string;
  days: number;
  coordinates: [number, number];
}

export interface Destination {
  name: string;
  country: string;
  description: string;
  imageUrl: string;
  temperature: string;
  type: "warm" | "cold";
  coordinates: [number, number];
}

export interface SearchFormData {
  destination: string;
  days: number;
  month: string;
  travelStyle: string;
  weather: string;
}

export interface MultiDestFormData {
  cities: string[];
  totalDays: number;
  season: string;
}
