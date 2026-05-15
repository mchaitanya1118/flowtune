"use client";

import React, { memo } from "react";
import { Handle, Position } from "@xyflow/react";
import { motion } from "framer-motion";
import { Shield } from "lucide-react";

export const ShieldNode = memo(() => {
  return (
    <div className="relative group">
      {/* Outer Glows */}
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 bg-blue-400 blur-2xl rounded-full"
      />
      <motion.div 
        animate={{ scale: [1, 1.5, 1], opacity: [0.1, 0.3, 0.1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 bg-pink-400 blur-3xl rounded-full"
      />

      <motion.div 
        whileHover={{ scale: 1.1 }}
        className="relative w-16 h-16 glass rounded-2xl flex items-center justify-center border-blue-400/50 shadow-[0_0_20px_rgba(59,130,246,0.5)]"
      >
        <Shield size={32} className="text-blue-600 fill-blue-100" />
        
        {/* Connection points on the shield itself */}
        <Handle type="target" position={Position.Top} className="!opacity-0" />
        <Handle type="source" position={Position.Bottom} className="!opacity-0" />
        <Handle type="source" position={Position.Left} className="!opacity-0" />
        <Handle type="source" position={Position.Right} className="!opacity-0" />
      </motion.div>

      {/* Label */}
      <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap">
         <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded uppercase tracking-wider">Security Shield</span>
      </div>
    </div>
  );
});

ShieldNode.displayName = "ShieldNode";
