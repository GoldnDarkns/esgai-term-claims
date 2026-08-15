import { buildSeedGraph } from "./seed";
import type { DecisionContext, KgEdge, KgGraph, KgNode } from "./types";

const CLAIM_ID = "claim:clm-2026-0912";

class MemoryKnowledgeGraph {
  private graph: KgGraph;

  constructor() {
    this.graph = buildSeedGraph();
  }

  getGraph(): KgGraph {
    return this.graph;
  }

  getNode(id: string): KgNode | undefined {
    return this.graph.nodes.find((n) => n.id === id);
  }

  neighbors(id: string, direction: "out" | "in" | "both" = "both"): KgGraph {
    const edges = this.graph.edges.filter((e) => {
      if (direction === "out") return e.from === id;
      if (direction === "in") return e.to === id;
      return e.from === id || e.to === id;
    });
    const ids = new Set<string>([id]);
    for (const e of edges) {
      ids.add(e.from);
      ids.add(e.to);
    }
    return {
      nodes: this.graph.nodes.filter((n) => ids.has(n.id)),
      edges,
    };
  }

  subgraphForClaim(claimId = CLAIM_ID): KgGraph {
    const queue = [claimId];
    const seen = new Set<string>();
    const edgeSet = new Map<string, KgEdge>();

    while (queue.length) {
      const id = queue.shift()!;
      if (seen.has(id)) continue;
      seen.add(id);
      for (const e of this.graph.edges) {
        if (e.from === id || e.to === id) {
          edgeSet.set(e.id, e);
          const other = e.from === id ? e.to : e.from;
          if (!seen.has(other)) queue.push(other);
        }
      }
    }

    return {
      nodes: this.graph.nodes.filter((n) => seen.has(n.id)),
      edges: [...edgeSet.values()],
    };
  }

  buildDecisionContext(claimId = CLAIM_ID): DecisionContext {
    const graph = this.subgraphForClaim(claimId);
    const byId = Object.fromEntries(graph.nodes.map((n) => [n.id, n]));

    const connectingFacts = {
      insured: String(byId["person:hans"]?.properties.name ?? ""),
      nationality: String(byId["person:hans"]?.properties.nationality ?? ""),
      habitualResidence: String(
        byId["person:hans"]?.properties.habitualResidence ?? "",
      ),
      placeOfDeath: "IN",
      claimantResidence: "AE",
      policyGoverningLaw: "DE",
      payoutBankCountry: "AE",
    };

    const documents = graph.nodes
      .filter((n) => n.labels.includes("Document"))
      .map((n) => ({
        id: n.id,
        type: String(n.properties.type),
        authenticity: Number(n.properties.authenticityScore ?? 0),
        status: String(n.properties.authenticityBand ?? "unknown"),
      }));

    const rules = graph.nodes
      .filter((n) => n.labels.includes("Rule"))
      .map((n) => ({
        id: n.id,
        title: String(n.properties.title),
        source: String(n.properties.source),
      }));

    const conflicts = graph.edges
      .filter((e) => e.type === "CONFLICTS_WITH")
      .map((e) => String(e.properties?.note ?? `${e.from} conflicts with ${e.to}`));

    const recommendedGates = graph.edges
      .filter((e) => e.type === "ROUTES_TO" || e.type === "TRIGGERS")
      .map((e) => e.to)
      .filter((v, i, a) => a.indexOf(v) === i)
      .map((id) => String(byId[id]?.properties.name ?? id));

    const packs = new Set<string>();
    for (const n of graph.nodes) {
      if (n.labels.includes("Jurisdiction") && n.properties.pack) {
        packs.add(String(n.properties.pack));
      }
      if (n.labels.includes("Rule") && n.properties.pack) {
        packs.add(String(n.properties.pack));
      }
    }

    return {
      claimId,
      summary:
        "Multi-jurisdiction death claim: DE-governed term policy, death in India, claimant/payout in UAE. KG activates three country packs, authenticity triage on Indian civil death certificate, and mandatory XB legal gate. No autonomous governing-law pick.",
      activatedPacks: [...packs],
      connectingFacts,
      documents,
      rules,
      conflicts,
      recommendedGates,
      graph,
      backend: "memory",
    };
  }

  overview() {
    const counts: Record<string, number> = {};
    for (const n of this.graph.nodes) {
      for (const label of n.labels) {
        counts[label] = (counts[label] ?? 0) + 1;
      }
    }
    const relCounts: Record<string, number> = {};
    for (const e of this.graph.edges) {
      relCounts[e.type] = (relCounts[e.type] ?? 0) + 1;
    }
    return {
      backend: "memory" as const,
      nodeCount: this.graph.nodes.length,
      edgeCount: this.graph.edges.length,
      labelCounts: counts,
      relationshipCounts: relCounts,
      why:
        "A knowledge graph links people, policy clauses, documents, jurisdictions, authenticity signals and decision gates so agents retrieve grounded context instead of guessing.",
    };
  }
}

const globalForKg = globalThis as unknown as {
  __esgaiKg?: MemoryKnowledgeGraph;
};

export function getMemoryKg(): MemoryKnowledgeGraph {
  if (!globalForKg.__esgaiKg) {
    globalForKg.__esgaiKg = new MemoryKnowledgeGraph();
  }
  return globalForKg.__esgaiKg;
}

export { CLAIM_ID };
