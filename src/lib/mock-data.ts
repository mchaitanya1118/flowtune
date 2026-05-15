"use client";

export const initialNodes = [
  {
    id: "edge-api",
    type: "aws",
    position: { x: 350, y: 150 },
    data: { 
      label: "Edge API Gateway", 
      service: "apigateway", 
      type: "compute", 
      status: "running",
      rpm: "89.4k",
      latency: "8ms",
      az: "1b",
      region: "us-east-1"
    },
  },
  {
    id: "global-waf",
    type: "aws",
    position: { x: 50, y: 350 },
    data: { 
      label: "Global WAF Shield", 
      service: "waf", 
      type: "security", 
      status: "running",
      rpm: "24.1k",
      latency: "2ms",
      az: "1a",
      region: "us-east-1"
    },
  },
  {
    id: "primary-web",
    type: "aws",
    position: { x: 650, y: 350 },
    data: { 
      label: "Primary Web Server", 
      service: "ec2", 
      type: "compute", 
      status: "running",
      rpm: "67.2k",
      latency: "14ms",
      az: "1b",
      region: "us-east-1"
    },
  },
  {
    id: "session-cache",
    type: "aws",
    position: { x: 150, y: 550 },
    data: { 
      label: "Session Cache (Master)", 
      service: "rds", 
      type: "database", 
      status: "running",
      rpm: "41.8k",
      latency: "1ms",
      az: "1a",
      region: "us-east-1"
    },
  },
  {
    id: "content-cache",
    type: "aws",
    position: { x: 450, y: 550 },
    data: { 
      label: "Content Cache (Replica)", 
      service: "rds", 
      type: "database", 
      status: "running",
      rpm: "38.3k",
      latency: "1ms",
      az: "1c",
      region: "us-east-1"
    },
  },
];

export const initialEdges = [
  {
    id: "e-waf-api",
    source: "global-waf",
    target: "edge-api",
    type: "animated",
    data: { latency: "8.1", color: "#d946ef" }, // Pink
  },
  {
    id: "e-api-web",
    source: "edge-api",
    target: "primary-web",
    type: "animated",
    data: { latency: "4.2", color: "#06b6d4" }, // Cyan
  },
  {
    id: "e-waf-cache",
    source: "global-waf",
    target: "session-cache",
    type: "animated",
    data: { latency: "9.4", color: "#22c55e" }, // Green
  },
  {
    id: "e-api-cache-dotted",
    source: "edge-api",
    target: "content-cache",
    type: "animated",
    data: { latency: "11", color: "#eab308" }, // Yellow
    style: { strokeDasharray: "5,5" },
  },
  {
    id: "e-session-content",
    source: "session-cache",
    target: "content-cache",
    type: "animated",
    data: { latency: "0.4", color: "#94a3b8" }, // Slate
    style: { strokeDasharray: "5,5" },
  },
];
