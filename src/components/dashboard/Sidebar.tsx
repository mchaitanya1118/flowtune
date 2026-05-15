"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  LayoutGrid, 
  BarChart3, 
  FileText, 
  Bell, 
  Settings,
  Sparkles,
  Topology,
  Share2
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useWorkflowStore } from "@/store/workflowStore";

const items = [
  { icon: LayoutGrid, id: "dashboard" },
  { icon: Share2, id: "nodes" },
  { icon: Sparkles, id: "ai" },
  { icon: FileText, id: "docs" },
  { icon: Bell, id: "alerts" },
];

export const Sidebar = () => {
  const [active, setActive] = React.useState("dashboard");
  const { isAssistantOpen, setIsAssistantOpen } = useWorkflowStore();

  const handleItemClick = (id: string) => {
    setActive(id);
    if (id === "ai") {
      setIsAssistantOpen(!isAssistantOpen);
    }
  };

  return (
    <div className="h-full relative w-[60px] bg-[#0D0F19]/90 backdrop-blur-[12px] border-r border-white/5 z-[110] flex flex-col items-center py-6 justify-between flex-shrink-0">
      <div className="flex flex-col items-center gap-8">
        <div className="flex flex-col gap-4">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => handleItemClick(item.id)}
            className={cn(
              "relative w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300 group hover:bg-white/5",
              (item.id === 'ai' ? isAssistantOpen : active === item.id) ? "text-white bg-white/10" : "text-slate-600 hover:text-slate-400"
            )}
          >
            <item.icon size={18} className="relative z-10" />
            
            {/* Tooltip or Hover Effect */}
            <div className="absolute left-full ml-4 px-2 py-1 bg-[#141820] text-white text-[10px] font-bold rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap border border-white/10 z-[200]">
               {item.id.charAt(0).toUpperCase() + item.id.slice(1)}
            </div>
          </button>
        ))}
        </div>
      </div>

      <div className="flex-col flex items-center gap-4">
        <button className="w-10 h-10 rounded-lg flex items-center justify-center text-slate-600 hover:text-white hover:bg-white/5 transition-all mb-2">
          <Settings size={18} />
        </button>
      </div>
    </div>
  );
};
