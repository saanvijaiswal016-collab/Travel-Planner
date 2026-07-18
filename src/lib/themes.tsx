import React from "react";
import { 
  Sparkles, Compass, Sun, Mountain, Landmark, Trees, 
  Map, Snowflake, Flower, Plane, Anchor, Crown
} from "lucide-react";

export interface DestinationTheme {
  id: "japan" | "thailand" | "paris" | "switzerland" | "dubai" | "default";
  name: string;
  flag: string;
  accentText: string;
  accentBg: string;
  accentBgLight: string;
  accentBorder: string;
  accentBorderFocus: string;
  primaryButton: string;
  appBackground: string;
  cardBg: string;
  fontFamily: string; // font-serif, font-sans, font-mono
  taglineStyle: string;
  illustrationText: string;
  heroGradient: string;
  customIcon: React.ReactNode;
  svgIllustration: React.ReactNode;
  isDark: boolean;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  borderStyle: string;
}

// 1. JAPAN THEME CONFIG (Red/White minimalism, Sakura, Torii gate)
const japanTheme: DestinationTheme = {
  id: "japan",
  name: "Japanese Minimalism & Sakura",
  flag: "🇯🇵",
  accentText: "text-red-600",
  accentBg: "bg-red-600",
  accentBgLight: "bg-rose-50",
  accentBorder: "border-red-100",
  accentBorderFocus: "focus:border-red-500 focus:ring-red-500",
  primaryButton: "bg-red-600 hover:bg-red-700 shadow-red-600/10",
  appBackground: "bg-[#fffafa]", // Soft cherry blossom tint
  cardBg: "bg-white",
  fontFamily: "font-sans tracking-wide",
  taglineStyle: "text-rose-600/90 font-medium",
  illustrationText: "🌸 Sakura Torii Sunset",
  heroGradient: "from-red-600 via-rose-500 to-amber-500",
  customIcon: <Flower className="text-red-500 animate-pulse" size={14} />,
  isDark: false,
  textPrimary: "text-slate-800",
  textSecondary: "text-slate-500",
  textMuted: "text-slate-400",
  borderStyle: "border-slate-200",
  svgIllustration: (
    <div className="relative w-full h-full overflow-hidden rounded-2xl bg-gradient-to-b from-[#ffeff2] to-[#fff5f6]">
      {/* Red rising sun */}
      <div className="absolute left-[35%] top-[15%] w-24 h-24 bg-red-500 rounded-full opacity-90 filter blur-[1px] animate-pulse" />
      
      {/* Fuji Silhouette */}
      <svg className="absolute bottom-0 w-full h-[60%] text-slate-300 opacity-80" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path d="M 0 100 L 30 100 L 50 35 L 70 100 L 100 100 Z" fill="currentColor" />
        {/* Snow cap */}
        <path d="M 45 52 L 55 52 L 50 35 Z" fill="#ffffff" />
      </svg>
      
      {/* Minimalist Torii Gate in foreground */}
      <svg className="absolute bottom-0 left-[10%] w-[35%] h-[50%] text-red-600" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
        {/* Top pillars */}
        <rect x="10" y="20" width="80" height="6" rx="2" fill="currentColor" />
        <rect x="15" y="29" width="70" height="5" fill="currentColor" />
        {/* Main support pillars */}
        <rect x="28" y="29" width="8" height="71" fill="currentColor" />
        <rect x="64" y="29" width="8" height="71" fill="currentColor" />
        {/* Middle beam */}
        <rect x="20" y="42" width="60" height="5" fill="currentColor" />
        {/* Base steps */}
        <rect x="24" y="94" width="16" height="6" fill="#1e293b" />
        <rect x="60" y="94" width="16" height="6" fill="#1e293b" />
      </svg>

      {/* Swaying Cherry blossom branches */}
      <div className="absolute right-0 top-0 w-32 h-32 origin-top-right animate-sway">
        <svg className="w-full h-full text-rose-400" viewBox="0 0 100 100">
          <path d="M 100 0 C 70 10, 60 40, 30 45" stroke="#78350f" strokeWidth="2.5" fill="none" />
          <path d="M 80 10 C 65 20, 50 25, 45 40" stroke="#78350f" strokeWidth="1.5" fill="none" />
          {/* Petals */}
          <circle cx="30" cy="45" r="4" fill="currentColor" />
          <circle cx="45" cy="40" r="3.5" fill="currentColor" />
          <circle cx="55" cy="23" r="4.5" fill="currentColor" />
          <circle cx="68" cy="14" r="3" fill="currentColor" />
          <circle cx="80" cy="10" r="5" fill="currentColor" />
          <circle cx="60" cy="30" r="3.5" fill="currentColor" />
        </svg>
      </div>
      
      {/* Sakura Petals Animation Styles */}
      <style>{`
        @keyframes sway {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(3deg); }
        }
        .animate-sway {
          animation: sway 5s ease-in-out infinite;
        }
      `}</style>
    </div>
  )
};

// 2. THAILAND THEME CONFIG (Teal/Orange, Tropical beaches, Palm trees)
const thailandTheme: DestinationTheme = {
  id: "thailand",
  name: "Tropical Beach Escape",
  flag: "🏝️",
  accentText: "text-teal-600",
  accentBg: "bg-teal-600",
  accentBgLight: "bg-teal-50",
  accentBorder: "border-teal-100",
  accentBorderFocus: "focus:border-teal-500 focus:ring-teal-500",
  primaryButton: "bg-teal-600 hover:bg-teal-700 shadow-teal-600/10",
  appBackground: "bg-[#fcf7ee]", // Soft sandy warm cream tint
  cardBg: "bg-white",
  fontFamily: "font-sans",
  taglineStyle: "text-amber-600 font-bold",
  illustrationText: "🌴 Tropical Coast & Longtail Boat",
  heroGradient: "from-teal-600 via-cyan-500 to-amber-500",
  customIcon: <Anchor className="text-teal-500 animate-pulse" size={14} />,
  isDark: false,
  textPrimary: "text-slate-800",
  textSecondary: "text-slate-500",
  textMuted: "text-slate-400",
  borderStyle: "border-slate-200",
  svgIllustration: (
    <div className="relative w-full h-full overflow-hidden rounded-2xl bg-gradient-to-b from-[#e0f7f6] via-[#fff3e0] to-[#ffe0b2]">
      {/* Radiant warm sun */}
      <div className="absolute right-[15%] top-[10%] w-16 h-16 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full opacity-90 shadow-[0_0_20px_rgba(245,158,11,0.5)]" />
      
      {/* Gentle animated ocean waves */}
      <div className="absolute bottom-0 w-full h-[35%] overflow-hidden">
        <svg className="absolute w-[200%] h-full text-cyan-600/40 bottom-0 left-0 animate-wave-slow" viewBox="0 0 100 20" preserveAspectRatio="none">
          <path d="M 0 10 Q 25 5, 50 10 T 100 10 L 100 20 L 0 20 Z" fill="currentColor" />
        </svg>
        <svg className="absolute w-[200%] h-full text-teal-500/60 bottom-0 left-[-50px] animate-wave-fast" viewBox="0 0 100 20" preserveAspectRatio="none">
          <path d="M 0 12 Q 25 8, 50 12 T 100 12 L 100 20 L 0 20 Z" fill="currentColor" />
        </svg>
        {/* Sand bed */}
        <div className="absolute bottom-0 w-full h-[40%] bg-[#ffe0b2] border-t border-amber-200" />
      </div>

      {/* Longtail Boat silhouette floating */}
      <svg className="absolute bottom-[20%] left-[35%] w-[35%] h-[20%] text-[#4a3118]" viewBox="0 0 120 40" preserveAspectRatio="xMidYMid meet">
        {/* Curved hull */}
        <path d="M 10 20 Q 50 40, 110 20 L 105 10 L 15 10 Z" fill="currentColor" stroke="#331e0b" strokeWidth="1" />
        {/* Longtail propeller stick */}
        <line x1="10" y1="20" x2="-20" y2="35" stroke="#1e293b" strokeWidth="2.5" />
        <circle cx="-20" cy="35" r="3" fill="#64748b" />
        {/* Colorful ribbons at prow */}
        <path d="M 105 10 Q 112 5, 115 10 Q 110 15, 105 10" fill="#ef4444" />
        <path d="M 107 12 Q 114 7, 117 12 Q 112 17, 107 12" fill="#eab308" />
      </svg>
      
      {/* Swaying Palm Tree left */}
      <div className="absolute left-[5%] bottom-[15%] w-24 h-36 origin-bottom animate-palm-sway">
        <svg className="w-full h-full" viewBox="0 0 100 120">
          {/* Curved trunk */}
          <path d="M 20 120 Q 35 70, 45 20" stroke="#78350f" strokeWidth="4.5" fill="none" />
          {/* Palm Fronds */}
          <path d="M 45 20 Q 25 25, 10 35" stroke="#166534" strokeWidth="3" fill="none" />
          <path d="M 45 20 Q 30 10, 15 0" stroke="#15803d" strokeWidth="3.5" fill="none" />
          <path d="M 45 20 Q 55 5, 75 0" stroke="#16a34a" strokeWidth="3" fill="none" />
          <path d="M 45 20 Q 65 25, 80 40" stroke="#15803d" strokeWidth="3" fill="none" />
          <path d="M 45 20 Q 48 35, 45 55" stroke="#166534" strokeWidth="2.5" fill="none" />
          {/* Coconuts */}
          <circle cx="42" cy="24" r="3.5" fill="#451a03" />
          <circle cx="48" cy="22" r="3" fill="#451a03" />
        </svg>
      </div>

      <style>{`
        @keyframes wave-slow {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes wave-fast {
          0% { transform: translateX(-10%); }
          100% { transform: translateX(-60%); }
        }
        @keyframes palm-sway {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(4deg); }
        }
        .animate-wave-slow {
          animation: wave-slow 12s linear infinite;
        }
        .animate-wave-fast {
          animation: wave-fast 8s linear infinite;
        }
        .animate-palm-sway {
          animation: palm-sway 4s ease-in-out infinite;
        }
      `}</style>
    </div>
  )
};

// 3. PARIS THEME CONFIG (Romantic pastels, elegant serif, Eiffel Tower)
const parisTheme: DestinationTheme = {
  id: "paris",
  name: "Parisian Romantic Sunset",
  flag: "🇫🇷",
  accentText: "text-rose-500", 
  accentBg: "bg-rose-500",
  accentBgLight: "bg-rose-50/60",
  accentBorder: "border-rose-100",
  accentBorderFocus: "focus:border-rose-400 focus:ring-rose-400",
  primaryButton: "bg-rose-500 hover:bg-rose-600 shadow-rose-500/10",
  appBackground: "bg-[#fffbf7]", // Soft elegant cream
  cardBg: "bg-white",
  fontFamily: "font-serif tracking-normal",
  taglineStyle: "text-rose-600/90 font-serif italic",
  illustrationText: "🗼 Romantic Eiffel Gold Sunset Silhouette",
  heroGradient: "from-rose-400 via-amber-200 to-pink-500", // Elegant cream, gold, and pink sunset
  customIcon: <Sparkles className="text-rose-400 animate-spin-slow" size={14} />,
  isDark: false,
  textPrimary: "text-slate-800",
  textSecondary: "text-slate-500",
  textMuted: "text-slate-400",
  borderStyle: "border-rose-100/50",
  svgIllustration: (
    <div className="relative w-full h-full overflow-hidden rounded-2xl bg-gradient-to-b from-[#e0e7ff] via-[#fae8ff] to-[#fbcfe8]">
      {/* Pastel violet glow */}
      <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/10 to-pink-500/10" />
      
      {/* Romantic crescent moon and stars */}
      <div className="absolute right-[20%] top-[15%] w-8 h-8 text-purple-600/30 animate-pulse">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 3a9 9 0 1 0 9 9 9.9 9.9 0 0 0-.4-2.7A7 7 0 1 1 14.7 3.4 9.9 9.9 0 0 0 12 3z" />
        </svg>
      </div>

      {/* Tiny sparkling stars */}
      <div className="absolute left-[15%] top-[25%] w-2 h-2 bg-white rounded-full animate-ping-slow" />
      <div className="absolute right-[30%] top-[35%] w-1.5 h-1.5 bg-white rounded-full animate-ping" style={{ animationDelay: "1s" }} />

      {/* Eiffel Tower Silhouette */}
      <svg className="absolute bottom-0 left-[32%] w-[36%] h-[85%] text-[#311c5e] opacity-95" viewBox="0 0 100 120" preserveAspectRatio="xMidYMid meet">
        {/* Base pillars arched */}
        <path d="M 20 120 L 25 110 Q 50 110, 75 110 L 80 120 Z" fill="currentColor" />
        <path d="M 28 110 Q 50 110, 72 110 L 68 85 L 32 85 Z" fill="currentColor" />
        {/* First balcony */}
        <rect x="26" y="81" width="48" height="5" rx="1" fill="currentColor" />
        {/* Second level */}
        <path d="M 33 81 L 39 48 L 61 48 L 67 81 Z" fill="currentColor" />
        <rect x="36" y="44" width="28" height="4" rx="1" fill="currentColor" />
        {/* Top spire structure */}
        <path d="M 42 44 L 46 10 L 54 10 L 58 44 Z" fill="currentColor" />
        <rect x="44" y="6" width="12" height="4" rx="0.5" fill="currentColor" />
        <line x1="50" y1="6" x2="50" y2="-4" stroke="currentColor" strokeWidth="1.5" />
        
        {/* Arched lattice details */}
        <path d="M 35 110 C 45 102, 55 102, 65 110" stroke="#fbcfe8" strokeWidth="1.5" fill="none" />
      </svg>
      
      {/* Soft romantic tree silhouettes in foreground */}
      <svg className="absolute bottom-0 w-full h-[20%] text-[#1a0e36]" viewBox="0 0 100 20" preserveAspectRatio="none">
        <path d="M 0 20 C 10 15, 20 15, 30 20 C 40 16, 50 17, 60 20 C 70 14, 80 15, 90 20 L 100 20 L 100 20 L 0 20" fill="currentColor" />
      </svg>

      <style>{`
        @keyframes ping-slow {
          0%, 100% { opacity: 0.2; transform: scale(0.8); }
          50% { opacity: 1; transform: scale(1.2); }
        }
        .animate-ping-slow {
          animation: ping-slow 4s ease-in-out infinite;
        }
      `}</style>
    </div>
  )
};

// 4. SWITZERLAND THEME CONFIG (Pine greens, Alpine snows, Winter blue)
const switzerlandTheme: DestinationTheme = {
  id: "switzerland",
  name: "Switzerland Snowy Alpine Peaks",
  flag: "🇨🇭",
  accentText: "text-sky-700",
  accentBg: "bg-sky-700",
  accentBgLight: "bg-sky-50",
  accentBorder: "border-sky-100",
  accentBorderFocus: "focus:border-sky-500 focus:ring-sky-500",
  primaryButton: "bg-sky-700 hover:bg-sky-800 shadow-sky-600/10",
  appBackground: "bg-[#f5faff]", // Cool alpine breeze tint
  cardBg: "bg-white",
  fontFamily: "font-mono text-xs", // Tech/minimalist outdoor vibe
  taglineStyle: "text-sky-800/90 font-semibold tracking-wider uppercase text-[10px]",
  illustrationText: "🏔️ Snow-Capped Alpine Mountain Range",
  heroGradient: "from-sky-700 via-blue-600 to-slate-500",
  customIcon: <Snowflake className="text-sky-400 animate-spin-slow" size={14} />,
  isDark: false,
  textPrimary: "text-slate-800",
  textSecondary: "text-slate-500",
  textMuted: "text-slate-400",
  borderStyle: "border-slate-200",
  svgIllustration: (
    <div className="relative w-full h-full overflow-hidden rounded-2xl bg-gradient-to-b from-[#e0f2fe] via-[#bae6fd] to-[#7dd3fc]">
      {/* Distant mountains silhouette */}
      <svg className="absolute bottom-0 w-full h-[75%] text-slate-100 opacity-60" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path d="M 0 100 L 25 35 L 50 65 L 75 40 L 100 100 Z" fill="currentColor" />
      </svg>
      
      {/* Snow mountains in main focus */}
      <svg className="absolute bottom-0 w-full h-[65%] text-slate-300 opacity-95" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path d="M 0 100 L 35 25 L 65 70 L 85 45 L 100 100 Z" fill="currentColor" />
        {/* Snow Peak caps */}
        <path d="M 28 40 L 35 25 L 42 40 Z" fill="#ffffff" />
        <path d="M 79 55 L 85 45 L 91 55 Z" fill="#ffffff" />
      </svg>
      
      {/* Alpine Pine forest tree silhouettes left & right */}
      <svg className="absolute bottom-0 w-full h-[30%] text-[#0f2a4a]" viewBox="0 0 100 40" preserveAspectRatio="none">
        {/* Left cluster */}
        <polygon points="5,40 10,20 15,40" fill="currentColor" />
        <polygon points="12,40 17,15 22,40" fill="currentColor" />
        <polygon points="18,40 22,25 26,40" fill="currentColor" />
        {/* Right cluster */}
        <polygon points="75,40 80,22 85,40" fill="currentColor" />
        <polygon points="82,40 87,12 92,40" fill="currentColor" />
        <polygon points="88,40 92,26 96,40" fill="currentColor" />
      </svg>
      
      {/* Floating high clouds */}
      <div className="absolute top-[15%] left-[10%] w-24 h-6 bg-white/40 rounded-full blur-[2px] animate-cloud-move" />
      <div className="absolute top-[25%] right-[15%] w-16 h-4 bg-white/40 rounded-full blur-[2px] animate-cloud-move-delay" />

      <style>{`
        @keyframes cloud-move {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(10px); }
        }
        @keyframes cloud-move-delay {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(-8px); }
        }
        .animate-cloud-move {
          animation: cloud-move 6s ease-in-out infinite;
        }
        .animate-cloud-move-delay {
          animation: cloud-move-delay 5s ease-in-out infinite;
        }
      `}</style>
    </div>
  )
};

// 5. DUBAI THEME CONFIG (Luxury Golds, Desert lines, Burj skyline)
const dubaiTheme: DestinationTheme = {
  id: "dubai",
  name: "Dubai Golden Sand & Luxury",
  flag: "🇦🇪",
  accentText: "text-amber-500",
  accentBg: "bg-amber-500",
  accentBgLight: "bg-amber-500/10",
  accentBorder: "border-amber-500/20",
  accentBorderFocus: "focus:border-amber-500 focus:ring-amber-500",
  primaryButton: "bg-amber-500 hover:bg-amber-600 shadow-amber-500/20",
  appBackground: "bg-[#0d0d0f]", // Luxury black/charcoal
  cardBg: "bg-[#16161c]/90 border border-amber-500/15 backdrop-blur-md shadow-lg shadow-black/45", // Premium glass cards!
  fontFamily: "font-sans",
  taglineStyle: "text-amber-400 font-extrabold uppercase tracking-wide text-[9.5px]",
  illustrationText: "🏜️ Dubai Luxury Dunes & Spire Skyline",
  heroGradient: "from-amber-600 via-[#1c1917] to-amber-950",
  customIcon: <Crown className="text-amber-500 animate-pulse" size={14} />,
  isDark: true,
  textPrimary: "text-amber-50",
  textSecondary: "text-slate-400",
  textMuted: "text-slate-500",
  borderStyle: "border-slate-800/80",
  svgIllustration: (
    <div className="relative w-full h-full overflow-hidden rounded-2xl bg-gradient-to-b from-[#7c2d12] via-[#d97706] to-[#fed7aa]">
      {/* Giant burning sun at dawn */}
      <div className="absolute left-[20%] top-[30%] w-20 h-20 bg-gradient-to-t from-orange-400 to-yellow-300 rounded-full opacity-80" />
      
      {/* Golden sand dunes in background */}
      <svg className="absolute bottom-0 w-full h-[40%] text-amber-700" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path d="M 0 80 Q 25 50, 60 75 Q 85 90, 100 80 L 100 100 L 0 100 Z" fill="currentColor" opacity="0.8" />
      </svg>
      
      {/* Main sleek skyscrapers silhouette (Burj Khalifa in middle) */}
      <svg className="absolute bottom-0 left-[25%] w-[50%] h-[80%] text-slate-900 opacity-95" viewBox="0 0 100 120" preserveAspectRatio="xMidYMid meet">
        {/* Burj spire */}
        <rect x="47" y="10" width="6" height="110" fill="currentColor" />
        {/* Tapered levels */}
        <rect x="44" y="35" width="12" height="85" fill="currentColor" />
        <rect x="41" y="55" width="18" height="65" fill="currentColor" />
        <rect x="37" y="70" width="26" height="50" fill="currentColor" />
        <rect x="32" y="85" width="36" height="35" fill="currentColor" />
        <rect x="25" y="95" width="50" height="25" fill="currentColor" />
        {/* Spire tip line */}
        <line x1="50" y1="10" x2="50" y2="0" stroke="currentColor" strokeWidth="2" />
        
        {/* Secondary side towers */}
        <rect x="5" y="75" width="12" height="45" fill="currentColor" />
        <polygon points="5,75 11,65 17,75" fill="currentColor" />
        
        <rect x="80" y="65" width="14" height="55" fill="currentColor" />
        <polygon points="80,65 87,55 94,65" fill="currentColor" />
      </svg>

      {/* Foreground warm dune */}
      <svg className="absolute bottom-0 w-full h-[25%] text-amber-900" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path d="M 0 90 Q 45 70, 100 90 L 100 100 L 0 100 Z" fill="currentColor" />
      </svg>

      {/* Golden ambient dust particles */}
      <div className="absolute left-[20%] top-[40%] w-1 h-1 bg-amber-200 rounded-full animate-ping" style={{ animationDelay: "1.5s" }} />
      <div className="absolute right-[25%] top-[20%] w-1.5 h-1.5 bg-amber-300 rounded-full animate-pulse" />
    </div>
  )
};

// 6. DEFAULT WANDERLUST BLUE THEME CONFIG
const defaultTheme: DestinationTheme = {
  id: "default",
  name: "Wanderlust Blue Coast",
  flag: "✈️",
  accentText: "text-blue-600",
  accentBg: "bg-blue-600",
  accentBgLight: "bg-blue-50",
  accentBorder: "border-blue-100",
  accentBorderFocus: "focus:border-blue-500 focus:ring-blue-500",
  primaryButton: "bg-blue-600 hover:bg-blue-700 shadow-blue-600/10",
  appBackground: "bg-[#f0f4f9]",
  cardBg: "bg-white",
  fontFamily: "font-sans",
  taglineStyle: "text-blue-600/90 font-semibold italic",
  illustrationText: "✈️ Wanderlust Worldwide AI Planner",
  heroGradient: "from-blue-600 via-sky-500 to-indigo-700",
  customIcon: <Compass className="text-blue-500 animate-spin-slow" size={14} />,
  isDark: false,
  textPrimary: "text-slate-800",
  textSecondary: "text-slate-500",
  textMuted: "text-slate-400",
  borderStyle: "border-slate-200",
  svgIllustration: (
    <div className="relative w-full h-full overflow-hidden rounded-2xl bg-gradient-to-b from-[#e0f2fe] to-[#eff6ff]">
      {/* Globe drawing outline in white/blue */}
      <svg className="absolute inset-0 m-auto w-[65%] h-[65%] text-blue-200/50" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="2" fill="none" />
        <ellipse cx="50" cy="50" rx="45" ry="18" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <ellipse cx="50" cy="50" rx="18" ry="45" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <line x1="5" y1="50" x2="95" y2="50" stroke="currentColor" strokeWidth="2" />
        <line x1="50" y1="5" x2="50" y2="95" stroke="currentColor" strokeWidth="2" />
      </svg>
      
      {/* Airplane tracing a dashed trail */}
      <div className="absolute w-full h-full">
        <svg className="absolute w-full h-full text-blue-600" viewBox="0 0 120 120">
          {/* Flight Path Arc */}
          <path d="M 15 90 Q 60 20, 105 50" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" fill="none" />
          
          {/* Flying Jet icon */}
          <g transform="translate(100, 47) rotate(25)" className="animate-pulse">
            <path d="M0 -6 L2 -2 L6 -1 L2 1 L0 5 L-2 1 L-6 -1 L-2 -2 Z" fill="currentColor" />
          </g>
        </svg>
      </div>

      {/* Soft floating weather clouds */}
      <svg className="absolute bottom-[10%] left-[10%] w-16 h-8 text-white/80" viewBox="0 0 100 50">
        <path d="M 10 40 Q 25 15, 45 25 Q 65 10, 85 30 L 90 40 Z" fill="currentColor" />
      </svg>
    </div>
  )
};

export const themes = {
  japan: japanTheme,
  thailand: thailandTheme,
  paris: parisTheme,
  switzerland: switzerlandTheme,
  dubai: dubaiTheme,
  default: defaultTheme
};

// Returns matching theme object based on typed search or saved country/city
export function getThemeForDestination(destination: string = ""): DestinationTheme {
  const dest = destination.trim().toLowerCase();
  if (!dest) return defaultTheme;
  
  if (dest.includes("japan") || dest.includes("tokyo") || dest.includes("kyoto") || dest.includes("osaka") || dest.includes("sakura")) {
    return japanTheme;
  }
  if (dest.includes("thailand") || dest.includes("bangkok") || dest.includes("phuket") || dest.includes("krabi") || dest.includes("chiang") || dest.includes("beach")) {
    return thailandTheme;
  }
  if (dest.includes("paris") || dest.includes("france") || dest.includes("romantic") || dest.includes("eiffel")) {
    return parisTheme;
  }
  if (dest.includes("switzerland") || dest.includes("swiss") || dest.includes("alp") || dest.includes("snow") || dest.includes("mountain") || dest.includes("zermatt") || dest.includes("geneva") || dest.includes("reykjavik") || dest.includes("iceland") || dest.includes("banff")) {
    return switzerlandTheme;
  }
  if (dest.includes("dubai") || dest.includes("uae") || dest.includes("emirates") || dest.includes("desert") || dest.includes("gold") || dest.includes("luxury")) {
    return dubaiTheme;
  }
  
  return defaultTheme;
}

// -----------------------------------------------------------------
// Beautiful animated background particle layers representing the weather or culture
// -----------------------------------------------------------------
interface ThemeEffectsProps {
  themeId: string;
}

export function ThemeEffects({ themeId }: ThemeEffectsProps) {
  if (themeId === "switzerland") {
    // Return animated falling snow effects
    return (
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-10 select-none">
        {[...Array(12)].map((_, i) => {
          const size = Math.random() * 5 + 4;
          const left = Math.random() * 100;
          const delay = Math.random() * 5;
          const duration = Math.random() * 6 + 5;
          return (
            <div
              key={i}
              className="absolute text-sky-200/50 leading-none select-none text-xs animate-snow-fall"
              style={{
                left: `${left}%`,
                top: `-15px`,
                fontSize: `${size}px`,
                animationDelay: `${delay}s`,
                animationDuration: `${duration}s`
              }}
            >
              ❄️
            </div>
          );
        })}
        <style>{`
          @keyframes snow-fall {
            0% { transform: translateY(0) rotate(0deg) translateX(0); opacity: 0; }
            10% { opacity: 0.8; }
            90% { opacity: 0.8; }
            100% { transform: translateY(850px) rotate(360deg) translateX(15px); opacity: 0; }
          }
          .animate-snow-fall {
            animation: snow-fall linear infinite;
          }
        `}</style>
      </div>
    );
  }

  if (themeId === "japan") {
    // Return falling sakura petal particles
    return (
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-10 select-none">
        {[...Array(12)].map((_, i) => {
          const left = Math.random() * 100;
          const delay = Math.random() * 6;
          const duration = Math.random() * 8 + 6;
          const size = Math.random() * 6 + 4;
          return (
            <div
              key={i}
              className="absolute text-rose-300/60 leading-none select-none animate-sakura-fall"
              style={{
                left: `${left}%`,
                top: `-15px`,
                fontSize: `${size}px`,
                animationDelay: `${delay}s`,
                animationDuration: `${duration}s`
              }}
            >
              🌸
            </div>
          );
        })}
        <style>{`
          @keyframes sakura-fall {
            0% { transform: translateY(0) rotate(0deg) translateX(0); opacity: 0; }
            10% { opacity: 0.9; }
            90% { opacity: 0.9; }
            100% { transform: translateY(850px) rotate(450deg) translateX(-30px); opacity: 0; }
          }
          .animate-sakura-fall {
            animation: sakura-fall linear infinite;
          }
        `}</style>
      </div>
    );
  }

  if (themeId === "dubai") {
    // Return sparkling gold dust floating particles
    return (
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-10 select-none">
        {[...Array(15)].map((_, i) => {
          const left = Math.random() * 100;
          const top = Math.random() * 100;
          const delay = Math.random() * 4;
          const duration = Math.random() * 3 + 2;
          const size = Math.random() * 4 + 2;
          return (
            <div
              key={i}
              className="absolute bg-gradient-to-tr from-amber-300 to-yellow-100 rounded-full opacity-0 animate-gold-shimmer shadow-[0_0_8px_#f59e0b]"
              style={{
                left: `${left}%`,
                top: `${top}%`,
                width: `${size}px`,
                height: `${size}px`,
                animationDelay: `${delay}s`,
                animationDuration: `${duration}s`
              }}
            />
          );
        })}
        <style>{`
          @keyframes gold-shimmer {
            0%, 100% { opacity: 0; transform: scale(0.5) translateY(0); }
            50% { opacity: 0.85; transform: scale(1.2) translateY(-10px); }
          }
          .animate-gold-shimmer {
            animation: gold-shimmer ease-in-out infinite;
          }
        `}</style>
      </div>
    );
  }

  if (themeId === "paris") {
    // Return romantic twinkling starry overlay
    return (
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-10 select-none">
        {[...Array(12)].map((_, i) => {
          const left = Math.random() * 100;
          const top = Math.random() * 40; // Twinkle only in sky
          const delay = Math.random() * 5;
          const duration = Math.random() * 2.5 + 1.5;
          return (
            <div
              key={i}
              className="absolute text-[8px] text-yellow-100/70 select-none animate-star-twinkle"
              style={{
                left: `${left}%`,
                top: `${top}%`,
                animationDelay: `${delay}s`,
                animationDuration: `${duration}s`
              }}
            >
              ✨
            </div>
          );
        })}
        <style>{`
          @keyframes star-twinkle {
            0%, 100% { opacity: 0.1; transform: scale(0.8); }
            50% { opacity: 0.95; transform: scale(1.3); }
          }
          .animate-star-twinkle {
            animation: star-twinkle ease-in-out infinite;
          }
        `}</style>
      </div>
    );
  }

  if (themeId === "thailand") {
    // Return tiny floating sunshine shimmer particles
    return (
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-10 select-none">
        {[...Array(8)].map((_, i) => {
          const left = Math.random() * 100;
          const top = Math.random() * 100;
          const delay = Math.random() * 6;
          const duration = Math.random() * 4 + 3;
          const size = Math.random() * 8 + 4;
          return (
            <div
              key={i}
              className="absolute text-amber-200/40 select-none animate-sun-drift text-xs"
              style={{
                left: `${left}%`,
                top: `${top}%`,
                fontSize: `${size}px`,
                animationDelay: `${delay}s`,
                animationDuration: `${duration}s`
              }}
            >
              ☀️
            </div>
          );
        })}
        <style>{`
          @keyframes sun-drift {
            0%, 100% { opacity: 0.1; transform: scale(0.9) translate(0, 0); }
            50% { opacity: 0.5; transform: scale(1.1) translate(15px, -15px); }
          }
          .animate-sun-drift {
            animation: sun-drift ease-in-out infinite;
          }
        `}</style>
      </div>
    );
  }

  // Default: Return light drifting white clouds
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-10 select-none">
      {[...Array(4)].map((_, i) => {
        const top = Math.random() * 30 + 5;
        const delay = Math.random() * 10;
        const duration = Math.random() * 15 + 20;
        const scale = Math.random() * 0.4 + 0.6;
        return (
          <div
            key={i}
            className="absolute text-white/35 leading-none select-none text-[32px] animate-cloud-drift font-semibold"
            style={{
              left: `-80px`,
              top: `${top}%`,
              transform: `scale(${scale})`,
              animationDelay: `${delay}s`,
              animationDuration: `${duration}s`
            }}
          >
            ☁️
          </div>
        );
      })}
      <style>{`
        @keyframes cloud-drift {
          0% { transform: translateX(0); opacity: 0; }
          15% { opacity: 0.45; }
          85% { opacity: 0.45; }
          100% { transform: translateX(450px); opacity: 0; }
        }
        .animate-cloud-drift {
          animation: cloud-drift linear infinite;
        }
      `}</style>
    </div>
  );
}
