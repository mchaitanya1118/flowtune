"use client";

import React, { useCallback, useRef } from "react";
import { 
  ReactFlow, 
  Controls, 
  Background, 
  MiniMap,
  ReactFlowProvider,
  BackgroundVariant,
  useReactFlow
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";

import { AWSNode } from "./nodes/AWSNode";
import { PipelineNode } from "./nodes/PipelineNode";
import { K8sNode } from "./nodes/K8sNode";
import { AnimatedEdge } from "./AnimatedEdge";

const nodeTypes = {
  aws: AWSNode,
  pipeline: PipelineNode,
  k8s: K8sNode,
};

const edgeTypes = {
  animated: AnimatedEdge,
};

export const NetworkGraph = () => {
  const { 
    nodes, 
    edges, 
    onNodesChange, 
    onEdgesChange, 
    onConnect, 
    addNode, 
    isStateEngineOpen, 
    setIsStateEngineOpen,
    isObservabilityOpen,
    setIsObservabilityOpen,
    isSidebarOpen,
    setIsSidebarOpen
  } = useWorkflowStore();
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const { screenToFlowPosition } = useReactFlow();

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();
      const type = event.dataTransfer.getData("application/reactflow");
      const dataStr = event.dataTransfer.getData("application/reactflow-data");

      if (typeof type === "undefined" || !type || !dataStr) return;

      const nodeData = JSON.parse(dataStr);
      const position = screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const newNode = {
        id: `${nodeData.service}-${Date.now()}`,
        type,
        position,
        data: { 
          ...nodeData, 
          status: type === 'pipeline' ? 'pending' : (type === 'k8s' ? 'running' : 'stopped'),
          // Default data for new types
          ...(type === 'k8s' ? { kind: 'pod', replicas: { current: 1, desired: 1 }, cpu: '100m', memory: '128Mi' } : {}),
          ...(type === 'pipeline' ? { stepType: nodeData.service.split('-')[1] || 'build', duration: '0s' } : {})
        },
      };

      addNode(newNode);
    },
    [screenToFlowPosition, addNode]
  );

  return (
    <div className="w-full h-full relative group bg-transparent" ref={reactFlowWrapper}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onDrop={onDrop}
        onDragOver={onDragOver}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        fitView
        className="bg-transparent"
        defaultEdgeOptions={{
          type: 'animated',
          animated: true,
        }}
      >
        <Background 
          variant={BackgroundVariant.Dots} 
          gap={20} 
          size={1} 
          color="rgba(255, 255, 255, 0.1)" 
        />
        <Controls 
          className="!flex !flex-row !bg-[#141820]/90 !backdrop-blur-xl !border-white/10 !shadow-2xl !rounded-full !overflow-hidden !m-12 !border !p-1 !text-slate-500" 
          showInteractive={false}
          position="bottom-left"
        />
        <MiniMap 
          className="!bg-[#0B0E14]/80 !backdrop-blur-xl !border-white/10 !rounded-[2.5rem] !shadow-2xl !m-8 !border !w-[220px] !h-[140px] !overflow-hidden"
          zoomable
          pannable
          nodeColor="#1e293b"
          maskColor="rgba(11, 14, 20, 0.7)"
          maskStrokeColor="rgba(255, 255, 255, 0.1)"
          maskStrokeWidth={3}
        />
      </ReactFlow>

      {/* Top HUD Overlay */}
      <div className="absolute left-8 top-8 right-8 flex justify-between pointer-events-none items-center">
        <div className="flex items-center gap-8">
           <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]" />
              <span className="text-[10px] font-black text-emerald-500 uppercase tracking-[0.25em]">Live Orchestration</span>
           </div>
           
           <div className="flex items-center gap-6 border-l border-white/10 pl-8">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest"><span className="text-white">{nodes.length}</span> Active Nodes</span>
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest"><span className="text-white">3</span> Regions</span>
              <div className="flex items-center gap-1.5 text-amber-500">
                 <AlertTriangle size={12} />
                 <span className="text-[10px] font-black uppercase tracking-widest">1 Warning</span>
              </div>
           </div>
        </div>

        <div className="flex items-center gap-3 pointer-events-auto">
           <button 
             onClick={() => setIsObservabilityOpen(!isObservabilityOpen)}
             className={cn(
               "border px-5 py-2.5 rounded-full text-[10px] font-black transition-all shadow-xl backdrop-blur-md flex items-center gap-2",
               isObservabilityOpen 
                 ? "bg-white text-[#0B0E14] border-white shadow-[0_0_20px_rgba(255,255,255,0.2)]" 
                 : "bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border-white/10"
             )}
           >
              <Activity size={14} />
              Monitoring
           </button>

           <button 
             onClick={() => setIsStateEngineOpen(!isStateEngineOpen)}
             className={cn(
               "border px-5 py-2.5 rounded-full text-[10px] font-black transition-all shadow-xl backdrop-blur-md",
               isStateEngineOpen 
                 ? "bg-white text-[#0B0E14] border-white shadow-[0_0_20px_rgba(255,255,255,0.2)]" 
                 : "bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border-white/10"
             )}
           >
              State Engine
           </button>
           
           <button 
             onClick={() => setIsSidebarOpen(!isSidebarOpen)}
             className={cn(
               "p-2.5 rounded-full transition-all border shadow-xl backdrop-blur-md",
               isSidebarOpen ? "bg-white text-[#0B0E14] border-white" : "bg-white/5 text-slate-400 border-white/10 hover:text-white"
             )}
           >
              <Menu size={18} />
           </button>
        </div>
      </div>
    </div>
  );
};
