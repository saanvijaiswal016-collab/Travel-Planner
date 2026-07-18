import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Compass, User, Sparkles, Plane, Cloud, Globe, 
  Check, ArrowRight, Loader2, MapPin
} from "lucide-react";

// Immersive full-screen background configurations
const DESTINATIONS = [
  {
    name: "Japan",
    tagline: "Cherry Blossoms",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80",
    themeColor: "from-pink-500/30 to-rose-600/30",
    cityName: "Kyoto, Japan"
  },
  {
    name: "Switzerland",
    tagline: "Snow Mountains",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
    themeColor: "from-blue-500/30 to-slate-600/30",
    cityName: "Zermatt, Switzerland"
  },
  {
    name: "Thailand",
    tagline: "Turquoise Tropical Beach",
    image: "https://images.unsplash.com/photo-1528181304800-2f190854897d?auto=format&fit=crop&w=1200&q=80",
    themeColor: "from-cyan-400/30 to-teal-500/30",
    cityName: "Phuket, Thailand"
  },
  {
    name: "Paris",
    tagline: "Eiffel Tower at Night",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80",
    themeColor: "from-purple-500/30 to-indigo-700/30",
    cityName: "Paris, France"
  },
  {
    name: "Dubai",
    tagline: "Luxury Skyline",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80",
    themeColor: "from-amber-500/30 to-orange-600/30",
    cityName: "Dubai, UAE"
  }
];

interface AuthViewProps {
  onAuthSuccess: (username: string) => void;
}

interface Ripple {
  x: number;
  y: number;
  id: number;
}

export default function AuthView({ onAuthSuccess }: AuthViewProps) {
  const [currentBgIndex, setCurrentBgIndex] = useState<number>(0);
  const [guestName, setGuestName] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [ripples, setRipples] = useState<Ripple[]>([]);
  
  // Preparing Loading Sequence
  const [isPreparing, setIsPreparing] = useState<boolean>(false);
  const [loadingStep, setLoadingStep] = useState<number>(0);

  // Background cycling (5 seconds)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBgIndex((prev) => (prev + 1) % DESTINATIONS.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Capture click coordinates to generate dynamic water ripple effect
  const handleButtonClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    const rect = button.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now();
    setRipples((prev) => [...prev, { x, y, id }]);
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 1000);
  };

  const handleStartJourney = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = guestName.trim();
    if (!cleanName) {
      setError("Please whisper your explorer name first.");
      return;
    }
    setError("");
    setIsPreparing(true);
    setLoadingStep(0);

    // Progressive loading sequence timeline ticks
    const timers = [
      setTimeout(() => setLoadingStep(1), 400),
      setTimeout(() => setLoadingStep(2), 800),
      setTimeout(() => setLoadingStep(3), 1200),
      setTimeout(() => setLoadingStep(4), 1600),
      setTimeout(() => {
        onAuthSuccess(cleanName);
      }, 2100)
    ];

    return () => timers.forEach(clearTimeout);
  };

  const activeBg = DESTINATIONS[currentBgIndex];

  // Particle Generation
  const particleCount = 15;

  return (
    <div className="w-full h-full relative flex flex-col justify-between p-6 overflow-hidden select-none bg-[#0a0b10] text-white">
      
      {/* 1. Immersive Ken Burns Background Image Layer */}
      <style>{`
        @keyframes flyAcrossScreen {
          0% {
            transform: translate3d(-120px, 60px, 0) rotate(12deg);
            opacity: 0;
          }
          8% {
            opacity: 1;
          }
          45% {
            transform: translate3d(40vw, 35px, 0) rotate(3deg);
          }
          55% {
            transform: translate3d(60vw, 35px, 0) rotate(-3deg);
          }
          92% {
            opacity: 1;
          }
          100% {
            transform: translate3d(105vw, 75px, 0) rotate(-12deg);
            opacity: 0;
          }
        }
        @keyframes buttonGlow {
          0%, 100% {
            box-shadow: 0 0 15px rgba(99, 102, 241, 0.35), 0 4px 6px -1px rgba(0, 0, 0, 0.1);
            border-color: rgba(255, 255, 255, 0.1);
          }
          50% {
            box-shadow: 0 0 25px rgba(99, 102, 241, 0.7), 0 10px 15px -3px rgba(0, 0, 0, 0.3);
            border-color: rgba(255, 255, 255, 0.4);
          }
        }
        .pure-css-airplane {
          position: absolute;
          top: 0;
          left: 0;
          animation: flyAcrossScreen 8s cubic-bezier(0.4, 0, 0.2, 1) infinite;
          will-change: transform, opacity;
          pointer-events: none;
          z-index: 30;
        }
        .animate-btn-glow {
          animation: buttonGlow 3s ease-in-out infinite;
        }
      `}</style>

      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={currentBgIndex}
            initial={{ opacity: 0, scale: 1.12, rotate: 0 }}
            animate={{ opacity: 0.75, scale: 1.02, rotate: 0.5 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 5.0, ease: "easeOut" }}
            className="absolute inset-0 w-full h-full"
          >
            <img 
              src={activeBg.image} 
              alt={activeBg.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            {/* Dark & Vibrant Ambient overlay vignette */}
            <div className={`absolute inset-0 bg-gradient-to-b from-[#0a0b10]/80 via-[#0a0b10]/45 to-[#0a0b10] transition-colors duration-1000`} />
            <div className={`absolute inset-0 bg-gradient-to-tr ${activeBg.themeColor} opacity-40 mix-blend-color-dodge transition-all duration-1000`} />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 2. ATMOSPHERIC ANIMATION OVERLAYS */}
      
      {/* ✈ Pure CSS Animated Airplane with contrail */}
      <div className="pure-css-airplane">
        <svg width="100" height="40" viewBox="0 0 100 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Contrail / Stream tail extending behind the plane */}
          <path d="M 5 20 C 15 20, 25 20, 38 20" stroke="url(#contrailGlow)" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="4 4" opacity="0.8" />
          
          {/* Sleek Airplane Body */}
          <path d="M42 17C45 17 52 18 58 20C52 22 45 23 42 23L22 23C20 23 18 21 18 20C18 19 20 17 22 17L42 17Z" fill="white" filter="drop-shadow(0px 2px 5px rgba(0,0,0,0.4))" />
          
          {/* Wings (Slightly tilted forward/backward sweeps) */}
          <path d="M36 20L25 4C24.5 3 23.5 3.5 24 4.5L28 20H36Z" fill="#f1f5f9" />
          <path d="M36 20L25 36C24.5 37 23.5 36.5 24 35.5L28 20H36Z" fill="#cbd5e1" />
          
          {/* Tail Fins */}
          <path d="M20 20L14 11C13.5 10 13 10.5 13.5 11.5L16 20H20Z" fill="#94a3b8" />
          <path d="M20 20L14 29C13.5 30 13 29.5 13.5 28.5L16 20H20Z" fill="#64748b" />
          
          <defs>
            <linearGradient id="contrailGlow" x1="5" y1="20" x2="38" y2="20" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="rgba(255,255,255,0)" />
              <stop offset="50%" stopColor="rgba(255,255,255,0.2)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.85)" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* ☁ Soft drifting clouds */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-10 opacity-20">
        <motion.div
          animate={{ x: ["-20%", "120%"] }}
          transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
          className="absolute top-8 left-0 text-white"
        >
          <Cloud size={70} className="blur-[1px]" />
        </motion.div>
        <motion.div
          animate={{ x: ["120%", "-20%"] }}
          transition={{ duration: 52, repeat: Infinity, ease: "linear" }}
          className="absolute top-28 right-0 text-white"
        >
          <Cloud size={90} className="blur-[2px]" />
        </motion.div>
      </div>

      {/* ✨ Small Glowing Sparkles & Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
        {Array.from({ length: particleCount }).map((_, i) => (
          <motion.div
            key={`sparkle-${i}`}
            className="absolute rounded-full bg-white/50 blur-[0.5px]"
            style={{
              width: (i % 3 === 0 ? 3 : 2) + "px",
              height: (i % 3 === 0 ? 3 : 2) + "px",
              left: (15 + (i * 7.5)) % 100 + "%",
              top: (10 + (i * 6.5)) % 100 + "%",
            }}
            animate={{
              y: [0, -70, 0],
              opacity: [0.1, 0.8, 0.1],
            }}
            transition={{
              duration: 6 + (i % 4),
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.4,
            }}
          />
        ))}
      </div>

      {/* 🌍 Subtle Rotating Globe in bottom right */}
      <div className="absolute -bottom-24 -right-24 opacity-15 pointer-events-none z-10">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
          className="text-white/80"
        >
          <Globe size={320} />
        </motion.div>
      </div>

      {/* 🌊 Maldives Wave Drift Effect */}
      <AnimatePresence>
        {currentBgIndex === 2 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.25 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute bottom-0 left-0 right-0 h-28 pointer-events-none z-10 mix-blend-screen bg-gradient-to-t from-cyan-400/40 via-teal-400/10 to-transparent"
          >
            <motion.div
              animate={{ y: [0, 6, 0], scaleY: [1, 1.05, 1] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="w-full h-full"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* 🌸 Japan Falling Sakura Petals */}
      <AnimatePresence>
        {currentBgIndex === 0 && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
            {Array.from({ length: 10 }).map((_, i) => (
              <motion.div
                key={`sakura-${i}`}
                className="absolute bg-pink-300/80 rounded-full"
                style={{
                  width: "10px",
                  height: "8px",
                  left: Math.random() * 100 + "%",
                  top: -10,
                  borderRadius: "60% 10% 60% 60%",
                  transform: "rotate(45deg)"
                }}
                animate={{
                  y: ["0vh", "100vh"],
                  x: ["0vw", (Math.random() * 20 - 10) + "vw"],
                  rotate: [45, 360 + 45],
                }}
                transition={{
                  duration: 6 + Math.random() * 4,
                  repeat: Infinity,
                  ease: "linear",
                  delay: i * 0.6,
                }}
              />
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* ❄ Switzerland Soft Snowfall */}
      <AnimatePresence>
        {currentBgIndex === 1 && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
            {Array.from({ length: 18 }).map((_, i) => (
              <motion.div
                key={`snow-${i}`}
                className="absolute rounded-full bg-white/90 filter blur-[0.5px]"
                style={{
                  width: (2 + (i % 3)) + "px",
                  height: (2 + (i % 3)) + "px",
                  left: Math.random() * 100 + "%",
                  top: -10,
                }}
                animate={{
                  y: ["0vh", "100vh"],
                  x: ["0vw", (Math.random() * 10 - 5) + "vw"],
                }}
                transition={{
                  duration: 5 + Math.random() * 5,
                  repeat: Infinity,
                  ease: "linear",
                  delay: i * 0.4,
                }}
              />
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* TOP HEADER BRAND BAR */}
      <div className="z-20 w-full flex justify-between items-center pt-2">
        <div className="flex items-center gap-2">
          {/* Atlas Mini Logo */}
          <div className="w-8 h-8 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-md text-indigo-400">
            <svg className="w-5 h-5 text-indigo-400" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="50" cy="50" r="44" stroke="currentColor" strokeWidth="3" strokeDasharray="4 4" className="opacity-40" />
              <circle cx="50" cy="50" r="34" stroke="currentColor" strokeWidth="4" />
              <path d="M30 60 L44 40 L53 52 L68 32 L78 60 Z" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
            </svg>
          </div>
          <span className="font-display font-black text-xs tracking-widest uppercase text-white">
            Atlas
          </span>
        </div>
        
        {/* Dynamic Location indicator */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeBg.cityName}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 0.6, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            className="flex items-center gap-1 text-[9px] font-bold tracking-wider uppercase text-slate-300"
          >
            <MapPin size={9} className="text-indigo-400" />
            <span>{activeBg.cityName}</span>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* MIDDLE HERO CONTENT - Welcome messages with typing/staggered effects */}
      <div className="z-20 w-full flex-1 flex flex-col justify-center items-center py-6">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, ease: "easeOut" }}
          className="max-w-xs text-center space-y-4"
        >
          
          {/* Animated typing heading */}
          <div className="min-h-[80px] flex flex-col justify-center">
            <h2 className="text-lg md:text-xl font-extrabold text-white text-center leading-snug tracking-tight font-display">
              {"✨ Every unforgettable journey begins with a single destination.".split(" ").map((word, idx) => (
                <motion.span
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.08 + 0.2, duration: 0.4, ease: "easeOut" }}
                  className="inline-block mr-1.5"
                >
                  {word}
                </motion.span>
              ))}
            </h2>
          </div>

          {/* Subtitle fading in afterwards */}
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 0.85, y: 0 }}
            transition={{ delay: 1.5, duration: 0.7 }}
            className="text-[11px] text-slate-300 leading-relaxed font-sans"
          >
            Plan smarter. Travel deeper. Experience every destination like a local.
          </motion.p>
        </motion.div>
      </div>

      {/* BOTTOM NAME CARD FORM CONTAINER */}
      <div className="z-20 w-full">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.9, duration: 0.8 }}
          className="bg-[#111218]/70 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-6 shadow-2xl relative overflow-hidden"
        >
          {/* Subtle reflection light inside card */}
          <div className="absolute -top-12 -left-12 w-24 h-24 rounded-full bg-indigo-500/10 blur-xl pointer-events-none" />

          <form onSubmit={handleStartJourney} className="space-y-5">
            
            {/* Input Wrapper */}
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-300 flex items-center justify-center gap-1.5 text-center">
                <span>✨ Tell us your name, Explorer.</span>
              </label>
              
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-indigo-400/80">
                  <User size={15} />
                </span>
                <input
                  type="text"
                  placeholder="Enter your explorer name..."
                  value={guestName}
                  onChange={(e) => {
                    setGuestName(e.target.value);
                    if (error) setError("");
                  }}
                  maxLength={16}
                  className="w-full bg-white/5 hover:bg-white/10 border border-white/10 focus:border-indigo-500/80 focus:ring-1 focus:ring-indigo-500/50 text-white placeholder-slate-500 text-xs rounded-2xl pl-11 pr-4 py-4 outline-none transition-all shadow-inner font-sans"
                />
              </div>

              {error && (
                <motion.p 
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-[10px] text-rose-400 font-semibold text-center"
                >
                  {error}
                </motion.p>
              )}
            </div>

            {/* Premium Gradient Start Journey Button */}
            <div className="relative group">
              <motion.button
                type="submit"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleButtonClick}
                className="relative overflow-hidden w-full bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-700 hover:from-indigo-500 hover:to-purple-600 text-white font-bold text-xs uppercase tracking-widest py-4 px-6 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/20 cursor-pointer border border-white/10 select-none animate-btn-glow"
              >
                {/* Embedded Ripple Animation Sparks */}
                {ripples.map((r) => (
                  <span
                    key={r.id}
                    className="absolute bg-white/30 rounded-full animate-ping pointer-events-none"
                    style={{
                      left: r.x,
                      top: r.y,
                      width: "60px",
                      height: "60px",
                      transform: "translate(-50%, -50%)",
                    }}
                  />
                ))}

                <span>🚀 Start My Journey</span>
                <ArrowRight size={13} className="text-white/90 group-hover:translate-x-1 transition-transform" />
              </motion.button>

              {/* Hover glow background drop-shadow container */}
              <div className="absolute inset-0 -z-10 rounded-2xl bg-indigo-600/35 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-300 pointer-events-none" />
            </div>

          </form>

          <p className="text-[9px] text-slate-500 font-semibold text-center mt-4">
            Secured and optimized via Gemini AI Workspace engine.
          </p>
        </motion.div>
      </div>

      {/* 3. AI PREPARATION LOADING SCREEN OVERLAY */}
      <AnimatePresence>
        {isPreparing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 bg-[#07080c]/95 backdrop-blur-2xl flex flex-col justify-center items-center p-8 text-center select-none"
          >
            {/* Spinning Compass Core */}
            <div className="relative mb-10">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 2.2, ease: "linear" }}
                className="w-16 h-16 rounded-full border-2 border-indigo-500/20 border-t-indigo-400 flex items-center justify-center shadow-lg"
              />
              <Compass size={24} className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-indigo-400 animate-pulse" />
              
              {/* Outer decorative halo */}
              <div className="absolute -inset-4 bg-indigo-500/10 rounded-full filter blur-xl animate-pulse" />
            </div>

            {/* Dynamic Progressive Loading Tick Box */}
            <div className="space-y-4 max-w-xs w-full text-left">
              
              {/* Step 0: Preparing Core */}
              <motion.div 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-2.5 text-xs font-semibold text-slate-300"
              >
                <span className="text-indigo-400 text-sm">🤖</span>
                <span>AI is preparing your travel companion...</span>
              </motion.div>

              {/* Step 1: Personalizing experience */}
              {loadingStep >= 1 && (
                <motion.div 
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2.5 text-xs font-bold text-emerald-400"
                >
                  <Check size={14} className="shrink-0" />
                  <span>Personalizing your experience...</span>
                </motion.div>
              )}

              {/* Step 2: Loading destinations */}
              {loadingStep >= 2 && (
                <motion.div 
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2.5 text-xs font-bold text-emerald-400"
                >
                  <Check size={14} className="shrink-0" />
                  <span>Loading destinations...</span>
                </motion.div>
              )}

              {/* Step 3: Finding hidden gems */}
              {loadingStep >= 3 && (
                <motion.div 
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2.5 text-xs font-bold text-emerald-400"
                >
                  <Check size={14} className="shrink-0" />
                  <span>Finding hidden local gems...</span>
                </motion.div>
              )}

              {/* Step 4: Finalizing Adventure */}
              {loadingStep >= 4 && (
                <motion.div 
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2.5 text-xs font-bold text-emerald-400"
                >
                  <Check size={14} className="shrink-0" />
                  <span>Preparing your adventure...</span>
                </motion.div>
              )}

            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
