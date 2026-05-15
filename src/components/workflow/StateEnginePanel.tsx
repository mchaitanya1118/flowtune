"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Activity, History, AlertCircle, RefreshCw, CheckCircle2 } from "lucide-react";
import { useWorkflowStore } from "@/store/workflowStore";
import { cn } from "@/lib/utils";

export const StateEnginePanel = () => {
  const { isStateEngineOpen, setIsStateEngineOpen, history, driftDetected, scanInfrastructure, isScanning } = useWorkflowStore();

  if (!isStateEngineOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, x: -20 }}
      animate={{ opacity: 1, scale: 1, x: 0 }}
      exit={{ opacity: 0, scale: 0.95, x: -20 }}
      className="absolute top-8 left-8 bottom-32 w-[380px] bg-[#0B0E14]/95 backdrop-blur-2xl rounded-[2.5rem] overflow-hidden flex flex-col shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/5 z-[150]"
    >
      <div className="px-8 py-6 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
        <div className="flex items-center gap-4">
           <div className="w-10 h-10 rounded-2xl bg-white/5 border border-white/10 text-white flex items-center justify-center shadow-lg">
              <Activity size={20} strokeWidth={2.5} className="text-purple-400" />
           </div>
           <div>
              <h3 className="font-black text-white text-[15px] tracking-tight uppercase">State Engine</h3>
              <p className="text-[9px] text-slate-500 uppercase tracking-[0.15em] font-bold">Autonomous Cloud Ops</p>
           </div>
        </div>
        <button 
          onClick={() => setIsStateEngineOpen(false)}
          className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-500 hover:text-white transition-all border border-white/5"
        >
           <X size={18} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar p-6 space-y-8">
        {/* Status Card */}
        <div className={cn(
          "p-6 rounded-[1.5rem] border transition-all duration-500 relative overflow-hidden group",
          driftDetected 
            ? "bg-red-500/10 border-red-500/30 text-red-400" 
            : "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
        )}>
           {/* Animated Background Pulse */}
           <div className={cn(
             "absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity",
             driftDetected ? "bg-red-500" : "bg-emerald-500"
           )} />

           <div className="relative z-10">
              <div className="flex items-center gap-3 mb-3">
                 {driftDetected ? <AlertCircle size={20} /> : <CheckCircle2 size={20} />}
                 <span className="text-[14px] font-black uppercase tracking-tight">
                   {driftDetected ? "Drift Detected" : "In Sync"}
                 </span>
              </div>
              <p className="text-[11px] font-bold text-slate-400 leading-relaxed">
                {driftDetected 
                  ? "RDS instance 'db-replica-01' has manual changes in us-east-1. Parameters 'max_connections' differs from VPC_Orchestration_Main." 
                  : "Live topology matches your architecture version v2.4.1. No external modifications detected."}
              </p>
              
              <button 
                onClick={scanInfrastructure}
                disabled={isScanning}
                className={cn(
                  "mt-6 w-full py-3 rounded-xl text-[11px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-3",
                  driftDetected 
                    ? "bg-red-500 text-white shadow-[0_10px_20px_rgba(239,68,68,0.3)] hover:scale-[1.02]" 
                    : "bg-white/5 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/20"
                )}
              >
                 <RefreshCw size={14} className={cn(isScanning && "animate-spin")} />
                 {isScanning ? "Syncing Resources..." : "Repair Infrastructure"}
              </button>
           </div>
        </div>

        {/* History List */}
        <div className="space-y-4">
           <div className="flex items-center justify-between px-2">
              <span className="text-[9px] font-black text-slate-500 uppercase tracking-[0.25em]">Topology Snapshots</span>
              <div className="flex items-center gap-2 text-[9px] font-bold text-slate-600">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                Live Sync
              </div>
           </div>
           <div className="space-y-3">
              {history.map((snap, i) => (
                <div key={snap.id} className="p-4 bg-white/5 border border-white/5 rounded-2xl flex items-center justify-between hover:border-white/20 transition-all cursor-pointer group hover:bg-white/[0.08]">
                   <div className="flex flex-col gap-1">
                      <span className="text-[12px] font-bold text-white tracking-tight">{snap.name}</span>
                      <div className="flex items-center gap-3">
                        <span className="text-[9px] text-slate-500 font-black uppercase tracking-widest">
                          {new Date(snap.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                        <div className="w-1 h-1 rounded-full bg-slate-700" />
                        <span className="text-[9px] text-purple-400 font-black uppercase tracking-widest">
                          {snap.nodes.length} Resources
                        </span>
                      </div>
                   </div>
                   <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center text-slate-500 group-hover:text-white transition-all">
                      <RefreshCw size={14} />
                   </div>
                </div>
              ))}
           </div>
        </div>
      </div>

      {/* Footer Stats */}
      <div className="p-6 border-t border-white/5 bg-white/[0.02] flex items-center justify-around">
         <div className="flex flex-col items-center">
            <span className="text-[10px] font-black text-white">99.9%</span>
            <span className="text-[8px] font-bold text-slate-600 uppercase tracking-widest">Uptime</span>
         </div>
         <div className="w-px h-4 bg-white/5" />
         <div className="flex flex-col items-center">
            <span className="text-[10px] font-black text-emerald-400">0ms</span>
            <span className="text-[8px] font-bold text-slate-600 uppercase tracking-widest">Drift</span>
         </div>
         <div className="w-px h-4 bg-white/5" />
         <div className="flex flex-col items-center">
            <span className="text-[10px] font-black text-purple-400">12</span>
            <span className="text-[8px] font-bold text-slate-600 uppercase tracking-widest">Deployments</span>
         </div>
      </div>
    </motion.div>
  );
};
