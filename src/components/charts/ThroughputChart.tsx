"use client";

import React from "react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from "recharts";
import { motion } from "framer-motion";
import { Activity, AlertCircle, Server } from "lucide-react";

const data = [
  { time: "12:30", high: 150, medium: 200, low: 100 },
  { time: "12:35", high: 180, medium: 150, low: 120 },
  { time: "12:40", high: 220, medium: 180, low: 140 },
  { time: "12:45", high: 190, medium: 210, low: 110 },
  { time: "12:50", high: 250, medium: 230, low: 130 },
  { time: "12:55", high: 210, medium: 190, low: 150 },
  { time: "13:00", high: 280, medium: 240, low: 160 },
  { time: "13:05", high: 240, medium: 220, low: 140 },
  { time: "13:10", high: 260, medium: 250, low: 170 },
  { time: "13:15", high: 230, medium: 210, low: 150 },
];

export const ThroughputChart = () => {
  return (
    <motion.div 
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="glass rounded-3xl p-6 flex-1 relative min-h-[350px] border-white/60"
    >
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-gray-700">
             <Server size={16} />
          </div>
          <h2 className="text-lg font-bold text-gray-800 tracking-tight">TCP Throughput</h2>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
             <div className="w-2 h-2 rounded-full bg-pink-400" />
             <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">High</span>
             <span className="text-sm font-bold text-gray-800">439</span>
          </div>
          <div className="flex items-center gap-2">
             <div className="w-2 h-2 rounded-full bg-orange-400" />
             <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Medium</span>
             <span className="text-sm font-bold text-gray-800">146</span>
          </div>
          <div className="flex items-center gap-2">
             <div className="w-2 h-2 rounded-full bg-blue-500" />
             <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Low</span>
             <span className="text-sm font-bold text-gray-800">2.3k</span>
          </div>
        </div>
      </div>

      <div className="h-[200px] w-full relative">
        {/* Vertical Dashed Line */}
        <div className="absolute left-[25%] top-0 bottom-[30px] border-l border-dashed border-blue-400 opacity-50 z-0" />
        
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barGap={0} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
            <CartesianGrid vertical={false} stroke="#f1f5f9" strokeDasharray="3 3" />
            <XAxis 
              dataKey="time" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 10, fill: "#94a3b8", fontWeight: 700 }}
              dy={10}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 10, fill: "#94a3b8", fontWeight: 700 }}
            />
            <Tooltip 
              cursor={{ fill: 'rgba(0,0,0,0.02)' }}
              contentStyle={{ 
                backgroundColor: "rgba(255, 255, 255, 0.9)", 
                backdropFilter: "blur(12px)", 
                borderRadius: "16px", 
                border: "1px solid rgba(255, 255, 255, 0.5)",
                boxShadow: "0 10px 30px rgba(0,0,0,0.05)"
              }}
            />
            <Bar dataKey="low" stackId="a" fill="#3b82f6" radius={[0, 0, 0, 0]} barSize={6} />
            <Bar dataKey="medium" stackId="a" fill="#fb923c" radius={[0, 0, 0, 0]} barSize={6} />
            <Bar dataKey="high" stackId="a" fill="#f472b6" radius={[2, 2, 0, 0]} barSize={6} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Floating Alert Card */}
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="absolute top-[15%] left-[20%] glass rounded-2xl p-4 px-6 shadow-2xl border-white/80 flex flex-col items-center gap-1 z-10"
      >
         <div className="flex items-center gap-2 mb-1">
            <div className="p-1 bg-blue-100 rounded-lg">
               <AlertCircle size={14} className="text-blue-600 fill-blue-600/20" />
            </div>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Alerts</span>
         </div>
         <span className="text-3xl font-bold text-gray-800">52</span>
         <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Excellent</span>
      </motion.div>
    </motion.div>
  );
};
