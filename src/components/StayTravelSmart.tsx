import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Building, Hotel, Landmark, MapPin, Star, Compass, 
  Sparkles, Train, Car, Bike, Info, ArrowRight, Eye, Check, X,
  Coffee, UtensilsCrossed, ShoppingBag, Sunrise, HelpCircle, Heart
} from "lucide-react";
import { TravelPlan } from "../types";

// Currency utility copying PREFERRED_CURRENCY_DATA mapping
const PREFERRED_CURRENCY_DATA: Record<string, { symbol: string; flag: string; rate: number }> = {
  INR: { symbol: "₹", flag: "🇮🇳", rate: 83.50 },
  USD: { symbol: "$", flag: "🇺🇸", rate: 1.00 },
  EUR: { symbol: "€", flag: "🇪🇺", rate: 0.92 },
  GBP: { symbol: "£", flag: "🇬🇧", rate: 0.78 },
  JPY: { symbol: "¥", flag: "🇯🇵", rate: 158.00 },
  AED: { symbol: "AED", flag: "🇦🇪", rate: 3.67 },
  CAD: { symbol: "C$", flag: "🇨🇦", rate: 1.37 },
  AUD: { symbol: "A$", flag: "🇦🇺", rate: 1.51 }
};

interface StayTravelSmartProps {
  plan: TravelPlan;
  currentTheme: any;
  preferredCurrency: string;
}

interface StayOption {
  type: "budget" | "standard" | "premium";
  label: string;
  badgeIcon: string;
  name: string;
  priceUsd: number;
  rating: number;
  reviewsCount: number;
  distance: string;
  whyRecommended: string;
  image: string;
  amenities: string[];
  localFavorites: {
    cafe: LocalFav;
    restaurant: LocalFav;
    market: LocalFav;
    sunset: LocalFav;
  };
}

interface LocalFav {
  name: string;
  image: string;
  distance: string;
  costEstimate: string;
  whyLoved: string;
  icon: any;
}

interface TransportOption {
  name: string;
  priceLocal: string;
  pricePreferred: string;
  bestFor: string;
  whyRecommended: string;
  icon: any;
}

export default function StayTravelSmart({ plan, currentTheme, preferredCurrency }: StayTravelSmartProps) {
  const [selectedStay, setSelectedStay] = useState<StayOption | null>(null);
  const [activeQuickView, setActiveQuickView] = useState<StayOption | null>(null);

  // Setup Currency Meta conversion
  const prefCode = preferredCurrency || "INR";
  const prefMeta = PREFERRED_CURRENCY_DATA[prefCode] || PREFERRED_CURRENCY_DATA.INR;
  const localCode = plan.currency?.code || "USD";
  const localSymbol = plan.currency?.symbol || "$";
  const usdToLocalRate = plan.currency?.localCurrencyTotal && plan.budget?.total
    ? plan.currency.localCurrencyTotal / plan.budget.total
    : 1.0;

  const formatPrice = (usd: number) => {
    // Show in preferred currency format
    const preferredAmount = Math.round(usd * prefMeta.rate);
    const localAmount = Math.round(usd * usdToLocalRate);
    
    return {
      preferred: `${prefMeta.symbol}${preferredAmount.toLocaleString()} ${prefCode}`,
      local: `${localSymbol}${localAmount.toLocaleString()} ${localCode}`,
      rawPreferred: preferredAmount
    };
  };

  // Extract destination name
  const destNameLower = plan.destination.toLowerCase();
  const destClean = plan.destination.split(",")[0].trim();

  // 1. Generate Custom Stays, Favorites and Transport options based on target Destination
  let accommodationOptions: StayOption[] = [];
  let transportOptions: TransportOption[] = [];
  let transportGeneralAdvice = "";

  if (destNameLower.includes("japan") || destNameLower.includes("tokyo") || destNameLower.includes("kyoto") || destNameLower.includes("osaka")) {
    // JAPAN DATA
    accommodationOptions = [
      {
        type: "budget",
        label: "Budget Stay",
        badgeIcon: "💰",
        name: `${destClean} Nine Hours Capsule Hotel`,
        priceUsd: 38,
        rating: 4.6,
        reviewsCount: 1840,
        distance: "200m from main subway station",
        whyRecommended: "Highly affordable, hyper-clean sleeping pods matching your solo travel or budget efficiency needs.",
        image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=600&q=80",
        amenities: ["Free High-Speed Wi-Fi", "Locker Room", "Aromatic Pillows", "Slippers", "USB Ports"],
        localFavorites: {
          cafe: {
            name: "Kissaten Coffee-sha",
            image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=350&q=80",
            distance: "150m away",
            costEstimate: "¥550 (~ $4 USD)",
            whyLoved: "Serves old-school siphon coffee brewed by a master artisan. Famous for fluffy brick toast.",
            icon: Coffee
          },
          restaurant: {
            name: "Ramen Alley Hinode",
            image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=350&q=80",
            distance: "300m away",
            costEstimate: "¥1,100 (~ $7 USD)",
            whyLoved: "Locals queue here for thick, rich black garlic tonkotsu broth. Hidden in an alleyway.",
            icon: UtensilsCrossed
          },
          market: {
            name: "Ameyoko Local Market",
            image: "https://images.unsplash.com/photo-1533900298318-6b8da08a523e?auto=format&fit=crop&w=350&q=80",
            distance: "600m away",
            costEstimate: "Free entry",
            whyLoved: "Lively street market underneath railroad tracks. Best for local street food, matcha powder, and vintage souvenirs.",
            icon: ShoppingBag
          },
          sunset: {
            name: "Shibuya Sky Observation Deck",
            image: "https://images.unsplash.com/photo-1540959733332-eab4deceeaf7?auto=format&fit=crop&w=350&q=80",
            distance: "1.2km away",
            costEstimate: "¥2,200 (~ $14 USD)",
            whyLoved: "Stunning 360-degree sunset panoramic views of Mt. Fuji framing the Tokyo urban silhouette.",
            icon: Sunrise
          }
        }
      },
      {
        type: "standard",
        label: "Standard Hotel",
        badgeIcon: "⭐⭐",
        name: "Hotel Gracery Shinjuku (Godzilla Hotel)",
        priceUsd: 110,
        rating: 4.8,
        reviewsCount: 3120,
        distance: "400m from Kabukicho attractions",
        whyRecommended: "Ideal location for mid-range budget comfort. Clean, modern western rooms overlooking the city.",
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80",
        amenities: ["En-Suite Bathtub", "Buffet Breakfast", "Air Purifier", "Fridge & Kettle", "Multilingual Staff"],
        localFavorites: {
          cafe: {
            name: "Golden Gai Jazz Café",
            image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=350&q=80",
            distance: "100m away",
            costEstimate: "¥700 (~ $5 USD)",
            whyLoved: "A tiny 4-seat cafe playing retro vinyl records. Try their signature homemade drip brew.",
            icon: Coffee
          },
          restaurant: {
            name: "Negishi Shinjuku",
            image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=350&q=80",
            distance: "250m away",
            costEstimate: "¥1,800 (~ $12 USD)",
            whyLoved: "Specializes in grilled beef tongue sets served with grated mountain yam and barley rice.",
            icon: UtensilsCrossed
          },
          market: {
            name: "Hanazono Shrine Sunday Market",
            image: "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=350&q=80",
            distance: "500m away",
            costEstimate: "Free entry",
            whyLoved: "Charming antique market located inside shrine grounds. Authentic Japanese scrolls, swords, and kimonos.",
            icon: ShoppingBag
          },
          sunset: {
            name: "Metropolitan Govt Building (North Tower)",
            image: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=350&q=80",
            distance: "800m away",
            costEstimate: "Free entry",
            whyLoved: "Locals prefer this observatory over paid ones. Peaceful atmosphere and free access to watch the sunset over Shinjuku.",
            icon: Sunrise
          }
        }
      },
      {
        type: "premium",
        label: "Premium Stay",
        badgeIcon: "✨",
        name: "Hoshinoya Luxury Ryokan (Japanese Onsen)",
        priceUsd: 450,
        rating: 4.95,
        reviewsCount: 780,
        distance: "Heart of Otemachi Financial District",
        whyRecommended: "High-end authentic luxury ryokan featuring tatami-matted corridors, hot-spring onsen baths, and kaiseki cuisine.",
        image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=600&q=80",
        amenities: ["Natural Hot Spring Bath", "Tatami Rooms", "Yukata Kimonos", "Gourmet Kaiseki Dinner", "Zen Garden Lounge"],
        localFavorites: {
          cafe: {
            name: "Toraya Kissa Imperial Palace",
            image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=350&q=80",
            distance: "400m away",
            costEstimate: "¥1,500 (~ $10 USD)",
            whyLoved: "Elite 500-year-old wagashi (sweets) salon. Serves ceremonial-grade matcha alongside hand-crafted seasonal sweets.",
            icon: Coffee
          },
          restaurant: {
            name: "Sushi Shin Otemachi",
            image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=350&q=80",
            distance: "200m away",
            costEstimate: "¥15,000 (~ $100 USD)",
            whyLoved: "An intimate, single-counter 8-seat Omakase. Highly prized by local connoisseurs for fresh fish selection.",
            icon: UtensilsCrossed
          },
          market: {
            name: "Nihonbashi Mitsukoshi Food Hall",
            image: "https://images.unsplash.com/photo-1488459718432-36af50998380?auto=format&fit=crop&w=350&q=80",
            distance: "900m away",
            costEstimate: "Variable",
            whyLoved: "The ultimate basement depachika (food hall). Local business executives shop here for high-end sake, luxury melons, and wagyu beef.",
            icon: ShoppingBag
          },
          sunset: {
            name: "East Gardens Moat Viewpoint",
            image: "https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?auto=format&fit=crop&w=350&q=80",
            distance: "600m away",
            costEstimate: "Free entry",
            whyLoved: "A beautiful serene sunset spot right by the water moat of the castle ruins, away from crowded crossings.",
            icon: Sunrise
          }
        }
      }
    ];

    transportOptions = [
      {
        name: "JR Pass / Tokyo Subway Pass",
        priceLocal: "¥1,500 / Day",
        pricePreferred: "≈ ₹800 / Day",
        bestFor: "Fast transit & long-distance city hopping",
        whyRecommended: "Japan's train network is globally unmatched in speed and efficiency. Unlimited passes are extremely cost-effective.",
        icon: Train
      },
      {
        name: "Tokyo Metro Metro Line Card",
        priceLocal: "¥800 / 24hrs",
        pricePreferred: "≈ ₹420 / 24hrs",
        bestFor: "Intra-city short-hop travels",
        whyRecommended: "Perfect for budget travels, fully connecting Tokyo landmarks in minutes with English signage.",
        icon: Train
      },
      {
        name: "Docomo Bicycle Rentals (Chari-Chari)",
        priceLocal: "¥150 / 30 mins",
        pricePreferred: "≈ ₹80 / 30 mins",
        bestFor: "Leisurely exploring back alleys",
        whyRecommended: "Japan's residential streets (like Yanaka or Nakameguro) are flat, safe, and beautifully tailored for cycle exploration.",
        icon: Bike
      }
    ];

    transportGeneralAdvice = "The train network is highly optimized for your travel style. We recommend purchasing a Subway pass online to avoid ticketing lines.";

  } else if (destNameLower.includes("thailand") || destNameLower.includes("bangkok") || destNameLower.includes("phuket") || destNameLower.includes("krabi")) {
    // THAILAND DATA
    accommodationOptions = [
      {
        type: "budget",
        label: "Budget Stay",
        badgeIcon: "💰",
        name: "The Slumber Party Hostel Phuket",
        priceUsd: 14,
        rating: 4.5,
        reviewsCount: 2200,
        distance: "300m from Patong Beach nightlife",
        whyRecommended: "Legendary party hostel with comfortable bunk beds, dynamic young crowd, and free beach shuttles.",
        image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=600&q=80",
        amenities: ["Air Conditioning", "Social Bar & Billiards", "Free Beach Towels", "Tour Booking Desk", "Security Lockers"],
        localFavorites: {
          cafe: {
            name: "Hock Hoe Lee Coffee Roasters",
            image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=350&q=80",
            distance: "200m away",
            costEstimate: "฿60 (~ $1.60 USD)",
            whyLoved: "Roasting Southern Thai robusta beans since 1958. Try their signature iced kopi with sweetened condensed milk.",
            icon: Coffee
          },
          restaurant: {
            name: "Aunty Maet Som Tum & BBQ",
            image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?auto=format&fit=crop&w=350&q=80",
            distance: "150m away",
            costEstimate: "฿90 (~ $2.50 USD)",
            whyLoved: "Locals queue under the plastic roof for spicy som tum (papaya salad) and chargrilled pork neck.",
            icon: UtensilsCrossed
          },
          market: {
            name: "Banzaan Fresh Night Market",
            image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=350&q=80",
            distance: "400m away",
            costEstimate: "Free entry",
            whyLoved: "Select raw seafood from downstairs stalls and take it upstairs to be cooked immediately in Thai garlic sauce.",
            icon: ShoppingBag
          },
          sunset: {
            name: "Tri Trang Beach Hidden Viewpoint",
            image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=350&q=80",
            distance: "1.8km away",
            costEstimate: "Free",
            whyLoved: "Quiet coconut tree grove overlooking the rocky western bay. Completely free of Patong tourist crowds.",
            icon: Sunrise
          }
        }
      },
      {
        type: "standard",
        label: "Standard Hotel",
        badgeIcon: "⭐⭐",
        name: "Lubin Resort & Spa Phuket",
        priceUsd: 55,
        rating: 4.7,
        reviewsCount: 1450,
        distance: "Beachfront access at Karon Bay",
        whyRecommended: "Excellent mid-range resort offering sea-view swimming pools, massage therapy services, and family rooms.",
        image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80",
        amenities: ["Outdoor Infinity Pool", "Free Buffet Breakfast", "Thai Cooking Classes", "Balcony Hammock", "Shuttle Service"],
        localFavorites: {
          cafe: {
            name: "The Coffee Club Local",
            image: "https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=350&q=80",
            distance: "250m away",
            costEstimate: "฿120 (~ $3.50 USD)",
            whyLoved: "Spacious cafe loved by expats for fast Wi-Fi and strong cold brews served over fresh coconut water.",
            icon: Coffee
          },
          restaurant: {
            name: "Karon Seafood Shack",
            image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=350&q=80",
            distance: "200m away",
            costEstimate: "฿280 (~ $8 USD)",
            whyLoved: "Authentic southern yellow crab curry (Kaeng Som) with pickled bamboo shoots. Extremely spicy, cooked just for locals.",
            icon: UtensilsCrossed
          },
          market: {
            name: "Karon Temple Market (Tuesday & Friday)",
            image: "https://images.unsplash.com/photo-1488459718432-36af50998380?auto=format&fit=crop&w=350&q=80",
            distance: "800m away",
            costEstimate: "Free entry",
            whyLoved: "A bustling night bazaar set inside a Buddhist temple courtyard. Try the crispy insect snacks, pad thai, and local handicrafts.",
            icon: ShoppingBag
          },
          sunset: {
            name: "Karon Viewpoint (Three Beaches Hill)",
            image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=350&q=80",
            distance: "2.5km away",
            costEstimate: "Free",
            whyLoved: "Provides the iconic three-crescent bay postcard shot. Arrive by 6 PM to watch the orange light blanket Phuket.",
            icon: Sunrise
          }
        }
      },
      {
        type: "premium",
        label: "Premium Stay",
        badgeIcon: "✨",
        name: "Keemala Bird's Nest Private Pool Villa",
        priceUsd: 380,
        rating: 4.9,
        reviewsCount: 650,
        distance: "Secluded rainforest hillside in Kamala",
        whyRecommended: "Enchanting tree-house styling with private pools overlooking the lush forest, perfect for romantic escapes.",
        image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=600&q=80",
        amenities: ["Private Suspended Pool", "Rainforest Spa Canopy", "Personal Butler", "Organic Farm Dinners", "Yoga & Meditation Shala"],
        localFavorites: {
          cafe: {
            name: "Tree Tops Wellness Lounge",
            image: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=350&q=80",
            distance: "300m away",
            costEstimate: "฿180 (~ $5 USD)",
            whyLoved: "Rustic open-air cafe hanging off rock edges. Famous for their organic butterfly pea lemongrass mocktails.",
            icon: Coffee
          },
          restaurant: {
            name: "Laem Hin Floating Pier Seafood",
            image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=350&q=80",
            distance: "5km away",
            costEstimate: "฿700 (~ $20 USD)",
            whyLoved: "Ferry over to a rustic wooden raft restaurant on water. Select live tiger prawns and sea bass right from submerged bamboo cages.",
            icon: UtensilsCrossed
          },
          market: {
            name: "Phuket Sunday Walking Street (Lard Yai)",
            image: "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=350&q=80",
            distance: "6km away",
            costEstimate: "Free entry",
            whyLoved: "Historic Sino-Portuguese streets lined with colorful old shopfronts. Best local street snacks, live acoustic jazz, and indie fashion.",
            icon: ShoppingBag
          },
          sunset: {
            name: "Promthep Cape Grass Ridge",
            image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=350&q=80",
            distance: "12km away",
            costEstimate: "Free",
            whyLoved: "Walk past the tourist concrete platform down the narrow grassy dirt track to the absolute tip of the cape for an unblocked sunset over the Andaman Sea.",
            icon: Sunrise
          }
        }
      }
    ];

    transportOptions = [
      {
        name: "Scooter Rental (Yamaha NMAX)",
        priceLocal: "฿250 / Day",
        pricePreferred: "≈ ₹600 / Day",
        bestFor: "Ultimate freedom, beach-hopping, and traffic-weaving",
        whyRecommended: "Scooters are the local lifeblood. Parking is universally free and you bypass heavy highway holiday queues entirely.",
        icon: Bike
      },
      {
        name: "Grab Taxi / Bolt Ride Hailing",
        priceLocal: "฿150 - 400 / ride",
        pricePreferred: "≈ ₹350 - 900 / ride",
        bestFor: "Air-conditioned family or luggage transit",
        whyRecommended: "Safest ride hailing apps in Thailand. Transparent pricing avoids overcharging haggling from street Tuk Tuks.",
        icon: Car
      },
      {
        name: "Local Tuk Tuk Taxi",
        priceLocal: "฿200 flat rate",
        pricePreferred: "≈ ₹480 flat rate",
        bestFor: "Short tourist thrill rides",
        whyRecommended: "Fun, open-air city experience but price-gouging is frequent. Always negotiate the total price before stepping in.",
        icon: Car
      }
    ];

    transportGeneralAdvice = "AI Recommendation: Scooter Rental is the best option because your itinerary includes multiple beaches and nearby attractions.";
  
  } else if (destNameLower.includes("dubai")) {
    // DUBAI DATA
    accommodationOptions = [
      {
        type: "budget",
        label: "Budget Stay",
        badgeIcon: "💰",
        name: "Avenue Hostel Dubai Marina",
        priceUsd: 42,
        rating: 4.6,
        reviewsCount: 950,
        distance: "100m from Marina Metro Station",
        whyRecommended: "Luxury dorm living featuring balcony beds overlooking Dubai skyscrapers, shared workspace, and a rooftop pool.",
        image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=600&q=80",
        amenities: ["Rooftop Swimming Pool", "Fast Wi-Fi Coworking", "Curtained Beds", "Shared Kitchen", "Metro Connection"],
        localFavorites: {
          cafe: {
            name: "Nightjar Coffee Roast Roastery",
            image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=350&q=80",
            distance: "1.5km away",
            costEstimate: "AED 25 (~ $7 USD)",
            whyLoved: "Located in Alserkal Avenue industrial art hub. Famous for cold brew on tap and nitro espresso pours.",
            icon: Coffee
          },
          restaurant: {
            name: "Al Ustadadi Special Kebab",
            image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=350&q=80",
            distance: "300m away",
            costEstimate: "AED 35 (~ $10 USD)",
            whyLoved: "Serving authentic Persian kebabs marinaded in yoghurt since 1978. Wall-to-wall photos of famous local patrons.",
            icon: UtensilsCrossed
          },
          market: {
            name: "Deira Spice & Gold Souks",
            image: "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=350&q=80",
            distance: "1.2km away",
            costEstimate: "Free entry",
            whyLoved: "A sensory explosion of saffron, cardamom, frankincense, and giant gold ornaments. Walk alleys loved by locals.",
            icon: ShoppingBag
          },
          sunset: {
            name: "Kite Beach Sunset Pier",
            image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=350&q=80",
            distance: "4km away",
            costEstimate: "Free",
            whyLoved: "Locals hang out here with Karak chai to watch the sunset silhouette behind the Burj Al Arab hotel.",
            icon: Sunrise
          }
        }
      },
      {
        type: "standard",
        label: "Standard Hotel",
        badgeIcon: "⭐⭐",
        name: "Rove Downtown Dubai",
        priceUsd: 95,
        rating: 4.8,
        reviewsCount: 4200,
        distance: "Walkable from Dubai Mall & Burj Khalifa",
        whyRecommended: "Trendy, modern tech hotel with self-service luggage lockers, arcade rooms, and spectacular direct views of Burj Khalifa.",
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80",
        amenities: ["Direct Burj Khalifa Views", "24/7 Laundromat", "Outdoor Pool Deck", "Smart TV Screen Mirroring", "Self Check-In Kiosks"],
        localFavorites: {
          cafe: {
            name: "Arabian Tea House Al Fahidi",
            image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=350&q=80",
            distance: "500m away",
            costEstimate: "AED 45 (~ $12 USD)",
            whyLoved: "Tranquil blue-and-white courtyard under a sprawling tree. Drink Emirati mint tea paired with local regag bread.",
            icon: Coffee
          },
          restaurant: {
            name: "Raviz Curry House Karama",
            image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?auto=format&fit=crop&w=350&q=80",
            distance: "800m away",
            costEstimate: "AED 30 (~ $8 USD)",
            whyLoved: "Indian expats flock here for real Malabari biryani, flaky parottas, and spicy fish curry at absolute rock-bottom prices.",
            icon: UtensilsCrossed
          },
          market: {
            name: "Ripe Organic Farmers Market",
            image: "https://images.unsplash.com/photo-1488459718432-36af50998380?auto=format&fit=crop&w=350&q=80",
            distance: "2km away",
            costEstimate: "AED 5 entry",
            whyLoved: "Set under greenhouse domes. High-quality local honey, organic produce, indie fashion designers, and acoustic musicians.",
            icon: ShoppingBag
          },
          sunset: {
            name: "The Pointe Palm Jumeirah Moat",
            image: "https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?auto=format&fit=crop&w=350&q=80",
            distance: "3.5km away",
            costEstimate: "Free entry",
            whyLoved: "Excellent views of the sunset behind the Atlantis towers accompanied by a dynamic fountains show.",
            icon: Sunrise
          }
        }
      },
      {
        type: "premium",
        label: "Premium Stay",
        badgeIcon: "✨",
        name: "Atlantis The Royal Resort Palm Jumeirah",
        priceUsd: 650,
        rating: 4.98,
        reviewsCount: 1120,
        distance: "Elite crest of Palm Jumeirah",
        whyRecommended: "Ultra-luxury, state-of-the-art architectural icon featuring cloud-high sky-pools, private aquariums, and fine dining.",
        image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=600&q=80",
        amenities: ["90m Sky-High Infinity Pool", "22 Celebrity Restaurants", "Private Beach Access", "Complimentary Waterpark Tickets", "Hermès Bath Amenities"],
        localFavorites: {
          cafe: {
            name: "The Hamptons Café Jumeirah",
            image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=350&q=80",
            distance: "3km away",
            costEstimate: "AED 80 (~ $22 USD)",
            whyLoved: "Charming multi-floor villa overlooking Jumeirah beach. Sells rose croissant buns and matcha frappes.",
            icon: Coffee
          },
          restaurant: {
            name: "Ossiano Underwater Dining",
            image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=350&q=80",
            distance: "Inside hotel",
            costEstimate: "AED 1,200 (~ $325 USD)",
            whyLoved: "Dine inside a giant floor-to-ceiling lagoon tank where sharks swim past your table. 1-Star Michelin degustation.",
            icon: UtensilsCrossed
          },
          market: {
            name: "Souk Madinat Jumeirah Moat",
            image: "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=350&q=80",
            distance: "1km away",
            costEstimate: "Free entry",
            whyLoved: "An indoor boutique bazaar replicating ancient sandcastles. Tour the waterways on silent electric abra water-taxis.",
            icon: ShoppingBag
          },
          sunset: {
            name: "Half Desert Road Dunes",
            image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=350&q=80",
            distance: "15km away",
            costEstimate: "Free",
            whyLoved: "A paved highway covered in beautiful orange desert sand-dunes. Locals drive out here with 4x4s to watch the sun slip below the quiet dunes.",
            icon: Sunrise
          }
        }
      }
    ];

    transportOptions = [
      {
        name: "Dubai Metro (Nol Gold Card)",
        priceLocal: "AED 7.5 - 15 / trip",
        pricePreferred: "≈ ₹170 - 340 / trip",
        bestFor: "Fast, traffic-free, and highly premium rail transport",
        whyRecommended: "Dubai metro runs through a towering futuristic elevated track. Highly air-conditioned and very fast.",
        icon: Train
      },
      {
        name: "Premium Rental Sedan (Tesla Model Y)",
        priceLocal: "AED 220 / Day",
        pricePreferred: "≈ ₹5,000 / Day",
        bestFor: "Cruising 120km/h wide highway structures",
        whyRecommended: "Dubai roads are designed primarily for cars. Fuel is extremely cheap, and standard speed limits are high.",
        icon: Car
      }
    ];

    transportGeneralAdvice = "The Dubai Metro Nol card connects major Downtown attractions quickly, but a car rental is recommended for visiting Palm Jumeirah or desert locations.";

  } else if (destNameLower.includes("goa")) {
    // GOA DATA
    accommodationOptions = [
      {
        type: "budget",
        label: "Budget Stay",
        badgeIcon: "💰",
        name: "The Hosteller Anjuna Beach",
        priceUsd: 12,
        rating: 4.6,
        reviewsCount: 1650,
        distance: "400m from Anjuna flea market",
        whyRecommended: "Cheerful beach-side community hostel featuring colorful murals, pool tables, open-air cafe, and bike rentals.",
        image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=600&q=80",
        amenities: ["Dorm Room Bunkers", "Social Open-Air Yard", "Fast Wi-Fi Workspaces", "Scooter Parking", "Laundromat"],
        localFavorites: {
          cafe: {
            name: "Artjuna Garden Café",
            image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=350&q=80",
            distance: "100m away",
            costEstimate: "₹350 (~ $4 USD)",
            whyLoved: "Stunning Mediterranean cafe set in a lush mango grove. Famous for avocado toast, tahini shakes, and local craft shopping.",
            icon: Coffee
          },
          restaurant: {
            name: "Vinayak Family Restaurant",
            image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=350&q=80",
            distance: "800m away",
            costEstimate: "₹250 (~ $3 USD)",
            whyLoved: "Goan locals swarm here for the ultimate fish thali: fresh surmai fry, crab masala, and coconut fish curry.",
            icon: UtensilsCrossed
          },
          market: {
            name: "Anjuna Wednesday Flea Market",
            image: "https://images.unsplash.com/photo-1533900298318-6b8da08a523e?auto=format&fit=crop&w=350&q=80",
            distance: "400m away",
            costEstimate: "Free entry",
            whyLoved: "Started by hippies in the 70s. Buy handmade accessories, spices, custom leather, and enjoy live acoustic musicians.",
            icon: ShoppingBag
          },
          sunset: {
            name: "Anjuna Rocky Beach Viewpoint",
            image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=350&q=80",
            distance: "300m away",
            costEstimate: "Free",
            whyLoved: "Sit on the red volcanic rocks near Curlies to watch the sunset paint the Arabian Sea in vibrant pinks and golds.",
            icon: Sunrise
          }
        }
      },
      {
        type: "standard",
        label: "Standard Hotel",
        badgeIcon: "⭐⭐",
        name: "Lemon Tree Amarante Beach Resort Candolim",
        priceUsd: 75,
        rating: 4.75,
        reviewsCount: 1950,
        distance: "250m walking distance to Candolim shore",
        whyRecommended: "Charming Portuguese-inspired resort with spacious swimming pools, local pottery classes, and premium family facilities.",
        image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80",
        amenities: ["Portuguese Architecture", "Plentiful Pool Lounge", "Free Airport Transfer", "En-Suite Bath", "In-house Bakery"],
        localFavorites: {
          cafe: {
            name: "Baba Au Rhum Anjuna",
            image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=350&q=80",
            distance: "1.2km away",
            costEstimate: "₹450 (~ $5.50 USD)",
            whyLoved: "Lush bamboo garden cafe overlooking beautiful paddy fields. Incredible wood-fired pizzas and fresh buttery croissants.",
            icon: Coffee
          },
          restaurant: {
            name: "Fisherman's Wharf Candolim",
            image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?auto=format&fit=crop&w=350&q=80",
            distance: "400m away",
            costEstimate: "₹800 (~ $10 USD)",
            whyLoved: "Dine on wooden decks overlooking the water. Serves phenomenal Goan prawn balchão and pork vindaloo.",
            icon: UtensilsCrossed
          },
          market: {
            name: "Mapusa Friday Market",
            image: "https://images.unsplash.com/photo-1488459718432-36af50998380?auto=format&fit=crop&w=350&q=80",
            distance: "5km away",
            costEstimate: "Free entry",
            whyLoved: "Authentic, non-touristy local farmer market. Try the local Goan choriz (spicy sausage), cashews, and toddy vinegar.",
            icon: ShoppingBag
          },
          sunset: {
            name: "Sinquerim Fort Lighthouse Wall",
            image: "https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?auto=format&fit=crop&w=350&q=80",
            distance: "1.8km away",
            costEstimate: "Free",
            whyLoved: "Sit directly on the lower stone fort ramparts right where the waves crash. An unforgettable panoramic view of the Goan coastline.",
            icon: Sunrise
          }
        }
      },
      {
        type: "premium",
        label: "Premium Stay",
        badgeIcon: "✨",
        name: "Taj Exotica Luxury Resort & Spa Benaulim",
        priceUsd: 220,
        rating: 4.9,
        reviewsCount: 1450,
        distance: "Secluded 56-acre beachfront in South Goa",
        whyRecommended: "Mediterranean-style paradise with golf greens, luxury villas, private beach access, and personalized spa programs.",
        image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=600&q=80",
        amenities: ["Private Beachfront Bed", "9-Hole Executive Golf", "Jiva Luxury Ayurveda Spa", "Sea-View Dinner Pavilions", "Poolside Cabanas"],
        localFavorites: {
          cafe: {
            name: "Nizari Farmhouse Cafe",
            image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=350&q=80",
            distance: "1.5km away",
            costEstimate: "₹500 (~ $6 USD)",
            whyLoved: "A gorgeous farm-to-table organic tea room inside a working spice plantation. Extremely serene.",
            icon: Coffee
          },
          restaurant: {
            name: "Martin's Corner Betalbatim",
            image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=350&q=80",
            distance: "4km away",
            costEstimate: "₹1,200 (~ $14 USD)",
            whyLoved: "Goan legendary diner. Order their crab xacuti and butter garlic calamari while enjoying retro rock live bands.",
            icon: UtensilsCrossed
          },
          market: {
            name: "Margao Local Spice Market",
            image: "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=350&q=80",
            distance: "5km away",
            costEstimate: "Free entry",
            whyLoved: "Historic market filled with heavy fragrances of fresh dry chilies, cardamom pods, and organic coconut oil.",
            icon: ShoppingBag
          },
          sunset: {
            name: "Cabo de Rama Cliff Edge",
            image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=350&q=80",
            distance: "12km away",
            costEstimate: "Free",
            whyLoved: "Drive south past ruins to the sheer high cliffs over the sea. Watch the sunset illuminate the deep blue water below.",
            icon: Sunrise
          }
        }
      }
    ];

    transportOptions = [
      {
        name: "Scooter Rental (Honda Activa)",
        priceLocal: "₹400 / Day",
        pricePreferred: "≈ ₹400 / Day",
        bestFor: "Budget-friendly beach hopping and exploring coastal lanes",
        whyRecommended: "Scooters are Goa's iconic transport option. Best for squeezing through winding lanes and parking right by beach shacks.",
        icon: Bike
      },
      {
        name: "Self-Drive Car (Thar / Swift)",
        priceLocal: "₹1,200 - 2,500 / Day",
        pricePreferred: "≈ ₹1,200 - 2,500 / Day",
        bestFor: "Group comfort, family safety, or monsoon travels",
        whyRecommended: "Self-drive hatchbacks or open-top jeeps are perfect for longer cross-state drives from North to South Goa.",
        icon: Car
      }
    ];

    transportGeneralAdvice = "AI Recommendation: Scooter Rental is the best option because your itinerary includes multiple beaches and nearby attractions.";

  } else {
    // DEFAULT GENERIC FALLBACK (Bali, Paris, New York, etc.)
    accommodationOptions = [
      {
        type: "budget",
        label: "Budget Stay",
        badgeIcon: "💰",
        name: `${destClean} Traveler's Hub Hostel`,
        priceUsd: 22,
        rating: 4.5,
        reviewsCount: 840,
        distance: "600m from city center transit links",
        whyRecommended: "Top-voted social hostel perfect for cost savings and networking with backpackers.",
        image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=600&q=80",
        amenities: ["Dorm Lockers", "Bunk Privacy Curtains", "Shared Social lounge", "Complimentary Tea & Coffee", "Tour Desks"],
        localFavorites: {
          cafe: {
            name: "The Corner Bakery & Coffee",
            image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=350&q=80",
            distance: "150m away",
            costEstimate: "$4 USD",
            whyLoved: "Famous among locals for freshly baked sourdough, specialty lattes, and fast remote-work Wi-Fi.",
            icon: Coffee
          },
          restaurant: {
            name: "Nonna's Secret Pasta Kitchen",
            image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=350&q=80",
            distance: "200m away",
            costEstimate: "$9 USD",
            whyLoved: "Run by a local family serving mouthwatering, hand-rolled pastas at very reasonable prices.",
            icon: UtensilsCrossed
          },
          market: {
            name: "Township Flea & Farmers Market",
            image: "https://images.unsplash.com/photo-1533900298318-6b8da08a523e?auto=format&fit=crop&w=350&q=80",
            distance: "400m away",
            costEstimate: "Free entry",
            whyLoved: "Bustling weekend market where local craftspeople sell handmade candles, vintage clothing, and organic honey.",
            icon: ShoppingBag
          },
          sunset: {
            name: "Hillcrest Lookout Point",
            image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=350&q=80",
            distance: "1.5km away",
            costEstimate: "Free",
            whyLoved: "A quiet grassy hill away from tourists. Excellent location to lay out a blanket and watch the dusk lights appear.",
            icon: Sunrise
          }
        }
      },
      {
        type: "standard",
        label: "Standard Hotel",
        badgeIcon: "⭐⭐",
        name: `The ${destClean} Urban Boutique Hotel`,
        priceUsd: 85,
        rating: 4.75,
        reviewsCount: 1540,
        distance: "Minutes from central shopping boulevards",
        whyRecommended: "Charming mid-range boutique stay combining elegant aesthetics, workspace lounge, and premium hospitality.",
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80",
        amenities: ["King Bed Lounge", "Desk Workspace", "Rainshower Bath", "Smart Fridge", "Complimentary Breakfast"],
        localFavorites: {
          cafe: {
            name: "Under The Elm Tree Cafe",
            image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=350&q=80",
            distance: "120m away",
            costEstimate: "$5 USD",
            whyLoved: "Features a beautiful garden backyard covered in books. Perfect for reading over hot lattes and baked cookies.",
            icon: Coffee
          },
          restaurant: {
            name: "The local Bistro Grill",
            image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?auto=format&fit=crop&w=350&q=80",
            distance: "300m away",
            costEstimate: "$15 USD",
            whyLoved: "An energetic gastropub loved for gourmet burgers, local draft beers, and weekend live musicians.",
            icon: UtensilsCrossed
          },
          market: {
            name: "City Antique Sunday Hall",
            image: "https://images.unsplash.com/photo-1488459718432-36af50998380?auto=format&fit=crop&w=350&q=80",
            distance: "600m away",
            costEstimate: "Free entry",
            whyLoved: "Historic brick depot housing dozens of small vendors selling high-quality thrift clothes, records, and posters.",
            icon: ShoppingBag
          },
          sunset: {
            name: "Scenic Riverfront Walkway",
            image: "https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?auto=format&fit=crop&w=350&q=80",
            distance: "800m away",
            costEstimate: "Free",
            whyLoved: "Locals jog, skate, and sit on benches here at dusk to watch the gorgeous golden rays paint the river skyline.",
            icon: Sunrise
          }
        }
      },
      {
        type: "premium",
        label: "Premium Stay",
        badgeIcon: "✨",
        name: `The Grand Palace Resort & Spa ${destClean}`,
        priceUsd: 250,
        rating: 4.9,
        reviewsCount: 720,
        distance: "Prime panoramic hilltop or seaside district",
        whyRecommended: "Ultra-luxury rooms featuring state-of-the-art automation, butler service, infinity pools, and organic dining.",
        image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=600&q=80",
        amenities: ["Hilltop Infinity Pool", "24/7 Personal Butler", "Helipad & Yacht Charter", "Michelin-starred Dining", "Balcony Jacuzzi Tub"],
        localFavorites: {
          cafe: {
            name: "The Golden Leaf High Tea",
            image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=350&q=80",
            distance: "400m away",
            costEstimate: "$12 USD",
            whyLoved: "Stunning glass greenhouse cafe serving specialty herbal infusions, white teas, and exquisite french pastries.",
            icon: Coffee
          },
          restaurant: {
            name: "Summit Heights Gastronomy",
            image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=350&q=80",
            distance: "Inside resort grounds",
            costEstimate: "$45 USD",
            whyLoved: "Award-winning rooftop sunset dining. Famous for their locally sourced fresh organic tasting menus.",
            icon: UtensilsCrossed
          },
          market: {
            name: "The Waterfront Artisan Pavilion",
            image: "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=350&q=80",
            distance: "1.2km away",
            costEstimate: "Free entry",
            whyLoved: "A premium open-air collection of local studios selling custom hand-blown glassware, woodcarvings, and jewelry.",
            icon: ShoppingBag
          },
          sunset: {
            name: "Secret Beach Cove",
            image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=350&q=80",
            distance: "2km away",
            costEstimate: "Free",
            whyLoved: "Accessible only via a narrow walking path through limestone rocks. Complete quiet, soft sand, and breathtaking sunsets.",
            icon: Sunrise
          }
        }
      }
    ];

    transportOptions = [
      {
        name: "Express Subway & Bus Transit Passes",
        priceLocal: "$8 / Day",
        pricePreferred: `≈ ${prefMeta.symbol}${Math.round(8 * prefMeta.rate)} / Day`,
        bestFor: "Fast, traffic-free, and highly reliable transit links",
        whyRecommended: "Highly connected local transit runs every few minutes, stopping directly outside popular central viewpoints.",
        icon: Train
      },
      {
        name: "Eco Scooter Rental",
        priceLocal: "$15 / Day",
        pricePreferred: `≈ ${prefMeta.symbol}${Math.round(15 * prefMeta.rate)} / Day`,
        bestFor: "Short distances, parking flexibility, and solo travel",
        whyRecommended: "Excellent for coastal pathways or narrow historic towns where cars are restricted or heavily fined.",
        icon: Bike
      }
    ];

    transportGeneralAdvice = `AI Recommendation: Eco Transit Passes provide the best convenience and speed to traverse ${destClean} easily.`;
  }

  return (
    <div className="space-y-6">
      
      {/* SECTION HEADER */}
      <div className="flex items-center gap-2 mb-1">
        <div className="p-1.5 bg-indigo-50 dark:bg-amber-500/10 rounded-lg">
          <Sparkles size={14} className="text-indigo-600 dark:text-amber-500" />
        </div>
        <div>
          <h2 className="text-xs font-black uppercase tracking-widest text-slate-500 dark:text-slate-400">
            Stay & Travel Smart
          </h2>
          <p className="text-[10px] text-slate-400">
            Tailored hotels, transport guides & local secret hotspots
          </p>
        </div>
      </div>

      {/* 🏨 ACCOMMODATION TITLE CARDS */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Hotel size={14} className="text-indigo-600" />
            <span className="text-[11px] font-black uppercase tracking-wider text-slate-700 dark:text-slate-300">
              AI Accommodation Options
            </span>
          </div>
          <span className="text-[9px] font-bold text-slate-400">
            For {plan.travelers || 2} travellers • {plan.itinerary.length} Days
          </span>
        </div>

        {/* Triple Accommodation Options Grid */}
        <div className="grid grid-cols-1 gap-4">
          {accommodationOptions.map((stay) => {
            const pricing = formatPrice(stay.priceUsd);
            const isSelected = selectedStay?.type === stay.type;
            
            return (
              <div 
                key={stay.type}
                className="bg-white dark:bg-[#1c1c22] border border-slate-200/80 dark:border-slate-800/80 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col"
              >
                {/* Horizontal image card for premium look */}
                <div className="relative h-44 overflow-hidden">
                  <img 
                    src={stay.image} 
                    alt={stay.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  {/* Glassmorphism over-image banner */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  
                  {/* Badge */}
                  <div className="absolute top-3 left-3 px-3 py-1 bg-black/60 backdrop-blur-md border border-white/20 rounded-full text-white text-[10px] font-black flex items-center gap-1.5">
                    <span>{stay.badgeIcon}</span>
                    <span className="uppercase tracking-widest font-sans">{stay.label}</span>
                  </div>

                  {/* Pricing Over image */}
                  <div className="absolute bottom-3 right-3 text-right">
                    <span className="text-[9px] text-white/70 block uppercase font-bold tracking-wider">Per Night</span>
                    <span className="text-lg font-black text-white font-display tracking-tight">
                      {pricing.preferred}
                    </span>
                    <span className="text-[9.5px] text-emerald-300 font-extrabold block">
                      {pricing.local}
                    </span>
                  </div>

                  {/* Stars and Name over Image */}
                  <div className="absolute bottom-3 left-3 right-32 text-left">
                    <div className="flex items-center gap-1 mb-0.5">
                      <Star size={11} className="fill-amber-400 stroke-amber-400" />
                      <span className="text-[10px] font-black text-white">{stay.rating}</span>
                      <span className="text-[8.5px] text-white/60">({stay.reviewsCount} reviews)</span>
                    </div>
                    <h3 className="text-sm font-black text-white truncate font-display">
                      {stay.name}
                    </h3>
                  </div>
                </div>

                {/* Body Details */}
                <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-bold">
                      <MapPin size={11} className="text-red-400" />
                      <span>{stay.distance}</span>
                    </div>
                    
                    {/* Recommendation snippet */}
                    <div className="bg-slate-50 dark:bg-[#121214] border border-slate-100 dark:border-slate-800/50 p-2.5 rounded-2xl">
                      <span className="text-[8px] font-black text-indigo-500 uppercase tracking-widest block mb-0.5">
                        AI Match Guarantee
                      </span>
                      <p className="text-[10.5px] text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                        {stay.whyRecommended}
                      </p>
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="flex gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                    <button
                      onClick={() => setActiveQuickView(stay)}
                      className="flex-1 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-extrabold text-[10.5px] rounded-xl transition flex items-center justify-center gap-1"
                    >
                      <Eye size={12} />
                      <span>Quick View Prototype</span>
                    </button>
                    
                    <button
                      onClick={() => setSelectedStay(isSelected ? null : stay)}
                      className={`px-3 py-2 border rounded-xl text-[10.5px] font-black transition-all flex items-center gap-1 ${
                        isSelected 
                          ? "bg-indigo-600 border-indigo-600 text-white shadow-sm"
                          : "border-slate-200 dark:border-slate-800 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
                      }`}
                    >
                      {isSelected ? (
                        <>
                          <Check size={12} />
                          <span>Selected</span>
                        </>
                      ) : (
                        <span>Select Stay</span>
                      )}
                    </button>
                  </div>
                </div>

                {/* ❤️ LOVED BY LOCALS SECTION BELOW HOTEL RECOMMENDATION */}
                <div className="bg-gradient-to-b from-rose-500/5 via-rose-500/1 to-transparent border-t border-rose-500/10 p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-1.5">
                      <Heart size={13} className="text-rose-500 fill-rose-500 animate-pulse" />
                      <span className="text-[10px] font-black text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                        Locals Recommend Nearby
                      </span>
                    </div>
                    <span className="px-1.5 py-0.5 bg-rose-500/10 rounded-md text-[7.5px] font-black text-rose-500 uppercase tracking-widest">
                      ❤️ Loved by Locals
                    </span>
                  </div>

                  {/* Scrollable Horizontal Cards */}
                  <div className="grid grid-cols-2 gap-2.5">
                    {/* Cafe & Restaurant */}
                    {([
                      { type: "cafe", fav: stay.localFavorites.cafe },
                      { type: "restaurant", fav: stay.localFavorites.restaurant }
                    ]).map(({ type, fav }) => {
                      const FavIcon = fav.icon;
                      return (
                        <div key={type} className="bg-white dark:bg-[#25252d] border border-rose-500/5 dark:border-slate-800 rounded-2xl overflow-hidden flex flex-col justify-between shadow-sm">
                          <div className="relative h-16">
                            <img 
                              src={fav.image} 
                              alt={fav.name}
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                            <div className="absolute top-1 left-1 px-1.5 py-0.5 bg-black/60 backdrop-blur-md rounded-md text-[7px] text-white font-extrabold flex items-center gap-0.5">
                              <FavIcon size={7} />
                              <span className="uppercase tracking-wider">{type}</span>
                            </div>
                          </div>
                          <div className="p-2 space-y-1">
                            <h4 className="text-[10px] font-black text-slate-800 dark:text-slate-100 truncate">
                              {fav.name}
                            </h4>
                            <div className="flex justify-between items-center text-[7.5px] text-slate-400 font-bold">
                              <span>📍 {fav.distance}</span>
                              <span className="text-emerald-500 font-extrabold">{fav.costEstimate.split(" ")[0]}</span>
                            </div>
                            <p className="text-[8.5px] text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed italic">
                              "{fav.whyLoved}"
                            </p>
                          </div>
                        </div>
                      );
                    })}

                    {/* Market & Sunset */}
                    {([
                      { type: "market", fav: stay.localFavorites.market },
                      { type: "sunset", fav: stay.localFavorites.sunset }
                    ]).map(({ type, fav }) => {
                      const FavIcon = fav.icon;
                      return (
                        <div key={type} className="bg-white dark:bg-[#25252d] border border-rose-500/5 dark:border-slate-800 rounded-2xl overflow-hidden flex flex-col justify-between shadow-sm">
                          <div className="relative h-16">
                            <img 
                              src={fav.image} 
                              alt={fav.name}
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                            <div className="absolute top-1 left-1 px-1.5 py-0.5 bg-black/60 backdrop-blur-md rounded-md text-[7px] text-white font-extrabold flex items-center gap-0.5">
                              <FavIcon size={7} />
                              <span className="uppercase tracking-wider">{type}</span>
                            </div>
                          </div>
                          <div className="p-2 space-y-1">
                            <h4 className="text-[10px] font-black text-slate-800 dark:text-slate-100 truncate">
                              {fav.name}
                            </h4>
                            <div className="flex justify-between items-center text-[7.5px] text-slate-400 font-bold">
                              <span>📍 {fav.distance}</span>
                              <span className="text-emerald-500 font-extrabold">{fav.costEstimate.split(" ")[0]}</span>
                            </div>
                            <p className="text-[8.5px] text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed italic">
                              "{fav.whyLoved}"
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </div>

      {/* 🚗 LOCAL TRANSPORT & RENTALS SECTION */}
      <div className="bg-white dark:bg-[#1c1c22] border border-slate-200/80 dark:border-slate-800/80 p-4 rounded-3xl space-y-3.5 shadow-sm">
        <div className="flex items-center gap-1.5">
          <Car size={14} className="text-indigo-600" />
          <span className="text-[11px] font-black uppercase tracking-wider text-slate-700 dark:text-slate-300">
            Local Transport & Rentals
          </span>
        </div>

        {/* Dynamic Transport advisory box */}
        <div className="p-3 bg-indigo-50/50 dark:bg-amber-500/5 border border-indigo-100/50 dark:border-slate-800 rounded-2xl flex gap-2.5 items-start">
          <span className="text-base animate-bounce">💡</span>
          <div>
            <span className="text-[8px] text-indigo-500 font-black uppercase tracking-widest block mb-0.5">
              AI Recommendation
            </span>
            <p className="text-[10.5px] text-slate-700 dark:text-slate-300 font-black leading-relaxed">
              {transportGeneralAdvice}
            </p>
          </div>
        </div>

        {/* Transport Option List */}
        <div className="space-y-3">
          {transportOptions.map((opt, idx) => {
            const TransIcon = opt.icon;
            return (
              <div 
                key={idx}
                className="p-3 bg-slate-50 dark:bg-[#121214] border border-slate-100 dark:border-slate-800/80 rounded-2xl space-y-2"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <span className="p-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-indigo-600">
                      <TransIcon size={12} />
                    </span>
                    <div>
                      <h4 className="text-xs font-black text-slate-800 dark:text-slate-100">
                        {opt.name}
                      </h4>
                      <span className="text-[9.5px] text-slate-400 font-bold block mt-0.5">
                        Best For: {opt.bestFor}
                      </span>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="text-xs font-mono font-black text-slate-800 dark:text-slate-100 block">
                      {opt.priceLocal}
                    </span>
                    <span className="text-[9.5px] font-mono font-extrabold text-emerald-500 block">
                      {opt.pricePreferred}
                    </span>
                  </div>
                </div>

                <div className="h-px bg-slate-100 dark:bg-slate-800/50 w-full" />
                
                <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-relaxed font-semibold">
                  Why: {opt.whyRecommended}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* QUICK VIEW PROTOTYPE DRAWER MODAL */}
      <AnimatePresence>
        {activeQuickView && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-end justify-center p-4"
          >
            <motion.div 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="bg-white dark:bg-[#1c1c22] w-full max-w-md rounded-t-[32px] p-5 space-y-4 shadow-2xl relative border border-slate-200 dark:border-slate-800"
            >
              <button 
                onClick={() => setActiveQuickView(null)}
                className="absolute top-4 right-4 p-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded-full transition"
              >
                <X size={15} />
              </button>

              <div className="space-y-1">
                <span className="px-2.5 py-0.5 bg-indigo-50 dark:bg-amber-500/10 rounded-full text-[8.5px] font-black text-indigo-600 dark:text-amber-400 uppercase tracking-widest">
                  Quick View Prototype
                </span>
                <h3 className="text-base font-black text-slate-800 dark:text-slate-100 font-display">
                  {activeQuickView.name}
                </h3>
                <div className="flex items-center gap-1.5 text-xs text-slate-400 font-bold">
                  <span>📍 {activeQuickView.distance}</span>
                </div>
              </div>

              {/* Large banner preview */}
              <div className="h-32 rounded-2xl overflow-hidden relative">
                <img 
                  src={activeQuickView.image} 
                  alt={activeQuickView.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-3 left-3 text-white flex items-center gap-1 text-[11px] font-black">
                  <Star size={11} className="fill-amber-400 stroke-amber-400" />
                  <span>{activeQuickView.rating} Stars Rating • Real-time Active Guest Feed</span>
                </div>
              </div>

              {/* Amenities tags */}
              <div className="space-y-1.5">
                <span className="text-[9.5px] text-slate-400 font-black uppercase tracking-wider block">
                  Included Amenities
                </span>
                <div className="flex flex-wrap gap-1">
                  {activeQuickView.amenities.map((item, idx) => (
                    <span 
                      key={idx}
                      className="px-2 py-1 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-lg text-[9px] font-bold text-slate-600 dark:text-slate-300"
                    >
                      ✓ {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Booking simulation box */}
              <div className="p-3 bg-emerald-50 dark:bg-emerald-950/10 border border-emerald-100 dark:border-emerald-900/30 rounded-2xl flex items-center justify-between">
                <div>
                  <span className="text-[8.5px] text-emerald-600 font-black uppercase tracking-widest block">
                    Estimated Total ({plan.itinerary.length} Nights)
                  </span>
                  <span className="text-base font-black text-emerald-700 dark:text-emerald-400 font-display">
                    {prefMeta.symbol}{Math.round(activeQuickView.priceUsd * activeQuickView.amenities.length * prefMeta.rate).toLocaleString()} {prefCode}
                  </span>
                </div>
                <button
                  onClick={() => {
                    setSelectedStay(activeQuickView);
                    setActiveQuickView(null);
                  }}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs rounded-xl transition shadow-md"
                >
                  Book Stay Demo
                </button>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
