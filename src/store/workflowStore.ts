import { create } from "zustand";
import {
  Connection,
  Edge,
  EdgeChange,
  Node,
  NodeChange,
  addEdge,
  OnNodesChange,
  OnEdgesChange,
  OnConnect,
  applyNodeChanges,
  applyEdgeChanges,
} from "@xyflow/react";
import { initialNodes, initialEdges } from "@/lib/mock-data";

export type Snapshot = {
  id: string;
  name: string;
  timestamp: number;
  nodes: Node<AWSNodeData>[];
  edges: Edge[];
};

interface WorkflowState {
  nodes: Node<AWSNodeData>[];
  edges: Edge[];
  selectedNodeId: string | null;
  isEditorOpen: boolean;
  isDeploying: boolean;
  isScanning: boolean;
  driftDetected: boolean;
  history: Snapshot[];
  isSidebarOpen: boolean;
  setIsSidebarOpen: (isOpen: boolean) => void;
  isStateEngineOpen: boolean;
  setIsStateEngineOpen: (isOpen: boolean) => void;
  isAssistantOpen: boolean;
  setIsAssistantOpen: (isOpen: boolean) => void;
  isObservabilityOpen: boolean;
  setIsObservabilityOpen: (isOpen: boolean) => void;
  onNodesChange: OnNodesChange<Node<AWSNodeData>>;
  onEdgesChange: OnEdgesChange;
  onConnect: OnConnect;
  addNode: (node: Node<AWSNodeData>) => void;
  updateNodeData: (id: string, data: Partial<AWSNodeData>) => void;
  setSelectedNodeId: (id: string | null) => void;
  setIsEditorOpen: (isOpen: boolean) => void;
  deployInfrastructure: () => Promise<void>;
  scanInfrastructure: () => Promise<void>;
  saveSnapshot: (name: string) => void;
  restoreSnapshot: (id: string) => void;
}

export const useWorkflowStore = create<WorkflowState>((set, get) => ({
  nodes: initialNodes as unknown as Node<AWSNodeData>[],
  edges: initialEdges,
  selectedNodeId: null,
  isEditorOpen: false,
  isDeploying: false,
  isScanning: false,
  driftDetected: false,
  isSidebarOpen: false,
  isStateEngineOpen: false,
  isAssistantOpen: false,
  isObservabilityOpen: false,
  history: [
    { 
      id: 'initial', 
      name: 'Initial Architecture', 
      timestamp: Date.now() - 3600000, 
      nodes: initialNodes as unknown as Node<AWSNodeData>[], 
      edges: initialEdges 
    }
  ],

  setIsSidebarOpen: (isOpen: boolean) => {
    set({ isSidebarOpen: isOpen });
  },

  setIsStateEngineOpen: (isOpen: boolean) => {
    set({ isStateEngineOpen: isOpen });
  },

  setIsAssistantOpen: (isOpen: boolean) => {
    set({ isAssistantOpen: isOpen });
  },

  setIsObservabilityOpen: (isOpen: boolean) => {
    set({ isObservabilityOpen: isOpen });
  },

  onNodesChange: (changes: NodeChange<Node<AWSNodeData>>[]) => {
    set({
      nodes: applyNodeChanges(changes, get().nodes),
    });
    // Handle selection via changes
    const selectionChange = changes.find((c) => c.type === "select");
    if (selectionChange && selectionChange.type === "select") {
      set({ selectedNodeId: selectionChange.selected ? selectionChange.id : null });
    }
  },

  onEdgesChange: (changes: EdgeChange[]) => {
    set({
      edges: applyEdgeChanges(changes, get().edges),
    });
  },

  onConnect: (connection: Connection) => {
    set({
      edges: addEdge({ ...connection, type: 'animated', animated: true }, get().edges),
    });
  },

  addNode: (node: Node<AWSNodeData>) => {
    set({
      nodes: [...get().nodes, node],
    });
  },

  updateNodeData: (id: string, data: Partial<AWSNodeData>) => {
    set({
      nodes: get().nodes.map((node) =>
        node.id === id ? { ...node, data: { ...node.data, ...data } } : node
      ),
    });
  },

  setSelectedNodeId: (id: string | null) => {
    set({ selectedNodeId: id });
  },

  setIsEditorOpen: (isOpen: boolean) => {
    set({ isEditorOpen: isOpen });
  },

  deployInfrastructure: async () => {
    const { nodes, updateNodeData } = get();
    set({ isDeploying: true });

    const awsNodes = nodes.filter(n => n.type === 'aws');

    for (const node of awsNodes) {
      updateNodeData(node.id, { status: 'deploying' });
      await new Promise(resolve => setTimeout(resolve, 1500 + Math.random() * 2000));
      updateNodeData(node.id, { status: 'running' });
    }

    get().saveSnapshot(`Deploy ${new Date().toLocaleTimeString()}`);
    set({ isDeploying: false, driftDetected: false });
  },

  scanInfrastructure: async () => {
    set({ isScanning: true, driftDetected: false });
    
    // Simulate AWS Account Crawling & Topology Discovery
    await new Promise(resolve => setTimeout(resolve, 4000));
    
    const { nodes, updateNodeData, addNode } = get();
    
    // 1. Detect Drift on RDS
    const rdsNode = nodes.find(n => n.data.service === 'rds' && !n.data.label.includes('Replica'));
    if (rdsNode) {
      updateNodeData(rdsNode.id, { status: 'error', label: 'RDS (Drift Detected!)' });
      set({ driftDetected: true });
    }

    // 2. Discover new "Zombie" or "External" resources
    const hasVpc = nodes.some(n => n.data.service === 'vpc');
    if (!hasVpc) {
      addNode({
        id: `discovered-vpc-${Date.now()}`,
        type: "aws",
        position: { x: 100, y: 100 },
        data: { 
          label: "External VPC", 
          service: "vpc", 
          type: "network", 
          status: "running",
          region: "us-east-1",
          az: "1a"
        }
      });
    }

    set({ isScanning: false });
  },

  saveSnapshot: (name: string) => {
    const { nodes, edges, history } = get();
    const newSnapshot: Snapshot = {
      id: `snap-${Date.now()}`,
      name,
      timestamp: Date.now(),
      nodes: [...nodes],
      edges: [...edges],
    };
    set({ history: [newSnapshot, ...history].slice(0, 10) }); // Keep last 10
  },

  restoreSnapshot: (id: string) => {
    const snapshot = get().history.find(s => s.id === id);
    if (snapshot) {
      set({ 
        nodes: snapshot.nodes, 
        edges: snapshot.edges,
        driftDetected: false 
      });
    }
  },
}));
