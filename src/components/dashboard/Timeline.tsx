"use client";

import React from "react";
import { motion } from "framer-motion";
import { Plus, Minus, LayoutGrid, List, Columns2 } from "lucide-react";
import { cn } from "@/lib/utils";

const timePoints = [
  "12:30", "12:35", "12:40", "12:45", "12:50", "12:55", "13:00", "13:05", "13:10", "13:15", "13:20", "13:25", "13:30"
];

export const Timeline = () => {
  return (
    <div className="fixed top-36 left-8 right-8 z-30 flex items-center gap-3 animate-in fade-in slide-in-from-top-4 duration-1000">
      {/* Zoom Controls */}
      <div className="glass-premium rounded-2xl flex items-center shadow-[0_4px_24px_rgba(0,0,0,0.04)] border border-white/60">
        <button className="p-3.5 hover:bg-white/40 rounded-l-2xl transition-all border-r border-white/40 active:scale-95">
          <Plus size={16} strokeWidth={3} className="text-gray-600" />
        </button>
        <button className="p-3.5 hover:bg-white/40 rounded-r-2xl transition-all active:scale-95">
          <Minus size={16} strokeWidth={3} className="text-gray-600" />
        </button>
      </div>

      {/* Main Timeline Card */}
      <div className="flex-1 glass-premium rounded-3xl p-4 px-12 relative flex items-center justify-between shadow-[0_8px_32px_rgba(0,0,0,0.06)] border border-white/60 overflow-hidden h-20">
        {/* Highlighted Blue Range */}
        <div className="absolute left-[33%] right-[48%] top-1/2 -translate-y-1/2 h-16 bg-blue-500/5 rounded-2xl border-l border-r border-blue-500/20 z-0 flex items-center justify-center backdrop-blur-[2px]">
           <div className="absolute -top-3 px-3 py-1 bg-blue-600 text-white text-[10px] font-black rounded-full shadow-lg shadow-blue-500/20 tracking-tighter">LIVE: 100+</div>
        </div>

        {timePoints.map((time, i) => (
          <div key={time} className="relative flex flex-col items-center gap-4 z-10">
            {/* Dots above time markers */}
            <div className={cn(
              "w-1.5 h-1.5 rounded-full transition-all duration-500",
              i === 2 || i === 7 ? "bg-pink-500 shadow-[0_0_8px_rgba(236,72,153,0.4)] scale-110" : 
              i % 2 === 0 ? "bg-pink-500/20" : "bg-green-500/20"
            )} />

            <div className="flex flex-col items-center gap-2">
               <span className={cn(
                 "text-[10px] font-extrabold tracking-tight transition-colors",
                 i === 5 ? "text-blue-600" : "text-gray-400"
               )}>{time}</span>
               <div className={cn("w-0.5 h-1.5 rounded-full", i === 5 ? "bg-blue-500" : "bg-gray-200")} />
            </div>
          </div>
        ))}
      </div>

      {/* View Controls */}
      <div className="glass-premium rounded-2xl flex items-center shadow-[0_4px_24px_rgba(0,0,0,0.04)] border border-white/60">
        <button className="p-3.5 bg-white/90 rounded-l-2xl shadow-sm text-gray-900 border-r border-white/40 active:scale-95">
          <LayoutGrid size={18} strokeWidth={2.5} />
        </button>
        <button className="p-3.5 hover:bg-white/40 rounded-r-2xl transition-all text-gray-400 active:scale-95">
          <Columns2 size={18} strokeWidth={2.5} />
        </button>
      </div>
    </div>
  );
};
