import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowLeft, Calendar, Coins, CheckSquare, 
  ShieldAlert, Sparkles, MapPin, Share2, 
  Bookmark, BookmarkCheck, Phone, Check, Copy, 
  TrendingUp, Compass, Clock, Map, Thermometer, Info, RefreshCw,
  MessageCircle, Send, X, AlertCircle, HelpCircle, Shield, Plane, Hotel, Heart
} from "lucide-react";
import { TravelPlan, ChatMessage } from "../types";
import { getThemeForDestination, ThemeEffects } from "../lib/themes";
import SmartRoutePlanner from "./SmartRoutePlanner";
import StayTravelSmart from "./StayTravelSmart";
import TravelLikeALocal from "./TravelLikeALocal";
import AISurpriseCard from "./AISurpriseCard";
import AITripSummaryView from "./AITripSummaryView";
import AIExtraInsights from "./AIExtraInsights";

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

interface PlanDetailsViewProps {
  plan: TravelPlan;
  onBack: () => void;
  onSaveTrip: (plan: TravelPlan) => void;
  isAlreadySaved: boolean;
  preferredCurrency: string;
}

type TabType = "summary" | "itinerary" | "route" | "stay" | "local" | "budget" | "packing" | "tips";


// Formats chatbot answers with high-fidelity inline paragraphs, bold highlights, and lists
const FormatMessageText = ({ text }: { text: string }) => {
  const paragraphs = text.split("\n\n");
  return (
    <div className="space-y-2.5">
      {paragraphs.map((p, idx) => {
        const lines = p.split("\n");
        return (
          <div key={idx} className="space-y-1">
            {lines.map((line, lIdx) => {
              const isBullet = line.trim().startsWith("*") || line.trim().startsWith("-");
              let cleanLine = line;
              if (isBullet) {
                cleanLine = line.trim().replace(/^[\*\-]\s*/, "");
              }
              
              const parts = cleanLine.split(/\*\*([\s\S]*?)\*\*/g);
              const content = parts.map((part, i) => {
                if (i % 2 === 1) {
                  return <strong key={i} className="font-extrabold text-slate-800">{part}</strong>;
                }
                return part;
              });

              if (isBullet) {
                return (
                  <div key={lIdx} className="flex items-start gap-1.5 pl-2">
                    <span className="text-blue-500 mt-1.5 text-[8px] shrink-0">●</span>
                    <span className="text-xs leading-relaxed text-slate-600 font-medium">{content}</span>
                  </div>
                );
              }

              return (
                <p key={lIdx} className="text-xs leading-relaxed text-slate-600 font-medium">
                  {content}
                </p>
              );
            })}
          </div>
        );
      })}
    </div>
  );
};

export default function PlanDetailsView({ 
  plan, 
  onBack, 
  onSaveTrip, 
  isAlreadySaved,
  preferredCurrency
}: PlanDetailsViewProps) {
  const [activeTab, setActiveTab] = useState<TabType>("summary");
  const [selectedDay, setSelectedDay] = useState<number>(1);
  const [tickedItems, setTickedItems] = useState<Record<string, boolean>>(
    plan.tickedPackingItems || {}
  );
  const [showShareToast, setShowShareToast] = useState<boolean>(false);
  const [isCopied, setIsCopied] = useState<boolean>(false);

  // Chatbot State
  const [isChatOpen, setIsChatOpen] = useState<boolean>(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: "greeting",
      sender: "buddy",
      text: `Welcome to your premium concierge assistant! ✈️\nI am **TravelBuddy AI**, and I am perfectly pre-briefed about your upcoming itinerary to **${plan.destination}**.\n\nHow can I elevate your stay? You can type any request, or click a helper prompt below!`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [chatInput, setChatInput] = useState<string>("");
  const [isChatSending, setIsChatSending] = useState<boolean>(false);
  const [chatError, setChatError] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom of chat
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [chatMessages, isChatOpen]);

  const currentDayData = plan.itinerary.find(d => d.day === selectedDay) || plan.itinerary[0];
  const currentTheme = getThemeForDestination(plan.destination);
  const theme = {
    gradient: currentTheme.heroGradient,
    accentColor: currentTheme.accentText,
    accentText: currentTheme.accentText,
    textColor: currentTheme.accentText,
    bgGradient: currentTheme.accentBgLight,
    iconBg: `${currentTheme.accentBgLight} ${currentTheme.accentText}`,
    illustrationText: currentTheme.illustrationText,
    badgeBg: `${currentTheme.accentBgLight} border ${currentTheme.accentBorder} ${currentTheme.accentText}`,
    secondaryText: currentTheme.taglineStyle,
    primaryButton: currentTheme.primaryButton,
    illustrations: (
      <span className="flex items-center gap-1 text-[14px]">
        <span>{currentTheme.flag}</span>
        <span>{currentTheme.customIcon}</span>
      </span>
    )
  };

  // Extract currency details securely with custom fallbacks
  const getCurrencyDetails = () => {
    let code = plan.currency?.code || "USD";
    let symbol = plan.currency?.symbol || "$";
    let flag = plan.currency?.countryFlag || "🏳️";
    const tip = plan.currency?.tip || "No custom tips needed.";
    const totalUSD = plan.budget?.total || 0;

    // Detect currency based on destination if missing or generic
    const dest = plan.destination.toLowerCase();
    if (dest.includes("japan") || dest.includes("tokyo") || dest.includes("kyoto") || dest.includes("osaka")) {
      code = "JPY";
      symbol = "¥";
      flag = "🇯🇵";
    } else if (dest.includes("france") || dest.includes("paris") || dest.includes("europe") || dest.includes("italy") || dest.includes("spain") || dest.includes("germany") || dest.includes("amalfi")) {
      code = "EUR";
      symbol = "€";
      flag = "🇪🇺";
      if (dest.includes("france") || dest.includes("paris")) flag = "🇫🇷";
    } else if (dest.includes("dubai") || dest.includes("uae") || dest.includes("emirates") || dest.includes("abudhabi")) {
      code = "AED";
      symbol = "AED";
      flag = "🇦🇪";
    } else if (dest.includes("uk") || dest.includes("london") || dest.includes("united kingdom") || dest.includes("england") || dest.includes("scotland")) {
      code = "GBP";
      symbol = "£";
      flag = "🇬🇧";
    } else if (dest.includes("india") || dest.includes("goa") || dest.includes("manali") || dest.includes("delhi") || dest.includes("mumbai") || dest.includes("kerala")) {
      code = "INR";
      symbol = "₹";
      flag = "🇮🇳";
    } else if (dest.includes("switzerland") || dest.includes("swiss") || dest.includes("zurich") || dest.includes("geneva")) {
      code = "CHF";
      symbol = "CHF";
      flag = "🇨🇭";
    } else if (dest.includes("thailand") || dest.includes("bangkok") || dest.includes("phuket") || dest.includes("bali") || dest.includes("indonesia") || dest.includes("maldives")) {
      if (dest.includes("thailand") || dest.includes("bangkok") || dest.includes("phuket")) {
        code = "THB";
        symbol = "฿";
        flag = "🇹🇭";
      } else if (dest.includes("bali") || dest.includes("indonesia")) {
        code = "IDR";
        symbol = "Rp";
        flag = "🇮🇩";
      } else if (dest.includes("maldives")) {
        code = "MVR";
        symbol = "Rf";
        flag = "🇲🇻";
      }
    }

    // Determine exchange rates against USD (fallback static values)
    let usdToLocalRate = 1.0;
    if (code === "JPY") usdToLocalRate = 158.0;
    else if (code === "EUR") usdToLocalRate = 0.92;
    else if (code === "AED") usdToLocalRate = 3.67;
    else if (code === "GBP") usdToLocalRate = 0.78;
    else if (code === "INR") usdToLocalRate = 83.5;
    else if (code === "CHF") usdToLocalRate = 0.89;
    else if (code === "THB") usdToLocalRate = 36.5;
    else if (code === "IDR") usdToLocalRate = 16200.0;
    else if (code === "MVR") usdToLocalRate = 15.4;

    // If Gemini provided valid totals, calculate rates from them
    if (plan.currency?.localCurrencyTotal && totalUSD > 0) {
      usdToLocalRate = plan.currency.localCurrencyTotal / totalUSD;
    }

    // Get selected preferred currency details
    const prefCode = preferredCurrency || "INR";
    const prefMeta = PREFERRED_CURRENCY_DATA[prefCode] || PREFERRED_CURRENCY_DATA.INR;
    const usdToPreferredRate = prefMeta.rate;

    const localTotal = Math.round(totalUSD * usdToLocalRate);
    const preferredTotal = Math.round(totalUSD * usdToPreferredRate);

    // Support back-compat with inrTotal field
    const inrTotal = Math.round(totalUSD * PREFERRED_CURRENCY_DATA.INR.rate);
    const usdToInrRate = PREFERRED_CURRENCY_DATA.INR.rate;

    const rateEstimate = `1 USD ≈ ${usdToLocalRate.toFixed(1)} ${code} | 1 USD ≈ ${usdToPreferredRate.toFixed(1)} ${prefCode}`;

    return {
      code,
      symbol,
      flag,
      tip,
      usdToLocalRate,
      usdToInrRate,
      localTotal,
      inrTotal,
      rateEstimate,
      
      // Preferred fields
      prefCode,
      prefSymbol: prefMeta.symbol,
      prefFlag: prefMeta.flag,
      usdToPreferredRate,
      preferredTotal
    };
  };

  const currencyData = getCurrencyDetails();

  // Why Recommnded fallback
  const whyThisDestinationText = plan.whyThisDestination || 
    `This custom recommendation matches your curated interests in ${plan.packingChecklist?.map(c => c.category.toLowerCase()).slice(0, 2).join(" & ") || "local discovery"} across a ${plan.itinerary?.length}-day journey. We optimized this layout for your ${plan.mood || "selected"} trip style to balance immersive travel with your budget requirements.`;

  // Fallback Budget Tips
  const smartBudgetTips = plan.budgetTips || [
    {
      tipType: "Best Season to Save",
      title: "Travel in Shoulder Season",
      description: "Visiting just outside peak months offers up to 40% cheaper accommodations and flight rates with excellent weather.",
      estimatedSavings: `Save up to ₹15,000`
    },
    {
      tipType: "Transit Choice",
      title: "Leverage Local Rail Passes",
      description: "Opt for multi-day local tourist transit cards or subways rather than point-to-point taxis.",
      estimatedSavings: `Save up to ₹8,500`
    },
    {
      tipType: "Accommodations",
      title: "Boutique Guesthouses",
      description: "Book local guesthouses or serviced apartments slightly outside the direct tourist city center.",
      estimatedSavings: `Save up to ₹18,000`
    },
    {
      tipType: "Free Attractions",
      title: "Free Walking Tours & Parks",
      description: "Take advantage of national gardens, local temples, free panoramic viewpoints, and historical neighborhoods.",
      estimatedSavings: `Save up to ₹5,000`
    }
  ];

  // Helper suggestion prompt list
  const CHAT_SUGGESTIONS = [
    { text: `Is ${plan.destination} safe for solo travellers?`, label: "Is it safe? 🛡️" },
    { text: `Suggest some local hidden gem places in ${plan.destination}.`, label: "Hidden Gems 💎" },
    { text: `What local traditional food should I try?`, label: "Local Food 🍲" },
    { text: `What should I pack if it rains?`, label: "Weather Tips 🌧️" }
  ];

  // Toggle checklist checkbox
  const handleTogglePacking = (categoryIndex: number, itemIndex: number, item: string) => {
    const key = `${categoryIndex}-${itemIndex}-${item}`;
    setTickedItems(prev => {
      const updated = { ...prev, [key]: !prev[key] };
      plan.tickedPackingItems = updated;
      return updated;
    });
  };

  // Reset packing checks
  const handleResetChecklist = () => {
    setTickedItems({});
    plan.tickedPackingItems = {};
  };

  // Generate shareable markdown/text
  const getShareText = () => {
    let text = `✈️ Atlas Plan: ${plan.destination}\n"${plan.tagline}"\n\n`;
    text += `📅 Duration: ${plan.itinerary.length} Days\n`;
    text += `💰 Estimated Cost: $${plan.budget.total} USD (≈ ${currencyData.prefSymbol}${currencyData.preferredTotal.toLocaleString()} ${currencyData.prefCode})\n\n`;
    text += `🗺️ DAY-BY-DAY ITINERARY:\n`;
    plan.itinerary.forEach(day => {
      text += `\nDay ${day.day}: ${day.theme}\n`;
      day.activities.forEach(act => {
        text += `- [${act.time}] ${act.location}: ${act.description} (${act.cost})\n`;
      });
    });
    text += `\n✨ Generated by Atlas Concierge.`;
    return text;
  };

  // Copy plan details to clipboard
  const handleCopyShare = async () => {
    try {
      await navigator.clipboard.writeText(getShareText());
      setIsCopied(true);
      setShowShareToast(true);
      setTimeout(() => {
        setIsCopied(false);
        setShowShareToast(false);
      }, 3000);
    } catch (err) {
      alert("Failed to copy itinerary text");
    }
  };

  // Trigger travel chat message submit
  const handleSendChat = async (textToSend?: string) => {
    const rawMessage = textToSend || chatInput;
    if (!rawMessage.trim()) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: rawMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages(prev => [...prev, userMsg]);
    setChatInput("");
    setIsChatSending(true);
    setChatError(null);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          destination: plan.destination,
          message: rawMessage,
          history: chatMessages.filter(m => m.id !== 'greeting'), // Omit default greeting in context history
          mood: plan.mood || "Adventure"
        })
      });

      if (!response.ok) {
        throw new Error("Chat service responded with an error status.");
      }

      const data = await response.json();
      const buddyMsg: ChatMessage = {
        id: `buddy-${Date.now()}`,
        sender: "buddy",
        text: data.text || "I was unable to retrieve a response at this time. Please try again.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setChatMessages(prev => [...prev, buddyMsg]);
    } catch (error: any) {
      console.error("Chat Buddy Error:", error);
      setChatError("Failed to communicate with your Travel Buddy. Check connection.");
    } finally {
      setIsChatSending(false);
    }
  };

  return (
    <div className={`w-full h-full ${currentTheme.appBackground} flex flex-col relative font-sans overflow-hidden transition-colors duration-500`}>
      
      {/* Top sticky action header */}
      <div className={`px-4 py-3 ${currentTheme.isDark ? 'bg-[#121214]/90 border-slate-800 text-white' : 'bg-white/80 border-slate-200 text-slate-800'} backdrop-blur-md border-b flex items-center justify-between z-30 shrink-0`}>
        <button
          id="btn_back_pref"
          onClick={onBack}
          className={`p-2 ${currentTheme.isDark ? 'bg-[#1c1c22] border-slate-800 text-slate-300 hover:bg-[#25252d]' : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100 hover:border-slate-300'} rounded-xl border transition cursor-pointer shadow-sm`}
        >
          <ArrowLeft size={15} />
        </button>

        <div className="flex flex-col items-center justify-center max-w-[180px] truncate">
          <span className={`text-[11px] font-black tracking-tight ${currentTheme.isDark ? 'text-slate-100' : 'text-slate-800'} font-display leading-tight truncate`}>
            {plan.destination.split(",")[0]}
          </span>
          <div className={`inline-flex items-center gap-1.5 px-2 py-0.5 ${currentTheme.isDark ? 'bg-[#1c1c22] border-slate-800 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-600'} text-[9px] font-bold rounded-full border shadow-sm mt-0.5 shrink-0`}>
            <span>{currencyData.flag}</span>
            <span className="font-sans font-extrabold">{plan.destination.split(",")[0]}</span>
            <span className="opacity-40">•</span>
            <span className="font-mono text-[8.5px] uppercase font-black text-slate-500 dark:text-slate-400">{currencyData.code}</span>
          </div>
        </div>

        <div className="flex gap-1.5">
          {/* Share Trigger */}
          <button
            id="btn_share_plan"
            onClick={handleCopyShare}
            className={`p-2 ${currentTheme.isDark ? 'bg-[#1c1c22] border-slate-800 text-slate-400 hover:text-slate-200' : 'bg-slate-50 border-slate-200 text-slate-500 hover:text-slate-800'} rounded-xl border transition cursor-pointer shadow-sm`}
            title="Share Itinerary"
          >
            <Share2 size={14} />
          </button>

          {/* Save trigger */}
          <button
            id="btn_save_plan"
            onClick={() => onSaveTrip(plan)}
            className={`p-2 border rounded-xl transition cursor-pointer shadow-sm ${
              isAlreadySaved 
                ? (currentTheme.isDark ? "bg-green-950/45 border-green-900/50 text-green-400" : "bg-green-50 border-green-200 text-green-600")
                : `${currentTheme.primaryButton} text-white`
            }`}
            title={isAlreadySaved ? "Trip Saved Successfully" : "Save Trip"}
          >
            {isAlreadySaved ? <BookmarkCheck size={14} /> : <Bookmark size={14} />}
          </button>
        </div>
      </div>

      {/* Main content body (scrollable) */}
      <div className="flex-1 overflow-y-auto pb-24 scrollbar-none">
        
        {/* Destination Highlight Cover Hero */}
        <div className={`relative bg-gradient-to-tr ${theme.gradient} px-6 py-8 text-white overflow-hidden shadow-md rounded-[32px] m-4 border border-white/10`}>
          {/* Subtle decorative grid */}
          <div className="absolute inset-0 bg-grid-pattern opacity-10" />
          <div className="absolute top-[-20%] right-[-10%] w-60 h-60 rounded-full bg-white/10 blur-3xl z-0" />
          <div className="absolute bottom-[-10%] left-[-10%] w-44 h-44 bg-blue-400/10 blur-2xl z-0" />
          
          {/* Premium Vector Theme Illustration background */}
          <div className="absolute inset-y-0 right-0 w-1/2 opacity-25 pointer-events-none mix-blend-overlay z-0 select-none">
            {currentTheme.svgIllustration}
          </div>

          {/* Premium Animated Particle Overlay */}
          <ThemeEffects themeId={currentTheme.id} />
          
          <div className="relative z-10 space-y-2">
            <div className="flex items-center gap-1.5 text-blue-100">
              <span className="px-2 py-0.5 bg-white/20 text-[9px] font-black uppercase tracking-wider rounded border border-white/10 flex items-center gap-1">
                <Sparkles size={10} className="text-white shrink-0 animate-pulse" />
                <span>Atlas Concierge Portal</span>
              </span>
              <span className="text-[10px] font-bold opacity-85">
                • {plan.itinerary.length} Days / {plan.travelers || 2} Travelers
              </span>
            </div>
            
            <div className="flex items-end justify-between">
              <h1 className="text-3xl font-black tracking-tight leading-tight font-display pr-4">{plan.destination}</h1>
              <div className="flex items-center gap-1 px-3 py-1 bg-white/15 backdrop-blur-md border border-white/10 rounded-full shadow-inner mb-1">
                {theme.illustrations}
                <span className="text-[9px] font-bold tracking-wider uppercase text-white/90">{plan.mood || "Vacation"}</span>
              </div>
            </div>
            
            <p className="text-xs text-blue-100 font-semibold tracking-wide italic">"{plan.tagline}"</p>
          </div>
        </div>

        {/* Why Recommended This Section Card */}
        <div className="px-4 mb-1">
          <div className={`border p-4 rounded-[28px] space-y-2 shadow-sm relative overflow-hidden ${
            currentTheme.isDark 
              ? `${currentTheme.cardBg} border-slate-800/80 text-amber-50` 
              : 'bg-white border-slate-200/80 text-slate-800'
          }`}>
            <div className="absolute right-3 top-3 opacity-15">
              <Sparkles size={24} className={theme.accentColor} />
            </div>
            <div className={`flex items-center gap-1.5 font-bold text-xs uppercase tracking-wider ${theme.accentColor}`}>
              <Sparkles size={12} className="shrink-0" />
              <span className="font-extrabold">Why Recommended This</span>
            </div>
            <p className={`text-[11.5px] leading-relaxed font-semibold ${currentTheme.isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              {whyThisDestinationText}
            </p>
          </div>
        </div>

        {/* Tab Selection Row */}
        <div className={`px-2.5 py-2 sticky top-0 z-20 flex gap-1 select-none overflow-x-auto scrollbar-none backdrop-blur-md m-4 mt-2 rounded-2xl shadow-sm border ${
          currentTheme.isDark 
            ? 'bg-[#121214]/90 border-slate-800/80' 
            : 'bg-white/80 border-slate-200'
        }`}>
          {([
            { id: "summary", label: "AI Summary ✨", icon: Sparkles },
            { id: "itinerary", label: "Itinerary", icon: Calendar },
            { id: "local", label: "Local ❤️", icon: Heart },
            { id: "route", label: "Smart Route", icon: Map },
            { id: "stay", label: "Stay & Travel", icon: Hotel },
            { id: "budget", label: "Budget", icon: Coins },
            { id: "packing", label: "Packing", icon: CheckSquare },
            { id: "tips", label: "Local Info", icon: ShieldAlert },
          ] as const).map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                id={`tab_${t.id}`}
                onClick={() => setActiveTab(t.id)}
                className={`flex-1 py-2 rounded-xl text-[10px] font-bold flex flex-col items-center justify-center gap-1 transition-all border shrink-0 min-w-[70px] ${
                  active 
                    ? (currentTheme.isDark 
                        ? `bg-amber-500/10 border-amber-500/30 ${currentTheme.accentText} shadow-sm` 
                        : `${currentTheme.accentBgLight} border-blue-200 ${currentTheme.accentText} shadow-sm`)
                    : (currentTheme.isDark
                        ? "bg-transparent border-transparent text-slate-400 hover:text-slate-200"
                        : "bg-transparent border-transparent text-slate-500 hover:text-slate-800")
                }`}
              >
                <Icon size={13} className={active ? theme.accentColor : "text-slate-400"} />
                <span className={active ? `${theme.accentColor} font-black` : ""}>{t.label}</span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Tab Panels */}
        <div className="p-4 pt-0">
          
          {/* TAB 0: AI TRIP SUMMARY PANEL */}
          {activeTab === "summary" && (
            <AITripSummaryView 
              plan={plan}
              onBack={onBack}
              preferredCurrency={preferredCurrency}
              tickedItems={tickedItems}
            />
          )}

          {/* TAB 1: ITINERARY PANEL */}
          {activeTab === "itinerary" && (
            <div className="space-y-4">
              
              {/* Horizontal Day selection slider */}
              <div className="flex gap-2 overflow-x-auto pb-1.5 select-none scrollbar-none">
                {plan.itinerary.map((day) => (
                  <button
                    key={day.day}
                    id={`day_button_${day.day}`}
                    onClick={() => setSelectedDay(day.day)}
                    className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition-all border shrink-0 shadow-sm ${
                      selectedDay === day.day
                        ? "bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-600/10"
                        : "bg-white border-slate-200 text-slate-500 hover:text-slate-800 hover:border-slate-300"
                    }`}
                  >
                    Day {day.day}
                  </button>
                ))}
              </div>

              {/* Selected Day Theme Indicator */}
              <div className="p-4 bg-white border border-slate-200 rounded-3xl flex items-start gap-3 shadow-sm">
                <span className={`p-2 ${theme.iconBg} rounded-xl shrink-0`}>
                  <Compass size={14} className="animate-spin-slow" />
                </span>
                <div>
                  <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Day {selectedDay} Theme</h3>
                  <p className="text-xs text-slate-700 mt-1 font-bold">{currentDayData?.theme}</p>
                </div>
              </div>

              {/* Day's Activity Timeline Cards */}
              <div className="relative pl-3 border-l-2 border-slate-200 space-y-5 pt-1 ml-2">
                {currentDayData?.activities.map((act, index) => (
                  <div key={index} className="relative">
                    {/* Time bullet node indicator */}
                    <div className="absolute top-2 left-[-18.5px] w-3 h-3 rounded-full bg-blue-600 border-2 border-white shadow-md" />

                    <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-2.5 hover:border-slate-300 transition shadow-sm">
                      <div className="flex items-center justify-between text-[10px] text-slate-400">
                        <span className="flex items-center gap-1 font-bold text-blue-600">
                          <Clock size={11} className={theme.accentColor} />
                          <span className={theme.accentColor}>{act.time}</span>
                        </span>
                        <span className="font-bold px-2 py-0.5 bg-slate-50 border border-slate-150 rounded text-slate-600">
                          {act.cost}
                        </span>
                      </div>

                      <h4 className="text-sm font-bold text-slate-800 flex items-center gap-1 font-display">
                        <MapPin size={11} className={theme.accentColor} />
                        <span>{act.location}</span>
                      </h4>

                      <p className="text-xs text-slate-500 leading-relaxed font-medium">
                        {act.description}
                      </p>

                      <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-[10.5px] text-slate-400 font-bold">
                        <span className="flex items-center gap-1">
                          <Map size={10} className="text-slate-400" />
                          <span className="truncate max-w-[150px] font-medium">{act.transport}</span>
                        </span>
                        <span className="text-[10px] text-slate-400 font-medium">
                          Est: {act.estimatedHours} hrs
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* ✨ AI Surprise Card (After complete itinerary and before the AI Trip Summary) */}
              <AISurpriseCard plan={plan} />

              {/* 📝 AI Trip Summary Card */}
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className={`p-5 rounded-[28px] border space-y-3 shadow-sm relative overflow-hidden ${
                  currentTheme.isDark 
                    ? 'bg-[#18181b] border-slate-800 text-slate-100' 
                    : 'bg-white border-slate-200 text-slate-800'
                }`}
              >
                <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                  <span>📝</span>
                  <span>AI Trip Summary</span>
                </div>
                <p className={`text-[11.5px] leading-relaxed font-semibold ${currentTheme.isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                  {plan.summary}
                </p>
              </motion.div>

              {/* ✨ AI Traveler Insights, Personalized Recommendations, and AI Verdict Card */}
              <AIExtraInsights plan={plan} currentTheme={currentTheme} />
            </div>
          )}

          {/* TAB: TRAVEL LIKE A LOCAL ❤️ */}
          {activeTab === "local" && (
            <TravelLikeALocal 
              plan={plan}
              currentTheme={currentTheme}
              preferredCurrency={preferredCurrency}
            />
          )}

          {/* TAB: SMART ROUTE PLANNER */}
          {activeTab === "route" && (
            <SmartRoutePlanner 
              plan={plan}
              currentTheme={currentTheme}
              preferredCurrency={preferredCurrency}
            />
          )}

          {/* TAB: STAY & TRAVEL SMART */}
          {activeTab === "stay" && (
            <StayTravelSmart 
              plan={plan}
              currentTheme={currentTheme}
              preferredCurrency={preferredCurrency}
            />
          )}

          {/* TAB 2: BUDGET ESTIMATOR */}
          {activeTab === "budget" && (
            <div className="space-y-4">
              
              {/* Grand Total display Card with Local and Preferred Currencies (White Glassmorphism) */}
              <div className="bg-white/95 backdrop-blur-md border border-slate-200/80 p-6 rounded-[28px] flex flex-col items-center justify-center text-center shadow-lg relative overflow-hidden">
                <div className="absolute right-3 top-3 opacity-5">
                  <Sparkles size={40} className="text-slate-800" />
                </div>
                
                <span className="text-[10px] text-slate-500 font-extrabold uppercase tracking-widest mb-4 px-3 py-1 bg-slate-100 rounded-full border border-slate-200/50">
                  Estimated Travel Budget
                </span>
                
                {/* Converted Currencies Display */}
                <div className="space-y-4 w-full">
                  {/* Local Currency Display (Prominent) */}
                  <div className="flex flex-col items-center justify-center">
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">Local Currency</span>
                    <div className="flex items-center justify-center gap-2">
                      <span className="text-3xl" role="img" aria-label="Country Flag">{currencyData.flag}</span>
                      <span className="text-3xl font-black text-[#1E293B] font-display tracking-tight">
                        {currencyData.symbol}{currencyData.localTotal.toLocaleString()}
                      </span>
                      <span className="text-xs font-mono font-bold bg-slate-100 text-slate-600 px-2 py-0.5 rounded border border-slate-200">
                        {currencyData.code}
                      </span>
                    </div>
                  </div>

                  {/* Divider line */}
                  <div className="h-px bg-slate-100 w-2/3 mx-auto" />

                  {/* Preferred Currency Display */}
                  <div className="flex flex-col items-center justify-center">
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">Preferred Currency</span>
                    <div className="flex items-center justify-center gap-2">
                      <span className="text-2xl" role="img" aria-label="Preferred Flag">{currencyData.prefFlag}</span>
                      <span className="text-2xl font-extrabold text-[#1E293B] font-display tracking-tight">
                        ≈ {currencyData.prefSymbol}{currencyData.preferredTotal.toLocaleString()}
                      </span>
                      <span className="text-xs font-mono font-bold bg-[#1E293B] text-white px-2 py-0.5 rounded">
                        {currencyData.prefCode}
                      </span>
                    </div>
                  </div>

                  {/* USD Base Value */}
                  <div className="text-[10px] text-slate-500 font-bold bg-slate-100 px-3 py-1 rounded-full inline-block border border-slate-200/50">
                    Base: ${plan.budget.total.toLocaleString()} USD
                  </div>
                </div>

                <div className="flex flex-col items-center gap-0.5 mt-5 text-slate-400">
                  <span className="text-[9px] font-bold block uppercase tracking-wide">
                    Exchange rate: {currencyData.rateEstimate}
                  </span>
                  <span className="text-[9px] font-semibold italic mt-0.5 text-slate-400/80">
                    "Exchange rates are approximate and dynamic."
                  </span>
                </div>
              </div>

              {/* Category list Breakdown */}
              <div className="space-y-3">
                <div className="flex items-center justify-between mb-1 pt-1">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Expense Breakdown</h3>
                  <span className="text-[10px] text-slate-400 font-bold uppercase">{currencyData.code} & {currencyData.prefCode}</span>
                </div>
                
                {[
                  { key: "transport", label: "Transport & Transit", amount: plan.budget.transport.amount, details: plan.budget.transport.details, color: "bg-blue-600", percent: Math.max(10, Math.min(100, Math.round((plan.budget.transport.amount / plan.budget.total) * 100))) },
                  { key: "hotel", label: "Accommodations", amount: plan.budget.hotel.amount, details: plan.budget.hotel.details, color: "bg-indigo-500", percent: Math.max(10, Math.min(100, Math.round((plan.budget.hotel.amount / plan.budget.total) * 100))) },
                  { key: "food", label: "Food & Dining", amount: plan.budget.food.amount, details: plan.budget.food.details, color: "bg-orange-500", percent: Math.max(10, Math.min(100, Math.round((plan.budget.food.amount / plan.budget.total) * 100))) },
                  { key: "activities", label: "Sightseeing & Entry Fees", amount: plan.budget.activities.amount, details: plan.budget.activities.details, color: "bg-emerald-500", percent: Math.max(10, Math.min(100, Math.round((plan.budget.activities.amount / plan.budget.total) * 100))) },
                  { key: "misc", label: "Miscellaneous & Cash", amount: plan.budget.misc.amount, details: plan.budget.misc.details, color: "bg-purple-500", percent: Math.max(10, Math.min(100, Math.round((plan.budget.misc.amount / plan.budget.total) * 100))) },
                ].map((item) => {
                  const itemLocal = Math.round(item.amount * currencyData.usdToLocalRate);
                  const itemPreferred = Math.round(item.amount * currencyData.usdToPreferredRate);
                  return (
                    <div key={item.key} className="bg-white border border-slate-200 p-4 rounded-3xl space-y-2 hover:border-slate-300 transition shadow-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-700">{item.label}</span>
                        <div className="text-right">
                          <span className="text-xs font-extrabold text-slate-800 block">
                            {currencyData.symbol}{itemLocal.toLocaleString()} {currencyData.code}
                          </span>
                          <span className="text-[10px] font-bold text-slate-400 block mt-0.5">
                            ≈ {currencyData.prefSymbol}{itemPreferred.toLocaleString()} {currencyData.prefCode}
                          </span>
                        </div>
                      </div>
                      {/* Progress Bar */}
                      <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div className={`h-full ${item.color} rounded-full transition-all`} style={{ width: `${item.percent}%` }} />
                      </div>
                      <div className="flex items-center justify-between text-[10px] text-slate-400 pt-0.5 font-bold">
                        <span className="truncate max-w-[190px] font-medium text-slate-500">{item.details}</span>
                        <span>{item.percent}% of total (${item.amount} USD)</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* SMART BUDGET MONEY SAVING TIPS CARD */}
              <div className="space-y-3 pt-2">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Smart Money Saving Tips</h3>
                <div className="grid grid-cols-1 gap-3">
                  {smartBudgetTips.map((tip, tIdx) => (
                    <div key={tIdx} className="bg-emerald-50/40 border border-emerald-100 p-4 rounded-3xl space-y-1.5 shadow-sm">
                      <div className="flex items-center justify-between">
                        <span className="px-2.5 py-0.5 bg-emerald-100 text-emerald-800 font-extrabold text-[8.5px] uppercase tracking-wider rounded-md">
                          {tip.tipType}
                        </span>
                        <span className="text-[10px] font-black text-emerald-600 bg-white border border-emerald-200 px-2 py-0.5 rounded-full shadow-sm">
                          {tip.estimatedSavings}
                        </span>
                      </div>
                      <h4 className="text-xs font-extrabold text-slate-800">{tip.title}</h4>
                      <p className="text-[10.5px] text-slate-600 leading-relaxed font-semibold">
                        {tip.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* TAB 3: PACKING CHECKLIST */}
          {activeTab === "packing" && (
            <div className="space-y-4">
              
              {/* Stats header card */}
              <div className="p-4 bg-white border border-slate-200 rounded-3xl flex items-center justify-between shadow-sm">
                <div>
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Curated AI Packing Sheet</h3>
                  <p className="text-[11px] text-slate-500 font-medium mt-1">Weather & activities optimized packing checklist.</p>
                </div>
                
                <button
                  onClick={handleResetChecklist}
                  className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-[10px] font-bold text-slate-500 hover:text-slate-800 flex items-center gap-1 hover:border-slate-300 hover:bg-slate-100 transition cursor-pointer shrink-0 shadow-sm"
                >
                  <RefreshCw size={11} />
                  <span>Reset Sheet</span>
                </button>
              </div>

              {/* Categorized checklists */}
              <div className="space-y-4">
                {plan.packingChecklist.map((cat, catIdx) => (
                  <div key={catIdx} className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
                    <div className="px-4 py-3 bg-slate-50 border-b border-slate-150 flex items-center justify-between">
                      <span className="text-[11px] font-black text-blue-600 uppercase tracking-wider font-display">
                        {cat.category}
                      </span>
                      <span className="text-[10px] text-slate-400 font-bold uppercase">
                        {cat.items.length} items
                      </span>
                    </div>

                    <div className="divide-y divide-slate-100">
                      {cat.items.map((item, itemIdx) => {
                        const key = `${catIdx}-${itemIdx}-${item}`;
                        const isChecked = tickedItems[key] === true;
                        return (
                          <div
                            key={itemIdx}
                            onClick={() => handleTogglePacking(catIdx, itemIdx, item)}
                            className="px-4 py-3.5 hover:bg-slate-50 flex items-center gap-3 cursor-pointer select-none transition"
                          >
                            <span className={`w-5 h-5 rounded border flex items-center justify-center shrink-0 transition-colors ${
                              isChecked
                                ? "bg-blue-600 border-blue-600 text-white"
                                : "border-slate-250 hover:border-slate-400 bg-white"
                            }`}>
                              {isChecked && <Check size={12} strokeWidth={3} />}
                            </span>
                            <span className={`text-xs transition-all font-semibold ${
                              isChecked ? "text-slate-400 line-through font-medium" : "text-slate-700"
                            }`}>
                              {item}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: SAFETY, TIPS & EXTRA INFO */}
          {activeTab === "tips" && (
            <div className="space-y-4">
              
              {/* Weather Information Display Card */}
              <div className="bg-white border border-slate-200 rounded-3xl p-4 space-y-3 shadow-sm">
                <div className="flex items-center gap-1.5 border-b border-slate-100 pb-2 text-blue-600">
                  <Thermometer size={14} className="text-blue-600" />
                  <span className="text-xs font-bold uppercase tracking-wider">Weather Conditions & Air Quality</span>
                </div>
                
                {/* 3 Columns details grid */}
                <div className="grid grid-cols-3 gap-2">
                  <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-150 text-center flex flex-col justify-between">
                    <span className="text-[8.5px] font-bold uppercase text-slate-400 block leading-tight">Forecast</span>
                    <span className="text-[11px] font-extrabold text-slate-800 mt-1 block leading-tight truncate">{plan.seasonInfo.weather}</span>
                  </div>
                  <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-150 text-center flex flex-col justify-between">
                    <span className="text-[8.5px] font-bold uppercase text-slate-400 block leading-tight">Avg Temp</span>
                    <span className="text-[11px] font-extrabold text-slate-800 mt-1 block leading-tight truncate">{plan.seasonInfo.temperature}</span>
                  </div>
                  <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-150 text-center flex flex-col justify-between">
                    <span className="text-[8.5px] font-bold uppercase text-slate-400 block leading-tight">Air Quality</span>
                    <span className="text-[11px] font-extrabold text-emerald-600 mt-1 block leading-tight truncate">
                      {plan.seasonInfo.airQuality || "AQI 32 - Excellent"}
                    </span>
                  </div>
                </div>

                {/* Day-by-day Weather Forecast Row */}
                {plan.seasonInfo.weatherForecast && plan.seasonInfo.weatherForecast.length > 0 && (
                  <div className="space-y-1.5 pt-1">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">Curated Daily Forecast</span>
                    <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none snap-x">
                      {plan.seasonInfo.weatherForecast.map((forecast, fIdx) => (
                        <div key={fIdx} className="bg-slate-50 p-3 rounded-2xl border border-slate-150 min-w-24 text-center shrink-0 snap-align-start flex flex-col items-center">
                          <span className="text-[9px] font-extrabold text-slate-400 block uppercase">Day {forecast.day}</span>
                          <span className="text-[16px] my-1 block select-none">
                            {forecast.weather.toLowerCase().includes("sun") || forecast.weather.toLowerCase().includes("clear") ? "☀️" : 
                             forecast.weather.toLowerCase().includes("rain") || forecast.weather.toLowerCase().includes("shower") ? "🌧️" : 
                             forecast.weather.toLowerCase().includes("cloud") ? "☁️" : "🌤️"}
                          </span>
                          <span className="text-[10.5px] font-bold text-slate-800 block truncate max-w-full">{forecast.weather}</span>
                          <span className="text-[9.5px] text-slate-500 font-bold block mt-0.5">{forecast.temp}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <p className="text-[11px] text-slate-500 italic leading-relaxed pt-1.5 border-t border-slate-100 flex items-start gap-1.5">
                  <Info size={11} className="text-blue-600 shrink-0 mt-0.5" />
                  <span><strong>Seasonal packing tip:</strong> {plan.seasonInfo.packingTip}</span>
                </p>
              </div>

              {/* Currency Info Display Card with Indian Rupees Conversions */}
              <div className="bg-white border border-slate-200 rounded-3xl p-4 space-y-3 shadow-sm">
                <div className="flex items-center gap-1.5 border-b border-slate-100 pb-2 text-orange-600">
                  <Coins size={14} className="text-orange-600" />
                  <span className="text-xs font-bold uppercase tracking-wider">Local Currency & Rates</span>
                </div>
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-150">
                    <span className="text-[9px] font-bold uppercase text-slate-400 block leading-tight">Currency Name</span>
                    <span className="text-xs font-extrabold text-slate-800 mt-1 block">
                      {currencyData.code} ({currencyData.symbol})
                    </span>
                  </div>
                  <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-150">
                    <span className="text-[9px] font-bold uppercase text-slate-400 block leading-tight">Estimated Rate</span>
                    <span className="text-xs font-extrabold text-slate-800 mt-1 block">{currencyData.rateEstimate}</span>
                  </div>
                </div>
                <p className="text-[11px] text-slate-500 italic leading-relaxed pt-1 flex items-start gap-1.5">
                  <Info size={11} className="text-orange-500 shrink-0 mt-0.5" />
                  <span><strong>Tipping custom:</strong> {currencyData.tip}</span>
                </p>
              </div>

              {/* Safety & Local Tips Card */}
              <div className="bg-white border border-slate-200 rounded-3xl p-4 space-y-3 shadow-sm">
                <div className="flex items-center gap-1.5 border-b border-slate-100 pb-2 text-indigo-600">
                  <ShieldAlert size={14} className="text-indigo-600" />
                  <span className="text-xs font-bold uppercase tracking-wider font-display">Local Safety & Cultural Tips</span>
                </div>
                <ul className="space-y-2 pt-1">
                  {plan.safetyAndLocalTips.map((tip, idx) => (
                    <li key={idx} className="text-xs text-slate-600 leading-relaxed flex items-start gap-2 bg-slate-50 p-3 rounded-xl border border-slate-150">
                      <span className="w-4 h-4 rounded-full bg-blue-100 text-blue-600 font-extrabold text-[10px] flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                        {idx + 1}
                      </span>
                      <span className="font-semibold">{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Emergency Contacts Section */}
              <div className="bg-white border border-slate-200 rounded-3xl p-4 space-y-3 shadow-sm">
                <div className="flex items-center gap-1.5 border-b border-slate-100 pb-2 text-red-600">
                  <Phone size={14} className="text-red-600" />
                  <span className="text-xs font-bold uppercase tracking-wider">Emergency Services</span>
                </div>
                <div className="space-y-2 pt-1 text-xs">
                  <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded-xl border border-slate-150">
                    <span className="text-slate-500 font-bold">Police Emergency</span>
                    <span className="font-extrabold text-red-600 bg-red-50 border border-red-100 px-2 py-0.5 rounded text-[11px] shadow-sm">
                      {plan.emergencyContacts.police}
                    </span>
                  </div>
                  <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded-xl border border-slate-150">
                    <span className="text-slate-500 font-bold">Medical & Ambulance</span>
                    <span className="font-extrabold text-red-600 bg-red-50 border border-red-100 px-2 py-0.5 rounded text-[11px] shadow-sm">
                      {plan.emergencyContacts.medical}
                    </span>
                  </div>
                  <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded-xl border border-slate-150">
                    <span className="text-slate-500 font-bold">Tourist General Line</span>
                    <span className="font-extrabold text-slate-600 bg-slate-200/80 px-2 py-0.5 rounded text-[11px] shadow-sm">
                      {plan.emergencyContacts.general}
                    </span>
                  </div>
                </div>
                
                {/* Embassy Support Support details */}
                {plan.emergencyContacts.embassyInfo && (
                  <div className="bg-red-50/40 border border-red-100/60 p-3.5 rounded-2xl space-y-1.5 mt-2 shadow-inner">
                    <div className="flex items-center gap-1 text-red-800 font-bold text-[10.5px] uppercase tracking-wide">
                      <Shield size={12} className="text-red-600" />
                      <span>Consular & Embassy Support</span>
                    </div>
                    <p className="text-[10.5px] text-red-700 font-semibold leading-relaxed">
                      {plan.emergencyContacts.embassyInfo}
                    </p>
                  </div>
                )}

                <p className="text-[10px] text-slate-400 italic mt-1 leading-normal text-center font-semibold">
                  {plan.emergencyContacts.notes}
                </p>
              </div>

            </div>
          )}

        </div>
      </div>

      {/* Floating Sparkles AI Chat Button (FAB) */}
      <div className="absolute bottom-5 right-5 z-40">
        <motion.button
          id="btn_chat_fab"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsChatOpen(true)}
          className={`w-14 h-14 rounded-full bg-gradient-to-r ${theme.gradient} text-white flex items-center justify-center shadow-xl hover:shadow-2xl hover:shadow-blue-600/25 transition cursor-pointer relative border border-white/25`}
        >
          {/* Inner pulsating spark */}
          <span className="absolute inset-0 rounded-full border-4 border-white/20 animate-ping opacity-60" />
          <MessageCircle size={22} className="text-white animate-pulse" />
        </motion.button>
      </div>

      {/* Slide-Up Overlay AI Chatbot Sheet */}
      <AnimatePresence>
        {isChatOpen && (
          <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-sm z-50 flex flex-col justify-end">
            
            {/* Click outside backdrop */}
            <div className="absolute inset-0 -z-10" onClick={() => setIsChatOpen(false)} />
            
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="bg-white rounded-t-[32px] max-h-[85%] h-[550px] w-full flex flex-col shadow-2xl relative border-t border-slate-100 overflow-hidden"
            >
              {/* Chat Header */}
              <div className={`px-5 py-4 bg-gradient-to-r ${theme.gradient} text-white flex items-center justify-between shrink-0`}>
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-white/20 border border-white/20 flex items-center justify-center shadow-inner">
                    <Sparkles size={16} className="text-white animate-pulse" />
                  </div>
                  <div>
                    <h3 className="text-sm font-black tracking-tight leading-none font-display">TravelBuddy Concierge</h3>
                    <span className="text-[9px] text-blue-100 font-bold uppercase tracking-wider block mt-0.5">
                      Personalized AI Expert for {plan.destination}
                    </span>
                  </div>
                </div>

                <button
                  id="btn_close_chat"
                  onClick={() => setIsChatOpen(false)}
                  className="p-1.5 bg-white/10 hover:bg-white/25 rounded-full border border-white/10 transition text-white/95"
                >
                  <X size={15} />
                </button>
              </div>

              {/* Chat Messages Log */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50 scrollbar-none">
                {chatMessages.map((msg) => {
                  const isUser = msg.sender === "user";
                  return (
                    <div
                      key={msg.id}
                      className={`flex ${isUser ? "justify-end" : "justify-start"} items-start gap-2.5`}
                    >
                      {!isUser && (
                        <div className={`w-8 h-8 rounded-full ${theme.iconBg} flex items-center justify-center shrink-0 border border-slate-100 shadow-sm`}>
                          <Sparkles size={12} className="animate-pulse" />
                        </div>
                      )}
                      
                      <div className={`max-w-[78%] flex flex-col ${isUser ? "items-end" : "items-start"}`}>
                        <div className={`p-3.5 rounded-2xl text-xs font-medium shadow-sm leading-relaxed ${
                          isUser 
                            ? "bg-blue-600 text-white rounded-tr-none" 
                            : "bg-white border border-slate-150 text-slate-700 rounded-tl-none"
                        }`}>
                          {isUser ? (
                            <p className="whitespace-pre-wrap font-semibold text-[11.5px]">{msg.text}</p>
                          ) : (
                            <FormatMessageText text={msg.text} />
                          )}
                        </div>
                        <span className="text-[8px] font-bold text-slate-400 uppercase tracking-wide mt-1.5 px-1">
                          {msg.timestamp}
                        </span>
                      </div>
                    </div>
                  );
                })}

                {/* AI Loading Typing bubble indicator */}
                {isChatSending && (
                  <div className="flex justify-start items-center gap-2.5">
                    <div className={`w-8 h-8 rounded-full ${theme.iconBg} flex items-center justify-center shrink-0 border border-slate-100 shadow-sm animate-bounce`}>
                      <Sparkles size={12} />
                    </div>
                    <div className="bg-white border border-slate-150 px-4 py-3 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                      <span className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                      <span className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                    </div>
                  </div>
                )}

                {/* Network error flag */}
                {chatError && (
                  <div className="p-3 bg-red-50 border border-red-200 text-red-600 text-[11px] rounded-xl font-bold flex items-center gap-2 shadow-sm">
                    <AlertCircle size={14} className="shrink-0" />
                    <span>{chatError}</span>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Scrollable Suggestion Questions Pills */}
              <div className="px-3.5 py-2.5 bg-white border-t border-slate-100 flex gap-2 overflow-x-auto scrollbar-none shrink-0 select-none">
                {CHAT_SUGGESTIONS.map((suggestion, sIdx) => (
                  <button
                    key={sIdx}
                    onClick={() => handleSendChat(suggestion.text)}
                    disabled={isChatSending}
                    className="px-3.5 py-1.5 border border-slate-200 hover:border-blue-300 text-blue-600 hover:bg-blue-50/50 rounded-full text-[10.5px] font-extrabold transition shrink-0 bg-white shadow-sm disabled:opacity-40"
                  >
                    {suggestion.label}
                  </button>
                ))}
              </div>

              {/* Chat input box container */}
              <div className="p-4 bg-white border-t border-slate-150 flex items-center gap-2 shrink-0">
                <input
                  id="chat_input_box"
                  type="text"
                  placeholder="Ask me anything about Tokyo, meals, subways..."
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSendChat()}
                  disabled={isChatSending}
                  className="flex-1 bg-slate-50 border border-slate-200 focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none rounded-2xl px-4 py-3 text-xs text-slate-800 font-semibold transition"
                />

                <motion.button
                  id="btn_send_message"
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleSendChat()}
                  disabled={!chatInput.trim() || isChatSending}
                  className={`p-3 rounded-2xl text-white shadow transition-all shrink-0 ${
                    chatInput.trim() && !isChatSending
                      ? `bg-gradient-to-r ${theme.gradient}`
                      : "bg-slate-100 border border-slate-200 text-slate-400"
                  }`}
                >
                  <Send size={14} />
                </motion.button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Floating Sharing Dialog Notification Toast */}
      <AnimatePresence>
        {showShareToast && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            className="absolute bottom-6 left-4 right-4 bg-white border border-blue-200 rounded-2xl p-4 text-xs shadow-xl flex items-center justify-between z-50 backdrop-blur-md"
          >
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                <Check size={14} strokeWidth={3} />
              </span>
              <div>
                <span className="font-bold text-slate-800 block">Itinerary Text Copied!</span>
                <span className="text-[10px] text-slate-500">Share markdown list directly with family or partners.</span>
              </div>
            </div>
            <span className="text-[10px] bg-slate-100 px-2.5 py-1.5 border border-slate-200 rounded-xl font-bold uppercase text-blue-600">
              Ready
            </span>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
