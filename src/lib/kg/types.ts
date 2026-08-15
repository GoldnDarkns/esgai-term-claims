export type KgNodeLabel =
  | "Person"
  | "Policy"
  | "Claim"
  | "Document"
  | "Jurisdiction"
  | "Rule"
  | "Exclusion"
  | "Beneficiary"
  | "AuthenticitySignal"
  | "Authority"
  | "BankAccount"
  | "Agent"
  | "DecisionGate";

export type KgRelType =
  | "ISSUED_IN"
  | "COVERS"
  | "NOMINATED"
  | "FILED_BY"
  | "ABOUT"
  | "GOVERNED_BY"
  | "DIED_IN"
  | "RESIDES_IN"
  | "PAYS_TO"
  | "SUPPORTED_BY"
  | "ISSUED_BY"
  | "TRIGGERS"
  | "SUBJECT_TO"
  | "CITES"
  | "SCORED_BY"
  | "ROUTES_TO"
  | "REQUIRES"
  | "CONFLICTS_WITH"
  | "ASSISTS";

export interface KgNode {
  id: string;
  labels: KgNodeLabel[];
  properties: Record<string, string | number | boolean | null>;
}

export interface KgEdge {
  id: string;
  type: KgRelType;
  from: string;
  to: string;
  properties?: Record<string, string | number | boolean | null>;
}

export interface KgGraph {
  nodes: KgNode[];
  edges: KgEdge[];
}

export interface DecisionContext {
  claimId: string;
  summary: string;
  activatedPacks: string[];
  connectingFacts: Record<string, string>;
  documents: Array<{ id: string; type: string; authenticity: number; status: string }>;
  rules: Array<{ id: string; title: string; source: string }>;
  conflicts: string[];
  recommendedGates: string[];
  graph: KgGraph;
  backend: "neo4j" | "memory";
}
