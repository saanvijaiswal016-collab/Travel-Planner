import React, { useState, useEffect } from "react";
import { Smartphone, Monitor, Wifi, Battery, Signal } from "lucide-react";

interface PhoneContainerProps {
  children: React.ReactNode;
}

export default function PhoneContainer({ children }: PhoneContainerProps) {
  const [isMobileMode, setIsMobileMode] = useState<boolean>(true);
  const [timeString, setTimeString] = useState<string>("12:00");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      let hours = now.getHours();
      const minutes = now.getMinutes().toString().padStart(2, "0");
      const ampm = hours >= 12 ? "PM" : "AM";
      hours = hours % 12 || 12;
      setTimeString(`${hours}:${minutes} ${ampm}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000 * 60);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[#f0f4f9] flex flex-col items-center justify-center p-2 sm:p-6 text-slate-800 transition-all duration-300">
      {/* Device Mode Toggle Bar */}
      <div className="w-full max-w-md mb-4 flex items-center justify-between bg-white border border-slate-200 rounded-2xl px-4 py-2 text-xs text-slate-600 font-sans shadow-sm">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-pulse" />
          <span className="font-bold text-slate-800">Atlas Travel Companion Emulator</span>
        </div>
        <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200">
          <button
            onClick={() => setIsMobileMode(true)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
              isMobileMode
                ? "bg-blue-600 text-white font-medium shadow"
                : "hover:text-slate-800 text-slate-500"
            }`}
          >
            <Smartphone size={13} />
            <span>Mobile Device</span>
          </button>
          <button
            onClick={() => setIsMobileMode(false)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
              !isMobileMode
                ? "bg-blue-600 text-white font-medium shadow"
                : "hover:text-slate-800 text-slate-500"
            }`}
          >
            <Monitor size={13} />
            <span>Responsive Web</span>
          </button>
        </div>
      </div>

      {isMobileMode ? (
        /* Smartphone Hardware Shell mockup */
        <div className="relative w-full max-w-[400px] h-[820px] bg-slate-900 rounded-[50px] p-3.5 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.15)] border-4 border-slate-800 flex flex-col overflow-hidden ring-1 ring-slate-700/30">
          {/* Speaker, camera notch */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-36 h-6 bg-slate-900 rounded-b-2xl z-50 flex items-center justify-center">
            <div className="w-12 h-1 bg-slate-800 rounded-full mb-1.5" />
            <div className="w-2.5 h-2.5 bg-slate-950 rounded-full mb-1.5 ml-2 border border-slate-800" />
          </div>

          {/* Screen Content Wrapper */}
          <div className="relative w-full h-full bg-[#f0f4f9] rounded-[38px] overflow-hidden flex flex-col border border-slate-100">
            {/* Status Bar */}
            <div className="h-10 px-6 pt-2 bg-white/80 backdrop-blur flex items-center justify-between text-[11.5px] text-slate-600 font-medium select-none z-40 border-b border-slate-100">
              <span>{timeString}</span>
              <div className="flex items-center gap-1.5">
                <Signal size={12} className="text-slate-600" />
                <Wifi size={12} className="text-slate-600" />
                <Battery size={13} className="opacity-90 text-slate-600" />
              </div>
            </div>

            {/* App Internal Viewport */}
            <div className="flex-1 flex flex-col overflow-hidden relative">
              {children}
            </div>

            {/* Simulated Android Home Indicator */}
            <div className="h-6 w-full bg-white/40 backdrop-blur-sm flex items-center justify-center z-40">
              <div className="w-28 h-1 bg-slate-400/60 rounded-full" />
            </div>
          </div>
        </div>
      ) : (
        /* Fullscreen responsive mockup with visual bounds */
        <div className="w-full max-w-5xl h-[820px] bg-[#f0f4f9] rounded-3xl overflow-hidden border border-slate-200 shadow-xl flex flex-col relative ring-1 ring-slate-100">
          <div className="h-10 px-6 bg-white flex items-center justify-between border-b border-slate-200 text-xs text-slate-500">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
            </div>
            <div className="bg-slate-50 px-8 py-1 rounded-md border border-slate-250 w-96 text-center truncate font-medium text-slate-600">
              https://atlas.ai/dashboard
            </div>
            <div className="flex items-center gap-1 font-medium">
              <Wifi size={12} className="text-blue-600" />
              <span>Connected</span>
            </div>
          </div>
          <div className="flex-1 flex flex-col overflow-hidden bg-[#f0f4f9]">
            {children}
          </div>
        </div>
      )}
    </div>
  );
}
