import { motion } from "motion/react";
import { ArrowLeft, Trash2, Calendar, Users, Briefcase, Compass, ChevronRight } from "lucide-react";
import { TravelPlan } from "../types";

interface SavedTripsViewProps {
  savedTrips: TravelPlan[];
  onLoadTrip: (trip: TravelPlan) => void;
  onDeleteTrip: (id: string) => void;
  onBack: () => void;
}

export default function SavedTripsView({ 
  savedTrips, 
  onLoadTrip, 
  onDeleteTrip, 
  onBack 
}: SavedTripsViewProps) {
  return (
    <div className="w-full h-full bg-[#f0f4f9] flex flex-col p-5 overflow-y-auto scrollbar-none">
      {/* Title Header */}
      <div className="flex items-center gap-3 mb-6 mt-2">
        <button
          onClick={onBack}
          className="p-2 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 hover:border-slate-300 transition text-slate-500 hover:text-slate-800 cursor-pointer shadow-sm"
        >
          <ArrowLeft size={16} />
        </button>
        <div>
          <h2 className="text-lg font-black text-slate-800 font-display">Your Saved Trips</h2>
          <p className="text-[11px] text-slate-400 font-bold uppercase">Offline Archive Database</p>
        </div>
      </div>

      {savedTrips.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center p-6 space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-blue-600 shadow-sm">
            <Compass className="w-8 h-8 animate-spin-slow text-slate-400" />
          </div>
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-slate-700">No trips compiled yet</h3>
            <p className="text-xs text-slate-500 max-w-[240px]">
              Go back and fill out your travel preferences. Once generated, save them to access offline here anytime.
            </p>
          </div>
          <button
            onClick={onBack}
            className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition cursor-pointer shadow-sm"
          >
            Create New Plan
          </button>
        </div>
      ) : (
        <div className="flex-1 space-y-3.5 pb-6">
          {savedTrips.map((trip) => {
            const daysCount = trip.itinerary?.length || 0;
            const budgetTotal = trip.budget?.total || 0;
            return (
              <motion.div
                key={trip.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white hover:bg-slate-50/50 border border-slate-200 rounded-2xl p-4 flex flex-col justify-between hover:border-slate-300 transition shadow-sm group relative"
              >
                {/* Delete button (upper right) */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    if (trip.id) onDeleteTrip(trip.id);
                  }}
                  className="absolute top-4 right-4 p-2 bg-slate-50 border border-slate-200 hover:bg-red-50 hover:border-red-200 hover:text-red-600 text-slate-400 rounded-xl transition cursor-pointer z-10 shadow-sm"
                  title="Delete saved trip"
                >
                  <Trash2 size={13} />
                </button>

                {/* Main Card Content Clickable to Load */}
                <div 
                  onClick={() => onLoadTrip(trip)}
                  className="cursor-pointer space-y-3"
                >
                  <div>
                    <span className="text-[10px] text-blue-600 font-bold tracking-wide uppercase px-2 py-0.5 bg-blue-50 rounded border border-blue-100">
                      Saved
                    </span>
                    <h4 className="text-sm font-black text-slate-800 mt-2 group-hover:text-blue-600 transition pr-8 truncate font-display">
                      {trip.destination}
                    </h4>
                    <p className="text-[11px] text-slate-500 italic line-clamp-1 mt-0.5">
                      "{trip.tagline}"
                    </p>
                  </div>

                  {/* Horizontal Meta Row */}
                  <div className="flex flex-wrap gap-x-4 gap-y-2 pt-1 text-[11px] text-slate-500 border-t border-slate-100">
                    <span className="flex items-center gap-1">
                      <Calendar size={11} className="text-blue-600" />
                      <span>{daysCount} Days</span>
                    </span>
                    <span className="flex items-center gap-1">
                      <Briefcase size={11} className="text-blue-600" />
                      <span>{trip.seasonInfo?.weather ? "Custom Season" : "Any season"}</span>
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="font-bold text-blue-600">${budgetTotal} USD</span>
                    </span>
                  </div>

                  {/* Continue/View CTA bar */}
                  <div className="flex items-center justify-between pt-2.5 text-[11px] text-blue-600 font-bold group-hover:underline">
                    <span>Retrieve Itinerary</span>
                    <ChevronRight size={12} className="group-hover:translate-x-0.5 transition-transform text-blue-600" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
