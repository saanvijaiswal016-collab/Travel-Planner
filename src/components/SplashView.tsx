import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Compass } from "lucide-react";

interface SplashViewProps {
  onComplete: () => void;
}

export default function SplashView({ onComplete }: SplashViewProps) {
  const [showLogo, setShowLogo] = useState(false);
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    // 1.0s: Fade in the logo & tagline
    const logoTimer = setTimeout(() => {
      setShowLogo(true);
    }, 1000);

    // 2.2s: Begin the exit transition (crossfade to welcome)
    const completeTimer = setTimeout(() => {
      setIsFadingOut(true);
      // Wait for exit transition to complete before triggering main state screen update
      setTimeout(() => {
        onComplete();
      }, 400);
    }, 2200);

    return () => {
      clearTimeout(logoTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isFadingOut && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className="w-full h-full bg-[#030307] flex flex-col justify-between p-8 relative overflow-hidden select-none text-white z-50"
        >
          {/* Pure CSS keyframe animations */}
          <style>{`
            @keyframes rotateGlobe {
              0% {
                transform: translate3d(0, 0, 0);
              }
              100% {
                transform: translate3d(-50%, 0, 0);
              }
            }
            @keyframes pulseGlow {
              0%, 100% {
                transform: scale(1);
                opacity: 0.3;
              }
              50% {
                transform: scale(1.15);
                opacity: 0.55;
              }
            }
            @keyframes earthZoom {
              0% {
                transform: scale(0.9);
                opacity: 0;
              }
              25% {
                transform: scale(1.05);
                opacity: 1;
              }
              68% {
                transform: scale(1.05);
              }
              100% {
                transform: scale(0.9);
              }
            }
            @keyframes planeOrbitCircle {
              0% {
                transform: rotate(45deg) translate3d(65px, 0, 0) rotate(90deg) scale(0.7);
                opacity: 0;
              }
              12% {
                opacity: 1;
              }
              50% {
                transform: rotate(225deg) translate3d(75px, 0, 0) rotate(90deg) scale(1.2);
              }
              88% {
                opacity: 1;
              }
              100% {
                transform: rotate(405deg) translate3d(65px, 0, 0) rotate(90deg) scale(0.7);
                opacity: 0;
              }
            }
            @keyframes dashPath {
              to {
                stroke-dashoffset: -20;
              }
            }
          `}</style>

          {/* Deep Space & Nebulae Overlay */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#0b0e1a_0%,#030307_100%)] z-0" />
          <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 opacity-40">
            <div className="absolute w-[180%] h-[180%] top-[-40%] left-[-40%] bg-[radial-gradient(circle_at_35%_45%,rgba(99,102,241,0.12)_0%,transparent_40%),radial-gradient(circle_at_65%_55%,rgba(236,72,153,0.08)_0%,transparent_35%)] filter blur-3xl" />
          </div>

          {/* Twinkling Space Stars */}
          <div className="absolute inset-0 opacity-55 pointer-events-none z-0">
            {Array.from({ length: 25 }).map((_, i) => (
              <div
                key={i}
                className="absolute bg-white rounded-full animate-pulse"
                style={{
                  width: i % 3 === 0 ? "2px" : "1px",
                  height: i % 3 === 0 ? "2px" : "1px",
                  left: `${(i * 17) % 100}%`,
                  top: `${(i * 23) % 100}%`,
                  animationDuration: `${1.5 + (i % 3) * 1.2}s`,
                  animationDelay: `${i * 0.15}s`,
                }}
              />
            ))}
          </div>

          {/* Spacer */}
          <div />

          {/* CENTERPIECE: Rotating Earth with orbiting plane */}
          <div className="relative flex flex-col items-center justify-center z-10 my-auto">
            {/* Atmosphere Outer Blue Glow */}
            <div 
              className="absolute w-40 h-40 rounded-full bg-blue-500/20 blur-2xl pointer-events-none"
              style={{ animation: "pulseGlow 2.5s ease-in-out infinite" }}
            />
            
            {/* The 3D rotating Earth Sphere */}
            <div 
              className="relative w-32 h-32 rounded-full overflow-hidden border border-blue-500/30 shadow-[inset_-12px_-12px_32px_rgba(0,0,0,0.85),0_0_18px_rgba(59,130,246,0.4)] bg-[#091020] z-10"
              style={{ animation: "earthZoom 2.2s cubic-bezier(0.25, 1, 0.5, 1) forwards" }}
            >
              {/* Continental Map lines moving to simulate rotation */}
              <div 
                className="absolute inset-0 flex opacity-75"
                style={{ animation: "rotateGlobe 14s linear infinite" }}
              >
                <svg className="w-[200%] h-full shrink-0" viewBox="0 0 200 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Stylized continent vectors */}
                  <path d="M10 25 Q15 15 25 20 T35 30 T55 15 T70 25 T85 40 T95 25 T110 30 T130 20 T150 35 T170 30 T190 15 L200 100 L0 100 Z" fill="#10b981" opacity="0.65" />
                  <path d="M5 40 Q20 30 35 40 T65 35 T85 50 T105 40 T135 45 T155 35 T185 50 L200 100 L0 100 Z" fill="#047857" opacity="0.55" />
                  <circle cx="30" cy="35" r="10" fill="#34d399" opacity="0.6" />
                  <circle cx="85" cy="30" r="12" fill="#34d399" opacity="0.6" />
                  <circle cx="140" cy="40" r="9" fill="#34d399" opacity="0.6" />
                  <circle cx="175" cy="25" r="13" fill="#059669" opacity="0.5" />
                  {/* Seamless loop second tile */}
                  <g transform="translate(100, 0)">
                    <path d="M10 25 Q15 15 25 20 T35 30 T55 15 T70 25 T85 40 T95 25 T110 30 T130 20 T150 35 T170 30 T190 15 L200 100 L0 100 Z" fill="#10b981" opacity="0.65" />
                    <path d="M5 40 Q20 30 35 40 T65 35 T85 50 T105 40 T135 45 T155 35 T185 50 L200 100 L0 100 Z" fill="#047857" opacity="0.55" />
                    <circle cx="30" cy="35" r="10" fill="#34d399" opacity="0.6" />
                    <circle cx="85" cy="30" r="12" fill="#34d399" opacity="0.6" />
                    <circle cx="140" cy="40" r="9" fill="#34d399" opacity="0.6" />
                    <circle cx="175" cy="25" r="13" fill="#059669" opacity="0.5" />
                  </g>
                </svg>
              </div>
              {/* Highlight and Deep Shadow */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_35%_35%,rgba(255,255,255,0.18)_0%,rgba(0,0,0,0.65)_70%,rgba(0,0,0,0.98)_100%)] pointer-events-none" />
            </div>

            {/* Orbiting Plane Container */}
            <div className="absolute inset-0 w-64 h-64 -translate-y-4 pointer-events-none flex items-center justify-center z-20">
              {/* Tilted elliptical flight path */}
              <svg 
                className="absolute w-56 h-28 overflow-visible opacity-35 text-sky-400" 
                viewBox="0 0 100 50" 
                style={{ transform: "rotateX(60deg) rotateY(-15deg)" }}
              >
                <ellipse 
                  cx="50" 
                  cy="25" 
                  rx="48" 
                  ry="23" 
                  stroke="currentColor" 
                  strokeWidth="1.2" 
                  strokeDasharray="4 3" 
                  fill="none"
                  style={{ animation: "dashPath 15s linear infinite" }}
                />
              </svg>

              {/* Airplane flying circular path aligned with tilted coordinate system */}
              <div 
                className="absolute w-full h-full"
                style={{ transform: "rotateX(60deg) rotateY(-15deg)" }}
              >
                <div 
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full"
                  style={{ animation: "planeOrbitCircle 2.2s cubic-bezier(0.2, 0.8, 0.2, 1) forwards" }}
                >
                  <svg 
                    width="14" 
                    height="14" 
                    viewBox="0 0 24 24" 
                    fill="white" 
                    className="drop-shadow-[0_1.5px_4px_rgba(56,189,248,0.9)]"
                    style={{ transform: "rotate(90deg)" }}
                  >
                    <path d="M21 16V14L13 9V3.5A1.5 1.5 0 0 0 11.5 2A1.5 1.5 0 0 0 10 3.5V9L2 14V16L10 13.5V19L8 20.5V22L11.5 21L15 22V20.5L13 19V13.5L21 16Z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* LOWER LOGO BRANDING */}
          <div className="h-32 flex flex-col justify-center items-center z-10 text-center pb-4">
            <AnimatePresence>
              {showLogo && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="space-y-3 flex flex-col items-center"
                >
                  {/* Minimalist Premium Atlas Logo */}
                  <div className="flex items-center gap-3">
                    <svg className="w-10 h-10 text-indigo-400" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                      {/* Outer dotted orbit representing globe */}
                      <circle cx="50" cy="50" r="44" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" className="opacity-40" />
                      {/* Main compass/globe outline */}
                      <circle cx="50" cy="50" r="36" stroke="currentColor" strokeWidth="3" />
                      {/* Mountain Peak silhouette in background */}
                      <path d="M28 62 L43 40 L53 52 L68 32 L78 62 Z" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
                      {/* Subtle location pin nested at the center */}
                      <path d="M50 22 C43 22 38 27 38 34 C38 43 50 56 50 56 C50 56 62 43 62 34 C62 27 57 22 50 22 Z" stroke="currentColor" strokeWidth="3" fill="#030307" strokeLinejoin="round" />
                      <circle cx="50" cy="32" r="3" fill="currentColor" />
                    </svg>
                    <h1 className="text-4xl font-black tracking-widest font-display text-white">
                      ATLAS
                    </h1>
                  </div>
                  <p className="text-[11px] text-slate-300 font-bold tracking-wide max-w-[280px]">
                    Travel like a local, not like a tourist.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
