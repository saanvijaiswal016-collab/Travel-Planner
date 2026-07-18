import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Compass, MapPin, Users, CalendarDays, 
  Sparkles, Wallet, Zap, Trees, Sun, 
  Mountain, Utensils, Landmark, ShoppingBag, ArrowRight
} from "lucide-react";
import { TravelPreferences } from "../types";
import { getThemeForDestination, ThemeEffects } from "../lib/themes";

interface PreferencesFormProps {
  username: string;
  onGenerate: (prefs: TravelPreferences) => void;
  savedTripsCount: number;
  onNavigateToSaved: () => void;
  destination: string;
  setDestination: (dest: string) => void;
  preferredCurrency: string;
  setPreferredCurrency: (currency: string) => void;
}

const QUICK_DESTINATIONS = [
  { name: "Kyoto, Japan", label: "🇯🇵 Japan" },
  { name: "Phuket, Thailand", label: "🇹🇭 Thailand" },
  { name: "Paris, France", label: "🇫🇷 Paris" },
  { name: "Zermatt, Switzerland", label: "🇨🇭 Switzerland" },
  { name: "Dubai, UAE", label: "🇦🇪 Dubai" },
  { name: "Amalfi Coast, Italy", label: "🇮🇹 Amalfi" }
];

const INTEREST_OPTIONS = [
  { id: "Adventure", label: "Adventure", icon: Zap, color: "text-amber-500 bg-amber-500/10" },
  { id: "Nature", label: "Nature", icon: Trees, color: "text-emerald-500 bg-emerald-500/10" },
  { id: "Beach", label: "Beach", icon: Sun, color: "text-cyan-500 bg-cyan-500/10" },
  { id: "Mountains", label: "Mountains", icon: Mountain, color: "text-sky-500 bg-sky-500/10" },
  { id: "Food", label: "Food", icon: Utensils, color: "text-rose-500 bg-rose-500/10" },
  { id: "Culture", label: "Culture", icon: Landmark, color: "text-indigo-500 bg-indigo-500/10" },
  { id: "Shopping", label: "Shopping", icon: ShoppingBag, color: "text-purple-500 bg-purple-500/10" },
];

export default function PreferencesForm({ 
  username, 
  onGenerate, 
  savedTripsCount,
  onNavigateToSaved,
  destination,
  setDestination,
  preferredCurrency,
  setPreferredCurrency
}: PreferencesFormProps) {
  const [days, setDays] = useState<number>(4);
  const [travelers, setTravelers] = useState<number>(2);
  const [season, setSeason] = useState<string>("Summer");
  const [budget, setBudget] = useState<'Budget' | 'Moderate' | 'Luxury'>("Moderate");
  const [selectedInterests, setSelectedInterests] = useState<string[]>(["Nature", "Food"]);
  const [mood, setMood] = useState<string>("Relaxing");

  const currentTheme = getThemeForDestination(destination);

  const MOODS = [
    { id: "Relaxing", label: "Relaxing 🏖️" },
    { id: "Adventure", label: "Adventure ⛰️" },
    { id: "Romantic", label: "Romantic 💖" },
    { id: "Family", label: "Family 👨‍👩‍" },
    { id: "Luxury", label: "Luxury ✨" },
    { id: "Budget", label: "Budget 🏷️" },
    { id: "Solo", label: "Solo 🎒" }
  ];

  const handleInterestToggle = (id: string) => {
    if (selectedInterests.includes(id)) {
      if (selectedInterests.length > 1) {
        setSelectedInterests(selectedInterests.filter(i => i !== id));
      }
    } else {
      setSelectedInterests([...selectedInterests, id]);
    }
  };

  const handleQuickSelect = (name: string) => {
    setDestination(name);
  };

  const handleIncrementDays = () => setDays(prev => Math.min(prev + 1, 14));
  const handleDecrementDays = () => setDays(prev => Math.max(prev - 1, 1));

  const handleIncrementTravelers = () => setTravelers(prev => Math.min(prev + 1, 10));
  const handleDecrementTravelers = () => setTravelers(prev => Math.max(prev - 1, 1));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!destination.trim()) return;
    onGenerate({
      destination: destination.trim(),
      days,
      travelers,
      season,
      budget,
      interests: selectedInterests,
      mood
    });
  };

  return (
    <div className={`w-full h-full ${currentTheme.appBackground} transition-all duration-700 ease-in-out flex flex-col justify-between p-5 overflow-y-auto font-sans scrollbar-none relative`}>
      {/* Background Micro effects layer */}
      <ThemeEffects themeId={currentTheme.id} />
      
      {/* App Header Bar */}
      <div className="flex items-center justify-between mb-4 mt-2 z-20">
        <div>
          <span className="text-slate-400 text-[10px] font-bold tracking-widest uppercase">Atlas Concierge Portal</span>
          <h2 className="text-xl font-black text-slate-800 flex items-center gap-1.5 font-display">
            Hey, {username}! <span className="animate-bounce">👋</span>
          </h2>
        </div>
        
        {savedTripsCount > 0 && (
          <button
            onClick={onNavigateToSaved}
            className={`flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition text-xs ${currentTheme.accentText} font-bold cursor-pointer shadow-sm`}
          >
            <span>Saved ({savedTripsCount})</span>
            <Compass size={13} className={`animate-spin-slow ${currentTheme.accentText}`} />
          </button>
        )}
      </div>

      {/* Top Selector Row: Destination and Currency */}
      <div className="flex items-center justify-between gap-3 bg-white/90 border border-slate-200/75 p-3.5 rounded-2xl mb-4 z-20 shadow-sm text-xs font-sans">
        {/* Destination Dropdown */}
        <div className="flex-1 flex items-center gap-1.5 min-w-0">
          <span className="text-sm shrink-0">📍</span>
          <span className="text-slate-500 font-bold shrink-0 text-[10.5px]">Destination:</span>
          <div className="relative flex-1 min-w-0 flex items-center">
            <select
              value={QUICK_DESTINATIONS.some(q => q.name === destination) ? destination : (destination ? "custom" : "")}
              onChange={(e) => {
                if (e.target.value && e.target.value !== "custom") {
                  setDestination(e.target.value);
                }
              }}
              className="w-full bg-transparent border-none text-slate-800 font-black outline-none cursor-pointer pr-3.5 appearance-none font-display text-[11.5px] truncate"
            >
              <option value="" disabled>Select...</option>
              {QUICK_DESTINATIONS.map(d => (
                <option key={d.name} value={d.name}>{d.name.split(",")[0]}</option>
              ))}
              {destination && !QUICK_DESTINATIONS.some(q => q.name === destination) && (
                <option value="custom">{destination.split(",")[0]}</option>
              )}
            </select>
            <span className="text-[7.5px] text-slate-400 absolute right-0.5 pointer-events-none">▼</span>
          </div>
        </div>

        {/* Currency Dropdown */}
        <div className="flex items-center gap-1.5 border-l border-slate-200 pl-3">
          <span className="text-sm shrink-0">💱</span>
          <span className="text-slate-500 font-bold shrink-0 text-[10.5px]">Currency:</span>
          <div className="relative flex items-center">
            <select
              value={preferredCurrency}
              onChange={(e) => setPreferredCurrency(e.target.value)}
              className="bg-transparent border-none text-slate-800 font-black outline-none cursor-pointer pr-3.5 appearance-none font-display text-[11.5px]"
            >
              <option value="INR">INR ₹</option>
              <option value="USD">USD $</option>
              <option value="EUR">EUR €</option>
              <option value="GBP">GBP £</option>
              <option value="JPY">JPY ¥</option>
              <option value="AED">AED</option>
              <option value="CAD">CAD</option>
              <option value="AUD">AUD</option>
            </select>
            <span className="text-[7.5px] text-slate-400 absolute right-0.5 pointer-events-none">▼</span>
          </div>
        </div>
      </div>

      {/* Dynamic Theme Banner Preview (High craft addition!) */}
      <div className="mb-4 rounded-3xl overflow-hidden shadow-sm border border-slate-200/50 h-28 relative z-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentTheme.id}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.4 }}
            className="w-full h-full relative"
          >
            {/* The SVG Artwork from Themes */}
            {currentTheme.svgIllustration}
            
            {/* Overlay Info */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-950/40 to-transparent p-3 flex items-end justify-between text-white">
              <div>
                <span className="text-[9px] uppercase tracking-wider font-extrabold text-amber-300 block">Previewing Live Theme</span>
                <span className="text-xs font-bold font-display flex items-center gap-1.5">
                  <span>{currentTheme.flag}</span>
                  <span>{currentTheme.name}</span>
                </span>
              </div>
              <span className="text-[10px] font-mono font-bold bg-white/20 px-2 py-0.5 rounded-full backdrop-blur-sm">
                {currentTheme.id.toUpperCase()}
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <form onSubmit={handleSubmit} className="flex-1 flex flex-col justify-between gap-5 z-20">
        
        {/* Core preferences segment card */}
        <div className="space-y-4">
          
          {/* Destination Selection */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-600 flex items-center gap-1">
                <MapPin size={13} className={currentTheme.accentText} />
                <span>Where to?</span>
              </label>
              {destination && (
                <button 
                  type="button" 
                  onClick={() => setDestination("")} 
                  className={`text-[10px] ${currentTheme.accentText} hover:opacity-80 font-bold transition-all`}
                >
                  Clear
                </button>
              )}
            </div>
            <div className="relative">
              <input
                type="text"
                required
                placeholder="Search country, city, or landmark..."
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className={`w-full bg-white hover:bg-white focus:bg-white border border-slate-200 ${currentTheme.accentBorderFocus} text-slate-800 text-xs rounded-2xl px-4 py-3.5 outline-none transition-all shadow-sm`}
              />
            </div>
            {/* Quick choices chips */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {QUICK_DESTINATIONS.map((dest) => (
                <button
                  key={dest.name}
                  type="button"
                  onClick={() => handleQuickSelect(dest.name)}
                  className={`text-[10px] font-bold px-2.5 py-1.5 rounded-full transition-all border ${
                    destination === dest.name
                      ? `${currentTheme.accentBgLight} ${currentTheme.accentBorder} ${currentTheme.accentText} shadow-sm font-black`
                      : "bg-white hover:bg-slate-50 border-slate-200 text-slate-500 hover:text-slate-800 shadow-sm"
                  }`}
                >
                  {dest.label}
                </button>
              ))}
            </div>
          </div>

          {/* Steppers row: Days & Travelers */}
          <div className="grid grid-cols-2 gap-3.5">
            {/* Days Stepper */}
            <div className="bg-white border border-slate-200 p-3 rounded-2xl flex flex-col justify-between shadow-sm">
              <span className="text-[10px] font-bold text-slate-400 flex items-center gap-1 uppercase tracking-wider mb-2">
                <CalendarDays size={11} className={currentTheme.accentText} />
                <span>Duration</span>
              </span>
              <div className="flex items-center justify-between mt-1">
                <button
                  type="button"
                  onClick={handleDecrementDays}
                  disabled={days <= 1}
                  className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center border border-slate-200 disabled:opacity-30 hover:bg-slate-100 transition font-bold text-slate-700"
                >
                  -
                </button>
                <div className="text-center">
                  <span className="text-base font-extrabold text-slate-800 block leading-tight">{days}</span>
                  <span className="text-[9px] text-slate-400 font-bold uppercase">Days</span>
                </div>
                <button
                  type="button"
                  onClick={handleIncrementDays}
                  disabled={days >= 14}
                  className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center border border-slate-200 disabled:opacity-30 hover:bg-slate-100 transition font-bold text-slate-700"
                >
                  +
                </button>
              </div>
            </div>

            {/* Travelers Stepper */}
            <div className="bg-white border border-slate-200 p-3 rounded-2xl flex flex-col justify-between shadow-sm">
              <span className="text-[10px] font-bold text-slate-400 flex items-center gap-1 uppercase tracking-wider mb-2">
                <Users size={11} className={currentTheme.accentText} />
                <span>Travelers</span>
              </span>
              <div className="flex items-center justify-between mt-1">
                <button
                  type="button"
                  onClick={handleDecrementTravelers}
                  disabled={travelers <= 1}
                  className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center border border-slate-200 disabled:opacity-30 hover:bg-slate-100 transition font-bold text-slate-700"
                >
                  -
                </button>
                <div className="text-center">
                  <span className="text-base font-extrabold text-slate-800 block leading-tight">{travelers}</span>
                  <span className="text-[9px] text-slate-400 font-bold uppercase">People</span>
                </div>
                <button
                  type="button"
                  onClick={handleIncrementTravelers}
                  disabled={travelers >= 10}
                  className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center border border-slate-200 disabled:opacity-30 hover:bg-slate-100 transition font-bold text-slate-700"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Season Selector */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-600 block">Season of Travel</label>
            <div className="grid grid-cols-4 gap-1.5">
              {["Spring 🌸", "Summer ☀️", "Autumn 🍁", "Winter ❄️"].map((s) => {
                const name = s.split(" ")[0];
                return (
                  <button
                    key={name}
                    type="button"
                    onClick={() => setSeason(name)}
                    className={`py-3 text-center rounded-xl transition-all border text-[11px] font-bold flex flex-col items-center justify-center shadow-sm ${
                      season === name
                        ? `${currentTheme.accentBgLight} ${currentTheme.accentBorder} ${currentTheme.accentText} shadow font-extrabold`
                        : "bg-white hover:bg-slate-50 border-slate-200 text-slate-500"
                    }`}
                  >
                    <span>{s.split(" ")[1]}</span>
                    <span className="mt-0.5 text-[10px] font-semibold">{name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Budget Range Segment Slider */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-600 flex items-center gap-1">
              <Wallet size={13} className={currentTheme.accentText} />
              <span>Budget Plan</span>
            </label>
            <div className="flex bg-white border border-slate-200 p-1 rounded-2xl shadow-sm">
              {(["Budget", "Moderate", "Luxury"] as const).map((b) => {
                const descriptor = b === "Budget" ? "Economy 💵" : b === "Moderate" ? "Standard 💳" : "Premium 💎";
                const isSelected = budget === b;
                return (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setBudget(b)}
                    className={`flex-1 py-3 text-center rounded-xl transition-all font-bold text-[11px] ${
                      isSelected
                        ? `${currentTheme.accentBg} text-white shadow-md`
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    {descriptor}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Trip Mood Selection */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-600 flex items-center gap-1">
              <Compass size={13} className={currentTheme.accentText} />
              <span>Trip Style & Mood</span>
            </label>
            <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none snap-x">
              {MOODS.map((m) => {
                const isSelected = mood === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMood(m.id)}
                    className={`px-4 py-2.5 rounded-2xl transition-all border text-[11px] font-bold shrink-0 snap-align-start shadow-sm flex items-center gap-1.5 ${
                      isSelected
                        ? `${currentTheme.accentBg} text-white border-transparent shadow-md`
                        : "bg-white hover:bg-slate-50 border-slate-200 text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    <span>{m.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interests Category Bento Grid */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-600 block">Your Interests (Multi-select)</label>
            <div className="grid grid-cols-3 gap-1.5">
              {INTEREST_OPTIONS.map((interest) => {
                const isSelected = selectedInterests.includes(interest.id);
                const Icon = interest.icon;
                return (
                  <button
                    key={interest.id}
                    type="button"
                    onClick={() => handleInterestToggle(interest.id)}
                    className={`p-2.5 rounded-xl border text-left transition-all flex flex-col justify-between h-18 shadow-sm ${
                      isSelected
                        ? `${currentTheme.accentBgLight} ${currentTheme.accentBorder} ${currentTheme.accentText} shadow font-extrabold`
                        : "bg-white hover:bg-slate-50 border-slate-200 text-slate-500"
                    }`}
                  >
                    <span className={`p-1.5 rounded-lg w-fit ${interest.color}`}>
                      <Icon size={12} />
                    </span>
                    <span className="text-[10px] font-bold mt-1.5 truncate block">{interest.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

        </div>

        {/* Generate Plan Button */}
        <div>
          <motion.button
            whileTap={{ scale: 0.98 }}
            type="submit"
            className={`w-full bg-gradient-to-r ${currentTheme.id === 'default' ? 'from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 shadow-blue-600/15' : 'from-slate-800 to-slate-950 hover:from-slate-900 hover:to-black shadow-slate-900/15'} ${currentTheme.primaryButton} text-white font-extrabold py-4 px-6 rounded-2xl shadow-lg flex items-center justify-center gap-2 transition-all cursor-pointer`}
          >
            <span>Draft AI Travel Plan</span>
            <ArrowRight size={15} />
          </motion.button>
        </div>
      </form>
    </div>
  );
}
