"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  Settings, 
  ExternalLink, 
  Maximize2,
  ChevronDown
} from "lucide-react";
import { cn } from "@/lib/utils";

const services = [
  { id: 1, name: "sdkeng-client-sip-proxy:dev", from: "5-16-app.agent.datadoq.com", fromColor: "bg-blue-400", to: "5-16-app.agent.datadoq.com", status: "Alert", statusType: "alert", throughput: 510 },
  { id: 2, name: "sawmill:dev", from: "sdkeng-client-sip-proxy:dev", fromColor: "bg-green-400", to: "sdkeng-client-sip-proxy:dev", status: "Alert", statusType: "alert", throughput: 214 },
  { id: 3, name: "ad.au1.twilio.com", from: "5-16-0-app.agent.datadogh...", fromColor: "bg-pink-400", to: "5-16-0-app.agent.datadogh...", status: "Warm", statusType: "warn", throughput: 127 },
  { id: 4, name: "sdkeng-client-sip-proxy:dev", from: "sdkeng-client-sip-proxy:dev", fromColor: "bg-orange-400", to: "sdkeng-client-sip-proxy:dev", status: "Warm", statusType: "warn", throughput: 83 },
  { id: 5, name: "aws-ssm.com...", from: "5-16-app.agent.datadoq.com", fromColor: "bg-green-400", to: "5-16-app.agent.datadoq.com", status: "Healthy", statusType: "healthy", throughput: 150 },
];

export const ServiceTable = () => {
  return (
    <motion.div 
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="glass rounded-3xl p-6 flex-1 border-white/60 min-h-[350px]"
    >
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-gray-700">
             <Settings size={16} strokeWidth={2.5} />
          </div>
          <h2 className="text-lg font-bold text-gray-800 tracking-tight">Service Overview</h2>
        </div>
        <div className="flex items-center gap-2">
           <button className="p-2.5 hover:bg-white/40 rounded-xl transition-colors border border-white/40 shadow-sm">
              <ExternalLink size={16} className="text-gray-500" strokeWidth={2.5} />
           </button>
           <button className="p-2.5 hover:bg-white/40 rounded-xl transition-colors border border-white/40 shadow-sm">
              <Maximize2 size={16} className="text-gray-500" strokeWidth={2.5} />
           </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-separate border-spacing-y-2">
          <thead>
            <tr className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">
              <th className="pb-4 pl-2">Service</th>
              <th className="pb-4">From</th>
              <th className="pb-4">To</th>
              <th className="pb-4">Status</th>
              <th className="pb-4">
                 <div className="flex items-center gap-1">
                    Current (kbps)
                    <ChevronDown size={14} />
                 </div>
              </th>
            </tr>
          </thead>
          <tbody>
            {services.map((service) => (
              <tr key={service.id} className="group cursor-pointer">
                <td className="py-2 pl-2">
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 rounded border-2 border-gray-200 flex items-center justify-center group-hover:border-blue-400 transition-colors">
                       <div className="w-2 h-2 bg-blue-400 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <span className="text-sm font-semibold text-gray-800">{service.name}</span>
                  </div>
                </td>
                <td className="py-2">
                  <div className="flex items-center gap-2">
                    <div className={cn("w-1.5 h-1.5 rounded-full", service.fromColor)} />
                    <span className="text-xs text-gray-500 font-medium">{service.from}</span>
                  </div>
                </td>
                <td className="py-2 text-xs text-gray-500 font-medium">{service.to}</td>
                <td className="py-2">
                  <span className={cn(
                    "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                    service.statusType === "alert" ? "bg-pink-100 text-pink-600" :
                    service.statusType === "warn" ? "bg-orange-100 text-orange-600" :
                    "bg-green-100 text-green-600"
                  )}>
                    {service.status}
                  </span>
                </td>
                <td className="py-2 text-sm font-bold text-gray-800">{service.throughput}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};
