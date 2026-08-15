"use client";

import * as React from "react";
import {
  Background,
  Controls,
  MiniMap,
  ReactFlow,
  MarkerType,
  type Edge,
  type Node,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import type { KgGraph } from "@/lib/kg/types";

const LABEL_COLOR: Record<string, string> = {
  Person: "#1f5c45",
  Beneficiary: "#1f5c45",
  Policy: "#1e3a5f",
  Claim: "#7a2e2e",
  Document: "#8a5a12",
  Jurisdiction: "#5b21b6",
  Rule: "#0f766e",
  Exclusion: "#9f1239",
  Authority: "#334155",
  BankAccount: "#0369a1",
  AuthenticitySignal: "#b45309",
  Agent: "#047857",
  DecisionGate: "#be123c",
};

function toFlow(graph: KgGraph): { nodes: Node[]; edges: Edge[] } {
  const nodes: Node[] = graph.nodes.map((n, i) => {
    const label = n.labels[0] ?? "Node";
    const col = i % 6;
    const row = Math.floor(i / 6);
    const title =
      (n.properties.name as string) ||
      (n.properties.title as string) ||
      (n.properties.number as string) ||
      (n.properties.code as string) ||
      n.id;
    return {
      id: n.id,
      position: { x: col * 220, y: row * 110 },
      data: {
        label: `${label}\n${title}`,
      },
      style: {
        border: `2px solid ${LABEL_COLOR[label] ?? "#64748b"}`,
        borderRadius: 10,
        padding: 8,
        fontSize: 11,
        whiteSpace: "pre-line",
        background: "#fffef9",
        width: 160,
      },
    };
  });

  const edges: Edge[] = graph.edges.map((e) => ({
    id: e.id,
    source: e.from,
    target: e.to,
    label: e.type,
    markerEnd: { type: MarkerType.ArrowClosed, width: 16, height: 16 },
    style: { stroke: "#94a3b8" },
    labelStyle: { fontSize: 9, fill: "#64748b" },
  }));

  return { nodes, edges };
}

export default function KnowledgeGraphCanvas({ graph }: { graph: KgGraph }) {
  const { nodes, edges } = React.useMemo(() => toFlow(graph), [graph]);

  return (
    <div className="h-[420px] w-full overflow-hidden rounded-xl border border-border bg-white">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        fitView
        minZoom={0.2}
        proOptions={{ hideAttribution: true }}
      >
        <Background gap={18} size={1} />
        <MiniMap pannable zoomable />
        <Controls />
      </ReactFlow>
    </div>
  );
}
