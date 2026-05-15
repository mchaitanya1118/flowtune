"use client";

import React, { memo } from "react";
import { Handle, Position } from "@xyflow/react";
import { motion } from "framer-motion";
import { Activity, Server, Plus, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

export const ServiceNode = memo(({ data }: any) => {
  return (
    <motion.div 
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="glass rounded-3xl p-1 min-w-[220px] shadow-2xl border-white/60"
    >
      {/* Node Header */}
      <div className="flex items-center gap-2 p-3 pb-2">
         <div className="w-6 h-6 rounded-lg bg-blue-600 flex items-center justify-center text-white shrink-0">
            <Minus size={14} strokeWidth={3} />
         </div>
         <span className="text-[11px] font-bold text-gray-700 tracking-tight">{data.label}</span>
      </div>

      {/* Instance Rows */}
      <div className="px-2 pb-2 space-y-1">
        {data.instances?.map((instance: any, i: number) => (
          <div key={i} className="bg-white/70 rounded-2xl p-2 pl-3 flex items-center justify-between border border-white/50 shadow-sm">
            <div className="flex items-center gap-3">
               <div className="w-5 h-5 rounded-md bg-blue-600 flex items-center justify-center text-white shrink-0 shadow-sm shadow-blue-200">
                  <Plus size={12} strokeWidth={3} />
               </div>
               <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-gray-800 leading-none">{instance.name}</span>
                  <span className="text-[9px] text-gray-400 font-medium">150 kbps ↗</span>
               </div>
            </div>
          </div>
        ))}
      </div>

      {/* Handles */}
      <Handle type="target" position={Position.Left} className="!bg-blue-400 !border-none !w-2 !h-2" />
      <Handle type="source" position={Position.Right} className="!bg-blue-400 !border-none !w-2 !h-2" />
      <Handle type="source" position={Position.Bottom} className="!bg-blue-400 !border-none !w-2 !h-2" />
      <Handle type="target" position={Position.Top} className="!bg-blue-400 !border-none !w-2 !h-2" />
    </motion.div>
  );
});

ServiceNode.displayName = "ServiceNode";
