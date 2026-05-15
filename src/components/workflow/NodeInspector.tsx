"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Activity, Globe, Database, Cpu, ExternalLink } from "lucide-react";
import { useWorkflowStore } from "@/store/workflowStore";
import { cn } from "@/lib/utils";

export const NodeInspector = () => {
  const { nodes, selectedNodeId, setSelectedNodeId } = useWorkflowStore();
  const selectedNode = nodes.find(n => n.id === selectedNodeId);

  if (!selectedNode) return null;

  const { data } = selectedNode;

  return (
    <motion.div 
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 100, opacity: 0 }}
      className="absolute bottom-[140px] left-8 right-8 z-[100] flex flex-col items-center pointer-events-none"
    >
      <div className="w-full max-w-6xl bg-[#141820]/90 backdrop-blur-2xl border border-white/5 rounded-[2rem] p-6 shadow-[0_20px_50px_rgba(0,0,0,0.4)] flex items-center justify-between pointer-events-auto">
        <div className="flex items-center gap-8">
          <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center text-slate-400">
            {data.service === 'ec2' ? <Cpu size={24} /> : 
             data.service === 'rds' ? <Database size={24} /> : 
             <Globe size={24} />}
          </div>
          
          <div className="flex flex-col">
            <h4 className="text-[16px] font-black text-white tracking-tight">{data.label}</h4>
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">{data.service} • HTTP • WebSocket</span>
          </div>

          <div className="w-px h-10 bg-white/5 mx-4" />

          <div className="flex gap-12">
            <div className="flex flex-col gap-1">
               <span className="text-[9px] font-black text-slate-600 uppercase tracking-[0.2em]">Status</span>
               <span className="text-[12px] font-black text-emerald-500 uppercase tracking-tight">Healthy</span>
            </div>
            <div className="flex flex-col gap-1">
               <span className="text-[9px] font-black text-slate-600 uppercase tracking-[0.2em]">RPM</span>
               <span className="text-[12px] font-black text-white tracking-tight">{data.rpm || '89.4k'}</span>
            </div>
            <div className="flex flex-col gap-1">
               <span className="text-[9px] font-black text-slate-600 uppercase tracking-[0.2em]">Latency</span>
               <span className="text-[12px] font-black text-white tracking-tight">{data.latency || '8ms'}</span>
            </div>
            <div className="flex flex-col gap-1">
               <span className="text-[9px] font-black text-slate-600 uppercase tracking-[0.2em]">Region</span>
               <span className="text-[12px] font-black text-slate-400 uppercase tracking-tight">{data.region || 'us-east-1'}</span>
            </div>
            <div className="flex flex-col gap-1">
               <span className="text-[9px] font-black text-slate-600 uppercase tracking-[0.2em]">AZ</span>
               <span className="text-[12px] font-black text-slate-400 uppercase tracking-tight">{data.az || '1b'}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-6">
           <button className="flex items-center gap-2.5 px-6 py-2.5 bg-white/5 hover:bg-white/10 rounded-xl text-[11px] font-black text-slate-400 hover:text-white transition-all border border-white/5 shadow-lg group">
              <span className="uppercase tracking-widest">View Logs</span>
              <ExternalLink size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
           </button>
           <button 
             onClick={() => setSelectedNodeId(null)}
             className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 text-slate-500 hover:text-white transition-all border border-white/5"
           >
              <X size={18} />
           </button>
        </div>
      </div>
    </motion.div>
  );
};
