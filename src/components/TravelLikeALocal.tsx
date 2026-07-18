import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Heart, MapPin, Star, Clock, Coins, Compass, Sparkles, BookOpen, 
  Utensils, Coffee, Camera, Footprints, Flame, Smile, ArrowRight,
  Info, ChevronRight
} from "lucide-react";
import { TravelPlan } from "../types";
import AISurpriseCard from "./AISurpriseCard";

interface TravelLikeALocalProps {
  plan: TravelPlan;
  currentTheme: any;
  preferredCurrency: string;
}

interface LocalPlace {
  id: string;
  name: string;
  category: "cafe" | "restaurant" | "market" | "viewpoint" | "bookstore" | "neighborhood";
  categoryLabel: string;
  image: string;
  location: string;
  localRating: number;
  avgCost: string;
  bestTime: string;
  distance: string;
  whyLocalsLove: string;
}

interface TouristPick {
  id: string;
  name: string;
  image: string;
  location: string;
  rating: number;
  avgCost: string;
  crowdLevel: "Very High" | "Extremely High" | "Massive";
  alternativeLocalId: string;
}

interface FoodToTry {
  name: string;
  description: string;
  image: string;
  localSecret: string;
}

interface LocalExperience {
  title: string;
  description: string;
  cost: string;
  duration: string;
  whyAIPicked: string;
}

// Preferred currencies mapping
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

export default function TravelLikeALocal({ plan, currentTheme, preferredCurrency }: TravelLikeALocalProps) {
  const [activeTab, setActiveTab] = useState<"tourist" | "local">("local");
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);

  const destLower = plan.destination.toLowerCase();
  const destClean = plan.destination.split(",")[0].trim();

  // Currencies Setup
  const prefCode = preferredCurrency || "INR";
  const prefMeta = PREFERRED_CURRENCY_DATA[prefCode] || PREFERRED_CURRENCY_DATA.INR;

  // 1. GENERATE TAILORED LOCAL RECOMMENDATIONS DATA BASED ON DESTINATION
  let touristPicks: TouristPick[] = [];
  let localPicks: LocalPlace[] = [];
  let foodsToTry: FoodToTry[] = [];
  let localExperiences: LocalExperience[] = [];

  if (destLower.includes("japan") || destLower.includes("tokyo") || destLower.includes("kyoto") || destLower.includes("osaka")) {
    touristPicks = [
      {
        id: "t1",
        name: "Shibuya Crossing & Starbucks",
        image: "https://images.unsplash.com/photo-1540959733332-eab4deceeaf7?auto=format&fit=crop&w=400&q=80",
        location: "Shibuya, Tokyo",
        rating: 4.5,
        avgCost: "¥600 coffee",
        crowdLevel: "Extremely High",
        alternativeLocalId: "l1"
      },
      {
        id: "t2",
        name: "Senso-ji Temple",
        image: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=400&q=80",
        location: "Asakusa, Tokyo",
        rating: 4.7,
        avgCost: "Free entry",
        crowdLevel: "Massive",
        alternativeLocalId: "l2"
      },
      {
        id: "t3",
        name: "Ichiran Ramen Shinjuku",
        image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=400&q=80",
        location: "Shinjuku, Tokyo",
        rating: 4.6,
        avgCost: "¥1,500 per bowl",
        crowdLevel: "Very High",
        alternativeLocalId: "l3"
      }
    ];

    localPicks = [
      {
        id: "l1",
        name: "Yanaka Ginza Neighborhood",
        category: "neighborhood",
        categoryLabel: "Cultural District",
        image: "https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?auto=format&fit=crop&w=600&q=80",
        location: "Yanaka, Tokyo",
        localRating: 4.9,
        avgCost: "Free entry / Cheap street snacks",
        bestTime: "04:00 PM - Sunset stroll",
        distance: "15 mins subway ride",
        whyLocalsLove: "A quiet, historic neighborhood that survived WWII bombings. Locals come here to relax, watch cats roam the traditional storefronts, and buy hot croquettes from butchers during sunset."
      },
      {
        id: "l2",
        name: "Nezu Shrine & Secret Azalea Garden",
        category: "viewpoint",
        categoryLabel: "Quiet Shrine",
        image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80",
        location: "Nezu, Tokyo",
        localRating: 4.85,
        avgCost: "Free entry",
        bestTime: "08:30 AM - Early morning silence",
        distance: "10 mins walk from Yanaka",
        whyLocalsLove: "One of Tokyo's oldest shrines. Instead of battling massive tourist crowds at Senso-ji, local elders and neighborhood families come here to walk through a lush, peaceful tunnel of orange Torii gates overlooking carp ponds."
      },
      {
        id: "l3",
        name: "Ramen Ganko No. 8",
        category: "restaurant",
        categoryLabel: "Family Ramen Shop",
        image: "https://images.unsplash.com/photo-1557872943-16a5ac26437e?auto=format&fit=crop&w=600&q=80",
        location: "Waseda, Tokyo",
        localRating: 4.92,
        avgCost: "¥900 - ¥1,200",
        bestTime: "11:30 AM - Opening bell",
        distance: "8 mins subway from Shinjuku",
        whyLocalsLove: "An eccentric, single-owner basement shop with no sign except a hanging cow bone. Tokyo college students and salarymen queue up for the ultra-rich, customizable bone marrow broth that blows corporate chains out of the water."
      },
      {
        id: "l4",
        name: "Book and Bed Lounge & Café",
        category: "bookstore",
        categoryLabel: "Cosy Bookstore",
        image: "https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?auto=format&fit=crop&w=600&q=80",
        location: "Ikebukuro, Tokyo",
        localRating: 4.78,
        avgCost: "¥700 coffee / hourly stay",
        bestTime: "02:00 PM - Reading hour",
        distance: "12 mins train ride",
        whyLocalsLove: "Tucked inside a high-rise, this boutique lounge lets locals grab a premium matcha latte and climb inside wood-matted bookshelf pods to read classic literature away from the frantic urban rush."
      }
    ];

    foodsToTry = [
      {
        name: "Tachigui (Standing) Soba",
        description: "Buckwheat noodles served in piping hot, dark dashi broth with crispy tempura.",
        image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=350&q=80",
        localSecret: "Usually found next to train platforms. Buy a paper ticket from the vending machine, hand it to the chef, and eat standing up alongside local salarymen in under 5 minutes."
      },
      {
        name: "Melonpan with Fresh Cream",
        description: "Sweet, cookie-crusted baked bread with a fluffy, warm interior injected with cold whipped cream.",
        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=350&q=80",
        localSecret: "Locals skip the famous tourist stalls in Asakusa and buy these warm from independent family bakeries in residential residential alleys."
      },
      {
        name: "Kyoto Uji Matcha Soft Serve",
        description: "Intense, bitter ceremonial-grade green tea soft serve ice cream dusted with raw matcha powder.",
        image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=350&q=80",
        localSecret: "Look for shops that specify 'Uji origin' and serve with a spoonful of sweet red azuki beans on the bottom."
      }
    ];

    localExperiences = [
      {
        title: "Join a Neighborhood Sento (Public Bathhouse)",
        description: "Wash off the jet lag at a vintage 1950s public neighborhood bathhouse adorned with hand-painted murals of Mt. Fuji.",
        cost: "¥500 (~ $3.50 USD)",
        duration: "1 - 2 hours",
        whyAIPicked: "Matches your relaxed style. It's the ultimate communal local tradition that tourists rarely dare to try."
      },
      {
        title: "Explore the Shimokitazawa Thrift District",
        description: "Wander through low-rise residential streets lined with indie coffee roasters, vintage vinyl stores, and second-hand clothing.",
        cost: "Free to wander",
        duration: "Half day",
        whyAIPicked: "Perfect for young travelers who want to skip high-end malls and experience Tokyo's underground indie culture."
      }
    ];

  } else if (destLower.includes("thailand") || destLower.includes("bangkok") || destLower.includes("phuket") || destLower.includes("krabi")) {
    touristPicks = [
      {
        id: "t1",
        name: "Damnoen Saduak Floating Market",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80",
        location: "Ratchaburi (Outside Bangkok)",
        rating: 4.1,
        avgCost: "฿800 boat rental + high markup",
        crowdLevel: "Massive",
        alternativeLocalId: "l1"
      },
      {
        id: "t2",
        name: "Khaosan Road Nightlife",
        image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=400&q=80",
        location: "Bangkok",
        rating: 4.3,
        avgCost: "฿120 beers",
        crowdLevel: "Extremely High",
        alternativeLocalId: "l2"
      }
    ];

    localPicks = [
      {
        id: "l1",
        name: "Khlong Lat Mayom Floating Market",
        category: "market",
        categoryLabel: "Authentic Market",
        image: "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=600&q=80",
        location: "Thonburi, Bangkok",
        localRating: 4.88,
        avgCost: "Free entry / Cheap bites",
        bestTime: "10:30 AM - Weekend brunch",
        distance: "25 mins Grab ride",
        whyLocalsLove: "No pushy souvenir vendors or tourist-trap pricing. This floating market is set in a quiet canal where local families gather to sit on low wooden stools and eat fresh salt-crusted grilled fish and bowls of spicy boat noodles."
      },
      {
        id: "l2",
        name: "Ari Hipster neighborhood & Alleys",
        category: "neighborhood",
        categoryLabel: "Cozy Neighborhood",
        image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=600&q=80",
        location: "Ari District, Bangkok",
        localRating: 4.79,
        avgCost: "฿80 - 150 per coffee",
        bestTime: "03:30 PM - Coffee crawl",
        distance: "On BTS Skytrain line",
        whyLocalsLove: "The residential capital of Bangkok's young creative community. Dotted with boutique villas turned into specialty espresso bars, quiet leafy lanes, and organic noodle cafes completely removed from shopping mall chaos."
      },
      {
        id: "l3",
        name: "Jeh O Chula (Late Night Mama Tom Yum)",
        category: "restaurant",
        categoryLabel: "Legendary Diner",
        image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?auto=format&fit=crop&w=600&q=80",
        location: "Pathum Wan, Bangkok",
        localRating: 4.95,
        avgCost: "฿150 - 350 per pot",
        bestTime: "10:30 PM - Midnight feast",
        distance: "10 mins tuk-tuk from BTS",
        whyLocalsLove: "While it has a Michelin Bib Gourmand, local university students hold this spot sacred. They queue late at night for the massive, boiling pots of tom yum loaded with instant noodles, crispy pork, squids, and raw egg yolks."
      }
    ];

    foodsToTry = [
      {
        name: "Khao Soi (Northern Coconut Curry)",
        description: "Rich, golden coconut curry broth served with tender chicken, egg noodles, and topped with crispy fried noodles.",
        image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?auto=format&fit=crop&w=350&q=80",
        localSecret: "Squeeze fresh lime and add pickled mustard greens immediately. Locals eat this with a glass of sweet Thai milk tea to balance the heat."
      },
      {
        name: "Khanom Krok (Coconut Pancakes)",
        description: "Crispy sweet coconut rice-flour dumplings baked in a cast-iron pan, soft and warm on the inside.",
        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=350&q=80",
        localSecret: "Buy them from elderly street-cart vendors on neighborhood corners. Look for versions sprinkled with sweet corn kernels or spring onions."
      }
    ];

    localExperiences = [
      {
        title: "Catch a Muai Thai Fight at Channel 7 Arena",
        description: "Sit on high concrete bleachers alongside passionate local sports bettors screaming for punches at this live televised studio arena.",
        cost: "Free (First come first served)",
        duration: "3 hours on Sunday",
        whyAIPicked: "Pure, high-octane local adrenaline. A stark contrast to high-priced tourist exhibition fights."
      },
      {
        title: "Charter an Electric-Free Wooden Longtail",
        description: "Rent a wooden longtail boat from an independent local pier to explore quiet, residential canals in Thonburi.",
        cost: "฿500 (~ $14 USD)",
        duration: "2 hours",
        whyAIPicked: "Lets you observe old wooden stilt houses, floating orchid gardens, and local children swimming, far from standard tour packages."
      }
    ];

  } else if (destLower.includes("dubai")) {
    touristPicks = [
      {
        id: "t1",
        name: "Dubai Mall Aquarium & Fountain Show",
        image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=400&q=80",
        location: "Downtown Dubai",
        rating: 4.6,
        avgCost: "Free show / Heavy crowd",
        crowdLevel: "Extremely High",
        alternativeLocalId: "l1"
      },
      {
        id: "t2",
        name: "Burj Khalifa Observation Deck",
        image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=400&q=80",
        location: "Downtown Dubai",
        rating: 4.7,
        avgCost: "AED 179 - 500 entry fee",
        crowdLevel: "Massive",
        alternativeLocalId: "l2"
      }
    ];

    localPicks = [
      {
        id: "l1",
        name: "Alserkal Avenue Art District",
        category: "neighborhood",
        categoryLabel: "Indie Art District",
        image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=600&q=80",
        location: "Al Quoz, Dubai",
        localRating: 4.89,
        avgCost: "Free entry / AED 30 coffee",
        bestTime: "04:30 PM - Gallery stroll",
        distance: "12 mins drive from Downtown",
        whyLocalsLove: "An industrial warehouse district converted into Dubai's premier art hub. Locals meet here to visit independent galleries, view black-and-white cinema, and hang out at specialty roasters away from glitzy skyscrapers."
      },
      {
        id: "l2",
        name: "Al Jaddaf Waterfront & Library Garden",
        category: "viewpoint",
        categoryLabel: "Peaceful Creek",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80",
        location: "Al Jaddaf, Dubai",
        localRating: 4.82,
        avgCost: "Free entry",
        bestTime: "05:30 PM - Cool dusk",
        distance: "8 mins drive from Creek",
        whyLocalsLove: "A sprawling, peaceful public garden next to the giant Mohammed Bin Rashid Library. Locals bring camping chairs, read books, and watch historic wooden dhow boats sail by on the creek during sunset."
      },
      {
        id: "l3",
        name: "Bu Qtair Fish Cafeteria",
        category: "restaurant",
        categoryLabel: "Port Fish Cabin",
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80",
        location: "Fishing Harbour, Jumeirah",
        localRating: 4.93,
        avgCost: "AED 40 - 80 per meal",
        bestTime: "06:30 PM - Early dinner queue",
        distance: "15 mins drive from Downtown",
        whyLocalsLove: "A legendary seaside shack with zero fancy decor. Locals and fishermen select raw, fresh-caught sea bass or prawns coated in a secret spicy Indian-Goan marination, which are then deep-fried to perfection and served on plastic plates."
      }
    ];

    foodsToTry = [
      {
        name: "Hot Karak Chai with Parotta",
        description: "Creamy, slow-brewed black tea with cardamom, saffron, and condensed milk, served with flaky parotta flatbread.",
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=350&q=80",
        localSecret: "Drive up to any cafeteria in Al Karama or Jumeirah, beep your car horn, and a server will run out to hand you a hot cup for just AED 1 or 2."
      },
      {
        name: "Luqaimat (Emirati Sweet Dumplings)",
        description: "Crispy-fried dough balls, crunchy on the outside, fluffy inside, drizzled with sweet date syrup and sesame seeds.",
        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=350&q=80",
        localSecret: "Skip high-end hotel restaurants. Get these fresh and piping hot from traditional bakeries inside the Al Fahidi historical quarter."
      }
    ];

    localExperiences = [
      {
        title: "Ride a Traditional Abra across Dubai Creek",
        description: "Board a noisy, charming wooden abra boat alongside daily commuters to cross the river water between Deira and Bur Dubai.",
        cost: "AED 1 (Pay driver directly)",
        duration: "10 mins",
        whyAIPicked: "It's the oldest, most authentic, and cheapest transport experience in Dubai. Offers great photo opportunities."
      },
      {
        title: "Weekend Karak & Sunset at Half Desert Road",
        description: "Drive out to where the dunes cover the highway asphalt. Locals park, sit on carpets on top of their SUVs, drink tea, and watch the desert dusk.",
        cost: "Free",
        duration: "2 - 3 hours",
        whyAIPicked: "Matches your style. A beautiful local escape from high-rise concrete into the quiet, pristine desert."
      }
    ];

  } else if (destLower.includes("goa")) {
    touristPicks = [
      {
        id: "t1",
        name: "Baga Beach Water Sports",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80",
        location: "Calangute, North Goa",
        rating: 4.1,
        avgCost: "₹1,500 packages",
        crowdLevel: "Extremely High",
        alternativeLocalId: "l1"
      },
      {
        id: "t2",
        name: "Tito's Lane Nightclub Bar",
        image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=400&q=80",
        location: "Baga, North Goa",
        rating: 4.2,
        avgCost: "₹2,000 cover charge",
        crowdLevel: "Massive",
        alternativeLocalId: "l2"
      }
    ];

    localPicks = [
      {
        id: "l1",
        name: "Fontainhas Latin Quarter Stroll",
        category: "neighborhood",
        categoryLabel: "Portuguese Quarter",
        image: "https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?auto=format&fit=crop&w=600&q=80",
        location: "Panaji, Goa",
        localRating: 4.91,
        avgCost: "Free to walk",
        bestTime: "04:30 PM - Soft golden light",
        distance: "20 mins ride from beach",
        whyLocalsLove: "An old residential quarter lined with brightly painted yellow, blue, and red Portuguese-style houses, terracotta tiled roofs, and wrought-iron balconies. Locals love sitting outside small bakeries to eat fresh bebinca cake."
      },
      {
        id: "l2",
        name: "Cola Beach Blue Lagoon",
        category: "viewpoint",
        categoryLabel: "Quiet Lagoon",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80",
        location: "South Goa",
        localRating: 4.88,
        avgCost: "Free entry",
        bestTime: "02:00 PM - Lazy afternoon swim",
        distance: "40 mins ride south",
        whyLocalsLove: "An untouched, secluded bay where a cool freshwater creek meets the Arabian Sea, forming a calm blue lagoon shaded by thick coconut palms. Complete sanctuary away from commercial jet-ski noise."
      },
      {
        id: "l3",
        name: "Vinayak Family Restaurant (Assagao)",
        category: "restaurant",
        categoryLabel: "Local Seafood joint",
        image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80",
        location: "Assagao, North Goa",
        localRating: 4.94,
        avgCost: "₹250 - 450",
        bestTime: "01:00 PM - Heavy lunch thali",
        distance: "10 mins ride from Anjuna",
        whyLocalsLove: "The absolute crown jewel of Goan home-style lunches. Businessmen, artists, and fishermen sit side-by-side to eat their signature seafood thali, complete with fried kingfish, crab masala, clam stir-fry, and cooling sol kadhi."
      }
    ];

    foodsToTry = [
      {
        name: "Goan Fish Thali",
        description: "A large steel plate carrying fish curry, fried fish, clams, pickles, rice, and cooling coconut sol kadhi.",
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=350&q=80",
        localSecret: "Eat with your hands! Pour the orange coconut fish curry all over your red boiled rice first, then pick at the crispy rava-fried kingfish."
      },
      {
        name: "Pork Vindaloo / Choriz Pao",
        description: "Goan spicy sausage simmered in heavy garlic, vinegar, and red chilies, stuffed inside soft local bread (pao).",
        image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?auto=format&fit=crop&w=350&q=80",
        localSecret: "Buy this from small, local bakeries early in the morning when the fresh bread is still steaming hot from wood-fired ovens."
      }
    ];

    localExperiences = [
      {
        title: "Visit a Working Organic Spice Farm",
        description: "Tour a lush plantation in Ponda to see fresh cardamom, black pepper, and nutmeg growing. Enjoy a traditional Goan buffet lunch served on banana leaves.",
        cost: "₹500 inclusive",
        duration: "3 hours",
        whyAIPicked: "An educational, fragrant, and highly green escape into Goa's agricultural heartlands."
      },
      {
        title: "Watch the Sunset from Chapora Fort ramparts",
        description: "Hike up the red laterite hill to the ruins of Chapora. Sit on the crumbling stone walls to watch the sun slip below the sea, with a cooling breeze.",
        cost: "Free",
        duration: "1.5 hours",
        whyAIPicked: "Highly recommended because your travel style loves scenic quiet view spots over loud party clubs."
      }
    ];

  } else {
    // DEFAULT GENERIC FALLBACK
    touristPicks = [
      {
        id: "t1",
        name: `${destClean} Main Tourist Cathedral / Tower`,
        image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80",
        location: `${destClean} City Center`,
        rating: 4.4,
        avgCost: "$25 admission ticket",
        crowdLevel: "Extremely High",
        alternativeLocalId: "l1"
      },
      {
        id: "t2",
        name: `${destClean} Central Shopping Mall`,
        image: "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=400&q=80",
        location: `${destClean} Downtown`,
        rating: 4.3,
        avgCost: "High commercial prices",
        crowdLevel: "Very High",
        alternativeLocalId: "l2"
      }
    ];

    localPicks = [
      {
        id: "l1",
        name: `${destClean} Old Town Backstreets & Crafts`,
        category: "neighborhood",
        categoryLabel: "Indie Quarter",
        image: "https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?auto=format&fit=crop&w=600&q=80",
        location: `${destClean} East District`,
        localRating: 4.87,
        avgCost: "Free to wander",
        bestTime: "04:30 PM - Soft twilight",
        distance: "10 mins ride away",
        whyLocalsLove: "This leafy, low-density neighborhood is where artists, second-generation families, and bakers live. Streets are completely free of giant tour buses, offering vintage bookstalls and artisanal cafes."
      },
      {
        id: "l2",
        name: "The Greenfield Lakeside Sanctuary",
        category: "viewpoint",
        categoryLabel: "Quiet Park",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80",
        location: `${destClean} Outskirts`,
        localRating: 4.8,
        avgCost: "Free entry",
        bestTime: "07:30 AM - Sunrise mist",
        distance: "15 mins walk",
        whyLocalsLove: "A beautifully conserved green belt surrounding a natural lake. Local residents come here to jog, sketch paintings, or sit on wooden benches to feed wild birds under pine shadows."
      },
      {
        id: "l3",
        name: "Mama's Slow-Cook Bistro",
        category: "restaurant",
        categoryLabel: "Family Diner",
        image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80",
        location: `${destClean} Residential district`,
        localRating: 4.92,
        avgCost: "$8 - $15 per meal",
        bestTime: "12:30 PM - Daily special lunch",
        distance: "12 mins walk from center",
        whyLocalsLove: "A charming single-family eatery serving authentic local grandmother recipes using fresh ingredients from neighborhood allotments."
      }
    ];

    foodsToTry = [
      {
        name: "Home-Style Slow Stew",
        description: "Hearty local recipe cooked slowly in clay pots with local vegetables, fresh herbs, and soft crusty bread.",
        image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?auto=format&fit=crop&w=350&q=80",
        localSecret: "Tastes best at tiny corner bistros that do not have english menus. Point to what neighbors are eating!"
      }
    ];

    localExperiences = [
      {
        title: "Attend the Neighborhood Weekend Bazaar",
        description: "Walk through local stalls where residents sell homemade organic jams, cheese, second-hand books, and live music.",
        cost: "Free admission",
        duration: "2 - 3 hours",
        whyAIPicked: "Perfect way to interact with local craftspeople and feel the community rhythm."
      }
    ];
  }

  // Categories helper icons
  const getCategoryIcon = (cat: string) => {
    switch (cat) {
      case "cafe": return <Coffee size={13} className="text-amber-500" />;
      case "restaurant": return <Utensils size={13} className="text-rose-500" />;
      case "market": return <Compass size={13} className="text-indigo-500" />;
      case "viewpoint": return <Camera size={13} className="text-emerald-500" />;
      case "bookstore": return <BookOpen size={13} className="text-blue-500" />;
      default: return <MapPin size={13} className="text-purple-500" />;
    }
  };

  return (
    <div className="space-y-6">
      
      {/* 1. EMOTIONAL TRAVEL JOURNAL STYLE TOP QUOTE */}
      <div className="relative overflow-hidden bg-gradient-to-r from-orange-50/90 via-rose-50/70 to-orange-50/30 dark:from-amber-950/20 dark:via-[#1c1a1e]/80 dark:to-transparent border border-orange-200/40 dark:border-amber-900/30 p-5 rounded-3xl text-center shadow-inner space-y-2">
        <div className="absolute top-2 left-2 text-3xl font-serif text-rose-200/40 dark:text-amber-500/10 pointer-events-none select-none">“</div>
        
        <p className="font-serif italic text-sm md:text-base text-rose-800 dark:text-amber-100 font-medium leading-relaxed max-w-xs mx-auto">
          "Don't just visit a destination. Experience it like a local."
        </p>
        
        <div className="flex items-center justify-center gap-1.5 pt-1">
          <div className="h-px w-6 bg-rose-200 dark:bg-amber-900/50" />
          <span className="text-[8px] font-black tracking-widest uppercase text-rose-500/70 dark:text-amber-400">
            Travel Mate AI • Core Philosophy
          </span>
          <div className="h-px w-6 bg-rose-200 dark:bg-amber-900/50" />
        </div>
      </div>

      {/* ✨ EXCLUSIVE REWARD: AI SURPRISE (Highly Integrated) */}
      <div className="px-1">
        <AISurpriseCard plan={plan} />
      </div>

      {/* 2. DUAL TABS SELECTOR (Tourist Picks vs. Loved By Locals) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-1.5">
            <Heart size={15} className="text-rose-500 fill-rose-500" />
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-700 dark:text-slate-300">
              Travel Like A Local
            </h3>
          </div>
          <span className="px-2 py-0.5 bg-rose-500/10 border border-rose-500/20 rounded-full text-[8.5px] font-black text-rose-600 dark:text-rose-400 flex items-center gap-1 animate-pulse">
            <Sparkles size={9} />
            <span>AI Style Match</span>
          </span>
        </div>

        {/* Custom Tabs */}
        <div className="grid grid-cols-2 p-1 bg-slate-100 dark:bg-[#121214] rounded-2xl border border-slate-200/50 dark:border-slate-800/60 shadow-inner">
          <button
            onClick={() => setActiveTab("tourist")}
            className={`py-2.5 rounded-xl text-[10.5px] font-black tracking-wider transition-all flex items-center justify-center gap-1.5 ${
              activeTab === "tourist"
                ? "bg-white dark:bg-[#1c1c22] text-slate-800 dark:text-white shadow-sm border border-slate-200/80 dark:border-slate-800"
                : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
            }`}
          >
            <MapPin size={11.5} className={activeTab === "tourist" ? "text-slate-700 dark:text-slate-300" : "text-slate-400"} />
            <span>📍 Tourist Picks</span>
          </button>
          
          <button
            onClick={() => setActiveTab("local")}
            className={`py-2.5 rounded-xl text-[10.5px] font-black tracking-wider transition-all flex items-center justify-center gap-1.5 ${
              activeTab === "local"
                ? "bg-gradient-to-r from-rose-500 to-orange-500 text-white shadow-md shadow-rose-500/15 border border-rose-500/10"
                : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
            }`}
          >
            <Heart size={11.5} className={`fill-current ${activeTab === "local" ? "text-white" : "text-slate-400"}`} />
            <span>❤️ Loved by Locals</span>
          </button>
        </div>
      </div>

      {/* TABS VIEWPORT */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3 }}
          className="space-y-4"
        >
          {/* TAB A: TOURIST PICKS */}
          {activeTab === "tourist" && (
            <div className="space-y-3.5">
              
              {/* Informative advice banner */}
              <div className="p-3 bg-amber-500/5 border border-amber-500/20 rounded-2xl flex items-start gap-2.5">
                <Info size={14} className="text-amber-500 shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <span className="text-[9px] font-black text-amber-500 uppercase tracking-widest block">AI Smart Warning</span>
                  <p className="text-[10px] text-slate-600 dark:text-slate-400 leading-normal font-bold">
                    These iconic attractions carry heavy queuing delays of <span className="text-amber-600 dark:text-amber-400 font-extrabold">2-3 hours</span>. Check our "Loved by Locals" tab for scenic, tranquil alternatives!
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3.5">
                {touristPicks.map((pick) => (
                  <div 
                    key={pick.id}
                    className="bg-white dark:bg-[#1c1c22] border border-slate-200/80 dark:border-slate-800/80 rounded-2xl overflow-hidden flex shadow-sm hover:border-slate-300 dark:hover:border-slate-700 transition duration-300"
                  >
                    <div className="w-24 h-24 shrink-0 overflow-hidden relative">
                      <img 
                        src={pick.image} 
                        alt={pick.name}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-black/10" />
                    </div>

                    <div className="p-3 flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-1.5">
                          <span className="text-[8.5px] font-extrabold text-slate-400 block truncate">{pick.location}</span>
                          <span className="px-1.5 py-0.5 bg-red-500/10 text-red-500 font-extrabold text-[7.5px] rounded tracking-wider uppercase shrink-0">
                            🔥 {pick.crowdLevel}
                          </span>
                        </div>
                        <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate font-display mt-0.5">
                          {pick.name}
                        </h4>
                        <div className="flex items-center gap-2 mt-1 text-[9.5px] text-slate-500 dark:text-slate-400 font-bold">
                          <span className="flex items-center gap-0.5">
                            <Star size={10} className="text-amber-400 fill-amber-400 shrink-0" />
                            {pick.rating}
                          </span>
                          <span>•</span>
                          <span className="truncate">{pick.avgCost}</span>
                        </div>
                      </div>

                      {/* Link shortcut to Local alternative */}
                      <button 
                        onClick={() => setActiveTab("local")}
                        className="text-[9.5px] font-black text-rose-500 hover:text-rose-600 flex items-center gap-1 text-left mt-1 border-t border-dashed border-slate-100 dark:border-slate-800/80 pt-1.5 w-full"
                      >
                        <span>✨ View peaceful local alternative</span>
                        <ChevronRight size={10} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          )}

          {/* TAB B: LOVED BY LOCALS */}
          {activeTab === "local" && (
            <div className="space-y-4">
              
              {/* Informative advice banner */}
              <div className="p-3 bg-rose-500/5 border border-rose-500/20 rounded-2xl flex items-start gap-2.5">
                <Heart size={14} className="text-rose-500 fill-rose-500 shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <span className="text-[9px] font-black text-rose-500 uppercase tracking-widest block">Locals Recommend Nearby</span>
                  <p className="text-[10px] text-slate-600 dark:text-slate-400 leading-normal font-bold">
                    Hand-crafted pathways used by residents to evade commercial crowds. Features organic desserts, peaceful sunrise viewing heights, and authentic price points.
                  </p>
                </div>
              </div>

              {/* Loved by locals card list */}
              <div className="grid grid-cols-1 gap-4">
                {localPicks.map((place) => {
                  const isHovered = hoveredCardId === place.id;
                  
                  return (
                    <div
                      key={place.id}
                      onMouseEnter={() => setHoveredCardId(place.id)}
                      onMouseLeave={() => setHoveredCardId(null)}
                      className="bg-white dark:bg-[#1c1c22] border border-slate-200/80 dark:border-slate-800/80 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col"
                    >
                      {/* Image header */}
                      <div className="relative h-40 overflow-hidden">
                        <img 
                          src={place.image} 
                          alt={place.name}
                          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                        
                        {/* Loved by locals badge */}
                        <div className="absolute top-3 left-3 px-2.5 py-1 bg-rose-600/90 border border-white/20 rounded-full text-white text-[9px] font-black flex items-center gap-1 shadow">
                          <Heart size={10} className="fill-white text-white" />
                          <span className="uppercase tracking-widest font-sans">Loved by Locals</span>
                        </div>

                        {/* Category badge */}
                        <div className="absolute top-3 right-3 px-2 py-0.5 bg-black/60 backdrop-blur-md rounded-lg text-white text-[9px] font-bold border border-white/10 flex items-center gap-1">
                          {getCategoryIcon(place.category)}
                          <span>{place.categoryLabel}</span>
                        </div>

                        {/* Rating Overlay */}
                        <div className="absolute bottom-3 left-3 flex items-center gap-1.5">
                          <div className="px-2 py-0.5 bg-amber-400 text-slate-900 rounded-lg text-[10px] font-black flex items-center gap-0.5 shadow">
                            <Star size={10} className="fill-current text-slate-900" />
                            <span>{place.localRating}</span>
                          </div>
                          <span className="text-[10px] font-black text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]">
                            Local Rating
                          </span>
                        </div>
                      </div>

                      {/* Content Card */}
                      <div className="p-4 space-y-3 flex-1">
                        <div>
                          <span className="text-[8.5px] text-rose-500 dark:text-amber-500 font-extrabold uppercase tracking-wider block">
                            📍 {place.location} • {place.distance} away
                          </span>
                          <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100 font-display mt-0.5 leading-snug">
                            {place.name}
                          </h4>
                        </div>

                        {/* Info details row */}
                        <div className="grid grid-cols-2 gap-2 p-2 bg-slate-50 dark:bg-slate-900/60 rounded-2xl border border-slate-100 dark:border-slate-800 text-[10px] text-slate-600 dark:text-slate-400 font-bold">
                          <div className="flex items-center gap-1">
                            <Coins size={11} className="text-slate-400 shrink-0" />
                            <span className="truncate">Cost: {place.avgCost}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock size={11} className="text-slate-400 shrink-0" />
                            <span className="truncate">Best: {place.bestTime}</span>
                          </div>
                        </div>

                        {/* Local feedback explanation */}
                        <div className="space-y-1">
                          <span className="text-[9px] font-black text-rose-500/80 uppercase tracking-widest block">
                            Why Locals Love It
                          </span>
                          <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
                            {place.whyLocalsLove}
                          </p>
                        </div>
                        
                        {/* Custom travel style match indicator badge */}
                        <div className="pt-2 border-t border-dashed border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[9px] font-bold text-slate-400">
                          <span className="flex items-center gap-1 text-slate-500">
                            <Smile size={11} className="text-indigo-400" />
                            Recommended because it matches your travel style.
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* 3. LOCAL FOODS TO TRY SECTION */}
      <div className="bg-white dark:bg-[#1c1c22] border border-slate-200/80 dark:border-slate-800/80 p-4 rounded-[2.5rem] space-y-4 shadow-sm">
        <div className="flex items-center justify-between border-b border-dashed border-slate-100 dark:border-slate-800/80 pb-3">
          <div className="flex items-center gap-2">
            <Utensils size={14} className="text-rose-500" />
            <div>
              <h4 className="text-[11.5px] font-black uppercase tracking-wider text-slate-800 dark:text-slate-200 font-display">
                ✨ Local Food to Try
              </h4>
              <p className="text-[9.5px] text-slate-400">
                Forget famous restaurants, eat these authentic secret delicacies
              </p>
            </div>
          </div>
          <span className="text-[8px] bg-amber-400/10 text-amber-500 font-black px-1.5 py-0.5 rounded uppercase tracking-wider shrink-0">
            100% Genuine
          </span>
        </div>

        {/* Small horizontal list for foods */}
        <div className="space-y-3.5">
          {foodsToTry.map((food, idx) => (
            <div key={idx} className="flex gap-3 items-start group">
              <div className="w-16 h-16 rounded-2xl overflow-hidden shrink-0 relative bg-slate-100 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800">
                <img 
                  src={food.image} 
                  alt={food.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="min-w-0 space-y-1">
                <h5 className="text-xs font-black text-slate-800 dark:text-slate-100 leading-none">
                  {food.name}
                </h5>
                <p className="text-[10px] text-slate-500 leading-normal">
                  {food.description}
                </p>
                {/* Local Secret Note */}
                <div className="p-2 bg-rose-500/5 rounded-xl border border-rose-500/10 flex gap-1 items-start">
                  <span className="text-[9px] animate-pulse">💡</span>
                  <p className="text-[9px] text-rose-700 dark:text-rose-300 font-bold leading-normal">
                    <span className="uppercase tracking-wider font-extrabold text-[8px] text-rose-500 block">Local Secrecy</span>
                    {food.localSecret}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. THEATER / LOCAL EXPERIENCES SECTION */}
      <div className="bg-white dark:bg-[#1c1c22] border border-slate-200/80 dark:border-slate-800/80 p-4 rounded-[2.5rem] space-y-4 shadow-sm">
        <div className="flex items-center gap-2 border-b border-dashed border-slate-100 dark:border-slate-800/80 pb-3">
          <div className="p-1.5 bg-amber-50 dark:bg-amber-500/10 rounded-xl">
            <Compass size={14} className="text-amber-500" />
          </div>
          <div>
            <h4 className="text-[11.5px] font-black uppercase tracking-wider text-slate-800 dark:text-slate-200 font-display">
              🎭 Local Experiences
            </h4>
            <p className="text-[9.5px] text-slate-400">
              Immerse yourself directly into neighborhood lifestyles
            </p>
          </div>
        </div>

        {/* Local experiences cards stacked */}
        <div className="space-y-3">
          {localExperiences.map((exp, idx) => (
            <div 
              key={idx}
              className="p-3.5 bg-slate-50 dark:bg-slate-900/40 rounded-2xl border border-slate-100 dark:border-slate-800/80 space-y-2 relative overflow-hidden"
            >
              {/* Corner ribbon or icon decorative */}
              <div className="flex items-center justify-between gap-1.5">
                <span className="text-xs font-black text-slate-800 dark:text-slate-100 block truncate leading-none">
                  {exp.title}
                </span>
                <span className="px-2 py-0.5 bg-indigo-50 dark:bg-[#1c1c22] border border-indigo-100 dark:border-slate-800 rounded-full text-[8px] font-bold text-indigo-600 dark:text-indigo-400 shrink-0">
                  {exp.duration}
                </span>
              </div>
              
              <p className="text-[10.5px] text-slate-600 dark:text-slate-400 leading-normal font-sans">
                {exp.description}
              </p>

              <div className="flex justify-between items-center text-[9px] pt-1.5 border-t border-dashed border-slate-200 dark:border-slate-800/80 font-bold">
                <span className="text-emerald-500">Approx: {exp.cost}</span>
                <span className="text-slate-400 font-normal">
                  ✨ Match: <span className="text-indigo-400 font-black">{exp.whyAIPicked}</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
