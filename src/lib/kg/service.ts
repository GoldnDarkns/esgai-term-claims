import { CLAIM_ID, getMemoryKg } from "./memory-store";
import { pingNeo4j, seedNeo4jIfEmpty } from "./neo4j";
import type { DecisionContext, KgGraph } from "./types";

export type KgBackend = "neo4j" | "memory";

export async function resolveBackend(): Promise<KgBackend> {
  const mode = process.env.KG_MODE ?? "auto";
  if (mode === "memory") return "memory";
  if (mode === "neo4j") return "neo4j";
  return (await pingNeo4j()) ? "neo4j" : "memory";
}

export async function getKgOverview() {
  const backend = await resolveBackend();
  if (backend === "neo4j") {
    await seedNeo4jIfEmpty();
  }
  const memory = getMemoryKg().overview();
  return {
    ...memory,
    backend,
    neo4jReachable: backend === "neo4j",
    stack: {
      primary: "Neo4j 5 (property knowledge graph)",
      driver: "neo4j-driver (Node.js)",
      fallback: "In-memory isomorphic seed graph",
      viz: "@xyflow/react",
      pattern: "GraphRAG-ready: retrieve neighborhood → ground LLM/agent prompts",
    },
  };
}

export async function getClaimGraph(claimId = CLAIM_ID): Promise<{
  backend: KgBackend;
  graph: KgGraph;
}> {
  const backend = await resolveBackend();
  if (backend === "neo4j") {
    await seedNeo4jIfEmpty();
  }
  // Decision semantics are identical; memory subgraph is the demo source of truth
  // for UI until Neo4j return mapping is expanded.
  return {
    backend,
    graph: getMemoryKg().subgraphForClaim(claimId),
  };
}

export async function getDecisionContext(
  claimId = CLAIM_ID,
): Promise<DecisionContext> {
  const backend = await resolveBackend();
  if (backend === "neo4j") {
    await seedNeo4jIfEmpty();
  }
  const ctx = getMemoryKg().buildDecisionContext(claimId);
  return { ...ctx, backend };
}

export function whyKnowledgeGraphMatters() {
  return {
    problem:
      "Claims decisions span people, documents, policy clauses, jurisdictions and verification authorities. Flat document RAG loses relationships (who issued what, which law conflicts, which gate must fire).",
    solution:
      "A property knowledge graph stores entities + typed edges. Agents query neighborhoods to assemble grounded decision context before recommending an outcome.",
    bestStack: [
      "Neo4j — industry-standard labelled property graph + Cypher",
      "neo4j-driver — official Node.js client",
      "Optional GraphRAG — retrieve subgraph then prompt LLM with cited nodes only",
      "React Flow — interactive exploration for adjusters / auditors",
    ],
    decisionUses: [
      "Activate country packs from connecting-fact nodes",
      "Attach authenticity signals to specific documents",
      "Surface CONFLICTS_WITH edges instead of silent law picking",
      "Route to DecisionGate nodes (adjuster, XB legal, CRC)",
      "Cite Rule nodes as sources for every document request",
    ],
  };
}
