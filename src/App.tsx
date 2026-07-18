import React, { useState, useEffect } from "react";
import PhoneContainer from "./components/PhoneContainer";
import SplashView from "./components/SplashView";
import AuthView from "./components/AuthView";
import PreferencesForm from "./components/PreferencesForm";
import PlanDetailsView from "./components/PlanDetailsView";
import SavedTripsView from "./components/SavedTripsView";
import { TravelPreferences, TravelPlan } from "./types";
import { Compass, Sparkles, AlertCircle, RefreshCw } from "lucide-react";
import { motion } from "motion/react";
import { getThemeForDestination } from "./lib/themes";

type ActiveScreen = "splash" | "auth" | "preferences" | "generating" | "details" | "saved_list";

const GENERATING_HINTS = [
  "Consulting local guides & maps...",
  "Analyzing seasonal weather averages...",
  "Calculating optimized category expenses...",
  "Drafting personalized packing checklists...",
  "Sourcing active regional emergency contacts...",
  "Curating bespoke local transport rules..."
];

export default function App() {
  const [screen, setScreen] = useState<ActiveScreen>("splash");
  const [username, setUsername] = useState<string>("");
  const [activePlan, setActivePlan] = useState<TravelPlan | null>(null);
  const [savedTrips, setSavedTrips] = useState<TravelPlan[]>([]);
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [hintIndex, setHintIndex] = useState<number>(0);
  const [destination, setDestination] = useState<string>("");
  const [preferredCurrency, setPreferredCurrency] = useState<string>(() => {
    try {
      return localStorage.getItem("travelmate_preferred_currency") || "INR";
    } catch {
      return "INR";
    }
  });

  const handleSetPreferredCurrency = (curr: string) => {
    setPreferredCurrency(curr);
    try {
      localStorage.setItem("travelmate_preferred_currency", curr);
    } catch {}
  };

  const getAppActiveTheme = () => {
    if (screen === "details" && activePlan) {
      return getThemeForDestination(activePlan.destination);
    }
    if (screen === "preferences") {
      return getThemeForDestination(destination);
    }
    return getThemeForDestination("");
  };

  const currentTheme = getAppActiveTheme();

  // Load saved trips on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem("travelmate_trips");
      if (stored) {
        setSavedTrips(JSON.parse(stored));
      }
    } catch (err) {
      console.error("Failed to parse saved trips from localStorage", err);
    }
  }, []);

  // Handle rotational hints during loading
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (screen === "generating") {
      setHintIndex(0);
      interval = setInterval(() => {
        setHintIndex(prev => (prev + 1) % GENERATING_HINTS.length);
      }, 2500);
    }
    return () => clearInterval(interval);
  }, [screen]);

  // Authenticate & move to form
  const handleAuthSuccess = (name: string) => {
    setUsername(name);
    setScreen("preferences");
  };

  // call server API endpoint to trigger Gemini generation
  const handleGeneratePlan = async (prefs: TravelPreferences) => {
    setScreen("generating");
    setErrorMsg("");

    try {
      const res = await fetch("/api/generate-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(prefs)
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.message || errData.error || `Server responded with ${res.status}`);
      }

      const planData: TravelPlan = await res.json();
      setActivePlan(planData);
      setScreen("details");
    } catch (err: any) {
      console.error("Generation error:", err);
      setErrorMsg(err.message || "Failed to establish connect with TravelMate AI backend.");
      setScreen("preferences");
    }
  };

  // Save trip to localStorage database
  const handleSaveTrip = (plan: TravelPlan) => {
    // If already saved, do nothing
    if (savedTrips.some(t => t.id === plan.id || (t.destination === plan.destination && t.tagline === plan.tagline))) {
      return;
    }

    const tripToSave: TravelPlan = {
      ...plan,
      id: plan.id || `trip_${Date.now()}`,
      createdAt: plan.createdAt || new Date().toISOString()
    };

    const updated = [tripToSave, ...savedTrips];
    setSavedTrips(updated);
    localStorage.setItem("travelmate_trips", JSON.stringify(updated));
    // Update current active plan so save check matches
    setActivePlan(tripToSave);
  };

  // Delete trip from localStorage database
  const handleDeleteTrip = (id: string) => {
    const updated = savedTrips.filter(t => t.id !== id);
    setSavedTrips(updated);
    localStorage.setItem("travelmate_trips", JSON.stringify(updated));

    // If active plan is the deleted one, clear ID or reference
    if (activePlan?.id === id) {
      setActivePlan(prev => prev ? { ...prev, id: undefined } : null);
    }
  };

  // Load a previously saved trip details
  const handleLoadTrip = (trip: TravelPlan) => {
    setActivePlan(trip);
    setScreen("details");
  };

  const isCurrentPlanSaved = !!activePlan && savedTrips.some(
    t => t.id === activePlan.id || (t.destination === activePlan.destination && t.tagline === activePlan.tagline)
  );

  return (
    <PhoneContainer>
      {/* Screens Controller */}
      {screen === "splash" && (
        <SplashView onComplete={() => setScreen("auth")} />
      )}

      {screen === "auth" && (
        <AuthView onAuthSuccess={handleAuthSuccess} />
      )}

      {screen === "preferences" && (
        <div className="w-full h-full flex flex-col justify-between">
          {errorMsg && (
            <div className="p-3.5 bg-red-50 border border-red-200 text-red-600 text-xs text-center flex items-center justify-center gap-2 m-4 rounded-xl shadow-sm font-semibold">
              <AlertCircle size={14} className="shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}
          <PreferencesForm
            username={username}
            onGenerate={handleGeneratePlan}
            savedTripsCount={savedTrips.length}
            onNavigateToSaved={() => setScreen("saved_list")}
            destination={destination}
            setDestination={setDestination}
            preferredCurrency={preferredCurrency}
            setPreferredCurrency={handleSetPreferredCurrency}
          />
        </div>
      )}

      {screen === "generating" && (
        <div className={`w-full h-full ${currentTheme.appBackground} transition-all duration-700 ease-in-out flex flex-col items-center justify-center p-6 text-center`}>
          <div className="relative mb-8">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
              className={`w-20 h-20 rounded-full border-4 border-slate-200/40 border-t-slate-800 flex items-center justify-center shadow-md`}
              style={{ borderTopColor: currentTheme.id === 'default' ? '#2563eb' : 'currentColor' }}
            />
            <Compass size={28} className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-pulse ${currentTheme.id === 'default' ? 'text-blue-600' : currentTheme.accentText}`} />
          </div>

          <div className="space-y-3 max-w-xs">
            <h3 className="text-base font-black text-slate-800 flex items-center justify-center gap-1.5 font-display">
              <span>Compiling Your Itinerary</span>
              <Sparkles size={14} className={`animate-bounce ${currentTheme.id === 'default' ? 'text-blue-600' : currentTheme.accentText}`} />
            </h3>
            
            {/* Smooth transition hint */}
            <motion.p
              key={hintIndex}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className="text-xs text-slate-500 h-8 font-bold uppercase tracking-wider"
            >
              {GENERATING_HINTS[hintIndex]}
            </motion.p>

            <p className="text-[11px] text-slate-400 font-semibold leading-relaxed pt-1">
              We are querying the Gemini engine to build custom schedules, daily landmarks, budget formulas, and localized packing sheets.
            </p>
          </div>
        </div>
      )}

      {screen === "details" && activePlan && (
        <PlanDetailsView
          plan={activePlan}
          onBack={() => setScreen("preferences")}
          onSaveTrip={handleSaveTrip}
          isAlreadySaved={isCurrentPlanSaved}
          preferredCurrency={preferredCurrency}
        />
      )}

      {screen === "saved_list" && (
        <SavedTripsView
          savedTrips={savedTrips}
          onLoadTrip={handleLoadTrip}
          onDeleteTrip={handleDeleteTrip}
          onBack={() => setScreen("preferences")}
        />
      )}
    </PhoneContainer>
  );
}
