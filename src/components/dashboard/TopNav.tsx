"use client";

import React from "react";
import { 
  Search, 
  Folder, 
  Download,
  Code,
  Rocket,
  Radar
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useWorkflowStore } from "@/store/workflowStore";
import { saveWorkflow, loadWorkflows } from "@/app/actions/workflow";

export const TopNav = () => {
  const { 
    isEditorOpen, 
    setIsEditorOpen, 
    nodes, 
    edges, 
    isDeploying, 
    deployInfrastructure,
    isScanning,
    scanInfrastructure,
  } = useWorkflowStore();
  
  const [isSaving, setIsSaving] = React.useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await saveWorkflow("My New Workflow", nodes, edges);
    } catch (err) {
      console.error(err);
    }
    setIsSaving(false);
  };

  const handleLoad = async () => {
    await loadWorkflows();
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-[120] flex items-center justify-between px-6 h-[52.5px] bg-[#0B0E14]/90 backdrop-blur-[12px] border-b border-white/5">
      {/* Left: Identity & Workspace */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3">
           <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center shadow-[0_0_15px_rgba(236,72,153,0.3)]">
              <span className="text-white font-black text-lg italic">F</span>
           </div>
           <div className="flex flex-col -space-y-1">
             <span className="text-[9px] font-black text-slate-500 uppercase tracking-[0.3em]">FlowTune</span>
           </div>
        </div>

        <div className="flex items-center gap-3 bg-white/5 px-4 py-1.5 rounded-lg border border-white/10 hover:border-white/20 transition-all cursor-pointer group ml-2">
           <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Workspaces /</span>
           <span className="text-[11px] font-black text-white tracking-tight">VPC_Orchestration_Main</span>
        </div>
      </div>

      {/* Center: Search */}
      <div className="flex-1 flex justify-center">
        <div className="relative group w-[300px]">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-white transition-colors" size={14} />
          <input 
            type="text" 
            placeholder="Search services or jump to..." 
            className="w-full bg-white/5 border border-white/10 rounded-lg py-2 pl-10 pr-12 text-[12px] font-medium text-white placeholder:text-slate-600 outline-none focus:border-white/20 transition-all"
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1.5 px-1.5 py-0.5 bg-white/10 rounded-md border border-white/5">
             <span className="text-[8px] font-black text-slate-500 uppercase">⌘K</span>
          </div>
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-3">
        <button 
          onClick={scanInfrastructure}
          disabled={isScanning}
          className="flex items-center gap-2 px-4 py-1.5 rounded-lg text-[10px] font-black transition-all bg-emerald-500/10 text-emerald-500 border border-emerald-500/30 hover:bg-emerald-500/20 active:scale-95"
        >
           <Radar size={14} className={cn(isScanning && "animate-spin")} />
           <span className="uppercase tracking-widest">Scan Infrastructure</span>
        </button>

        <button 
          onClick={() => setIsEditorOpen(!isEditorOpen)}
          className="flex items-center gap-2 px-4 py-1.5 rounded-lg text-[10px] font-black transition-all bg-blue-500/10 text-blue-400 border border-blue-500/30 hover:bg-blue-500/20 active:scale-95"
        >
           <Code size={14} />
           <span className="uppercase tracking-widest">Generate IaC</span>
        </button>

        <button 
          onClick={deployInfrastructure}
          disabled={isDeploying}
          className="flex items-center gap-2 px-5 py-1.5 rounded-lg text-[10px] font-black transition-all bg-[#EA580C] text-white shadow-[0_0_20px_rgba(234,88,12,0.2)] hover:bg-[#EA580C]/90 active:scale-95 group"
        >
           <Rocket size={14} className={cn("transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5", isDeploying && "animate-bounce")} />
           <span className="uppercase tracking-widest">Provision to AWS</span>
        </button>

        <div className="h-6 w-px bg-white/10 mx-1" />

        <div className="flex items-center gap-1.5">
           <button onClick={handleLoad} className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-500 hover:text-white transition-all border border-white/10">
              <Folder size={16} />
           </button>
           <button onClick={handleSave} className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-500 hover:text-white transition-all border border-white/10">
              <Download size={16} />
           </button>
        </div>
      </div>
    </div>
  );
};
