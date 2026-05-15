"use client";

import React from "react";
import { 
  getBezierPath, 
  EdgeProps, 
  BaseEdge, 
  EdgeLabelRenderer 
} from "@xyflow/react";
import { motion } from "framer-motion";

export const AnimatedEdge = ({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  style = {},
  markerEnd,
  data,
}: EdgeProps) => {
  const [edgePath, labelX, labelY] = getBezierPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  });

  const isError = data?.status === 'error';
  const color = isError ? '#ef4444' : (data?.color || "#94a3b8");

  return (
    <>
      {/* Background path for glow */}
      <path
        id={id}
        style={{ ...style, opacity: isError ? 0.2 : 0.05, fill: "none" }}
        stroke={color as string}
        strokeWidth={isError ? 3 : 1}
        className={cn("react-flow__edge-path", isError && "animate-pulse")}
        d={edgePath}
        markerEnd={markerEnd}
      />
      
      {/* Base Edge */}
      <BaseEdge path={edgePath} markerEnd={markerEnd} style={{ ...style, stroke: isError ? 'rgba(239, 68, 68, 0.4)' : 'rgba(255, 255, 255, 0.1)', strokeWidth: 1 }} />

      {/* Animated Path (the "traffic") */}
      <path
        d={edgePath}
        fill="none"
        stroke={color}
        strokeWidth={isError ? 2 : 1}
        strokeDasharray={isError ? "4, 4" : "2, 10"}
        strokeLinecap="round"
      >
        <animate
          attributeName="stroke-dashoffset"
          from="24"
          to="0"
          dur={isError ? "1s" : "4s"}
          repeatCount="indefinite"
        />
      </path>

      {/* Traffic Label */}
      <EdgeLabelRenderer>
        <div
          style={{
            position: "absolute",
            transform: `translate(-50%, -50%) translate(${labelX}px, ${labelY}px)`,
            pointerEvents: "all",
          }}
          className="bg-[#0B0E14]/80 backdrop-blur-xl border border-white/5 px-2.5 py-0.5 rounded-full shadow-2xl"
        >
          <span className="text-[9px] font-black text-cyan-400 whitespace-nowrap tracking-widest uppercase">
            {data?.latency || "4.2"}ms
          </span>
        </div>
      </EdgeLabelRenderer>
    </>
  );
};
