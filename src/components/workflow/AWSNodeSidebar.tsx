"use client";

import React from "react";
import { 
  Server, 
  Database, 
  HardDrive, 
  Network, 
  Shield, 
  Box, 
  Zap, 
  Search, 
  X,
  Layout,
  Globe,
  Plus
} from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useWorkflowStore } from "@/store/workflowStore";

const AWSServices = [
  { type: "COMPUTE", service: "ec2", label: "EC2 Instance", subtitle: "Virtual servers", icon: Layout, color: "text-orange-500 bg-orange-500/10" },
  { type: "COMPUTE", service: "lambda", label: "AWS Lambda", subtitle: "Serverless functions", icon: Zap, color: "text-purple-500 bg-purple-500/10" },
  { type: "COMPUTE", service: "ecs", label: "ECS Cluster", subtitle: "Container service", icon: Box, color: "text-blue-500 bg-blue-500/10" },
  
  { type: "STORAGE & DB", service: "rds", label: "RDS Aurora", subtitle: "Managed relational DB", icon: Database, color: "text-blue-400 bg-blue-400/10" },
  { type: "STORAGE & DB", service: "dynamodb", label: "DynamoDB", subtitle: "NoSQL key-value", icon: Zap, color: "text-orange-400 bg-orange-400/10" },
  { type: "STORAGE & DB", service: "s3", label: "S3 Bucket", subtitle: "Object storage", icon: HardDrive, color: "text-slate-400 bg-slate-400/10" },

  { type: "NETWORK & CONTENT", service: "vpc", label: "VPC", subtitle: "Isolated cloud resources", icon: Network, color: "text-emerald-400 bg-emerald-400/10" },
  { type: "NETWORK & CONTENT", service: "cloudfront", label: "CloudFront", subtitle: "Global CDN", icon: Zap, color: "text-orange-400 bg-orange-400/10" },
  { type: "NETWORK & CONTENT", service: "api-gateway", label: "API Gateway", subtitle: "Build and run APIs", icon: Globe, color: "text-blue-400 bg-blue-400/10" },

  { type: "DEVOPS & PIPELINES", service: "pipeline-build", label: "Build Stage", subtitle: "GitHub Actions / CodeBuild", icon: Plus, nodeType: "pipeline", color: "text-blue-500 bg-blue-500/10" },
  { type: "DEVOPS & PIPELINES", service: "pipeline-deploy", label: "Deploy Stage", subtitle: "Continuous Deployment", icon: Rocket, nodeType: "pipeline", color: "text-emerald-500 bg-emerald-500/10" },
  { type: "DEVOPS & PIPELINES", service: "pipeline-rollback", label: "Auto Rollback", subtitle: "Safe recovery logic", icon: Shield, nodeType: "pipeline", color: "text-red-500 bg-red-500/10" },

  { type: "KUBERNETES", service: "k8s-pod", label: "K8s Pod", subtitle: "EKS / Self-managed", icon: Box, nodeType: "k8s", color: "text-blue-400 bg-blue-400/10" },
  { type: "KUBERNETES", service: "k8s-svc", label: "K8s Service", subtitle: "Service discovery", icon: Network, nodeType: "k8s", color: "text-emerald-400 bg-emerald-400/10" },
];

import { Rocket } from "lucide-react";

export const AWSNodeSidebar = () => {
  const [searchTerm, setSearchTerm] = React.useState("");
  const { setIsSidebarOpen } = useWorkflowStore();
  const sidebarRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (sidebarRef.current && !sidebarRef.current.contains(event.target as Node)) {
        const isHamburger = (event.target as HTMLElement).closest('button')?.innerHTML.includes('Menu');
        if (!isHamburger) {
          setIsSidebarOpen(false);
        }
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [setIsSidebarOpen]);

  const onDragStart = (event: React.DragEvent, nodeType: string, nodeData: string) => {
    event.dataTransfer.setData("application/reactflow", nodeType);
    event.dataTransfer.setData("application/reactflow-data", nodeData);
    event.dataTransfer.effectAllowed = "move";
  };

  const categories = Array.from(new Set(AWSServices.map(s => s.type)));

  return (
    <motion.div 
      ref={sidebarRef}
      initial={{ x: 260, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 260, opacity: 0 }}
      transition={{ type: "spring", damping: 30, stiffness: 300 }}
      className="absolute top-0 bottom-0 right-0 w-[260px] bg-[#0D0F19]/95 backdrop-blur-[12px] border-l border-white/5 flex flex-col z-[130] shadow-[-20px_0_50px_rgba(0,0,0,0.5)]"
    >
      {/* Header */}
      <div className="px-6 py-5 flex items-center justify-between border-b border-white/5">
         <div className="flex flex-col">
            <h3 className="text-[12px] font-black text-white uppercase tracking-widest">Orchestrator</h3>
            <span className="text-[9px] font-bold text-slate-500 uppercase tracking-[0.2em]">Resource Catalog</span>
         </div>
         <button 
           onClick={() => setIsSidebarOpen(false)}
           className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-white hover:bg-white/5 transition-all border border-white/5"
         >
            <X size={16} />
         </button>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-6 py-5">
        <div className="relative mb-6">
           <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-600" size={12} />
           <input 
             type="text"
             placeholder="Search catalog..."
             value={searchTerm}
             onChange={(e) => setSearchTerm(e.target.value)}
             className="w-full bg-white/5 border border-white/5 rounded-lg py-2.5 pl-9 pr-4 text-[11px] text-white placeholder:text-slate-600 outline-none focus:border-white/10"
           />
        </div>

        {categories.map(category => (
          <div key={category} className="mb-8">
            <h4 className={cn(
              "text-[10px] font-black uppercase tracking-[0.25em] mb-4",
              category === "COMPUTE" ? "text-amber-500" : 
              category === "STORAGE & DB" ? "text-blue-500" : 
              category === "DEVOPS & PIPELINES" ? "text-violet-500" :
              category === "KUBERNETES" ? "text-blue-400" :
              "text-emerald-500"
            )}>
              {category}
            </h4>
            <div className="space-y-3">
              {AWSServices.filter(s => s.type === category).map((service, index) => (
                <div
                  key={index}
                  className="group flex items-center gap-4 p-3 bg-white/5 border border-white/5 rounded-2xl cursor-grab active:cursor-grabbing hover:bg-white/10 hover:border-white/10 transition-all shadow-sm"
                  onDragStart={(event) => onDragStart(event, (service as any).nodeType || "aws", JSON.stringify(service))}
                  draggable
                >
                  <div className={cn("w-9 h-9 rounded-lg flex items-center justify-center shadow-inner", service.color)}>
                    <service.icon size={18} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[12px] font-bold text-white group-hover:text-white transition-colors">{service.label}</span>
                    <span className="text-[9px] text-slate-500 font-medium tracking-wide">{service.subtitle}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="p-5 border-t border-white/5">
         <div className="bg-white/5 rounded-xl p-3 flex items-center justify-center gap-2">
            <span className="text-[8px] font-black text-slate-600 uppercase tracking-[0.3em]">FlowTune Engine V4.2</span>
         </div>
      </div>
    </motion.div>
  );
};
