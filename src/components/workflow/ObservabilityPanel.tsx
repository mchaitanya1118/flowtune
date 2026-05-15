"use client";

import React from "react";
import { motion } from "framer-motion";
import { Activity, Zap, ShieldAlert, BarChart3, Clock, ArrowUpRight, TrendingUp, AlertTriangle } from "lucide-react";
import { useWorkflowStore } from "@/store/workflowStore";
import { cn } from "@/lib/utils";

export const ObservabilityPanel = () => {
  const { nodes } = useWorkflowStore();

  const metrics = [
    { label: "Throughput", value: "1.2M", unit: "req/min", change: "+12.4%", icon: Zap, color: "text-amber-400" },
    { label: "Avg Latency", value: "42", unit: "ms", change: "-2.1ms", icon: Clock, color: "text-emerald-400" },
    { label: "Error Rate", value: "0.04", unit: "%", change: "+0.01%", icon: AlertTriangle, color: "text-red-400" },
  ];

  return (
    <motion.div
      initial={{ x: 300, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 300, opacity: 0 }}
      className="absolute top-24 right-8 bottom-8 w-[320px] bg-[#0B0E14]/90 backdrop-blur-2xl rounded-[2rem] border border-white/5 flex flex-col z-[100] shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden"
    >
      <div className="p-6 border-b border-white/5 bg-white/[0.02]">
         <div className="flex items-center justify-between mb-1">
            <h3 className="text-[12px] font-black text-white uppercase tracking-widest">Observability</h3>
            <div className="flex items-center gap-1.5">
               <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
               <span className="text-[9px] font-bold text-emerald-500 uppercase tracking-widest">Live</span>
            </div>
         </div>
         <p className="text-[9px] text-slate-500 font-medium uppercase tracking-widest">Enterprise Monitoring Stack</p>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar p-6 space-y-6">
        {/* Real-time Metrics */}
        <div className="space-y-3">
           {metrics.map((m, i) => (
             <div key={i} className="p-4 bg-white/5 border border-white/5 rounded-2xl group hover:bg-white/[0.08] transition-all">
                <div className="flex items-center justify-between mb-2">
                   <div className="flex items-center gap-2">
                      <m.icon size={14} className={m.color} />
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{m.label}</span>
                   </div>
                   <span className={cn("text-[9px] font-black tracking-tight", m.change.startsWith('+') ? "text-red-400" : "text-emerald-400")}>
                      {m.change}
                   </span>
                </div>
                <div className="flex items-baseline gap-1">
                   <span className="text-2xl font-black text-white tracking-tighter">{m.value}</span>
                   <span className="text-[10px] font-bold text-slate-500 uppercase">{m.unit}</span>
                </div>
             </div>
           ))}
        </div>

        {/* AI Incident Detection */}
        <div className="space-y-4">
           <div className="flex items-center justify-between px-2">
              <span className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em]">AI Insights</span>
              <ShieldAlert size={14} className="text-purple-400" />
           </div>
           
           <div className="p-4 bg-purple-500/10 border border-purple-500/20 rounded-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-2 opacity-20">
                 <TrendingUp size={40} className="text-purple-500" />
              </div>
              <p className="text-[11px] font-bold text-purple-200 leading-relaxed relative z-10">
                 Traffic spike detected in <span className="text-white">us-east-1</span>. Auto-scaling EC2 instances by 40% to maintain latency.
              </p>
              <div className="mt-3 flex items-center gap-2">
                 <div className="px-2 py-0.5 bg-purple-500 text-white text-[8px] font-black rounded uppercase tracking-widest">Auto-Healed</div>
                 <span className="text-[8px] text-slate-500 font-bold uppercase">2m ago</span>
              </div>
           </div>
        </div>

        {/* Latency Heatmap Simulation */}
        <div className="space-y-3">
           <span className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em] px-2">Global Heatmap</span>
           <div className="grid grid-cols-6 gap-1 p-2 bg-white/5 rounded-xl">
              {Array.from({ length: 24 }).map((_, i) => (
                <div 
                  key={i} 
                  className={cn(
                    "h-4 rounded-sm transition-colors",
                    i % 7 === 0 ? "bg-red-500/60" : 
                    i % 5 === 0 ? "bg-amber-500/40" : 
                    "bg-emerald-500/20"
                  )} 
                />
              ))}
           </div>
        </div>
      </div>

      <div className="p-4 bg-white/[0.02] border-t border-white/5">
         <button className="w-full py-3 bg-white/5 hover:bg-white/10 rounded-xl border border-white/5 flex items-center justify-center gap-2 transition-all">
            <BarChart3 size={14} className="text-slate-400" />
            <span className="text-[10px] font-black text-white uppercase tracking-widest">Full Metrics View</span>
         </button>
      </div>
    </motion.div>
  );
};
