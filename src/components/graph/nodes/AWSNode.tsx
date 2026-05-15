"use client";

import React, { memo } from "react";
import { Handle, Position, NodeProps } from "@xyflow/react";
import { motion } from "framer-motion";
import { 
  Server, 
  Database, 
  Globe, 
  Shield, 
  Cpu, 
  Cloud,
  Network,
  Zap,
  HardDrive,
  Box
} from "lucide-react";
import { cn } from "@/lib/utils";
import { AWSNodeData } from "@/store/workflowStore";

const ServiceIconMap: Record<string, any> = {
  ec2: Server,
  rds: Database,
  s3: HardDrive,
  vpc: Network,
  lambda: Zap,
  iam: Shield,
  waf: Shield,
  apigateway: Globe,
  ecs: Box,
  default: Cloud,
};

const ServiceIcon = ({ service, className }: { service: string; className?: string }) => {
  const Icon = ServiceIconMap[service?.toLowerCase()] || ServiceIconMap.default;
  return <Icon className={className} size={18} />;
};

export const AWSNode = memo(({ data, selected }: NodeProps<AWSNodeData>) => {
  const isHealthy = data.status === 'running';
  const isWarning = data.status === 'error';
  const isProcessing = data.status === 'deploying';

  const neonColor = 
    data.service === 'apigateway' ? '#d946ef' : // Pink/Purple
    data.service === 'waf' ? '#ec4899' : // Pink
    data.service === 'ec2' ? '#06b6d4' : // Cyan
    data.service === 'rds' ? (data.label.includes('Replica') ? '#eab308' : '#10b981') : // Amber or Emerald
    '#6366f1'; // Indigo default

  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className={cn(
        "relative min-w-[280px] bg-[#0B0E14]/90 backdrop-blur-2xl rounded-[1.25rem] border-2 transition-all duration-300",
        selected 
          ? "border-white/40 shadow-[0_0_30px_rgba(255,255,255,0.1)] scale-[1.02]" 
          : "border-white/5 hover:border-white/10"
      )}
      style={{
        boxShadow: selected ? `0 0 40px ${neonColor}30` : `0 10px 30px rgba(0,0,0,0.5), inset 0 0 20px ${neonColor}10`,
        borderColor: selected ? 'rgba(255,255,255,0.4)' : `${neonColor}30`
      }}
    >
      {/* Status Dot */}
      <div className="absolute top-5 right-5 flex items-center gap-2">
         <div className={cn(
           "w-2 h-2 rounded-full",
           isHealthy ? "bg-emerald-500 shadow-[0_0_10px_#10b981]" : 
           isWarning ? "bg-red-500 shadow-[0_0_10px_#ef4444] animate-pulse" : 
           "bg-blue-500 shadow-[0_0_10px_#3b82f6] animate-pulse"
         )} />
      </div>

      <div className="p-6">
        <div className="flex items-center gap-5 mb-8">
          <div 
            className="w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-lg border border-white/10"
            style={{ backgroundColor: `${neonColor}20` }}
          >
            <ServiceIcon service={data.service} className="text-white" />
          </div>
          <div className="flex flex-col">
            <h3 className="text-[15px] font-black text-white tracking-tight leading-tight">{data.label}</h3>
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.15em] mt-1">
              {data.service === 'apigateway' ? 'REST • HTTP • WebSocket' : 
               data.service === 'ec2' ? 't3.xlarge • Auto Scaling x3' :
               data.service === 'rds' ? (data.label.includes('Cache') ? 'ElastiCache • Redis 7' : 'Managed Relational DB') :
               data.service === 'waf' ? 'Shield Advanced • AWS WAF' :
               'AWS Managed Resource'}
            </span>
          </div>
        </div>

        {/* Metrics HUD */}
        <div className="grid grid-cols-3 gap-2 pt-6 border-t border-white/5">
          <div className="flex flex-col gap-1">
            <span className="text-[8px] font-black text-slate-600 uppercase tracking-[0.2em]">RPM</span>
            <span className="text-[13px] font-black text-purple-400 tracking-tight leading-none">
              {data.rpm || '89.4k'}
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[8px] font-black text-slate-600 uppercase tracking-[0.2em]">Latency</span>
            <span className="text-[13px] font-black text-purple-400 tracking-tight leading-none">
              {data.latency || '8ms'}
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[8px] font-black text-slate-600 uppercase tracking-[0.2em]">AZ</span>
            <span className="text-[13px] font-black text-slate-500 tracking-tight leading-none">
              {data.az || '1b'}
            </span>
          </div>
        </div>
      </div>

      {/* Handles */}
      <Handle
        type="target"
        position={Position.Left}
        className="!w-2.5 !h-2.5 !bg-[#0B0E14] !border-2 !border-white/20 !-left-1.5 transition-transform hover:scale-150"
      />
      <Handle
        type="source"
        position={Position.Right}
        className="!w-2.5 !h-2.5 !bg-[#0B0E14] !border-2 !border-white/20 !-right-1.5 transition-transform hover:scale-150"
      />
    </motion.div>
  );
});

AWSNode.displayName = "AWSNode";
