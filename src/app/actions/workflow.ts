"use server";

import { prisma } from "@/lib/prisma";
import { Node, Edge } from "@xyflow/react";

export async function saveWorkflow(name: string, nodes: Node[], edges: Edge[]) {
  try {
    // In a real app, we'd get the userId from the session
    // const session = await getServerSession(authOptions);
    // const userId = session.user.id;
    
    // For prototype, we'll create or find a dummy user
    const user = await prisma.user.upsert({
      where: { email: "admin@example.com" },
      update: {},
      create: {
        name: "Admin User",
        email: "admin@example.com",
        role: "ADMIN",
      }
    });

    const workflow = await prisma.workflow.create({
      data: {
        name,
        nodes: JSON.stringify(nodes),
        edges: JSON.stringify(edges),
        userId: user.id,
      }
    });

    return { success: true, workflowId: workflow.id };
  } catch (error: any) {
    console.error("Failed to save workflow:", error);
    return { success: false, error: error.message };
  }
}

export async function loadWorkflows() {
  try {
    const workflows = await prisma.workflow.findMany({
      orderBy: { updatedAt: "desc" },
    });
    return { success: true, workflows };
  } catch (error: any) {
    console.error("Failed to load workflows:", error);
    return { success: false, error: error.message };
  }
}
