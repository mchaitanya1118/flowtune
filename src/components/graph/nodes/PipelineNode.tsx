"use client";

import React, { memo } from "react";
import { Handle, Position, NodeProps } from "@xyflow/react";
import { motion } from "framer-motion";
import { Play, CheckCircle2, AlertCircle, Clock, GitBranch, Github } from "lucide-react";
import { cn } from "@/lib/utils";

export type PipelineNodeData = {
  label: string;
  status: 'pending' | 'running' | 'success' | 'failed';
  stepType: 'build' | 'test' | 'scan' | 'deploy' | 'rollback';
  duration?: string;
  branch?: string;
};

export const PipelineNode = memo(({ data, selected }: NodeProps<PipelineNodeData>) => {
  const isRunning = data.status === 'running';
  const isSuccess = data.status === 'success';
  const isFailed = data.status === 'failed';

  const statusColor = 
    isRunning ? '#3b82f6' : 
    isSuccess ? '#10b981' : 
    isFailed ? '#ef4444' : 
    '#64748b';

  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className={cn(
        "relative min-w-[220px] bg-[#0B0E14]/90 backdrop-blur-2xl rounded-2xl border-2 transition-all duration-300",
        selected 
          ? "border-white/40 shadow-[0_0_30px_rgba(255,255,255,0.1)]" 
          : "border-white/5"
      )}
      style={{
        borderColor: selected ? 'rgba(255,255,255,0.4)' : `${statusColor}40`,
        boxShadow: selected ? `0 0 40px ${statusColor}30` : `0 10px 30px rgba(0,0,0,0.5)`,
      }}
    >
      {/* Top Bar Status */}
      <div 
        className="h-1.5 w-full rounded-t-2xl transition-colors duration-500"
        style={{ backgroundColor: statusColor }}
      />

      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white">
              {data.stepType === 'build' ? <Github size={16} /> : 
               data.stepType === 'test' ? <CheckCircle2 size={16} className="text-emerald-400" /> :
               data.stepType === 'scan' ? <AlertCircle size={16} className="text-amber-400" /> :
               <Rocket size={16} />}
            </div>
            <div className="flex flex-col">
              <span className="text-[11px] font-black text-white uppercase tracking-wider">{data.label}</span>
              <span className="text-[8px] font-bold text-slate-500 uppercase tracking-[0.2em]">{data.stepType} phase</span>
            </div>
          </div>
          
          {isRunning && (
            <div className="w-5 h-5 rounded-full border-2 border-blue-500 border-t-transparent animate-spin" />
          )}
        </div>

        <div className="flex items-center justify-between mt-6 pt-3 border-t border-white/5">
           <div className="flex items-center gap-2">
              <Clock size={10} className="text-slate-500" />
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{data.duration || '--'}</span>
           </div>
           <div className="flex items-center gap-2">
              <GitBranch size={10} className="text-slate-500" />
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{data.branch || 'main'}</span>
           </div>
        </div>
      </div>

      <Handle
        type="target"
        position={Position.Left}
        className="!w-2 !h-2 !bg-[#0B0E14] !border-2 !border-white/20 !-left-1"
      />
      <Handle
        type="source"
        position={Position.Right}
        className="!w-2 !h-2 !bg-[#0B0E14] !border-2 !border-white/20 !-right-1"
      />
    </motion.div>
  );
});

PipelineNode.displayName = "PipelineNode";

import { Rocket } from "lucide-react";
