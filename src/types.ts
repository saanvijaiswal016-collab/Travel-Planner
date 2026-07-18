export interface TravelPreferences {
  destination: string;
  budget: 'Budget' | 'Moderate' | 'Luxury';
  season: string;
  days: number;
  interests: string[];
  travelers: number;
  mood: string; // Relaxing, Adventure, Romantic, Family, Luxury, Budget, Solo
}

export interface Activity {
  time: string;
  location: string;
  description: string;
  cost: string;
  transport: string;
  estimatedHours: number;
}

export interface DayItinerary {
  day: number;
  theme: string;
  activities: Activity[];
}

export interface BudgetCategory {
  amount: number;
  details: string;
}

export interface TravelBudget {
  transport: BudgetCategory;
  hotel: BudgetCategory;
  food: BudgetCategory;
  activities: BudgetCategory;
  misc: BudgetCategory;
  total: number;
}

export interface WeatherForecastItem {
  day: number;
  weather: string;
  temp: string;
}

export interface SeasonInfo {
  weather: string;
  temperature: string;
  packingTip: string;
  airQuality?: string; // AQI value and description (e.g., AQI 42 - Good)
  weatherForecast?: WeatherForecastItem[]; // Day-by-day weather forecast
}

export interface LocalCurrency {
  name: string;
  code: string;
  rateEstimate: string;
  tip: string;
  symbol?: string; // Symbol e.g. ¥, €, £
  countryFlag?: string; // Country flag emoji e.g. 🇯🇵, 🇫🇷
  localCurrencyTotal?: number; // Calculated total cost in local currency
  inrTotal?: number; // Calculated total cost in Indian Rupees (INR)
}

export interface EmergencyContacts {
  police: string;
  medical: string;
  general: string;
  notes: string;
  embassyInfo?: string; // Embassy contact info
}

export interface PackingCategory {
  category: string;
  items: string[];
}

export interface SmartBudgetTip {
  tipType: string; // "Best Season" | "Transport" | "Accommodation" | "Free Attractions"
  title: string;
  description: string;
  estimatedSavings: string; // e.g. "Save up to $150 USD" or "Save ₹12,000"
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'buddy';
  text: string;
  timestamp: string;
}

export interface AISurprise {
  placeName: string;
  largeImage: string;
  whySelected: string;
  estimatedCost: string;
  bestTimeToVisit: string;
  localFavouriteBadge: string;
}

export interface TravelPlan {
  id?: string;
  createdAt?: string;
  destination: string;
  tagline: string;
  summary: string;
  seasonInfo: SeasonInfo;
  currency: LocalCurrency;
  emergencyContacts: EmergencyContacts;
  safetyAndLocalTips: string[];
  budget: TravelBudget;
  itinerary: DayItinerary[];
  packingChecklist: PackingCategory[];
  travelers?: number;
  mood?: string;
  whyThisDestination?: string; // Explains why this destination matches preferences
  budgetTips?: SmartBudgetTip[]; // Smart money saving recommendations
  aiSurprise?: AISurprise; // Exclusive premium hidden gem experience
  // Tracks user's custom checklist ticks
  tickedPackingItems?: Record<string, boolean>; 
}
