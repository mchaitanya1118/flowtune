"use client";

import React from "react";
import { NetworkGraph } from "@/components/graph/NetworkGraph";
import { ReactFlowProvider } from "@xyflow/react";

import { TopNav } from "@/components/dashboard/TopNav";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { AWSNodeSidebar } from "@/components/workflow/AWSNodeSidebar";
import { AIAssistant } from "@/components/workflow/AIAssistant";
import { NodeInspector } from "@/components/workflow/NodeInspector";
import { CodeEditorPanel } from "@/components/workflow/CodeEditorPanel";
import { StateEnginePanel } from "@/components/workflow/StateEnginePanel";
import { ObservabilityPanel } from "@/components/workflow/ObservabilityPanel";

import { useWorkflowStore } from "@/store/workflowStore";
import { AnimatePresence, motion } from "framer-motion";

export default function DashboardPage() {
  const { isSidebarOpen, isEditorOpen, isStateEngineOpen, isAssistantOpen, isObservabilityOpen } = useWorkflowStore();

  return (
    <main className="relative w-screen h-screen overflow-hidden bg-[#0B0E14] flex flex-col">
      <TopNav />
      
      <div className="flex-1 flex overflow-hidden pt-[73px]">
        <Sidebar />
        
        {/* Main Content Area */}
        <div className="flex-1 relative flex flex-col p-6 overflow-hidden">
          {/* Contained Canvas */}
          <div className="flex-1 relative bg-[#0B0E14] rounded-[3rem] border border-white/5 overflow-hidden shadow-[inset_0_0_100px_rgba(0,0,0,0.4)]">
             <ReactFlowProvider>
               <NetworkGraph />
             </ReactFlowProvider>

             <AnimatePresence>
               {isAssistantOpen && <AIAssistant />}
               
               {isSidebarOpen && <AWSNodeSidebar />}

               {isEditorOpen && <CodeEditorPanel />}
               {isStateEngineOpen && <StateEnginePanel />}
               {isObservabilityOpen && <ObservabilityPanel />}
               
               <NodeInspector key="inspector" />
             </AnimatePresence>
          </div>
        </div>
      </div>
    </main>
  );
}
