"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Loader2, Cpu, Globe, Lock, ArrowUp, Zap } from "lucide-react";
import { useWorkflowStore } from "@/store/workflowStore";
import { cn } from "@/lib/utils";

export const AIAssistant = () => {
  const [prompt, setPrompt] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const { addNode } = useWorkflowStore();

  const handleCommand = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || isProcessing) return;
    setIsProcessing(true);
    
    // Simulating LLM Parsing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const input = prompt.toLowerCase();
    const newNodeId = `ai-${Date.now()}`;
    
    let serviceType: AWSServiceType = 'ec2';
    let label = 'AI Generated Node';
    let type: 'compute' | 'database' | 'storage' | 'network' | 'security' = 'compute';

    if (input.includes('ec2') || input.includes('instance') || input.includes('server')) {
      serviceType = 'ec2';
      label = 'AI EC2 Instance';
      type = 'compute';
    } else if (input.includes('rds') || input.includes('database') || input.includes('db')) {
      serviceType = 'rds';
      label = 'AI Aurora DB';
      type = 'database';
    } else if (input.includes('vpc') || input.includes('network')) {
      serviceType = 'vpc';
      label = 'AI VPC Network';
      type = 'network';
    } else if (input.includes('waf') || input.includes('shield') || input.includes('security')) {
      serviceType = 'waf';
      label = 'AI Security WAF';
      type = 'security';
    } else if (input.includes('lambda') || input.includes('serverless')) {
      serviceType = 'lambda';
      label = 'AI Lambda Fn';
      type = 'compute';
    }

    addNode({
      id: newNodeId,
      type: "aws",
      position: { x: 400 + Math.random() * 200, y: 300 + Math.random() * 200 },
      data: { 
        label, 
        service: serviceType, 
        type, 
        status: "deploying", 
        region: "us-east-1",
        az: "1a",
        rpm: '0',
        latency: '0ms'
      }
    });

    setPrompt("");
    setIsProcessing(false);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute bottom-8 left-12 right-12 z-[120] flex flex-col items-center gap-4 pointer-events-none"
    >
      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 50, opacity: 0 }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="bg-[#0B0E14]/95 backdrop-blur-[12px] rounded-xl p-2 pr-2 flex items-center gap-4 shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/5 w-full max-w-5xl pointer-events-auto"
      >
        <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center text-white flex-shrink-0 ml-1">
          {isProcessing ? <Loader2 size={20} className="animate-spin" /> : <Sparkles size={20} className="text-purple-400" />}
        </div>

        <form onSubmit={handleCommand} className="flex-1 flex items-center gap-4">
          <input 
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Tell FlowTune AI what to build (e.g. 'Add a t3.medium EC2 instance in us-east-2')..."
            className="bg-transparent border-none outline-none text-[14px] font-medium text-white w-full placeholder:text-slate-700"
          />
          
          <div className="flex items-center gap-2">
             <div className="hidden md:flex items-center gap-1.5 px-2 py-1 bg-white/5 border border-white/5 rounded-md">
                <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest flex items-center gap-1">
                  ⌘ ENTER
                </span>
             </div>
             <button 
              type="submit"
              disabled={!prompt.trim() || isProcessing}
              className={cn(
                "w-10 h-10 rounded-lg flex items-center justify-center transition-all",
                prompt.trim() && !isProcessing ? "bg-gradient-to-br from-violet-600 to-indigo-700 text-white shadow-lg hover:scale-105 active:scale-95" : "bg-white/5 text-slate-700"
              )}
             >
                <ArrowUp size={20} />
             </button>
          </div>
        </form>
      </motion.div>

      {/* Suggestion Chips & Brand */}
      <div className="w-full flex items-center justify-center gap-2 pointer-events-auto max-w-5xl">
        {[
          { icon: Plus, label: "ADD EC2 INSTANCE" },
          { icon: Zap, label: "SETUP VPC NETWORKING" },
          { icon: Shield, label: "CREATE SECURITY WAF" }
        ].map((suggest, i) => (
          <button 
            key={i}
            onClick={() => setPrompt(suggest.label)}
            className="bg-white/5 border border-white/5 py-2 px-6 rounded-lg text-[8px] font-black text-slate-500 hover:text-white uppercase tracking-[0.3em] flex items-center gap-2.5 transition-all hover:bg-white/10"
          >
            <suggest.icon size={12} className="text-slate-600" />
            {suggest.label}
          </button>
        ))}
        
        <div className="flex-1" />
        
        <button className="flex items-center gap-2 text-[9px] font-black text-slate-600 hover:text-white uppercase tracking-widest transition-all">
           EXPAND VIEW
        </button>
      </div>
    </motion.div>
  );
};
