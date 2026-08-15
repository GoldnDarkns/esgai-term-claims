"use client";

import * as React from "react";
import Image from "next/image";
import {
  BookMarked,
  FileCheck2,
  Globe2,
  Layers,
  Network,
  Scale,
  Shield,
} from "lucide-react";
import KnowledgeGraphCanvas from "@/components/knowledge-graph-canvas";
import ArchitectureL0 from "@/components/architecture-l0";
import {
  DecisionSection as DecisionPage,
  AiFitSection as AiFitPage,
  IndiaSection as IndiaPage,
  UaeSection as UaePage,
  EuSection as EuPage,
  XbSection as XbPage,
  DocketSection as DocketPage,
  ChangeSection as ChangePage,
  CloudSection as CloudPage,
} from "@/components/portal-pages";
import type { DecisionContext } from "@/lib/kg/types";
import type { KgGraph } from "@/lib/kg/types";
import {
  Sidebar001,
  Sidebar001Content,
  Sidebar001Footer,
  Sidebar001Group,
  Sidebar001Header,
  Sidebar001Item,
  Sidebar001Section,
} from "@/components/ui/sidebar-001";

type SectionId =
  | "decision"
  | "aifit"
  | "arch"
  | "auth"
  | "kg"
  | "india"
  | "uae"
  | "eu"
  | "xb"
  | "docket"
  | "change"
  | "cloud";

type NavItem = { href: string; label: string; isNew?: boolean };

const NAV: {
  label: string;
  items: NavItem[];
  groups?: {
    label: string;
    defaultOpen: boolean;
    icon: React.ReactNode;
    items: NavItem[];
  }[];
}[] = [
  {
    label: "Programme",
    items: [
      { href: "decision", label: "01 Decision" },
      { href: "aifit", label: "02 AI fit" },
      { href: "arch", label: "03 Architecture" },
    ],
    groups: [
      {
        label: "Models",
        defaultOpen: true,
        icon: <FileCheck2 />,
        items: [
          { href: "auth", label: "Document authenticity" },
          { href: "kg", label: "Knowledge graph", isNew: true },
        ],
      },
    ],
  },
  {
    label: "Jurisdictions",
    items: [],
    groups: [
      {
        label: "Country packs",
        defaultOpen: true,
        icon: <Globe2 />,
        items: [
          { href: "india", label: "04 India" },
          { href: "uae", label: "05 UAE" },
          { href: "eu", label: "06 Germany / EU" },
        ],
      },
      {
        label: "Cross-border",
        defaultOpen: true,
        icon: <Layers />,
        items: [
          { href: "xb", label: "07 Case lab" },
          { href: "docket", label: "08 Dockets" },
        ],
      },
    ],
  },
  {
    label: "Delivery",
    items: [
      { href: "change", label: "09 Change & ESG" },
      { href: "cloud", label: "10 Cloud, ROI & patent" },
    ],
  },
];

function Card({
  title,
  children,
  tone = "default",
}: {
  title: string;
  children: React.ReactNode;
  tone?: "default" | "ok" | "warn" | "danger" | "info";
}) {
  const tones = {
    default: "bg-white/60 border-[#d4cbb8]",
    ok: "bg-[#e1e0cc]/55 border-[#c4a574]/45",
    warn: "bg-amber-50/90 border-amber-200/80",
    danger: "bg-rose-50/90 border-rose-200/80",
    info: "bg-[#ebe6d8]/80 border-[#c4a574]/30",
  };
  return (
    <div className={`rounded-xl border p-4 ${tones[tone]}`}>
      <h4 className="mb-2 text-sm font-semibold text-foreground">{title}</h4>
      <div className="text-sm text-foreground/70">{children}</div>
    </div>
  );
}

function SectionShell({
  kicker,
  title,
  children,
}: {
  kicker: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <article className="mx-auto max-w-4xl space-y-5">
      <div>
        <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8b6914]">
          {kicker}
        </p>
        <h2 className="text-3xl font-semibold tracking-tight text-foreground">
          {title}
        </h2>
      </div>
      {children}
    </article>
  );
}

function AuthSection() {
  return (
    <SectionShell
      kicker="Model · Document authenticity"
      title="Score evidence integrity—never judge the claim alone."
    >
      <p className="text-foreground/70">
        The Document Authenticity Model sits in L2 (Evidence &amp; Policy), after malware
        quarantine and before settlement recommendation. It estimates whether a submitted
        file is consistent with a genuine issuing-authority document of that type—and
        routes low-trust files to humans. It does <strong>not</strong> decide payout,
        repudiation, or legal fraud.
      </p>

      <div className="rounded-xl border border-[#c4a574]/40 bg-gradient-to-b from-[#e1e0cc]/80 to-[#ebe6d8]/50 p-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8b6914]">
          Operating rule
        </p>
        <p className="mt-1 text-xl font-semibold text-[#5c4a1f]">
          Authenticity score = triage signal
        </p>
        <p className="mt-2 text-sm text-foreground/70">
          High trust → continue automated checklist. Medium → adjuster field review.
          Low / critical → investigation queue + optional forensic / issuer verification.
          Cross-border death certificates always keep a human verification reserve.
        </p>
      </div>

      <h3 className="text-lg font-semibold text-foreground">How it works (pipeline)</h3>
      <ol className="space-y-3 text-sm text-foreground/70">
        <li className="rounded-xl border border-border bg-white/70 p-4">
          <strong className="text-foreground">1. Ingest &amp; harden</strong>
          <br />
          Upload → virus/malware scan → quarantine on hit → content hash (SHA-256) →
          immutable object store. Tamper after ingest is detectable via hash mismatch.
        </li>
        <li className="rounded-xl border border-border bg-white/70 p-4">
          <strong className="text-foreground">2. Classify document type</strong>
          <br />
          Vision/OCR classifier labels type (Indian death certificate, medical cause
          record, hospital discharge, police FIR, passport, KYC ID, bank proof, apostille
          page, translation affidavit, etc.) with confidence. Wrong-type files stop the
          wrong checklist path.
        </li>
        <li className="rounded-xl border border-border bg-white/70 p-4">
          <strong className="text-foreground">3. Extract structured fields</strong>
          <br />
          Name, dates, registration numbers, issuer seal zones, place of death, cause
          fields (if present), QR/barcode payloads. Each field carries its own confidence.
          Low-confidence fields → human field review (not auto-fill).
        </li>
        <li className="rounded-xl border border-border bg-white/70 p-4">
          <strong className="text-foreground">4. Multi-signal authenticity scoring</strong>
          <br />
          Ensemble of forensic + consistency signals (see below) → composite score 0–100
          plus explainable feature list stored in the audit lake.
        </li>
        <li className="rounded-xl border border-border bg-white/70 p-4">
          <strong className="text-foreground">5. Cross-check against case &amp; policy</strong>
          <br />
          Compare extracted identity vs policyholder / nominee; date of death vs policy
          in-force / contestability window; place of death vs travel facts; duplicate
          hashes across other claims (replay fraud).
        </li>
        <li className="rounded-xl border border-border bg-white/70 p-4">
          <strong className="text-foreground">6. Country / XB verification path</strong>
          <br />
          If type requires apostille, consular attestation, or Germany-specific India
          document verification, open a legalisation tracker task. Score alone never
          substitutes for required authority verification.
        </li>
        <li className="rounded-xl border border-border bg-white/70 p-4">
          <strong className="text-foreground">7. Human gate &amp; outcome</strong>
          <br />
          Workbench shows score + evidence heatmaps + cited signals. Adjuster / SIU
          confirms. Model never writes “fraudulent” as a legal finding—only “investigation
          recommended” with reasons.
        </li>
      </ol>

      <h3 className="text-lg font-semibold text-foreground">Signal stack (what the model looks at)</h3>
      <div className="grid gap-3 md:grid-cols-2">
        <Card title="File / image forensics" tone="info">
          <ul className="list-disc space-y-1 pl-4">
            <li>EXIF / metadata anomalies (edited after “issue date”)</li>
            <li>Compression / re-save / clone-stamp / copy-move traces</li>
            <li>Font / kerning inconsistency vs known templates</li>
            <li>Seal / stamp / signature region integrity</li>
            <li>Print vs screen-photo vs PDF-native cues</li>
            <li>QR / barcode payload vs printed text mismatch</li>
          </ul>
        </Card>
        <Card title="Content &amp; issuer consistency" tone="info">
          <ul className="list-disc space-y-1 pl-4">
            <li>Template match to known issuer layouts (per country pack)</li>
            <li>Registration number format / checksum rules</li>
            <li>Language &amp; bilingual layout expected for UAE/EU packs</li>
            <li>Cause-of-death present where civil certificate must not disclose it (India RBD nuance)</li>
            <li>Translation page linked to source hash</li>
            <li>Near-duplicate detection across claims book</li>
          </ul>
        </Card>
        <Card title="Identity &amp; timeline consistency">
          <ul className="list-disc space-y-1 pl-4">
            <li>Deceased name vs policy admin snapshot</li>
            <li>DOB / age / gender consistency across docs</li>
            <li>Death date vs last premium / revival / rider dates</li>
            <li>Place of death vs passport travel stamps when available</li>
            <li>Claimant KYC vs nominee designation</li>
          </ul>
        </Card>
        <Card title="Deepfake / generative risk" tone="warn">
          <ul className="list-disc space-y-1 pl-4">
            <li>GAN / diffusion artefact detectors on photo IDs &amp; seals</li>
            <li>LLM-generated “official letter” stylometry flags</li>
            <li>Synthetic PDF structure (fonts subset oddly, no producer lineage)</li>
            <li>Always escalate critical generative flags to SIU</li>
          </ul>
        </Card>
      </div>

      <h3 className="text-lg font-semibold text-foreground">Score bands → system behaviour</h3>
      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="bg-foreground/5 text-xs uppercase tracking-wide text-foreground/60">
            <tr>
              <th className="px-3 py-2">Band</th>
              <th className="px-3 py-2">Score</th>
              <th className="px-3 py-2">System action</th>
              <th className="px-3 py-2">Human role</th>
            </tr>
          </thead>
          <tbody className="text-foreground/70">
            <tr className="border-t border-border">
              <td className="px-3 py-2 font-medium text-[#5c4a1f]">High trust</td>
              <td className="px-3 py-2">≥ 85</td>
              <td className="px-3 py-2">Continue checklist; light sampling QA</td>
              <td className="px-3 py-2">Spot-check / approve package</td>
            </tr>
            <tr className="border-t border-border">
              <td className="px-3 py-2 font-medium text-amber-800">Medium</td>
              <td className="px-3 py-2">60–84</td>
              <td className="px-3 py-2">Hold auto-progress on material fields</td>
              <td className="px-3 py-2">Mandatory field / image review</td>
            </tr>
            <tr className="border-t border-border">
              <td className="px-3 py-2 font-medium text-orange-800">Low</td>
              <td className="px-3 py-2">40–59</td>
              <td className="px-3 py-2">Route investigation queue; freeze STP</td>
              <td className="px-3 py-2">SIU / senior adjuster</td>
            </tr>
            <tr className="border-t border-border">
              <td className="px-3 py-2 font-medium text-rose-800">Critical</td>
              <td className="px-3 py-2">&lt; 40</td>
              <td className="px-3 py-2">Hard stop; request re-issue / issuer verify</td>
              <td className="px-3 py-2">Forensic + compliance; no payout path</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        <Card title="Training &amp; evaluation data" tone="ok">
          <ul className="list-disc space-y-1 pl-4">
            <li>Issuer-known genuine templates (per country pack)</li>
            <li>Historical insurer false/true positive SIU labels</li>
            <li>Synthetic tamper set (edited seals, swapped faces, AI letters)</li>
            <li>XB fixtures: Indian death certs used for EU/UAE claims</li>
            <li>Fairness tests: no nationality/proxy as fraud feature</li>
            <li>Shadow dual-run before assisted mode</li>
          </ul>
        </Card>
        <Card title="Governance &amp; limits" tone="danger">
          <ul className="list-disc space-y-1 pl-4">
            <li>Model inventory + version pin in explainability store</li>
            <li>Protected traits excluded from features</li>
            <li>Score ≠ fraud finding; CRC still owns repudiation</li>
            <li>Claimant can request human review of authenticity hold</li>
            <li>Kill switch if false-positive rate on vulnerable cohorts spikes</li>
            <li>Vendor models under insurer control (no black-box sole decider)</li>
          </ul>
        </Card>
      </div>

      <Card title="Worked example — EU policyholder dies in India" tone="warn">
        Family uploads an Indian municipal death certificate + hospital record from UAE.
        Classifier separates civil death certificate vs medical cause form. Authenticity
        model checks template/seal/QR, hash, and identity vs EU policy snapshot. Medium
        score on seal region → adjuster review. XB pack opens Germany/India verification
        / translation track. Overseer forbids treating authenticity score as governing-law
        or as automatic denial. Human decides after verification tasks close.
      </Card>

      <Card title="Where it sits in the architecture">
        Claimant Portal → Intake API → Quarantine →{" "}
        <strong>Document Authenticity Model</strong> →{" "}
        <strong>Knowledge Graph grounding</strong> → Chronology / Requirement Engine →
        Country packs → (optional) XB Overseer → Settlement Recommendation → Named human
        authority.
      </Card>
    </SectionShell>
  );
}

function KnowledgeGraphSection() {
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [overview, setOverview] = React.useState<{
    backend: string;
    nodeCount: number;
    edgeCount: number;
    labelCounts: Record<string, number>;
    relationshipCounts: Record<string, number>;
    stack?: Record<string, string>;
    rationale?: {
      problem: string;
      solution: string;
      bestStack: string[];
      decisionUses: string[];
    };
  } | null>(null);
  const [ctx, setCtx] = React.useState<DecisionContext | null>(null);
  const [graph, setGraph] = React.useState<KgGraph | null>(null);

  React.useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        setLoading(true);
        const [o, d, g] = await Promise.all([
          fetch("/api/kg/overview").then((r) => r.json()),
          fetch("/api/kg/decision-context").then((r) => r.json()),
          fetch("/api/kg/claim").then((r) => r.json()),
        ]);
        if (cancelled) return;
        setOverview(o);
        setCtx(d);
        setGraph(g.graph);
        setError(null);
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e.message : "Failed to load KG");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <SectionShell
      kicker="Knowledge graph · Neo4j + GraphRAG-ready"
      title="Decisions need relationships—not just documents."
    >
      <p className="text-foreground/70">
        Without a knowledge graph, agents flatten policy clauses, people, jurisdictions and
        authenticity signals into disconnected text. With a property graph, every
        recommendation can traverse typed edges: who died where, which pack applies, which
        document scored medium, which gate must fire.
      </p>

      <div className="rounded-xl border border-[#c4a574]/40 bg-gradient-to-b from-[#e1e0cc]/80 to-[#ebe6d8]/50 p-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8b6914]">
          Stack choice
        </p>
        <p className="mt-1 text-xl font-semibold text-[#5c4a1f]">
          Neo4j (primary) · neo4j-driver · in-memory fallback · React Flow
        </p>
        <p className="mt-2 text-sm text-foreground/70">
          Neo4j is the industry standard labelled property graph for this class of problem.
          The app auto-falls back to an isomorphic in-memory seed graph when Neo4j is not
          running, so demos never break. Optional:{" "}
          <code className="rounded bg-foreground/5 px-1">docker compose up -d</code>
        </p>
      </div>

      {loading && (
        <Card title="Loading graph…">Fetching overview + claim neighborhood…</Card>
      )}
      {error && (
        <Card title="KG error" tone="danger">
          {error}
        </Card>
      )}

      {overview && (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-border bg-white/70 p-4">
            <p className="text-2xl font-semibold text-accent-pro">{overview.nodeCount}</p>
            <p className="text-xs text-foreground/60">nodes</p>
          </div>
          <div className="rounded-xl border border-border bg-white/70 p-4">
            <p className="text-2xl font-semibold text-accent-pro">{overview.edgeCount}</p>
            <p className="text-xs text-foreground/60">relationships</p>
          </div>
          <div className="rounded-xl border border-border bg-white/70 p-4">
            <p className="text-2xl font-semibold text-accent-pro uppercase">
              {overview.backend}
            </p>
            <p className="text-xs text-foreground/60">active backend</p>
          </div>
          <div className="rounded-xl border border-border bg-white/70 p-4">
            <p className="text-2xl font-semibold text-accent-pro">
              {Object.keys(overview.labelCounts ?? {}).length}
            </p>
            <p className="text-xs text-foreground/60">entity types</p>
          </div>
        </div>
      )}

      {overview?.rationale && (
        <div className="grid gap-3 md:grid-cols-2">
          <Card title="Why KG is required for decisions" tone="warn">
            {overview.rationale.problem}
          </Card>
          <Card title="How we use it" tone="ok">
            {overview.rationale.solution}
          </Card>
        </div>
      )}

      {overview?.rationale?.decisionUses && (
        <Card title="Decision uses (what the graph enables)" tone="info">
          <ul className="list-disc space-y-1 pl-4">
            {overview.rationale.decisionUses.map((u) => (
              <li key={u}>{u}</li>
            ))}
          </ul>
        </Card>
      )}

      <h3 className="flex items-center gap-2 text-lg font-semibold text-foreground">
        <Network className="size-5 text-accent-pro" />
        Live claim neighborhood — CLM-2026-0912
      </h3>
      {graph && <KnowledgeGraphCanvas graph={graph} />}

      {ctx && (
        <>
          <Card title="Graph-grounded decision context" tone="ok">
            <p className="mb-3">{ctx.summary}</p>
            <div className="grid gap-3 md:grid-cols-2">
              <div>
                <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-foreground/50">
                  Connecting facts
                </p>
                <ul className="list-disc space-y-1 pl-4">
                  {Object.entries(ctx.connectingFacts).map(([k, v]) => (
                    <li key={k}>
                      <span className="font-medium text-foreground">{k}:</span> {v}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-foreground/50">
                  Activated packs
                </p>
                <ul className="list-disc space-y-1 pl-4">
                  {ctx.activatedPacks.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </div>
          </Card>

          <div className="grid gap-3 md:grid-cols-2">
            <Card title="Documents + authenticity (from KG)">
              <ul className="space-y-2">
                {ctx.documents.map((d) => (
                  <li
                    key={d.id}
                    className="flex items-center justify-between gap-2 rounded-lg border border-border/70 bg-white/50 px-3 py-2"
                  >
                    <span className="truncate text-xs">{d.type}</span>
                    <span className="shrink-0 text-xs font-semibold text-accent-pro">
                      {d.authenticity} · {d.status}
                    </span>
                  </li>
                ))}
              </ul>
            </Card>
            <Card title="Conflicts preserved (no silent resolve)" tone="danger">
              <ul className="list-disc space-y-1 pl-4">
                {ctx.conflicts.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </Card>
          </div>

          <Card title="Rules cited from graph nodes">
            <ul className="list-disc space-y-1 pl-4">
              {ctx.rules.map((r) => (
                <li key={r.id}>
                  <span className="font-medium text-foreground">{r.title}</span> — {r.source}
                </li>
              ))}
            </ul>
          </Card>

          <Card title="Recommended human gates" tone="warn">
            {ctx.recommendedGates.join(" · ")}
          </Card>
        </>
      )}

      <Card title="How agents query the graph (GraphRAG pattern)">
        <ol className="list-decimal space-y-2 pl-4">
          <li>Resolve claim node → expand 1–2 hop neighborhood (people, docs, jurisdictions).</li>
          <li>Collect Rule / Exclusion / AuthenticitySignal / DecisionGate nodes.</li>
          <li>Serialize only cited nodes/edges into the recommendation prompt.</li>
          <li>Write back new edges (e.g. SCORED_BY, ROUTES_TO) into the audit graph.</li>
          <li>Human decision creates a Decision node linked to evidence considered.</li>
        </ol>
      </Card>
    </SectionShell>
  );
}

function ArchSection() {
  const [layer, setLayer] = React.useState("overview");
  const layers = [
    { id: "overview", label: "L0 Overview", src: null as string | null },
    { id: "l1", label: "L1 Intake", src: "/assets/l1-intake.png" },
    { id: "l2", label: "L2 Evidence", src: "/assets/l2-evidence.png" },
    { id: "l3", label: "L3 Country packs", src: "/assets/l3-country.png" },
    { id: "l4", label: "L4 Cross-border", src: "/assets/l4-crossborder.png" },
  ] as const;
  const active = layers.find((l) => l.id === layer) ?? layers[0];

  return (
    <SectionShell
      kicker="Governed architecture"
      title="Shared foundation. Isolated country authority."
    >
      <p className="text-foreground/70">
        L0 is an inline diagram (always loads). L1–L4 are Eraser exports. Country packs own
        rules; authenticity and the knowledge graph ground evidence before humans decide.
      </p>
      <div className="flex flex-wrap gap-2">
        {layers.map((l) => (
          <button
            key={l.id}
            type="button"
            onClick={() => setLayer(l.id)}
            className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
              layer === l.id
                ? "border-[#8b6914] bg-[#0c0b09] text-[#e1e0cc]"
                : "border-[#d4cbb8] bg-white/70 text-foreground/60 hover:text-foreground"
            }`}
          >
            {l.label}
          </button>
        ))}
      </div>
      <div className="overflow-hidden rounded-xl border border-border bg-white p-2">
        {layer === "overview" || !active.src ? (
          <ArchitectureL0 />
        ) : (
          <Image
            src={active.src}
            alt={active.label}
            width={1600}
            height={900}
            className="h-auto w-full"
            unoptimized
          />
        )}
      </div>
      <ol className="space-y-2 text-sm text-foreground/70">
        <li>01 Intake — portal/phone desk creates case; docs quarantine then OCR</li>
        <li>
          02 Document authenticity + <strong>knowledge graph grounding</strong>
        </li>
        <li>03 Evidence &amp; policy — chronology + deterministic sourced checklist</li>
        <li>04 Country pack — IN / UAE / DE-EU timers, notices, perimeter</li>
        <li>05 XB overseer — connecting facts; combined docket; no silent law-pick</li>
        <li>06 Recommendation — options + gaps + sources only</li>
        <li>07 Human authority — named adjuster / CRC / compliance decide</li>
      </ol>
    </SectionShell>
  );
}

const SECTIONS: Record<SectionId, React.ReactNode> = {
  decision: <DecisionPage />,
  aifit: <AiFitPage />,
  arch: <ArchSection />,
  auth: <AuthSection />,
  kg: <KnowledgeGraphSection />,
  india: <IndiaPage />,
  uae: <UaePage />,
  eu: <EuPage />,
  xb: <XbPage />,
  docket: <DocketPage />,
  change: <ChangePage />,
  cloud: <CloudPage />,
};

export default function EsgaiPortal({
  initialSection = "decision",
}: {
  initialSection?: string;
}) {
  const [active, setActive] = React.useState<SectionId>(
    (initialSection as SectionId) || "decision",
  );

  React.useEffect(() => {
    if (initialSection && initialSection in SECTIONS) {
      setActive(initialSection as SectionId);
    }
  }, [initialSection]);

  return (
    <div className="flex h-full min-h-0 w-full overflow-hidden bg-transparent">
      <Sidebar001
        defaultWidth={260}
        className="portal-sidebar border-r border-[#c4a574]/15"
      >
        <Sidebar001Header>
          <div className="flex items-center gap-2.5">
            <div className="flex size-8 items-center justify-center rounded-full border border-[#c4a574]/40 bg-[#1c1914] text-[10px] font-bold tracking-wide text-[#e1e0cc]">
              EG
            </div>
            <div>
              <p className="text-base font-semibold tracking-tight text-[#e1e0cc]">
                ESGAI
              </p>
              <p className="text-[11px] text-[#c4a574]/80">Term claims · Conditional GO</p>
            </div>
          </div>
        </Sidebar001Header>

        <Sidebar001Content>
          {NAV.map((section) => (
            <Sidebar001Section key={section.label} label={section.label}>
              {section.items.map((item) => (
                <Sidebar001Item
                  key={item.href}
                  href={`#${item.href}`}
                  label={item.label}
                  isActive={active === item.href}
                  isNew={item.isNew}
                  onClick={(e) => {
                    e.preventDefault();
                    setActive(item.href as SectionId);
                  }}
                />
              ))}
              {section.groups?.map((group) => (
                <Sidebar001Group
                  key={group.label}
                  label={group.label}
                  defaultOpen={group.defaultOpen}
                  icon={group.icon}
                >
                  {group.items.map((item) => (
                    <Sidebar001Item
                      key={item.href}
                      href={`#${item.href}`}
                      label={item.label}
                      isActive={active === item.href}
                      isNew={item.isNew}
                      onClick={(e) => {
                        e.preventDefault();
                        setActive(item.href as SectionId);
                      }}
                    />
                  ))}
                </Sidebar001Group>
              ))}
            </Sidebar001Section>
          ))}
        </Sidebar001Content>

        <Sidebar001Footer>
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs text-[#e1e0cc]/40">v2.0 · Human authority</span>
            <Shield className="size-3.5 text-[#c4a574]/50" />
          </div>
        </Sidebar001Footer>
      </Sidebar001>

      <main className="portal-warm-wash no-scrollbar flex-1 overflow-y-auto border-l border-[#c4a574]/15">
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-[#c4a574]/20 bg-[#f3efe4]/90 px-6 py-3 backdrop-blur-md">
          <div className="flex items-center gap-2 text-sm text-foreground/65">
            <BookMarked size={16} className="text-[#c4a574]" />
            <span>Executive feasibility ledger</span>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-[#c4a574]/25 bg-[#0c0b09]/90 px-3 py-1 text-xs text-[#e1e0cc]/80">
            <Scale size={14} className="text-[#c4a574]" />
            Human authority active
          </div>
        </div>
        <div className="p-6 md:p-8">{SECTIONS[active]}</div>
      </main>
    </div>
  );
}
