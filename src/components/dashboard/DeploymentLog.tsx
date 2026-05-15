"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, CheckCircle2, AlertCircle, Clock, Search, Loader2, Cpu } from "lucide-react";
import { cn } from "@/lib/utils";

import { useWorkflowStore } from "@/store/workflowStore";

export const DeploymentLog = () => {
  const { isDeploying, nodes } = useWorkflowStore();
  
  const activeDeployments = nodes.filter(n => n.data.status === 'deploying' || n.data.status === 'running');
  const staticActivities = [
    { id: 101, type: "info", title: "Terraform State Sync Completed", time: "1 hour ago", user: "medavarapu" },
    { id: 102, type: "success", title: "Global WAF Shield Provisioned", time: "2 hours ago", user: "system" },
  ];

  return (
    <div className="flex-1 glass rounded-[2.5rem] p-8 flex flex-col min-w-[400px]">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gray-900 flex items-center justify-center text-white shadow-xl">
            <Terminal size={20} />
          </div>
          <div>
            <h3 className="text-xl font-black text-gray-900 tracking-tight">Orchestration Feed</h3>
            <p className="text-[11px] text-gray-400 font-bold uppercase tracking-wider">Real-time Deployment Engine</p>
          </div>
        </div>
        <div className={cn(
          "px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2",
          isDeploying ? "bg-yellow-100 text-yellow-700 animate-pulse" : "bg-green-100 text-green-700"
        )}>
          <div className={cn("w-2 h-2 rounded-full", isDeploying ? "bg-yellow-500" : "bg-green-500")} />
          {isDeploying ? "In Progress" : "System Ready"}
        </div>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto no-scrollbar pr-2">
        {/* Dynamic Deployments */}
        <AnimatePresence>
          {activeDeployments.map((node) => (
            <motion.div
              key={node.id}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="group p-4 my-1 bg-white/60 border border-blue-100 rounded-[1.5rem] transition-all shadow-md flex items-center justify-between gap-4 h-[72px]"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center shadow-md flex-shrink-0",
                  node.data.status === 'running' ? "bg-green-100 text-green-600" : "bg-yellow-100 text-yellow-600"
                )}>
                  {node.data.status === 'running' ? <CheckCircle2 size={18} /> : <Loader2 size={18} className="animate-spin" />}
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-sm font-black text-gray-800 tracking-tight truncate">
                    {node.data.status === 'running' ? `Provisioned: ${node.data.label}` : `Provisioning: ${node.data.label}`}
                  </span>
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.1em]">AWS {node.data.service} • {node.data.region}</span>
                </div>
              </div>
              <span className="text-[11px] font-black text-blue-600 uppercase tracking-widest">{node.data.status}</span>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Separator if active deployments exist */}
        {activeDeployments.length > 0 && <div className="py-2 border-b border-gray-100" />}

        {/* Historical Logs */}
        {staticActivities.map((activity, index) => (
          <motion.div
            key={activity.id}
            className="group p-4 bg-white/30 border border-white/80 rounded-[1.5rem] flex items-center justify-between gap-4 opacity-70 hover:opacity-100 transition-opacity"
          >
            <div className="flex items-center gap-4 min-w-0">
              <div className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center shadow-md flex-shrink-0",
                activity.type === "success" ? "bg-green-100 text-green-600" : "bg-blue-100 text-blue-600"
              )}>
                {activity.type === "success" ? <CheckCircle2 size={18} /> : <Clock size={18} />}
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-sm font-black text-gray-800 tracking-tight truncate">{activity.title}</span>
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.1em]">{activity.user}</span>
              </div>
            </div>
            <span className="text-[11px] font-black text-gray-400 whitespace-nowrap flex-shrink-0">{activity.time}</span>
          </motion.div>
        ))}
      </div>

      <div className="mt-6 pt-6 border-t border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Cpu size={14} className="text-gray-400" />
          <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">BullMQ Worker: Active</span>
        </div>
        <button className="text-[11px] font-black text-blue-600 uppercase tracking-widest hover:underline">System Log</button>
      </div>
    </div>
  );
};
