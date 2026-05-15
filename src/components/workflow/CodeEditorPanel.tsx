"use client";

import React, { useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Code, Copy, Check } from "lucide-react";
import Editor from "@monaco-editor/react";
import { useWorkflowStore } from "@/store/workflowStore";
import { generateTerraform } from "@/lib/terraformGenerator";
import { cn } from "@/lib/utils";

export const CodeEditorPanel = () => {
  const { nodes, edges, isEditorOpen, setIsEditorOpen } = useWorkflowStore();
  const [copied, setCopied] = React.useState(false);

  const tfCode = useMemo(() => {
    return generateTerraform(nodes, edges);
  }, [nodes, edges]);

  const disconnectedNodes = useMemo(() => {
    return nodes.filter(node => 
      node.type === "aws" && 
      !edges.some(edge => edge.source === node.id || edge.target === node.id)
    );
  }, [nodes, edges]);

  const handleCopy = () => {
    navigator.clipboard.writeText(tfCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!isEditorOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0, x: 300 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 300 }}
      className="absolute top-8 right-8 bottom-8 w-[500px] bg-white rounded-[2.5rem] overflow-hidden flex flex-col shadow-2xl border border-slate-200 z-[150]"
    >
      <div className="flex justify-between items-center px-8 py-6 bg-slate-50 border-b border-slate-200">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-2xl bg-slate-900 text-white flex items-center justify-center shadow-lg">
            <Code size={20} strokeWidth={2.5} />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-[15px] tracking-tight">Infrastructure Engine</h3>
            <p className="text-[10px] text-slate-400 uppercase tracking-[0.1em] font-bold">Auto-Generated Terraform</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={handleCopy}
            className="p-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-400 hover:text-slate-900 transition-all border border-slate-200 shadow-sm active:scale-95"
            title="Copy Code"
          >
            {copied ? <Check size={18} className="text-green-500" /> : <Copy size={18} />}
          </button>
          <button 
            onClick={() => setIsEditorOpen(false)}
            className="p-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-400 hover:text-slate-900 transition-all border border-slate-200 shadow-sm active:scale-95"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      {disconnectedNodes.length > 0 && (
        <div className="bg-red-50 border-b border-red-100 px-8 py-3 flex items-center gap-3 text-red-500">
          <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
          <span className="text-[11px] font-semibold tracking-tight">
            {disconnectedNodes.length} isolated nodes detected.
          </span>
        </div>
      )}

      <div className="flex-1 p-4 overflow-hidden bg-slate-50">
        <div className="h-full rounded-2xl overflow-hidden border border-slate-200 bg-white">
          <Editor
            height="100%"
            defaultLanguage="hcl"
            value={tfCode}
            options={{
              minimap: { enabled: false },
              fontSize: 13,
              fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
              padding: { top: 20, bottom: 20 },
              scrollBeyondLastLine: false,
              readOnly: true,
              wordWrap: "on",
              backgroundColor: "#ffffff",
              lineNumbers: "on",
            }}
          />
        </div>
      </div>
    </motion.div>
  );
};
