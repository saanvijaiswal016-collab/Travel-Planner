import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  MapPin, Clock, Compass, Navigation, ArrowUp, ArrowDown, 
  Sparkles, RefreshCw, Plus, Trash2, ShieldAlert, Check, HelpCircle, 
  Map, Info, Footprints, Car, Train, Bike, Coins
} from "lucide-react";
import { TravelPlan, Activity } from "../types";

// Static helper data for preferred currencies (copied from PlanDetailsView)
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

interface SmartRoutePlannerProps {
  plan: TravelPlan;
  currentTheme: any;
  preferredCurrency: string;
}

interface MapCoordinate {
  id: string;
  name: string;
  x: number;
  y: number;
}

interface CustomStop {
  id: string;
  location: string;
  description: string;
  time: string;
  cost: string;
  transport: string;
  estimatedHours: number;
  isCustom?: boolean;
}

export default function SmartRoutePlanner({ plan, currentTheme, preferredCurrency }: SmartRoutePlannerProps) {
  // Setup tabs and state
  const [selectedDay, setSelectedDay] = useState<number>(1);
  const [transportMode, setTransportMode] = useState<"walk" | "transit" | "driving" | "scooter">("transit");
  const [isOptimizing, setIsOptimizing] = useState<boolean>(false);
  const [showSavedNotification, setShowSavedNotification] = useState<boolean>(false);
  const [activeHoverStop, setActiveHoverStop] = useState<string | null>(null);

  // Custom stop input state
  const [customStopName, setCustomStopName] = useState<string>("");
  
  // Track custom route order for each day
  // To keep changes reactive and persistent during the session, we map day -> stops array
  const [routesByDay, setRoutesByDay] = useState<Record<number, CustomStop[]>>({});

  // Initialize route for a day if not already done
  useEffect(() => {
    if (!routesByDay[selectedDay]) {
      const dayData = plan.itinerary.find(d => d.day === selectedDay) || plan.itinerary[0];
      if (dayData) {
        const initialStops: CustomStop[] = dayData.activities.map((act, index) => ({
          id: `act-${index}-${act.location}`,
          location: act.location,
          description: act.description,
          time: act.time,
          cost: act.cost,
          transport: act.transport,
          estimatedHours: act.estimatedHours
        }));
        setRoutesByDay(prev => ({
          ...prev,
          [selectedDay]: initialStops
        }));
      }
    }
  }, [selectedDay, plan, routesByDay]);

  const currentStops = routesByDay[selectedDay] || [];

  // Generate stable coordinates for an attraction on the map canvas
  const getStableCoordinates = (name: string, index: number, totalStops: number): MapCoordinate => {
    // Basic hash to generate coordinates on a 260x180 box
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    
    // Deterministic spread to avoid overlapping
    const x = 35 + Math.abs((hash + index * 45) % 190);
    const y = 30 + Math.abs(((hash >> 3) + index * 35) % 115);
    return { id: name, name, x, y };
  };

  const mapCoordinates = currentStops.map((stop, index) => 
    getStableCoordinates(stop.location, index, currentStops.length)
  );

  // Helper to reorder stops
  const moveStop = (index: number, direction: "up" | "down") => {
    if (direction === "up" && index === 0) return;
    if (direction === "down" && index === currentStops.length - 1) return;

    const targetIndex = direction === "up" ? index - 1 : index + 1;
    const updated = [...currentStops];
    const temp = updated[index];
    updated[index] = updated[targetIndex];
    updated[targetIndex] = temp;

    setRoutesByDay(prev => ({
      ...prev,
      [selectedDay]: updated
    }));
  };

  // Add a custom stop to the itinerary
  const handleAddCustomStop = () => {
    if (!customStopName.trim()) return;

    const newStop: CustomStop = {
      id: `custom-${Date.now()}`,
      location: customStopName,
      description: "Custom added checkpoint on your route",
      time: currentStops.length > 0 ? getNextTimeSlot(currentStops[currentStops.length - 1].time) : "10:00 AM",
      cost: "$5",
      transport: "Taxi",
      estimatedHours: 1.5,
      isCustom: true
    };

    setRoutesByDay(prev => ({
      ...prev,
      [selectedDay]: [...(prev[selectedDay] || []), newStop]
    }));
    setCustomStopName("");
  };

  const getNextTimeSlot = (lastTime: string): string => {
    // Parse time like "9:00 AM" or "01:00 PM" and increment roughly
    if (!lastTime) return "12:00 PM";
    const parts = lastTime.split(":");
    if (parts.length < 2) return "02:00 PM";
    
    const hourStr = parts[0].replace(/[^0-9]/g, "");
    const minutesStr = parts[1].replace(/[^0-9]/g, "");
    let hour = parseInt(hourStr, 10);
    const isPm = lastTime.toLowerCase().includes("pm");
    
    hour = hour + 2; // add 2 hours
    if (hour > 12) hour = hour - 12;
    
    return `${hour.toString().padStart(2, "0")}:${minutesStr} ${isPm ? "PM" : "AM"}`;
  };

  // Delete a stop
  const deleteStop = (id: string) => {
    setRoutesByDay(prev => ({
      ...prev,
      [selectedDay]: (prev[selectedDay] || []).filter(stop => stop.id !== id)
    }));
  };

  // Run a visual simulated/heuristic optimization algorithm to minimize total distances
  const runSmartOptimization = () => {
    if (currentStops.length < 3) return;
    setIsOptimizing(true);
    
    setTimeout(() => {
      // Find the nearest neighbor optimal sequencing
      // Start with first stop
      const stopsCopy = [...currentStops];
      const optimized: CustomStop[] = [stopsCopy[0]];
      let remaining = stopsCopy.slice(1);
      
      let currentIdx = 0;
      while (remaining.length > 0) {
        // Find nearest stop by geographic/hash distance
        const currentCoord = getStableCoordinates(optimized[optimized.length - 1].location, currentIdx, currentStops.length);
        let nearestIndex = 0;
        let minDistance = Infinity;
        
        for (let i = 0; i < remaining.length; i++) {
          const rCoord = getStableCoordinates(remaining[i].location, i, currentStops.length);
          const dist = Math.hypot(rCoord.x - currentCoord.x, rCoord.y - currentCoord.y);
          if (dist < minDistance) {
            minDistance = dist;
            nearestIndex = i;
          }
        }
        
        optimized.push(remaining[nearestIndex]);
        remaining.splice(nearestIndex, 1);
        currentIdx++;
      }

      setRoutesByDay(prev => ({
        ...prev,
        [selectedDay]: optimized
      }));
      setIsOptimizing(false);
      setShowSavedNotification(true);
      setTimeout(() => setShowSavedNotification(false), 3000);
    }, 1200);
  };

  // Reset to original plan sequence for the current day
  const handleResetRoute = () => {
    const dayData = plan.itinerary.find(d => d.day === selectedDay) || plan.itinerary[0];
    if (dayData) {
      const initialStops: CustomStop[] = dayData.activities.map((act, index) => ({
        id: `act-${index}-${act.location}`,
        location: act.location,
        description: act.description,
        time: act.time,
        cost: act.cost,
        transport: act.transport,
        estimatedHours: act.estimatedHours
      }));
      setRoutesByDay(prev => ({
        ...prev,
        [selectedDay]: initialStops
      }));
    }
  };

  // Calculate dynamics based on transport mode & stop count
  const speedMultiplier = {
    walk: 1.0,
    transit: 1.8,
    driving: 2.2,
    scooter: 2.0
  }[transportMode];

  const baseSegmentDistance = 2.4; // Average km between landmarks
  const totalDistance = parseFloat((currentStops.length * baseSegmentDistance * (1 / speedMultiplier + 0.8)).toFixed(1));
  
  // Custom travel times
  const travelTimePerSegment = {
    walk: 35,
    transit: 15,
    driving: 10,
    scooter: 12
  }[transportMode];

  const totalSegmentTimeMinutes = (currentStops.length - 1) * travelTimePerSegment;
  
  // Cost estimates in local currency
  const currencyCode = plan.currency?.code || "USD";
  const currencySymbol = plan.currency?.symbol || "$";
  const currencyFlag = plan.currency?.countryFlag || "🌐";
  
  const baseCostPerSegmentUSD = {
    walk: 0,
    transit: 1.5,
    driving: 12,
    scooter: 6
  }[transportMode];

  const usdToLocalRate = plan.currency?.localCurrencyTotal && plan.budget?.total
    ? plan.currency.localCurrencyTotal / plan.budget.total
    : 1.0;

  const prefCode = preferredCurrency || "INR";
  const prefMeta = PREFERRED_CURRENCY_DATA[prefCode] || PREFERRED_CURRENCY_DATA.INR;
  const usdToPreferredRate = prefMeta.rate;

  const totalCostUSD = (currentStops.length - 1) * baseCostPerSegmentUSD;
  const totalCostLocal = Math.round(totalCostUSD * usdToLocalRate);
  const totalCostPreferred = Math.round(totalCostUSD * usdToPreferredRate);

  // Time saved estimation by AI ordering
  const timeSaved = Math.max(15, 10 + currentStops.length * 5 + (transportMode === "driving" ? 10 : 5));

  // Best departure recommendations based on transport mode
  const recommendTime = {
    walk: "08:15 AM - cool morning breezes",
    transit: "09:15 AM - avoid morning rush hour",
    driving: "10:00 AM - post peak traffic lulls",
    scooter: "08:45 AM - perfect riding light"
  }[transportMode];

  return (
    <div className="space-y-4">
      {/* Title & Badge Row */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-blue-100 dark:bg-amber-500/10 rounded-lg">
            <Sparkles size={14} className="text-blue-600 dark:text-amber-500" />
          </div>
          <span className="text-[11.5px] font-black uppercase tracking-widest text-slate-500 dark:text-slate-400">
            AI Router Pro
          </span>
        </div>
        <div className="px-2.5 py-0.5 bg-blue-50 dark:bg-[#1c1c22] border border-blue-100 dark:border-slate-800 rounded-full text-[9px] font-bold text-blue-600 dark:text-amber-400 flex items-center gap-1">
          <span>{currencyFlag}</span>
          <span>{plan.destination.split(",")[0]} • {currencyCode}</span>
        </div>
      </div>

      {/* Day Selection Horizontal Slider */}
      <div className="flex gap-2 overflow-x-auto pb-1 select-none scrollbar-none">
        {plan.itinerary.map((day) => (
          <button
            key={day.day}
            onClick={() => setSelectedDay(day.day)}
            className={`px-4 py-2 rounded-xl text-[10.5px] font-black transition-all border shrink-0 ${
              selectedDay === day.day
                ? "bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-600/15"
                : "bg-white dark:bg-[#1c1c22] border-slate-200 dark:border-slate-800 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
            }`}
          >
            Day {day.day} Route
          </button>
        ))}
      </div>

      {/* Visual City Map (Highly Detailed SVG Canvas) */}
      <div className="relative bg-slate-900/95 dark:bg-black/90 h-52 rounded-3xl overflow-hidden border border-slate-800/80 shadow-inner flex flex-col justify-end p-2">
        {/* Animated Map grid overlays */}
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
        
        {/* Stylized Local Map elements */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 260 180" preserveAspectRatio="none">
          <style>{`
            @keyframes dash {
              to {
                stroke-dashoffset: -20;
              }
            }
            .animated-route-line {
              animation: dash 1s linear infinite;
            }
          `}</style>
          
          {/* Green Parks */}
          <rect x="15" y="15" width="45" height="30" rx="8" fill="#10b981" fillOpacity="0.08" stroke="#10b981" strokeWidth="0.5" strokeOpacity="0.2" />
          <rect x="180" y="110" width="55" height="40" rx="10" fill="#10b981" fillOpacity="0.08" stroke="#10b981" strokeWidth="0.5" strokeOpacity="0.2" />
          
          {/* Blue Waterway/River */}
          <path d="M -10,75 C 60,65 110,120 180,85 T 280,105" fill="none" stroke="#38bdf8" strokeWidth="8" strokeOpacity="0.15" strokeLinecap="round" />
          <path d="M -10,75 C 60,65 110,120 180,85 T 280,105" fill="none" stroke="#0284c7" strokeWidth="1.5" strokeOpacity="0.25" strokeLinecap="round" />

          {/* City Grid Roads (Gray paths) */}
          <line x1="10" y1="45" x2="250" y2="45" stroke="#475569" strokeWidth="1" strokeOpacity="0.15" strokeDasharray="3,3" />
          <line x1="10" y1="125" x2="250" y2="125" stroke="#475569" strokeWidth="1" strokeOpacity="0.15" strokeDasharray="3,3" />
          <line x1="75" y1="10" x2="75" y2="170" stroke="#475569" strokeWidth="1" strokeOpacity="0.15" strokeDasharray="3,3" />
          <line x1="190" y1="10" x2="190" y2="170" stroke="#475569" strokeWidth="1" strokeOpacity="0.15" strokeDasharray="3,3" />

          {/* Animated connections between stops */}
          {mapCoordinates.map((coord, idx) => {
            if (idx === mapCoordinates.length - 1) return null;
            const nextCoord = mapCoordinates[idx + 1];
            
            // Generate nice curved arcs instead of straight lines
            const midX = (coord.x + nextCoord.x) / 2;
            const midY = (coord.y + nextCoord.y) / 2 - 10; // offset for curve
            const pathData = `M ${coord.x} ${coord.y} Q ${midX} ${midY} ${nextCoord.x} ${nextCoord.y}`;
            
            return (
              <g key={`path-${idx}`}>
                {/* Thick glowing route path */}
                <path
                  d={pathData}
                  fill="none"
                  stroke={transportMode === "walk" ? "#34d399" : transportMode === "driving" ? "#f59e0b" : "#3b82f6"}
                  strokeWidth="3.5"
                  strokeOpacity="0.25"
                  strokeLinecap="round"
                />
                {/* Dash animation indicating direction */}
                <path
                  d={pathData}
                  fill="none"
                  stroke={transportMode === "walk" ? "#10b981" : transportMode === "driving" ? "#d97706" : "#2563eb"}
                  strokeWidth="1.5"
                  strokeDasharray="6,4"
                  className="animated-route-line"
                  strokeLinecap="round"
                />
              </g>
            );
          })}

          {/* Numbered Stops Pins */}
          {mapCoordinates.map((coord, idx) => {
            const isHovered = activeHoverStop === coord.name;
            return (
              <g
                key={`pin-${idx}`}
                className="cursor-pointer"
                onMouseEnter={() => setActiveHoverStop(coord.name)}
                onMouseLeave={() => setActiveHoverStop(null)}
              >
                {/* Ripple radar wave on select */}
                <circle
                  cx={coord.x}
                  cy={coord.y}
                  r={isHovered ? 12 : 6}
                  fill={isHovered ? "#3b82f6" : "#2563eb"}
                  fillOpacity="0.15"
                  className="transition-all duration-300"
                />
                
                {/* Inner pin shadow marker */}
                <circle cx={coord.x} cy={coord.y} r="4" fill="#0f172a" />
                
                {/* Pin element */}
                <path
                  d={`M ${coord.x} ${coord.y} C ${coord.x - 4} ${coord.y - 12}, ${coord.x + 4} ${coord.y - 12}, ${coord.x} ${coord.y}`}
                  fill={isHovered ? "#60a5fa" : "#3b82f6"}
                  stroke="#ffffff"
                  strokeWidth="0.5"
                />
                {/* Outer badge circle containing number */}
                <circle
                  cx={coord.x}
                  cy={coord.y - 10}
                  r="6"
                  fill="#ffffff"
                  stroke="#1e293b"
                  strokeWidth="0.5"
                />
                {/* Pin order number */}
                <text
                  x={coord.x}
                  y={coord.y - 8}
                  textAnchor="middle"
                  fontSize="6.5"
                  fontWeight="black"
                  fill="#1e293b"
                >
                  {idx + 1}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Live popup on map hover */}
        {activeHoverStop && (
          <div className="absolute top-2 left-2 right-2 bg-slate-900/90 border border-slate-700 p-2 rounded-xl text-center z-10 shadow-lg backdrop-blur-sm">
            <span className="text-[10px] text-blue-400 font-extrabold uppercase tracking-widest block mb-0.5">Stop Info</span>
            <p className="text-[10.5px] font-bold text-white truncate">{activeHoverStop}</p>
          </div>
        )}

        {/* Distance & Time Overlay Stats */}
        <div className="absolute bottom-2 left-2 flex gap-1.5 z-10">
          <div className="px-2.5 py-1 bg-black/85 backdrop-blur-md rounded-xl border border-white/10 text-white flex items-center gap-1 shadow-sm">
            <Compass size={11} className="text-blue-400 animate-spin-slow" />
            <span className="text-[9.5px] font-mono font-black">{totalDistance} km</span>
          </div>
          <div className="px-2.5 py-1 bg-black/85 backdrop-blur-md rounded-xl border border-white/10 text-white flex items-center gap-1 shadow-sm">
            <Clock size={11} className="text-amber-400" />
            <span className="text-[9.5px] font-mono font-black">{totalSegmentTimeMinutes} mins travel</span>
          </div>
        </div>

        {/* Transport Cost Badge */}
        <div className="absolute bottom-2 right-2 z-10 px-2.5 py-1 bg-black/85 backdrop-blur-md rounded-xl border border-white/10 text-white flex flex-col items-end shadow-sm">
          <span className="text-[7.5px] text-white/50 font-bold uppercase tracking-wider">Transit Cost</span>
          <span className="text-[9.5px] font-mono font-black text-emerald-400">
            {currencySymbol}{totalCostLocal.toLocaleString()} • ≈{prefMeta.symbol}{totalCostPreferred.toLocaleString()}
          </span>
        </div>
      </div>

      {/* AI Smart recommendation Bar */}
      <div className="bg-gradient-to-r from-blue-600/10 via-sky-600/5 to-transparent border border-blue-500/20 p-3 rounded-2xl flex items-center justify-between text-xs font-sans shadow-sm">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-base animate-bounce">💡</span>
          <div className="min-w-0">
            <span className="text-[9px] font-black text-blue-500 uppercase tracking-widest block">AI Smart Time Saved</span>
            <p className="text-[11px] text-slate-700 dark:text-slate-300 font-bold truncate">
              Estimated Time Saved by AI Optimization: <span className="text-blue-600 dark:text-blue-400 font-extrabold">{timeSaved} minutes</span>.
            </p>
          </div>
        </div>
      </div>

      {/* Mode of Transport Selection Grid */}
      <div className="bg-white dark:bg-[#121214] border border-slate-200/80 dark:border-slate-800 p-1.5 rounded-2xl shadow-sm">
        <span className="text-[8.5px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider block mb-1.5 px-1.5">
          Route Transport Mode
        </span>
        <div className="grid grid-cols-4 gap-1">
          {([
            { id: "walk", label: "Walk", icon: Footprints },
            { id: "transit", label: "Public", icon: Train },
            { id: "driving", label: "Drive", icon: Car },
            { id: "scooter", label: "Scooter", icon: Bike },
          ] as const).map((mode) => {
            const Icon = mode.icon;
            const active = transportMode === mode.id;
            return (
              <button
                key={mode.id}
                onClick={() => setTransportMode(mode.id)}
                className={`py-2 rounded-xl text-[10px] font-extrabold flex flex-col items-center justify-center gap-1 transition-all border ${
                  active
                    ? "bg-blue-50 dark:bg-amber-500/10 border-blue-200 dark:border-amber-500/30 text-blue-600 dark:text-amber-400"
                    : "bg-transparent border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
                }`}
              >
                <Icon size={12} className={active ? "scale-110 transition" : "opacity-80"} />
                <span>{mode.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Reordering Controls and stops Timeline list */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-[10px] text-slate-400 font-black uppercase tracking-wider">
            Stops Sequence ({currentStops.length})
          </span>
          <div className="flex gap-1.5">
            <button
              onClick={handleResetRoute}
              className="px-2 py-1 bg-slate-100 hover:bg-slate-200 dark:bg-[#1c1c22] dark:hover:bg-[#25252d] text-slate-500 dark:text-slate-400 font-extrabold text-[9px] rounded-lg transition border border-slate-200 dark:border-slate-800"
            >
              Reset Order
            </button>
            
            <button
              onClick={runSmartOptimization}
              disabled={isOptimizing}
              className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-[9px] rounded-lg transition shadow-sm flex items-center gap-1"
            >
              {isOptimizing ? (
                <RefreshCw size={9} className="animate-spin" />
              ) : (
                <Sparkles size={9} />
              )}
              <span>AI Smart-Optimize</span>
            </button>
          </div>
        </div>

        {/* Dynamic Stops Listing */}
        <div className="space-y-2.5">
          <AnimatePresence mode="popLayout">
            {currentStops.map((stop, index) => {
              const isFirst = index === 0;
              const isLast = index === currentStops.length - 1;
              return (
                <motion.div
                  key={stop.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 500, damping: 40 }}
                  className="relative group"
                >
                  <div className="bg-white dark:bg-[#1c1c22] border border-slate-200 dark:border-slate-800/80 p-3.5 rounded-2xl shadow-sm flex items-center justify-between gap-2 hover:border-slate-300 dark:hover:border-slate-700 transition">
                    <div className="flex items-center gap-3 min-w-0">
                      {/* Number badge */}
                      <span className="w-5 h-5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[9.5px] font-black flex items-center justify-center shrink-0 border border-slate-200 dark:border-slate-700">
                        {index + 1}
                      </span>
                      
                      {/* Info text */}
                      <div className="min-w-0">
                        <span className="text-[9.5px] text-blue-500 dark:text-amber-500 font-bold block">
                          {stop.time}
                        </span>
                        <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate font-display">
                          {stop.location}
                        </h4>
                        {stop.isCustom && (
                          <span className="inline-block mt-0.5 text-[8px] bg-amber-500/10 text-amber-500 font-extrabold px-1 rounded">
                            Custom Stop
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Controls (Up, Down, Delete) */}
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        onClick={() => moveStop(index, "up")}
                        disabled={isFirst}
                        className={`p-1 rounded-lg border transition ${
                          isFirst 
                            ? "border-slate-100 dark:border-slate-900 text-slate-300 dark:text-slate-800 cursor-not-allowed" 
                            : "border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                        }`}
                      >
                        <ArrowUp size={11} />
                      </button>
                      <button
                        onClick={() => moveStop(index, "down")}
                        disabled={isLast}
                        className={`p-1 rounded-lg border transition ${
                          isLast 
                            ? "border-slate-100 dark:border-slate-900 text-slate-300 dark:text-slate-800 cursor-not-allowed" 
                            : "border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                        }`}
                      >
                        <ArrowDown size={11} />
                      </button>
                      <button
                        onClick={() => deleteStop(stop.id)}
                        className="p-1 border border-slate-200 dark:border-slate-800 hover:border-red-200 text-slate-400 hover:text-red-500 dark:hover:text-red-400 rounded-lg transition"
                      >
                        <Trash2 size={11} />
                      </button>
                    </div>
                  </div>

                  {/* Visual connection line to next stop showing transport */}
                  {!isLast && (
                    <div className="pl-6 py-2.5 flex items-center gap-2 text-[9px] text-slate-400 font-bold border-l-2 border-dashed border-slate-200 dark:border-slate-800 ml-4.5 my-0.5">
                      <span className="p-0.5 bg-slate-50 dark:bg-slate-800 rounded">
                        {transportMode === "walk" ? "🚶 Walk" : transportMode === "driving" ? "🚗 Taxi" : transportMode === "scooter" ? "🛵 Scooter" : "🚇 Metro"}
                      </span>
                      <span>•</span>
                      <span>{travelTimePerSegment} mins</span>
                      <span>•</span>
                      <span className="text-emerald-500 font-semibold">
                        {baseCostPerSegmentUSD === 0 ? "Free" : `${currencySymbol}${Math.round(baseCostPerSegmentUSD * usdToLocalRate)}`}
                      </span>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* Custom Stop Addition Segment */}
      <div className="bg-white dark:bg-[#1c1c22] border border-slate-200/80 dark:border-slate-800 p-4 rounded-3xl space-y-3 shadow-sm">
        <div>
          <span className="text-[10px] text-slate-400 font-black uppercase tracking-wider block">
            Add Custom Waypoint Stop
          </span>
          <p className="text-[9.5px] text-slate-400">
            Add a hotel, specific restaurant, or landmark to map out your routes.
          </p>
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            value={customStopName}
            onChange={(e) => setCustomStopName(e.target.value)}
            placeholder="e.g. Hotel Indigo, Starbucks, Tokyo Tower"
            className="flex-1 px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-800 dark:text-slate-100 rounded-xl outline-none focus:border-blue-500"
          />
          <button
            onClick={handleAddCustomStop}
            className="px-3.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-black rounded-xl transition flex items-center justify-center gap-1 shrink-0 shadow-sm"
          >
            <Plus size={13} />
            <span>Add</span>
          </button>
        </div>
      </div>

      {/* AI Traffic & Crowd avoid recommendations */}
      <div className="bg-white dark:bg-[#1c1c22] border border-slate-200/80 dark:border-slate-800 p-4 rounded-3xl flex items-start gap-3 shadow-sm">
        <span className="p-2 bg-amber-50 dark:bg-amber-500/10 text-amber-500 rounded-xl shrink-0">
          <ShieldAlert size={14} className="animate-pulse" />
        </span>
        <div>
          <h4 className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
            AI Crowd & Traffic Advisory
          </h4>
          <p className="text-xs text-slate-700 dark:text-slate-300 font-bold mt-1">
            Recommend leaving at: <span className="text-blue-600 dark:text-amber-400 font-extrabold">{recommendTime}</span>.
          </p>
          <p className="text-[10px] text-slate-400 mt-1">
            Minimizes overall transit delays and lets you explore attractions when crowds are lowest.
          </p>
        </div>
      </div>

      {/* Success Notification */}
      <AnimatePresence>
        {showSavedNotification && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-6 left-6 right-6 bg-[#1e293b] text-white py-3 px-4 rounded-2xl text-xs font-bold text-center z-50 shadow-2xl flex items-center justify-center gap-2"
          >
            <Check size={14} className="text-green-400 shrink-0" />
            <span>AI Optimized Route Order Generated Successfully!</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
