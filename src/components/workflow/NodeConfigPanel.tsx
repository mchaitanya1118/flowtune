"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Settings, Cpu, MapPin } from "lucide-react";
import { useWorkflowStore } from "@/store/workflowStore";
import { cn } from "@/lib/utils";

export const NodeConfigPanel = () => {
  const { nodes, selectedNodeId, updateNodeData, setSelectedNodeId } = useWorkflowStore();
  const selectedNode = nodes.find(n => n.id === selectedNodeId);

  if (!selectedNodeId || !selectedNode) {
    return null;
  }

  const data = selectedNode.data;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="glass absolute bottom-6 left-6 w-80 rounded-3xl p-5 flex flex-col z-20 border border-white/60 shadow-[0_20px_50px_rgba(0,0,0,0.15)]"
      >
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-2 text-gray-800">
            <Settings size={18} />
            <h3 className="font-bold text-sm">Node Configuration</h3>
          </div>
          <button 
            onClick={() => setSelectedNodeId(null)}
            className="text-gray-400 hover:text-gray-600 transition-colors bg-white/40 rounded-full p-1"
          >
            <X size={16} />
          </button>
        </div>

        <div className="space-y-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Resource Name</label>
            <input 
              type="text" 
              value={data.label as string}
              onChange={(e) => updateNodeData(selectedNodeId, { label: e.target.value })}
              className="bg-white/50 border border-white/60 rounded-xl px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400/50 transition-all"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-1"><Cpu size={12}/> Instance Type</label>
            <select 
              value={(data.instanceType as string) || "t3.micro"}
              onChange={(e) => updateNodeData(selectedNodeId, { instanceType: e.target.value })}
              className="bg-white/50 border border-white/60 rounded-xl px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400/50 transition-all"
            >
              <option value="t3.micro">t3.micro (Free Tier)</option>
              <option value="t3.small">t3.small</option>
              <option value="t3.medium">t3.medium</option>
              <option value="m5.large">m5.large</option>
              <option value="c5.xlarge">c5.xlarge</option>
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-1"><MapPin size={12}/> Region</label>
            <select 
              value={(data.region as string) || "us-east-1"}
              onChange={(e) => updateNodeData(selectedNodeId, { region: e.target.value })}
              className="bg-white/50 border border-white/60 rounded-xl px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400/50 transition-all"
            >
              <option value="us-east-1">US East (N. Virginia)</option>
              <option value="us-west-2">US West (Oregon)</option>
              <option value="eu-west-1">EU (Ireland)</option>
              <option value="ap-south-1">Asia Pacific (Mumbai)</option>
            </select>
          </div>

          {/* Action Buttons */}
          <div className="pt-2 flex gap-2">
            <button className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 rounded-xl text-xs transition-colors shadow-lg shadow-blue-500/20">
              Apply Changes
            </button>
            <button className="flex-1 bg-red-50 hover:bg-red-100 text-red-600 font-semibold py-2 rounded-xl text-xs transition-colors border border-red-200">
              Delete Node
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
