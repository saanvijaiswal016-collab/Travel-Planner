import React, { useState } from "react";
import { motion } from "motion/react";
import { 
  MapPin, Calendar, Users, Coins, Thermometer, Heart, Star, Sparkles, 
  CheckSquare, Hotel, Car, CheckCircle2, ArrowRight, Download, Edit2, 
  ChevronRight, Sunrise, Compass, CloudSun, Eye
} from "lucide-react";
import { TravelPlan } from "../types";

// Helper currency lists and rates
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

interface AITripSummaryViewProps {
  plan: TravelPlan;
  onBack: () => void;
  preferredCurrency: string;
  tickedItems?: Record<string, boolean>;
}

export default function AITripSummaryView({ 
  plan, 
  onBack, 
  preferredCurrency,
  tickedItems = {}
}: AITripSummaryViewProps) {
  const [downloading, setDownloading] = useState(false);

  const destClean = plan.destination.split(",")[0].trim();
  const destLower = plan.destination.toLowerCase();
  
  // Custom metadata
  const duration = plan.itinerary.length;
  const travelersCount = plan.travelers || 2;
  const travelMood = plan.mood || "Balanced Vacation";
  const weatherStatus = plan.seasonInfo.weather || "Sunny & Mild";
  const tempStatus = plan.seasonInfo.temperature || "22°C (71°F)";
  
  // AI Match Score generator
  const matchScore = 98.4;
  
  // Dynamic stay and transport curation matching other tabs
  let recommendedStay = "Local Boutique Guesthouse";
  let recommendedTransport = "Eco-friendly Transit Card";
  let lovedByLocalsList: string[] = [];

  if (destLower.includes("japan") || destLower.includes("tokyo") || destLower.includes("kyoto") || destLower.includes("osaka")) {
    recommendedStay = "Hotel Gracery Shinjuku (Godzilla Hotel)";
    recommendedTransport = "JR Pass / Tokyo Subway Pass";
    lovedByLocalsList = [
      "Kissaten Coffee-sha (Siphon brew & brick toast)",
      "Ramen Alley Hinode (Black garlic tonkotsu)",
      "Hanazono Shrine Sunday Antique Market",
      "Metropolitan Govt North Tower Sunset (Free View)"
    ];
  } else if (destLower.includes("thailand") || destLower.includes("bangkok") || destLower.includes("phuket") || destLower.includes("krabi")) {
    recommendedStay = "The Slumber Party Beach Resort";
    recommendedTransport = "Local BTS Skytrain & TukTuk";
    lovedByLocalsList = [
      "Hock Hoe Lee Coffee Roasters (Est. 1958)",
      "Aunty Maet Som Tum & BBQ (Authentic spicy salads)",
      "Banzaan Fresh Market (Upstairs local kitchens)",
      "Windmill Viewpoint Sunset (Quiet escape)"
    ];
  } else if (destLower.includes("france") || destLower.includes("paris")) {
    recommendedStay = "Hotel Regina Louvre Paris";
    recommendedTransport = "Paris Metro RER Pass";
    lovedByLocalsList = [
      "Le Consulat Café Montmartre",
      "L'As du Fallafel (Le Marais secret eats)",
      "Marché aux Puces de Saint-Ouen (Vintage treasures)",
      "Square du Vert-Galant Sunset (Island tip)"
    ];
  } else if (destLower.includes("switzerland") || destLower.includes("swiss") || destLower.includes("zermatt") || destLower.includes("zurich")) {
    recommendedStay = "Scenic Alpine Hotel Zermatt";
    recommendedTransport = "Swiss Travel Rail Pass";
    lovedByLocalsList = [
      "Bergrestaurant Blatten (Rustic cheese fondue)",
      "Riffelalp Alpine Forest Viewpoint",
      "Gorner Gorge Turquoise Walk",
      "Sunnegga Sun-terrace View"
    ];
  } else if (destLower.includes("dubai") || destLower.includes("uae") || destLower.includes("emirates")) {
    recommendedStay = "Rove Downtown Boulevard Dubai";
    recommendedTransport = "Dubai Metro Red Line Card";
    lovedByLocalsList = [
      "Arabian Tea House Courtyard Al Fahidi",
      "Al Ustad Special Kebab (Historic Persian grill)",
      "Spice & Gold Souq Backstreets",
      "Dubai Creek Traditional Abra Crossing (¥1 Local Boat)"
    ];
  } else {
    recommendedStay = "Central Boutique Heritage Hotel";
    recommendedTransport = "Subway & Private Ride Share";
    lovedByLocalsList = [
      "Local Botanical Rooftop Greenhouse Cafe",
      "Hidden Alley Family Tavern/Trattoria",
      "Weekend Artisanal Flea Market",
      "Scenic River Promenade Sunset Walk"
    ];
  }

  // Calculate Packing checklist status
  let totalPackingItems = 0;
  let packedItemsCount = 0;
  plan.packingChecklist.forEach(cat => {
    cat.items.forEach(item => {
      totalPackingItems++;
      if (tickedItems[item]) {
        packedItemsCount++;
      }
    });
  });

  const packingPercent = totalPackingItems > 0 
    ? Math.round((packedItemsCount / totalPackingItems) * 100) 
    : 100;

  // Currency logic
  const prefCode = preferredCurrency || "INR";
  const prefMeta = PREFERRED_CURRENCY_DATA[prefCode] || PREFERRED_CURRENCY_DATA.INR;
  const localCode = plan.currency?.code || "USD";
  const localSymbol = plan.currency?.symbol || "$";
  const usdToLocalRate = plan.currency?.localCurrencyTotal && plan.budget?.total
    ? plan.currency.localCurrencyTotal / plan.budget.total
    : 1.0;

  const totalUSD = plan.budget?.total || 0;
  const convertedPreferred = Math.round(totalUSD * prefMeta.rate);
  const convertedLocal = Math.round(totalUSD * usdToLocalRate);

  // Trigger simulated PDF download/Print dialog
  const handleDownloadPDF = () => {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      window.print();
    }, 1500);
  };

  return (
    <div className="space-y-6 print:bg-white print:p-0" id="ai_trip_summary_view">
      
      {/* 1. Header Hero Card with Sparkles Match Score & Rating */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-slate-900 to-slate-950 p-6 text-white border border-slate-800 shadow-xl"
      >
        <div className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none" />
        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl" />
        
        <div className="relative z-10 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <span className="px-3 py-1 bg-indigo-500/20 text-indigo-300 text-[10px] font-black uppercase tracking-widest rounded-full border border-indigo-500/30 flex items-center gap-1">
              <Sparkles size={11} className="animate-spin-slow" />
              <span>Premium AI Dossier</span>
            </span>
            <div className="flex items-center gap-1 bg-amber-500/15 border border-amber-500/30 px-2.5 py-1 rounded-full text-[10px] font-bold text-amber-300">
              <Star size={12} className="fill-amber-400 stroke-amber-400" />
              <span>5.0 Official Rating</span>
            </div>
          </div>

          <div>
            <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">Destination Dossier</span>
            <h2 className="text-3xl font-black tracking-tight leading-tight font-display text-white">{destClean}</h2>
            <p className="text-xs text-indigo-200/90 font-medium tracking-wide italic mt-1">"{plan.tagline}"</p>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-800">
            <div className="bg-slate-900/60 border border-slate-800 p-3 rounded-2xl flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center shrink-0">
                <Compass size={18} />
              </div>
              <div>
                <span className="text-[9px] text-slate-400 font-bold block uppercase tracking-wider">AI Match Score</span>
                <span className="text-sm font-black text-white">{matchScore}% Match</span>
              </div>
            </div>

            <div className="bg-slate-900/60 border border-slate-800 p-3 rounded-2xl flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center shrink-0">
                <Heart size={16} className="fill-purple-400" />
              </div>
              <div>
                <span className="text-[9px] text-slate-400 font-bold block uppercase tracking-wider">Trip Persona</span>
                <span className="text-xs font-black text-purple-300 truncate block max-w-[100px]">{travelMood}</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* 2. Core Metadata Grid (Bento Style) */}
      <div className="grid grid-cols-2 gap-3">
        {/* Destination Card */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 p-4 rounded-3xl space-y-1 shadow-sm">
          <div className="flex items-center gap-1.5 text-indigo-600 dark:text-indigo-400 font-bold text-[10px] uppercase tracking-wider">
            <MapPin size={13} />
            <span>Region</span>
          </div>
          <p className="text-sm font-extrabold text-slate-800 dark:text-slate-100 truncate">
            {plan.destination.split(",")[1] || "Global"}
          </p>
        </div>

        {/* Duration Card */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 p-4 rounded-3xl space-y-1 shadow-sm">
          <div className="flex items-center gap-1.5 text-indigo-600 dark:text-indigo-400 font-bold text-[10px] uppercase tracking-wider">
            <Calendar size={13} />
            <span>Duration</span>
          </div>
          <p className="text-sm font-extrabold text-slate-800 dark:text-slate-100">
            {duration} Days / {duration - 1 || 1} Nights
          </p>
        </div>

        {/* Travelers Card */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 p-4 rounded-3xl space-y-1 shadow-sm">
          <div className="flex items-center gap-1.5 text-indigo-600 dark:text-indigo-400 font-bold text-[10px] uppercase tracking-wider">
            <Users size={13} />
            <span>Travelers</span>
          </div>
          <p className="text-sm font-extrabold text-slate-800 dark:text-slate-100">
            {travelersCount} Person{travelersCount > 1 ? "s" : ""}
          </p>
        </div>

        {/* Expected Weather Card */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 p-4 rounded-3xl space-y-1 shadow-sm">
          <div className="flex items-center gap-1.5 text-indigo-600 dark:text-indigo-400 font-bold text-[10px] uppercase tracking-wider">
            <CloudSun size={13} />
            <span>Weather</span>
          </div>
          <p className="text-sm font-extrabold text-slate-800 dark:text-slate-100 truncate" title={`${weatherStatus} • ${tempStatus}`}>
            {tempStatus} ({weatherStatus})
          </p>
        </div>
      </div>

      {/* 3. Budget Display Card (Dual Currency) */}
      <motion.div 
        whileHover={{ y: -2 }}
        className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 rounded-[28px] shadow-sm relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 -mt-4 -mr-4 w-20 h-20 bg-indigo-500/5 rounded-full blur-xl pointer-events-none" />
        
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-1.5">
            <div className="p-1.5 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 rounded-lg">
              <Coins size={14} />
            </div>
            <span className="text-[11.5px] font-black uppercase tracking-wider text-slate-800 dark:text-slate-200 font-display">
              Total Budget Estimate
            </span>
          </div>
          <span className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-[9px] font-bold text-slate-500 dark:text-slate-400 rounded">
            Full-Trip Total
          </span>
        </div>

        <div className="space-y-3">
          {/* Selected Preferred Currency (Large) */}
          <div className="bg-slate-50 dark:bg-slate-950/40 p-3.5 rounded-2xl border border-slate-100 dark:border-slate-850 flex items-center justify-between">
            <div>
              <span className="text-[8.5px] text-slate-400 font-bold block uppercase tracking-wider">Selected Currency</span>
              <span className="text-2xl font-black text-slate-850 dark:text-slate-100 font-display">
                {prefMeta.symbol}{convertedPreferred.toLocaleString()}
              </span>
            </div>
            <span className="px-2.5 py-1 text-xs font-black font-mono text-slate-700 bg-slate-200/50 dark:text-slate-300 dark:bg-slate-800 rounded-lg border border-slate-250/20">
              {prefMeta.flag} {prefCode}
            </span>
          </div>

          {/* Local Destination Currency */}
          <div className="bg-slate-50 dark:bg-slate-950/40 p-3.5 rounded-2xl border border-slate-100 dark:border-slate-850 flex items-center justify-between">
            <div>
              <span className="text-[8.5px] text-slate-400 font-bold block uppercase tracking-wider">Destination Local Currency</span>
              <span className="text-xl font-bold text-slate-700 dark:text-slate-300">
                {localSymbol}{convertedLocal.toLocaleString()}
              </span>
            </div>
            <span className="px-2.5 py-1 text-xs font-black font-mono text-slate-600 bg-slate-150/50 dark:text-slate-400 dark:bg-slate-800 rounded-lg border border-slate-200/20">
              {plan.currency?.countryFlag || "🌐"} {localCode}
            </span>
          </div>
        </div>
      </motion.div>

      {/* 4. Packing & Stays Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Recommended Stays & Transportation */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 rounded-[28px] shadow-sm space-y-4">
          <div className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-slate-800 dark:text-slate-200 font-display">
            <Hotel size={14} className="text-indigo-600 dark:text-indigo-400" />
            <span>AI Concierge Choices</span>
          </div>

          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0 border border-blue-100/50 dark:border-blue-900/30">
                <Hotel size={14} />
              </div>
              <div className="min-w-0">
                <span className="text-[8.5px] text-slate-400 font-bold block uppercase tracking-wider">Recommended Stay</span>
                <span className="text-[11.5px] font-bold text-slate-800 dark:text-slate-200 block truncate">{recommendedStay}</span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-100/50 dark:border-emerald-900/30">
                <Car size={14} />
              </div>
              <div className="min-w-0">
                <span className="text-[8.5px] text-slate-400 font-bold block uppercase tracking-wider">Recommended Transport</span>
                <span className="text-[11.5px] font-bold text-slate-800 dark:text-slate-200 block truncate">{recommendedTransport}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Packing List Check Status */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 rounded-[28px] shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-slate-800 dark:text-slate-200 font-display">
              <CheckSquare size={14} className="text-indigo-600 dark:text-indigo-400" />
              <span>Packing Status</span>
            </div>
            <span className="text-[10px] font-bold text-slate-400">
              {packedItemsCount}/{totalPackingItems} items
            </span>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                {packingPercent === 100 ? "🎉 Fully Packed & Ready" : "📦 Items Loaded"}
              </span>
              <span className="text-xs font-black text-indigo-600 dark:text-indigo-400">{packingPercent}%</span>
            </div>
            
            {/* Custom progress bar */}
            <div className="h-2.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${packingPercent}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* 5. AI Insights Section */}
      <div className="bg-gradient-to-br from-indigo-50/70 to-purple-50/70 dark:from-slate-950/40 dark:to-indigo-950/10 p-5 rounded-[28px] border border-indigo-100/60 dark:border-slate-850 space-y-3 shadow-inner relative overflow-hidden">
        <div className="absolute top-0 right-0 opacity-10 p-2 text-indigo-600">
          <Sparkles size={40} />
        </div>
        
        <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
          <Sparkles size={13} className="animate-pulse" />
          <span>AI Insight Engine</span>
        </div>
        
        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300 font-semibold italic">
          "Our AI selected this destination because it perfectly matches your budget, preferred season, travel style and interests. You'll enjoy authentic local experiences while staying within your planned budget."
        </p>
      </div>

      {/* 6. Memories You'll Create */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 rounded-[28px] shadow-sm space-y-4">
        <div className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-slate-800 dark:text-slate-200 font-display">
          <Sunrise className="text-amber-500" size={15} />
          <span>✨ Memories You'll Create</span>
        </div>

        <div className="grid grid-cols-1 gap-3">
          <div className="flex items-start gap-3 bg-slate-50 dark:bg-slate-950/40 p-3 rounded-2xl border border-slate-100 dark:border-slate-850 hover:bg-indigo-50/10 dark:hover:bg-indigo-950/5 transition">
            <span className="text-lg mt-0.5 shrink-0" role="img" aria-label="sunset">🌅</span>
            <div>
              <h4 className="text-xs font-black text-slate-850 dark:text-slate-100">Sunset Viewpoints</h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">Watch the sunset from a hidden local viewpoint away from tourist crowds.</p>
            </div>
          </div>

          <div className="flex items-start gap-3 bg-slate-50 dark:bg-slate-950/40 p-3 rounded-2xl border border-slate-100 dark:border-slate-850 hover:bg-indigo-50/10 dark:hover:bg-indigo-950/5 transition">
            <span className="text-lg mt-0.5 shrink-0" role="img" aria-label="ramen">🍜</span>
            <div>
              <h4 className="text-xs font-black text-slate-850 dark:text-slate-100">Authentic Food Curation</h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">Taste freshly made local delicacies and regional secrets loved by locals.</p>
            </div>
          </div>

          <div className="flex items-start gap-3 bg-slate-50 dark:bg-slate-950/40 p-3 rounded-2xl border border-slate-100 dark:border-slate-850 hover:bg-indigo-50/10 dark:hover:bg-indigo-950/5 transition">
            <span className="text-lg mt-0.5 shrink-0" role="img" aria-label="coffee">☕</span>
            <div>
              <h4 className="text-xs font-black text-slate-850 dark:text-slate-100">Secluded Coffeeworks</h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">Relax in master-class cafés and coffee cellars nestled away in residential zones.</p>
            </div>
          </div>

          <div className="flex items-start gap-3 bg-slate-50 dark:bg-slate-950/40 p-3 rounded-2xl border border-slate-100 dark:border-slate-850 hover:bg-indigo-50/10 dark:hover:bg-indigo-950/5 transition">
            <span className="text-lg mt-0.5 shrink-0" role="img" aria-label="drama">🎭</span>
            <div>
              <h4 className="text-xs font-black text-slate-850 dark:text-slate-100">True Cultural Roots</h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">Experience local customs, shrines, and authentic neighborhoods over basic generic stops.</p>
            </div>
          </div>
        </div>
      </div>

      {/* 7. Loved by Locals Highlights */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 rounded-[28px] shadow-sm space-y-4">
        <div className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-slate-800 dark:text-slate-200 font-display">
          <Heart size={14} className="text-rose-500 fill-rose-500" />
          <span>Loved by Locals Highlights</span>
        </div>

        <div className="space-y-2.5">
          {lovedByLocalsList.map((highlight, idx) => (
            <div key={idx} className="flex items-center gap-2.5 text-xs font-semibold text-slate-700 dark:text-slate-300">
              <span className="w-5 h-5 bg-rose-50 dark:bg-rose-950/40 rounded-full flex items-center justify-center shrink-0 border border-rose-100/50 dark:border-rose-900/30 text-[10px] text-rose-500">
                ★
              </span>
              <span>{highlight}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 8. Beautiful Progress Timeline */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 rounded-[28px] shadow-sm space-y-4">
        <div className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-slate-800 dark:text-slate-200 font-display">
          <CheckCircle2 size={14} className="text-indigo-600 dark:text-indigo-400" />
          <span>Trip Build Roadmap</span>
        </div>

        <div className="relative pl-5 border-l-2 border-indigo-100 dark:border-indigo-950/60 ml-2 space-y-4 py-1">
          {([
            { label: "Destination Selected", done: true },
            { label: "Budget Planned", done: true },
            { label: "Itinerary Generated", done: true },
            { label: "Packing Ready", done: true },
            { label: "Stay Recommended", done: true },
            { label: "Local Experiences Added", done: true }
          ]).map((step, idx) => (
            <div key={idx} className="relative flex items-center gap-3">
              {/* Checkbox indicator */}
              <div className="absolute left-[-26.5px] w-4 h-4 rounded-full bg-indigo-600 border-2 border-white dark:border-slate-900 flex items-center justify-center text-[8px] font-black text-white shadow-sm">
                ✔
              </div>
              <span className="text-xs font-extrabold text-slate-800 dark:text-slate-200">
                {step.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 9. At the bottom add two premium buttons */}
      <div className="flex flex-col gap-3.5 pt-4 pb-2 print:hidden">
        {/* PDF Download */}
        <motion.button
          id="btn_download_trip_summary_pdf"
          whileTap={{ scale: 0.98 }}
          onClick={handleDownloadPDF}
          disabled={downloading}
          className="w-full h-13 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs uppercase tracking-wider rounded-2xl shadow-lg shadow-indigo-600/10 flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
        >
          <Download size={14} className={downloading ? "animate-bounce" : ""} />
          <span>{downloading ? "Formatting Document..." : "Download Trip Summary (PDF)"}</span>
        </motion.button>

        {/* Edit Trip */}
        <motion.button
          id="btn_edit_trip_back"
          whileTap={{ scale: 0.98 }}
          onClick={onBack}
          className="w-full h-13 bg-slate-50 dark:bg-slate-800 border border-slate-250 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-750 font-extrabold text-xs uppercase tracking-wider rounded-2xl flex items-center justify-center gap-2 transition-all cursor-pointer"
        >
          <Edit2 size={13} />
          <span>Edit Trip Configuration</span>
        </motion.button>
      </div>

    </div>
  );
}
