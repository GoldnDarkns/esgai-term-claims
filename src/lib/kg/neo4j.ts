import neo4j, { type Driver } from "neo4j-driver";
import { buildSeedGraph } from "./seed";

let driver: Driver | null = null;

export function getNeo4jDriver(): Driver | null {
  const uri = process.env.NEO4J_URI;
  const user = process.env.NEO4J_USER;
  const password = process.env.NEO4J_PASSWORD;
  if (!uri || !user || !password) return null;

  if (!driver) {
    driver = neo4j.driver(uri, neo4j.auth.basic(user, password));
  }
  return driver;
}

export async function pingNeo4j(): Promise<boolean> {
  const d = getNeo4jDriver();
  if (!d) return false;
  try {
    await d.verifyConnectivity();
    return true;
  } catch {
    return false;
  }
}

/** Idempotent seed into Neo4j when available. */
export async function seedNeo4jIfEmpty(): Promise<{ seeded: boolean; reason: string }> {
  const d = getNeo4jDriver();
  if (!d) return { seeded: false, reason: "driver_unavailable" };

  const session = d.session();
  try {
    const countRes = await session.run("MATCH (n) RETURN count(n) AS c");
    const c = Number(countRes.records[0]?.get("c") ?? 0);
    if (c > 0) return { seeded: false, reason: "already_populated" };

    const { nodes, edges } = buildSeedGraph();
    for (const node of nodes) {
      const label = node.labels[0];
      await session.run(
        `MERGE (n:${label} {id: $id}) SET n += $props SET n.labels = $labels`,
        {
          id: node.id,
          props: node.properties,
          labels: node.labels,
        },
      );
    }
    for (const edge of edges) {
      await session.run(
        `
        MATCH (a {id: $from}), (b {id: $to})
        MERGE (a)-[r:${edge.type} {id: $id}]->(b)
        SET r += $props
        `,
        {
          from: edge.from,
          to: edge.to,
          id: edge.id,
          props: edge.properties ?? {},
        },
      );
    }
    return { seeded: true, reason: "seeded" };
  } finally {
    await session.close();
  }
}

export async function fetchClaimSubgraphFromNeo4j(claimId: string) {
  const d = getNeo4jDriver();
  if (!d) return null;
  const session = d.session();
  try {
    const res = await session.run(
      `
      MATCH (c {id: $claimId})
      CALL {
        WITH c
        MATCH p = (c)-[*1..2]-(n)
        RETURN relationships(p) AS rels, nodes(p) AS nodes
      }
      UNWIND nodes AS node
      UNWIND rels AS rel
      WITH collect(DISTINCT node) AS ns, collect(DISTINCT rel) AS rs
      RETURN ns, rs
      `,
      { claimId },
    );
    // Fallback simpler query if APOC-less path patterns behave oddly
    if (!res.records.length) {
      const simple = await session.run(
        `
        MATCH (c {id: $claimId})-[r]-(n)
        RETURN c, collect(DISTINCT n) AS neighbors, collect(DISTINCT r) AS rels
        `,
        { claimId },
      );
      return simple;
    }
    return res;
  } catch {
    return null;
  } finally {
    await session.close();
  }
}
