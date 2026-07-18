import React from "react";
import { motion } from "motion/react";
import { MapPin, Sparkles, Clock, Coins, Heart, Star } from "lucide-react";
import { TravelPlan, AISurprise } from "../types";

interface AISurpriseCardProps {
  plan: TravelPlan;
}

// Full-fidelity fallback hidden experiences inside specific destinations
const getAISurpriseForDestination = (plan: TravelPlan): AISurprise => {
  if (plan.aiSurprise) return plan.aiSurprise;

  const dest = plan.destination.toLowerCase();
  
  if (dest.includes("japan") || dest.includes("tokyo") || dest.includes("kyoto") || dest.includes("osaka")) {
    return {
      placeName: "Gion Tsujiri Secret Tea Salon",
      largeImage: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80",
      whySelected: "Tucked away on the second floor of a traditional townhouse in Gion, Kyoto, this historic tea salon serves premium ceremonial-grade matcha parfaits loved almost exclusively by local connoisseurs. It perfectly matches your interest in authentic food and relaxing culture.",
      estimatedCost: "¥1,400 (~ $9 USD)",
      bestTimeToVisit: "2:00 PM - Afternoon repose",
      localFavouriteBadge: "98% Local Favorite"
    };
  } else if (dest.includes("france") || dest.includes("paris")) {
    return {
      placeName: "Square du Vert-Galant Secret Viewpoint",
      largeImage: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80",
      whySelected: "Located at the westernmost tip of Île de la Cité, this secluded tear-shaped garden sits right at the Seine's water level. It is the absolute best spot in Paris to enjoy local bakery treats away from massive tourist crowds at sunset.",
      estimatedCost: "Free",
      bestTimeToVisit: "At Sunset (8:15 PM)",
      localFavouriteBadge: "Locals Only"
    };
  } else if (dest.includes("switzerland") || dest.includes("swiss") || dest.includes("zermatt") || dest.includes("zurich") || dest.includes("alpine")) {
    return {
      placeName: "Scenic Riffelalp Forest Clearing",
      largeImage: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80",
      whySelected: "A completely pristine, silent viewpoint along the pine forest trails of Riffelalp. It provides an uncrowded, raw view of the Matterhorn that tourist buses can never reach, perfect for your interest in scenic mountain scenery.",
      estimatedCost: "Free",
      bestTimeToVisit: "Early Morning (7:30 AM)",
      localFavouriteBadge: "99% Scenic Match"
    };
  } else if (dest.includes("thailand") || dest.includes("bangkok") || dest.includes("phuket") || dest.includes("krabi") || dest.includes("amalfi")) {
    return {
      placeName: "Klong Lat Mayom Floating Market Cafe",
      largeImage: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80",
      whySelected: "A peaceful, lush canal café hidden inside the local Klong Lat Mayom market. While tourists crowd Damnoen Saduak, local families spend their weekends eating fresh boat noodles in this leafy, slow-paced paradise.",
      estimatedCost: "฿120 (~ $3 USD)",
      bestTimeToVisit: "Saturday/Sunday Morning (10:30 AM)",
      localFavouriteBadge: "True Local Secret"
    };
  } else if (dest.includes("dubai") || dest.includes("uae") || dest.includes("emirates")) {
    return {
      placeName: "Arabian Tea House Courtyard",
      largeImage: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
      whySelected: "A stunning, white-and-turquoise traditional courtyard hidden in the historic Al Fahidi neighborhood. Locals prefer this peaceful spot over flashy luxury malls to sip authentic Karak tea under the shade of mature trees.",
      estimatedCost: "AED 35 (~ $9 USD)",
      bestTimeToVisit: "Early Morning (8:30 AM)",
      localFavouriteBadge: "Locals Only"
    };
  } else {
    return {
      placeName: "The Hidden Rooftop Botanical Cafe",
      largeImage: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
      whySelected: "Tucked inside an old historic building, this rooftop greenhouse cafe serves local roasted coffees and homemade snacks. Our AI selected this specifically to reward your travel style with a quiet retreat.",
      estimatedCost: "Moderate / Free Entry",
      bestTimeToVisit: "Late Afternoon (4:00 PM)",
      localFavouriteBadge: "Hidden Oasis"
    };
  }
};

export default function AISurpriseCard({ plan }: AISurpriseCardProps) {
  const surprise = getAISurpriseForDestination(plan);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 35 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="relative overflow-hidden rounded-[32px] border-2 border-indigo-500/35 bg-gradient-to-br from-indigo-50/95 via-purple-50/95 to-pink-50/90 dark:from-[#1d1b26]/95 dark:via-[#171424]/95 dark:to-[#1e1525]/90 p-5 shadow-xl shadow-indigo-600/5 backdrop-blur-md select-none mt-4 mb-4"
    >
      {/* Premium glowing background overlay */}
      <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 rounded-full bg-indigo-500/10 dark:bg-indigo-500/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 rounded-full bg-purple-500/10 dark:bg-purple-500/20 blur-3xl pointer-events-none" />

      {/* Decorative Shimmer Line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-indigo-400 to-transparent opacity-60 dark:opacity-40" />

      {/* Card Header with 🎁 AI Surprise & ⭐ Local Favourite Badge */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="text-lg animate-bounce">🎁</span>
          <span className="text-xs font-black uppercase tracking-widest text-indigo-600 dark:text-indigo-400 font-display">
            ✨ AI Surprise
          </span>
        </div>
        <span className="px-2.5 py-1 text-[9.5px] font-black uppercase tracking-wider text-amber-800 bg-amber-400/10 border border-amber-300/30 rounded-full dark:text-amber-300 dark:bg-amber-500/10 flex items-center gap-1 shadow-sm">
          <Star size={10} className="fill-amber-500 stroke-amber-500 shrink-0" />
          <span>{surprise.localFavouriteBadge}</span>
        </span>
      </div>

      {/* Place Name Header */}
      <div className="space-y-1 mb-4">
        <div className="flex items-start gap-1 text-slate-800 dark:text-slate-100">
          <MapPin size={15} className="text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
          <h3 className="text-lg font-black tracking-tight leading-tight font-display">
            {surprise.placeName}
          </h3>
        </div>
      </div>

      {/* Large Image Showcase with Premium Vignette */}
      {surprise.largeImage && (
        <div className="relative h-44 w-full rounded-2xl overflow-hidden mb-4 shadow-md border border-slate-200/40 dark:border-slate-800/50">
          <img
            src={surprise.largeImage}
            alt={surprise.placeName}
            className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
            referrerPolicy="no-referrer"
          />
          {/* Subtle gradient vignette to overlay the image */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent pointer-events-none" />
        </div>
      )}

      {/* ❤️ Why AI Selected This */}
      <div className="space-y-1.5 mb-4 bg-white/70 dark:bg-slate-900/45 p-3.5 rounded-2xl border border-indigo-100/40 dark:border-slate-800 shadow-inner">
        <div className="flex items-center gap-1.5 text-[9.5px] font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">
          <Heart size={10} className="fill-indigo-500 stroke-indigo-500" />
          <span>Why AI selected this place for you</span>
        </div>
        <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed font-semibold">
          {surprise.whySelected}
        </p>
      </div>

      {/* Cost & Best Time Information row */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-white/50 dark:bg-slate-900/20 border border-slate-200/30 dark:border-slate-800/80 p-2.5 rounded-xl flex items-center gap-2">
          <div className="w-7 h-7 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-lg flex items-center justify-center shrink-0">
            <Coins size={13} />
          </div>
          <div className="min-w-0">
            <span className="text-[8px] text-slate-400 font-bold block uppercase tracking-wider">Estimated Cost</span>
            <span className="text-[10.5px] font-extrabold text-slate-700 dark:text-slate-200 truncate block">
              {surprise.estimatedCost}
            </span>
          </div>
        </div>

        <div className="bg-white/50 dark:bg-slate-900/20 border border-slate-200/30 dark:border-slate-800/80 p-2.5 rounded-xl flex items-center gap-2">
          <div className="w-7 h-7 bg-purple-500/10 text-purple-600 dark:text-purple-400 rounded-lg flex items-center justify-center shrink-0">
            <Clock size={13} />
          </div>
          <div className="min-w-0">
            <span className="text-[8px] text-slate-400 font-bold block uppercase tracking-wider">Best Time to Visit</span>
            <span className="text-[10.5px] font-extrabold text-slate-700 dark:text-slate-200 truncate block">
              {surprise.bestTimeToVisit}
            </span>
          </div>
        </div>
      </div>

      {/* Premium bottom tag */}
      <div className="pt-3.5 border-t border-indigo-100/50 dark:border-slate-800/80 text-center flex items-center justify-center gap-1.5 text-[10px] font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
        <Sparkles size={11} className="text-indigo-500 shrink-0 animate-pulse" />
        <span>Recommended exclusively for your travel style.</span>
      </div>
    </motion.div>
  );
}
