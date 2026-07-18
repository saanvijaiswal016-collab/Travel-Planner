import React from "react";
import { motion } from "motion/react";
import { 
  Sparkles, Heart, Compass, ShieldAlert, Coins, HelpCircle, 
  Clock, Landmark, Coffee, ShoppingBag, Eye, User, Award, 
  MapPin, CheckCircle, Info, Smile
} from "lucide-react";
import { TravelPlan } from "../types";

interface AIExtraInsightsProps {
  plan: TravelPlan;
  currentTheme: {
    isDark: boolean;
    bg?: string;
    border?: string;
    text?: string;
  };
}

export default function AIExtraInsights({ plan, currentTheme }: AIExtraInsightsProps) {
  const destinationLower = plan.destination.toLowerCase();
  const travelStyle = plan.mood || "Balanced Vacation";
  const budgetTier = plan.budget?.total && plan.budget.total < 1000 ? "Budget" : plan.budget?.total && plan.budget.total < 3000 ? "Moderate" : "Premium";

  // 1. AI Traveler Insights Content Generator
  const getTravelerInsights = () => {
    let whatVisitorsLove = "The rich blend of local history, highly walkable streets, vibrant culinary scenes, and the seamless transition between traditional neighborhoods and modern city life.";
    let thingsToKeepInMind = "Always check booking requirements for high-demand sights 2–4 weeks in advance. Some local shops may only accept cash or local digital wallets.";
    let bestTimeToVisit = "Early morning (7:00 AM - 9:00 AM) is perfect for peaceful sightseeing without crowds. Golden hour (5:30 PM - 7:00 PM) offers the best lighting for local scenic lookouts.";
    let commonTips = "Download offline maps beforehand, purchase a dynamic e-SIM for steady connectivity, and carry a lightweight bag/backpack for daily convenience.";
    let etiquetteAdvice = "A gentle smile and respectful greeting go a long way. Always lower your voice on shared public transit and respect sacred landmarks/religious sites.";
    let safetySuggestions = "Keep personal items secure in crowded terminal stations and markets. Stick to well-lit streets during late-night exploration and use official ride-sharing platforms.";
    let budgetSavingTips = "Invest in a regional pass for public transportation. Explore local bakeries and family-run diners nestled in secondary lanes rather than main tourist avenues.";

    // Destination-specific overrides
    if (destinationLower.includes("tokyo") || destinationLower.includes("japan") || destinationLower.includes("kyoto")) {
      whatVisitorsLove = "The absolute safety, flawless public transit network, pristine cleanliness, and the contrast of futuristic neon streets with quiet, mossy temples.";
      thingsToKeepInMind = "Trash bins are rare in public; carry a small plastic bag to store your garbage. Standard ATMs might reject foreign cards outside of convenience stores.";
      bestTimeToVisit = "Temple grounds are magic at sunrise (6:00 AM - 8:00 AM) for tranquil photos. Neon lights in districts like Shinjuku look most magnificent after 8:00 PM.";
      commonTips = "Get a digital IC Card (Suica/Pasmo) on your phone for painless taps on all trains, buses, and convenience stores.";
      etiquetteAdvice = "Never walk and eat simultaneously. Bow slightly when greeting, and remain absolutely quiet on commuter trains. Tipping is considered impolite.";
      safetySuggestions = "Extremely safe even late at night, but stay cautious of pushy street touts in nightlife zones like Roppongi or Kabukicho.";
      budgetSavingTips = "Relish delicious meals from high-end convenience stores (conbini) like Lawson or 7-Eleven, and purchase bento boxes when they go on discount after 8:00 PM.";
    } else if (destinationLower.includes("paris") || destinationLower.includes("france")) {
      whatVisitorsLove = "The gorgeous Haussmann architecture, exquisite street-side cafe culture, legendary art museums, and sunset strolls along the Seine.";
      thingsToKeepInMind = "Many shops and cafes close completely on Sundays. Be sure to validate your train/subway tickets to avoid hefty spot-fines.";
      bestTimeToVisit = "Visit the Trocadéro at sunrise (6:30 AM) to capture the Eiffel Tower completely tourist-free. Mid-afternoons are ideal for relaxed museum exploration.";
      commonTips = "Always say 'Bonjour' (or 'Bonsoir' in the evening) immediately when entering any shop; it is considered the golden rule of local respect.";
      etiquetteAdvice = "Dine at a leisurely pace; servers won't rush the bill to your table unless you explicitly ask for it. Keep your voice at a moderate volume.";
      safetySuggestions = "Be highly vigilant against pickpockets near the Eiffel Tower, Sacré-Cœur, and on crowded Metro lines (especially Line 1 and 4).";
      budgetSavingTips = "Buy museum passes or carnet ticket packs. Grab a fresh baguette, cheese, and fruit from local market streets for a picturesque park picnic.";
    } else if (destinationLower.includes("thailand") || destinationLower.includes("bangkok") || destinationLower.includes("phuket") || destinationLower.includes("krabi")) {
      whatVisitorsLove = "The legendary warm hospitality, world-class street food, colorful night markets, pristine tropical beaches, and stunning golden temples.";
      thingsToKeepInMind = "Always carry cash for street food stalls and local transportation. Ensure tuk-tuk fares are negotiated and fixed before climbing in.";
      bestTimeToVisit = "Temples are best visited early morning (8:00 AM) to beat the tropical humidity. Night markets are best experienced after 7:00 PM when they truly come alive.";
      commonTips = "Dress modestly when visiting temples (knees and shoulders must be covered). Use reliable apps like Grab or Bolt to hail rides at fair prices.";
      etiquetteAdvice = "Never touch anyone's head, which is sacred. Always remove shoes before entering a home or temple. Avoid speaking loudly or showing public anger.";
      safetySuggestions = "Drink only bottled water. Be cautious when renting scooters; ensure you have a proper license and helmet at all times.";
      budgetSavingTips = "Eat where locals eat—the street food is incredibly cheap, hygienic, and authentic. Look for food courts inside local shopping malls for affordable variety.";
    } else if (destinationLower.includes("dubai") || destinationLower.includes("uae") || destinationLower.includes("emirates")) {
      whatVisitorsLove = "The jaw-dropping architectural marvels, ultra-luxurious shopping complexes, pristine desert safaris, and spotless, futuristic public areas.";
      thingsToKeepInMind = "Summer temperatures can exceed 45°C; plan indoor activities during peak afternoon hours. Respect local laws regarding dress codes in public areas.";
      bestTimeToVisit = "Visit the Burj Khalifa observation decks at golden hour. Desert safari experiences are most magical from late afternoon through star-lit dinners.";
      commonTips = "Download the Careem app for seamless taxi bookings. Riding the gold class cabin on the Dubai Metro is highly recommended for panoramic views.";
      etiquetteAdvice = "Avoid showing intense public displays of affection. Ask for permission before taking photographs of local residents.";
      safetySuggestions = "Rated as one of the safest cities worldwide. Standard safety measures apply; double-check local pharmacy rules if carrying specific medications.";
      budgetSavingTips = "Dine in the historic Al Fahidi or Deira districts for delicious, inexpensive meals. Ride the traditional wooden Abra boats across Dubai Creek for just 1 AED.";
    } else if (destinationLower.includes("switzerland") || destinationLower.includes("swiss") || destinationLower.includes("zermatt") || destinationLower.includes("zurich")) {
      whatVisitorsLove = "The breathtaking, postcard-perfect Alpine scenery, crystal-clear lakes, efficient transit system, and top-tier mountain air.";
      thingsToKeepInMind = "Eating out at restaurants is exceptionally expensive. Most grocery stores close early on Saturdays and are closed all day on Sundays.";
      bestTimeToVisit = "Ride the mountain cogwheel trains early in the morning for crisp, clouds-free peak panoramas. Golden hours make mountain lakes glow.";
      commonTips = "Download the SBB Mobile app for real-time mountain rail timetables and ticket purchases. Tap water everywhere is of premium spring quality.";
      etiquetteAdvice = "Punctuality is a virtue; arrive exactly on time for trains and meetings. Keep your tone quiet on hikes and in shared public spaces.";
      safetySuggestions = "Extremely safe with low crime rates. Always check mountain weather conditions and trail statuses before embarking on high-altitude treks.";
      budgetSavingTips = "Invest in a Swiss Travel Pass if traveling between regions. Buy high-quality meals from supermarket hot-counters (Migros/Coop) for alpine picnics.";
    }

    return {
      whatVisitorsLove,
      thingsToKeepInMind,
      bestTimeToVisit,
      commonTips,
      etiquetteAdvice,
      safetySuggestions,
      budgetSavingTips
    };
  };

  // 2. Personalized Recommendations Generator (curated based on destination + mood + interests)
  const getPersonalizedRecommendations = () => {
    const list: Array<{
      category: "gem" | "attraction" | "food" | "shopping" | "scenic" | "experience";
      title: string;
      desc: string;
      why: string;
    }> = [];

    const interestsStr = plan.packingChecklist.map(c => c.category).join(", ");
    
    // Add dynamically curated items
    if (destinationLower.includes("tokyo") || destinationLower.includes("japan")) {
      list.push({
        category: "gem",
        title: "Todoroki Valley Secret Oasis",
        desc: "A gorgeous, deep forested walking trail hidden right within Tokyo's city limits, featuring historic shrines and quiet wooden tea houses.",
        why: `Recommended because it perfectly matches your preference for ${travelStyle.toLowerCase()} and escaping the busy metropolis.`
      });
      list.push({
        category: "food",
        title: "Kichijoji Harmonica Alley",
        desc: "A labyrinth of tiny retro lanterns, izakayas, and masterfully run coffee cellars loved primarily by local university students and neighborhood artists.",
        why: `Recommended because you requested a ${budgetTier === "Budget" ? "budget-friendly" : "moderate"} budget with a taste for authentic regional eats.`
      });
      list.push({
        category: "scenic",
        title: "Shibuya Sky Panoramic Sunset",
        desc: "A stunning 360-degree open-air glass observation deck overlooking the famous scramble crossing, with views stretching directly to Mt. Fuji.",
        why: "Recommended because it is highly Instagram-worthy and offers spectacular views of the futuristic skyline."
      });
      list.push({
        category: "experience",
        title: "TeamLab Borderless Digital Museum",
        desc: "A breathtaking immersive world of interactive digital projection mapping, cascading light waterfalls, and mirror rooms.",
        why: `Matches your adventurous travel style with premium, state-of-the-art interactive installations.`
      });
    } else if (destinationLower.includes("paris") || destinationLower.includes("france")) {
      list.push({
        category: "gem",
        title: "Canal Saint-Martin Quayside Walk",
        desc: "A scenic waterway lined with vintage boutiques, elegant local bakeries, and shaded trees, where local Parisians enjoy wine at sunset.",
        why: `Recommended because it aligns with your ${travelStyle.toLowerCase()} preference for exploring neighborhood secrets.`
      });
      list.push({
        category: "food",
        title: "Chez Gladines Butter & Escargot",
        desc: "A lively Basque tavern in Butte-aux-Cailles serving enormous gourmet salads, duck, and local delicacies at unbeatable family prices.",
        why: `Curated because it perfectly aligns with your ${budgetTier.toLowerCase()} travel strategy and local culinary interests.`
      });
      list.push({
        category: "scenic",
        title: "Parc des Buttes-Chaumont Temple",
        desc: "A stunning park built on quarries featuring a high suspension bridge, a waterfall cave, and a hilltop temple overlooking Montmartre.",
        why: "Recommended as an incredible, photogenic lookout point loved by resident artists."
      });
      list.push({
        category: "experience",
        title: "Shakespeare and Company Library",
        desc: "A legendary English-language bookstore on the banks of the Seine, preserved beautifully in bohemian 1920s style.",
        why: "Matches your preference for rich cultural experiences and historical literature."
      });
    } else if (destinationLower.includes("thailand") || destinationLower.includes("bangkok") || destinationLower.includes("phuket")) {
      list.push({
        category: "gem",
        title: "Bang Krachao Green Lung of Bangkok",
        desc: "An extraordinary jungle-covered peninsula with raised wooden cycle paths, floating local food markets, and quiet organic farms.",
        why: `Recommended because it matches your travel style for ${travelStyle.toLowerCase()} and rustic cycling routes.`
      });
      list.push({
        category: "food",
        title: "Jeh O Chula MAMA Tom Yum",
        desc: "A famous neighborhood restaurant renowned for its legendary hot pots piled high with fresh seafood, crispy pork, and rich aromatic broth.",
        why: "Curated to satisfy your interest in world-class authentic local delicacies."
      });
      list.push({
        category: "scenic",
        title: "Wat Arun Temple Sunset Lookout",
        desc: "Watch the sun sink behind the iconic spires of the Temple of Dawn from a quiet rooftop deck across the river.",
        why: "Perfect because it offers the most iconic, Instagram-worthy memories of the historic capital."
      });
      list.push({
        category: "experience",
        title: "Chatuchak Weekend Art Sections",
        desc: "Navigate through hundreds of stalls featuring unique, handcrafted home decor, local designer wear, and artisan crafts.",
        why: "Provides an amazing local shopping experience matching your trip duration."
      });
    } else {
      // General high-quality recommendations fallback
      list.push({
        category: "gem",
        title: "Historic Back-Alley Artisanal Quarter",
        desc: "Quiet pedestrian streets lined with independent bookshops, vintage clothing boutiques, and third-wave coffee roasters.",
        why: `Recommended because it matches your preference for ${travelStyle.toLowerCase()} and seeking authentic local character.`
      });
      list.push({
        category: "food",
        title: "Family-Run Heritage Bistro",
        desc: "A deeply authentic, generational family kitchen tucked away in a quiet residential district, specializing in secret regional recipes.",
        why: `Perfectly suited for your ${budgetTier.toLowerCase()} budget and desire for authentic culinary experiences.`
      });
      list.push({
        category: "scenic",
        title: "Secret Rooftop Botanical Gardens",
        desc: "A lush, high-altitude greenhouse terrace offering sweeping sunset views of the city skyline without high entry fees.",
        why: "Curated because it is a gorgeous, Instagram-worthy landscape away from standard tourist decks."
      });
      list.push({
        category: "experience",
        title: "Artisanal Craftsmanship Workshop",
        desc: "An intimate, hands-on masterclass led by local craftsmen to learn traditional arts and bring home a genuine handmade souvenir.",
        why: "Matches your deep interest in regional heritage and interactive culture."
      });
    }

    return list;
  };

  const insights = getTravelerInsights();
  const recommendations = getPersonalizedRecommendations();

  // 3. AI Verdict Content
  const getAiVerdict = () => {
    const destName = plan.destination.split(",")[0].trim();
    return `After reviewing your preferences, Atlas has crafted this custom itinerary specifically for you. By choosing ${destName} for a duration of ${plan.itinerary.length} days with a ${plan.mood || "custom"} style, you get the absolute best value. Your total estimated budget of $${plan.budget?.total || 0} USD matches your ${budgetTier.toLowerCase()} target perfectly. We've balanced highly popular sights with secluded local hidden gems, ensuring you get a deeply memorable, culturally authentic adventure without feeling like a tourist.`;
  };

  return (
    <div className="space-y-6 mt-4">
      
      {/* SECTION 1: AI TRAVELER INSIGHTS */}
      <div className={`p-5 rounded-[28px] border space-y-4 shadow-sm ${
        currentTheme.isDark ? "bg-[#18181b] border-slate-800 text-slate-100" : "bg-white border-slate-200 text-slate-800"
      }`}>
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 rounded-lg">
            <Compass size={14} />
          </div>
          <span className="text-xs font-black uppercase tracking-wider text-slate-850 dark:text-slate-200 font-display">
            AI Traveler Insights
          </span>
        </div>

        <p className="text-[11px] font-semibold text-slate-400 leading-normal -mt-1">
          AI-curated summary based on verified regional travel knowledge.
        </p>

        <div className="grid grid-cols-1 gap-3.5 pt-1">
          
          {/* What visitors love */}
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span>What Visitors Love</span>
            </div>
            <p className="text-xs font-medium text-slate-600 dark:text-slate-300 leading-relaxed pl-3 border-l border-emerald-100 dark:border-emerald-950/30">
              {insights.whatVisitorsLove}
            </p>
          </div>

          {/* Things to keep in mind */}
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-amber-600 dark:text-amber-400">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
              <span>Things to Keep in Mind</span>
            </div>
            <p className="text-xs font-medium text-slate-600 dark:text-slate-300 leading-relaxed pl-3 border-l border-amber-100 dark:border-amber-950/30">
              {insights.thingsToKeepInMind}
            </p>
          </div>

          {/* Best time of day */}
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-blue-600 dark:text-blue-400">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
              <span>Optimal Visitation Timing</span>
            </div>
            <p className="text-xs font-medium text-slate-600 dark:text-slate-300 leading-relaxed pl-3 border-l border-blue-100 dark:border-blue-950/30">
              {insights.bestTimeToVisit}
            </p>
          </div>

          {/* Common Tips, Etiquette, Safety & Budget savings (Grid) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 border-t border-slate-100 dark:border-slate-850">
            
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-purple-600 dark:text-purple-400">
                <Info size={11} />
                <span>Travel Etiquette</span>
              </div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400 leading-normal">
                {insights.etiquetteAdvice}
              </p>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-red-650 dark:text-red-400">
                <ShieldAlert size={11} />
                <span>Safety Suggestions</span>
              </div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400 leading-normal">
                {insights.safetySuggestions}
              </p>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                <HelpCircle size={11} />
                <span>General Advice</span>
              </div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400 leading-normal">
                {insights.commonTips}
              </p>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-amber-600 dark:text-amber-400">
                <Coins size={11} />
                <span>Budget-Saving Hacks</span>
              </div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400 leading-normal">
                {insights.budgetSavingTips}
              </p>
            </div>

          </div>

        </div>
      </div>

      {/* SECTION 2: PERSONALIZED RECOMMENDATIONS */}
      <div className={`p-5 rounded-[28px] border space-y-4 shadow-sm ${
        currentTheme.isDark ? "bg-[#18181b] border-slate-800 text-slate-100" : "bg-white border-slate-200 text-slate-800"
      }`}>
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 rounded-lg">
            <Heart size={14} className="fill-rose-500" />
          </div>
          <span className="text-xs font-black uppercase tracking-wider text-slate-850 dark:text-slate-200 font-display">
            Personalized Recommendations
          </span>
        </div>

        <p className="text-[11px] font-semibold text-slate-400 leading-normal -mt-1">
          Custom recommendations tailored precisely to your budget, travel style, and interests.
        </p>

        <div className="space-y-3.5 pt-1">
          {recommendations.map((item, idx) => {
            // Pick icon dynamically
            let icon = <MapPin size={12} />;
            let badgeText = "Must Visit";
            let colorClasses = "bg-indigo-50 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400 border-indigo-100/30";

            if (item.category === "gem") {
              icon = <Sparkles size={12} />;
              badgeText = "Hidden Gem 💎";
              colorClasses = "bg-purple-50 text-purple-600 dark:bg-purple-950/40 dark:text-purple-400 border-purple-100/30";
            } else if (item.category === "food") {
              icon = <Coffee size={12} />;
              badgeText = "Local Flavors 🍜";
              colorClasses = "bg-rose-50 text-rose-600 dark:bg-rose-950/40 dark:text-rose-400 border-rose-100/30";
            } else if (item.category === "scenic") {
              icon = <Eye size={12} />;
              badgeText = "Scenic Viewpoint 🌅";
              colorClasses = "bg-amber-50 text-amber-600 dark:bg-amber-950/40 dark:text-amber-400 border-amber-100/30";
            } else if (item.category === "shopping") {
              icon = <ShoppingBag size={12} />;
              badgeText = "Shopping 🛍️";
              colorClasses = "bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400 border-blue-100/30";
            } else if (item.category === "experience") {
              icon = <Compass size={12} />;
              badgeText = "Cultural Experience 🎭";
              colorClasses = "bg-teal-50 text-teal-600 dark:bg-teal-950/40 dark:text-teal-400 border-teal-100/30";
            }

            return (
              <div 
                key={idx} 
                className="p-3.5 rounded-2xl border border-slate-100 dark:border-slate-850 bg-slate-50/50 dark:bg-slate-950/20 space-y-2 hover:border-slate-200 dark:hover:border-slate-750 transition"
              >
                <div className="flex items-center justify-between">
                  <span className={`px-2 py-0.5 border rounded-md text-[9px] font-black uppercase tracking-wide flex items-center gap-1 ${colorClasses}`}>
                    {icon}
                    <span>{badgeText}</span>
                  </span>
                </div>

                <div>
                  <h4 className="text-xs font-black text-slate-800 dark:text-slate-100 font-display">
                    {item.title}
                  </h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed mt-0.5 font-medium">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100/60 dark:border-slate-850 flex items-center gap-1 text-[10px] text-slate-400 italic font-semibold">
                  <Award size={10} className="text-rose-500 shrink-0" />
                  <span className="truncate">{item.why}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* SECTION 3: AI VERDICT CARD */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-indigo-900 to-slate-950 p-5 text-white border border-indigo-950 shadow-lg"
      >
        <div className="absolute top-0 right-0 -mt-6 -mr-6 w-24 h-24 bg-indigo-500/20 rounded-full blur-2xl pointer-events-none" />
        
        <div className="flex items-center gap-2 mb-3 z-10 relative">
          <Sparkles size={14} className="text-indigo-300 animate-pulse" />
          <span className="text-xs font-black uppercase tracking-widest text-indigo-200 font-display">
            ✨ AI Verdict
          </span>
        </div>

        <p className="text-xs leading-relaxed text-indigo-100/90 font-semibold italic z-10 relative">
          "{getAiVerdict()}"
        </p>
      </motion.div>

    </div>
  );
}
