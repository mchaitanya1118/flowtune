"use client";

import React, { memo } from "react";
import { Handle, Position, NodeProps } from "@xyflow/react";
import { motion } from "framer-motion";
import { Hexagon, Layers, Box, Cpu, Activity } from "lucide-react";
import { cn } from "@/lib/utils";

export type K8sNodeData = {
  label: string;
  kind: 'pod' | 'service' | 'deployment' | 'replicaset';
  replicas: { current: number; desired: number };
  cpu: string;
  memory: string;
  status: 'running' | 'pending' | 'failed';
};

export const K8sNode = memo(({ data, selected }: NodeProps<K8sNodeData>) => {
  const isHealthy = data.status === 'running';

  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className={cn(
        "relative min-w-[240px] bg-[#0B0E14]/90 backdrop-blur-2xl rounded-3xl border-2 transition-all duration-300 overflow-hidden",
        selected 
          ? "border-blue-500/50 shadow-[0_0_40px_rgba(59,130,246,0.2)]" 
          : "border-white/5"
      )}
    >
      <div className="p-5">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
               {data.kind === 'pod' ? <Box size={20} /> : 
                data.kind === 'service' ? <Layers size={20} /> :
                <Hexagon size={20} />}
            </div>
            <div className="flex flex-col">
              <span className="text-[12px] font-black text-white tracking-tight leading-tight">{data.label}</span>
              <span className="text-[9px] font-bold text-blue-500 uppercase tracking-[0.2em]">{data.kind}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
             <div className={cn(
               "w-1.5 h-1.5 rounded-full",
               isHealthy ? "bg-emerald-500 shadow-[0_0_8px_#10b981]" : "bg-red-500"
             )} />
          </div>
        </div>

        {/* Resource HUD */}
        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/5">
           <div className="flex flex-col gap-1">
              <span className="text-[8px] font-black text-slate-600 uppercase tracking-widest">Replicas</span>
              <div className="flex items-center gap-2">
                 <span className="text-[13px] font-black text-white">{data.replicas.current}</span>
                 <span className="text-[10px] font-bold text-slate-600">/ {data.replicas.desired}</span>
              </div>
           </div>
           <div className="flex flex-col gap-1">
              <span className="text-[8px] font-black text-slate-600 uppercase tracking-widest">Resources</span>
              <div className="flex items-center gap-3">
                 <div className="flex items-center gap-1">
                    <Cpu size={10} className="text-slate-500" />
                    <span className="text-[10px] font-black text-white">{data.cpu}</span>
                 </div>
                 <div className="flex items-center gap-1">
                    <Activity size={10} className="text-slate-500" />
                    <span className="text-[10px] font-black text-white">{data.memory}</span>
                 </div>
              </div>
           </div>
        </div>

        {/* Pod Animation */}
        <div className="mt-4 flex gap-1">
           {Array.from({ length: data.replicas.desired }).map((_, i) => (
             <motion.div 
               key={i}
               animate={{ 
                 opacity: [0.3, 1, 0.3],
                 scale: [1, 1.1, 1]
               }}
               transition={{ 
                 duration: 2 + Math.random() * 2,
                 repeat: Infinity,
                 delay: i * 0.5
               }}
               className={cn(
                 "h-1 flex-1 rounded-full",
                 i < data.replicas.current ? "bg-blue-500" : "bg-white/5"
               )}
             />
           ))}
        </div>
      </div>

      <Handle type="target" position={Position.Left} className="!bg-blue-500 !w-2 !h-2 !-left-1" />
      <Handle type="source" position={Position.Right} className="!bg-blue-500 !w-2 !h-2 !-right-1" />
    </motion.div>
  );
});

K8sNode.displayName = "K8sNode";
