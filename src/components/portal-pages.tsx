"use client";

import * as React from "react";
import Image from "next/image";

/* ── Shared local helpers (self-contained) ─────────────────────────────── */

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

function StatGrid({ items }: { items: [string, string][] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {items.map(([n, label]) => (
        <div key={label} className="rounded-xl border border-border bg-white/70 p-4">
          <p className="text-2xl font-semibold text-accent-pro">{n}</p>
          <p className="text-xs text-foreground/60">{label}</p>
        </div>
      ))}
    </div>
  );
}

function DataTable({
  headers,
  rows,
}: {
  headers: string[];
  rows: (string | React.ReactNode)[][];
}) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead className="bg-foreground/5 text-xs uppercase tracking-wide text-foreground/60">
          <tr>
            {headers.map((h) => (
              <th key={h} className="px-3 py-2">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="text-foreground/70">
          {rows.map((row, i) => (
            <tr key={i} className="border-t border-border">
              {row.map((cell, j) => (
                <td key={j} className="px-3 py-2">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ── 01 Decision ───────────────────────────────────────────────────────── */

export function DecisionSection() {
  return (
    <SectionShell
      kicker="Executive decision"
      title="Proceed—behind jurisdiction-specific gates."
    >
      <p className="text-foreground/70">
        For a bereaved family, this programme means a guided portal that tells them
        exactly what to upload, in plain language, with a named human adjuster—not a
        chatbot that invents requirements. For the insurer, it means one shared evidence
        foundation with three independently governed country modes and a restricted
        cross-border overseer. AI assists evidence-led work; it never replaces the
        authorised claims officer or issues an adverse decision autonomously.
      </p>

      <div className="rounded-xl border border-[#c4a574]/40 bg-gradient-to-b from-[#e1e0cc]/80 to-[#ebe6d8]/50 p-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8b6914]">
          Preliminary programme verdict
        </p>
        <p className="mt-1 text-3xl font-semibold text-[#5c4a1f]">CONDITIONAL GO</p>
        <p className="mt-2 text-sm text-foreground/70">
          Feasible for guided intake, document authenticity triage, knowledge-graph
          grounded retrieval, chronology, policy navigation, recommendation drafting and
          claimant communication—with local counsel, insurer data contracts and
          regulator-facing validation before any production cut-over.
        </p>
      </div>

      <StatGrid
        items={[
          ["3", "independently governed country solutions"],
          ["1", "restricted cross-border overseer"],
          ["0", "autonomous adverse decisions permitted"],
          ["6", "open production validation gates"],
        ]}
      />

      <Card title="Board-level answer" tone="ok">
        Yes—conditionally. Build an insurer-controlled claims copilot with country
        isolation, governed evidence, meaningful human authority and appeal paths. Do not
        build an autonomous multinational claims judge or a vendor-owned settlement
        engine.
      </Card>

      <h3 className="text-lg font-semibold text-foreground">
        What this means for families and adjusters
      </h3>
      <div className="grid gap-3 md:grid-cols-2">
        <Card title="For the bereaved family" tone="info">
          <ul className="list-disc space-y-1 pl-4">
            <li>One portal with grief-aware language—not a maze of PDF forms</li>
            <li>Checklist sourced from policy + law, never invented by the model</li>
            <li>Status updates with named contact; no silent rejection</li>
            <li>Right to human review when AI flags a document or timeline</li>
            <li>Cross-border cases get a combined docket, not three conflicting emails</li>
          </ul>
        </Card>
        <Card title="For the claims adjuster / CRC">
          <ul className="list-disc space-y-1 pl-4">
            <li>Workbench shows evidence package + authenticity scores + KG citations</li>
            <li>Recommendation is options + gaps + sources—not a fait accompli</li>
            <li>Section 45 / contestability / XB conflicts surfaced early</li>
            <li>Override and rationale logged immutably for Ombudsman / regulator</li>
            <li>SIU route preserved when authenticity or fraud signals fire</li>
          </ul>
        </Card>
      </div>

      <h3 className="text-lg font-semibold text-foreground">
        Six production validation gates (must close before GO-live)
      </h3>
      <DataTable
        headers={["Gate", "Evidence required", "Owner"]}
        rows={[
          [
            <strong key="g1">G1 — Legal perimeter sign-off</strong>,
            "Written opinion per country pack (IN IRDAI conduct, UAE CBUAE/DIFC/ADGM, DE-EU VVG/GDPR/AI Act)",
            "General Counsel + local counsel",
          ],
          [
            <strong key="g2">G2 — Insurer data & policy corpus</strong>,
            "Production policy admin feed, clause library, nominee/succession rules, historical SIU labels",
            "CIO + Claims ops",
          ],
          [
            <strong key="g3">G3 — Authenticity model validation</strong>,
            "Shadow dual-run: false-positive rate on vulnerable cohorts, per-doc-type precision/recall, kill-switch tested",
            "Model risk + SIU",
          ],
          [
            <strong key="g4">G4 — Knowledge graph completeness</strong>,
            "Neo4j (or approved fallback) seeded with Rule/Exclusion/DecisionGate nodes; GraphRAG citations audited",
            "Architecture + Compliance",
          ],
          [
            <strong key="g5">G5 — Human-in-the-loop proof</strong>,
            "No rubber-stamp: sampled decisions show adjuster changed or confirmed with written rationale",
            "CRO + Internal audit",
          ],
          [
            <strong key="g6">G6 — XB overseer boundary test</strong>,
            "EU-dies-in-India fixture: no governing-law inference, no apostille-only shortcut, combined docket issued",
            "XB legal + Programme lead",
          ],
        ]}
      />

      <h3 className="text-lg font-semibold text-foreground">Claim archetypes & fit</h3>
      <DataTable
        headers={["Archetype", "AI assist level", "Human gate", "Verdict"]}
        rows={[
          [
            "Domestic IN term death — natural, complete docs",
            "High (intake, OCR, authenticity, checklist, draft comms)",
            "Named adjuster approves settlement recommendation",
            <span className="font-medium text-[#5c4a1f]" key="a1">GO — pilot first</span>,
          ],
          [
            "Domestic IN — Section 45 contestability window",
            "Medium (chronology, contestability flag, doc completeness)",
            "Senior adjuster + legal review mandatory",
            <span className="font-medium text-amber-800" key="a2">Conditional — no STP</span>,
          ],
          [
            "UAE Federal retail — bilingual intake",
            "High with CBUAE HITL logging",
            "Meaningful human oversight on adverse paths",
            <span className="font-medium text-[#5c4a1f]" key="a3">GO — perimeter routing first</span>,
          ],
          [
            "DIFC / ADGM policy — cross-emirate beneficiary",
            "Medium (perimeter classifier, sanctions, PDPL notices)",
            "Compliance + adjuster on payout routing",
            <span className="font-medium text-amber-800" key="a4">Conditional — legal perimeter</span>,
          ],
          [
            "DE-EU policy — domestic death",
            "High (VVG timers, Art. 22 analysis, explainability store)",
            "Contestability + human review on any adverse AI influence",
            <span className="font-medium text-[#5c4a1f]" key="a5">GO — DPIA closed</span>,
          ],
          [
            "EU passport holder dies in India (XB flagship)",
            "Medium (authenticity + XB overseer + verification tracker)",
            "XB legal + senior adjuster; no score-only denial",
            <span className="font-medium text-amber-800" key="a6">Conditional — overseer mandatory</span>,
          ],
          [
            "Suspected doc fraud / SIU referral",
            "Low (triage only; no settlement recommendation)",
            "SIU owns outcome; AI never declares fraud as law",
            <span className="font-medium text-rose-800" key="a7">Human-only decision</span>,
          ],
        ]}
      />

      <h3 className="text-lg font-semibold text-foreground">Per-country preliminary verdicts</h3>
      <div className="grid gap-3 md:grid-cols-3">
        <Card title="India — CONDITIONAL GO" tone="ok">
          Proceed with 8-state workflow, IRDAI-aligned TAT timers, Section 45 handling, DPDP
          notices and Ombudsman-ready audit. Outsourcing limited to non-core ops. Block STP
          inside contestability window until legal sign-off.
        </Card>
        <Card title="UAE — CONDITIONAL GO" tone="warn">
          Proceed only after Federal vs DIFC vs ADGM perimeter is classified per policy.
          CBUAE meaningful human oversight on high-impact paths. Arabic/English parity.
          Sanctions screening on all payout routes.
        </Card>
        <Card title="Germany / EU — CONDITIONAL GO" tone="info">
          Proceed as assisted workbench: VVG conduct, GDPR DPIA, Art. 22 analysis, EU AI Act
          logging, DORA resilience evidence. Indian death certificates require Germany-specific
          verification path—not apostille alone.
        </Card>
      </div>
    </SectionShell>
  );
}

/* ── 02 AI fit ─────────────────────────────────────────────────────────── */

export function AiFitSection() {
  return (
    <SectionShell kicker="What · Why · Where AI" title="Automate the evidence work—not the authority.">
      <p className="text-foreground/70">
        Term life death claims are document-heavy, time-sensitive and emotionally charged.
        AI fits where it reduces rework and gives adjusters a sourced evidence package—never
        where it replaces empathy, legal judgment or the insurer&apos;s duty of good faith.
      </p>

      <div className="grid gap-3 md:grid-cols-3">
        <Card title="What AI does" tone="ok">
          <ul className="list-disc space-y-1 pl-4">
            <li>Extract structured facts from death certificates, hospital records, KYC</li>
            <li>Score document authenticity (triage signal—not fraud verdict)</li>
            <li>
              <strong>Knowledge-graph grounded retrieval</strong> of policy clauses, exclusions,
              country rules and DecisionGate nodes
            </li>
            <li>Build chronology; flag contradictions and missing items</li>
            <li>Draft claimant communications and internal summaries with citations</li>
            <li>Route to specialist queues (SIU, legal, XB overseer)</li>
          </ul>
        </Card>
        <Card title="Why AI">
          <ul className="list-disc space-y-1 pl-4">
            <li>Shorter adjuster touch time on repetitive document comparison</li>
            <li>Fewer &quot;please resend&quot; cycles via upfront completeness checks</li>
            <li>Consistent, sourced requirements across desk and portal</li>
            <li>Earlier escalation when contestability or XB conflict appears</li>
            <li>Audit trail of what the model saw vs what the human decided</li>
          </ul>
        </Card>
        <Card title="Where AI operates" tone="warn">
          <ul className="list-disc space-y-1 pl-4">
            <li>Claimant portal intake and document upload guidance</li>
            <li>Malware quarantine → OCR → authenticity scoring pipeline</li>
            <li>Policy navigation, checklist generation, chronology assembly</li>
            <li>QA sampling and communication drafting</li>
            <li>
              <strong>Not</strong> settlement, repudiation, fraud findings, governing-law
              picks or XB legal interpretation
            </li>
          </ul>
        </Card>
      </div>

      <h3 className="text-lg font-semibold text-foreground">
        Use-case boundary table
      </h3>
      <DataTable
        headers={["Use case", "AI role", "Human authority", "Authenticity + KG"]}
        rows={[
          [
            "Portal document upload",
            "Classify type, extract fields, score authenticity",
            "Adjuster confirms low-confidence fields",
            "Doc node → SCORED_BY → AuthenticitySignal; type drives checklist via KG",
          ],
          [
            "Completeness checklist",
            "Retrieve required docs from policy + country Rule nodes",
            "Adjuster may add insurer-specific items with citation",
            "REQUIRES edges from Claim → Rule → DocumentType",
          ],
          [
            "Section 45 / contestability (IN)",
            "Flag window, surface policy dates vs death date",
            "Senior adjuster + legal—no auto-deny",
            "DecisionGate node ACTIVATES contestability workflow",
          ],
          [
            "Settlement recommendation",
            "Options + gaps + cited rules only",
            "Named CRC/adjuster decides payout / repudiation",
            "Recommendation prompt includes only KG-cited nodes",
          ],
          [
            "Claimant email / SMS draft",
            "Grief-aware template with sourced next steps",
            "Human approves send; no legal threat language",
            "No KG write—read-only context",
          ],
          [
            "SIU / fraud investigation",
            "Prioritise queue; explain signal features",
            "SIU owns outcome; model never writes &quot;fraudulent&quot;",
            "Investigation edges logged; score ≠ legal finding",
          ],
          [
            "Cross-border overseer",
            "Summarise connecting facts; open verification tasks",
            "XB legal + senior adjuster; no silent law-pick",
            "Multi-jurisdiction subgraph; conflicts preserved",
          ],
          [
            "Regulator / Ombudsman response pack",
            "Assemble timeline + decisions + overrides",
            "Compliance reviews before submission",
            "Immutable Decision nodes linked to evidence considered",
          ],
        ]}
      />

      <Card title="Human-in-the-loop (HITL) — non-negotiable limits" tone="danger">
        <ul className="list-disc space-y-1 pl-4">
          <li>No invented requirement without policy, law or authority citation in the KG</li>
          <li>No adverse decision from a score alone—including authenticity score</li>
          <li>No silent conflict resolution when jurisdictions or documents disagree</li>
          <li>No rubber-stamp HITL: sampled reviews must show genuine human judgment</li>
          <li>Authenticity model may prioritise and flag—investigation recommended—not declare fraud as law</li>
          <li>Claimant may request human review when AI hold blocks progress</li>
          <li>CBUAE / GDPR Art. 22 / EU AI Act: meaningful oversight on high-impact paths</li>
          <li>Kill switch if false-positive rate spikes on vulnerable cohorts</li>
        </ul>
      </Card>

      <div className="grid gap-3 md:grid-cols-2">
        <Card title="Where authenticity model appears" tone="info">
          Runs in L2 after quarantine, before settlement recommendation. Outputs composite
          0–100 score plus explainable feature list. High trust → continue checklist. Medium →
          mandatory field review. Low/critical → investigation queue; cross-border death
          certificates always retain human verification reserve.
        </Card>
        <Card title="Where knowledge graph appears" tone="ok">
          Neo4j property graph links Claim, Person, Document, Rule, Exclusion, Jurisdiction,
          AuthenticitySignal and DecisionGate nodes. Agents traverse 1–2 hops to ground
          recommendations; human decisions write back Decision nodes. Conflicts (e.g. civil
          death cert vs medical cause date mismatch) stay visible—not auto-resolved.
        </Card>
      </div>
    </SectionShell>
  );
}

/* ── 04 India ──────────────────────────────────────────────────────────── */

export function IndiaSection() {
  const workflowStates = [
    ["1. Intake & empathy routing", "Portal or phone desk opens case; nominee verified; DPDP notice displayed; grief-aware scripts", "Day 0", "Claim node created; nominee KYC doc classified"],
    ["2. Document quarantine & extract", "Upload → malware scan → OCR → authenticity score per doc", "Day 0–2", "Indian death cert vs Form 4/4A cause record separated by classifier"],
    ["3. Completeness & chronology", "KG retrieves IRDAI + policy checklist; flags gaps", "Day 1–3", "REQUIRES edges to Rule nodes; civil cert ≠ medical cause"],
    ["4. Section 45 assessment", "If death within contestability window, freeze STP; legal flag", "Day 2–5", "DecisionGate ACTIVATES contestability; no auto-repudiation"],
    ["5. Evidence review (HITL)", "Adjuster reviews medium/low authenticity; confirms fields", "Day 3–10", "AuthenticitySignal linked to Document; override logged"],
    ["6. Recommendation assembly", "Options + gaps + cited policy/IRDAI rules only", "Day 5–12", "GraphRAG cites Rule/Exclusion nodes in prompt"],
    ["7. Decision & communication", "Named adjuster approves settlement or repudiation with reasons", "Before TAT", "Decision node + immutable audit; Ombudsman-ready pack"],
    ["8. Post-decision & Ombudsman", "Payout or appeal path; 15/45-day TAT tracked; escalation if breached", "Day 15/45", "Timer nodes; complaint route preserved"],
  ];

  return (
    <SectionShell kicker="Country mode 01 · India" title="Claims authority stays with the insurer.">
      <p className="text-foreground/70">
        For an Indian family, the product must respect IRDAI conduct expectations: clear
        timelines, no arbitrary document demands, and a fair hearing if the claim is
        disputed. For adjusters, India mode means an 8-state workflow with hard TAT timers,
        Section 45 contestability handling, and strict limits on what can be outsourced—all
        grounded in the knowledge graph and authenticity pipeline.
      </p>

      <div className="grid gap-3 md:grid-cols-2">
        <Card title="Binding rules" tone="info">
          <ul className="list-disc space-y-1 pl-4">
            <li>Claims settlement TAT: ~15 days (simple) / ~45 days (investigation)</li>
            <li>Section 45: insurer cannot repudiate on misstatement after 3 years (with exceptions)</li>
            <li>Core claims decision must not be outsourced to vendor</li>
            <li>DPDP Act: purpose limitation, consent/notices, data principal rights</li>
            <li>Civil death certificate (RBD) ≠ medical cause of death record (Form 4/4A)</li>
            <li>Insurance Ombudsman jurisdiction for individual policy disputes</li>
          </ul>
        </Card>
        <Card title="India no-go" tone="danger">
          <ul className="list-disc space-y-1 pl-4">
            <li>Vendor or AI decides settlement or repudiation</li>
            <li>AI invents document demands without policy/IRDAI citation</li>
            <li>Early claim treated as fraud by default</li>
            <li>DPDP compliance deferred until enforcement action</li>
            <li>STP inside Section 45 window without legal sign-off</li>
            <li>Using medical cause doc where only civil cert is required (privacy breach)</li>
          </ul>
        </Card>
      </div>

      <h3 className="text-lg font-semibold text-foreground">8-state India workflow</h3>
      <DataTable
        headers={["State", "What happens", "Typical timing", "Authenticity + KG"]}
        rows={workflowStates}
      />

      <h3 className="text-lg font-semibold text-foreground">TAT & operational detail</h3>
      <DataTable
        headers={["Milestone", "Regulatory / conduct anchor", "System behaviour"]}
        rows={[
          [
            "Acknowledgement",
            "IRDAI fair conduct — prompt ack",
            "Auto-ack within 24h; case ID + named contact",
          ],
          [
            "Simple settlement target",
            "~15 days from complete docs",
            "Timer starts on completeness gate; escalates at day 12",
          ],
          [
            "Investigation extension",
            "~45 days with documented reasons",
            "Section 45 / SIU / missing heirship extends timer with logged rationale",
          ],
          [
            "Repudiation notice",
            "Must cite specific grounds + appeal path",
            "Draft from KG-cited exclusions; legal review if contestability involved",
          ],
          [
            "Ombudsman referral",
            "Individual policies — territorial rules apply",
            "One-click Ombudsman pack: timeline, docs, authenticity scores, overrides",
          ],
        ]}
      />

      <h3 className="text-lg font-semibold text-foreground">Section 45 contestability</h3>
      <Card title="What families should know" tone="warn">
        If the life assured died within three years of policy commencement (or revival), the
        insurer may investigate material facts at underwriting. The portal explains this in
        plain Hindi/English—not as an accusation. AI flags the window and surfaces policy
        dates; only a senior adjuster with legal review may proceed to repudiation on
        misstatement grounds.
      </Card>
      <DataTable
        headers={["Fact pattern", "AI assist", "Human gate"]}
        rows={[
          ["Death &gt; 3 years from commencement", "Auto-clear contestability flag", "Standard adjuster path"],
          ["Death within 3 years; smoking/medical mismatch alleged", "Chronology + underwriting file retrieval", "Senior adjuster + legal mandatory"],
          ["Repudiation contemplated", "Draft grounds with cited policy clauses only", "CRC sign-off; Ombudsman-ready notice"],
        ]}
      />

      <h3 className="text-lg font-semibold text-foreground">Outsourcing & DPDP</h3>
      <div className="grid gap-3 md:grid-cols-2">
        <Card title="What may be outsourced">
          <ul className="list-disc space-y-1 pl-4">
            <li>Document scanning and OCR (under insurer DPA)</li>
            <li>Call-centre first notice of loss (scripted, no decision authority)</li>
            <li>Medical opinion procurement (adjuster instructs)</li>
            <li>Cloud hosting in approved region with encryption</li>
          </ul>
        </Card>
        <Card title="What must stay in-house" tone="danger">
          <ul className="list-disc space-y-1 pl-4">
            <li>Settlement and repudiation decisions</li>
            <li>Section 45 determinations</li>
            <li>SIU fraud conclusions</li>
            <li>DPDP grievance officer responses on claim data</li>
          </ul>
        </Card>
      </div>
      <Card title="DPDP operational notes" tone="info">
        Purpose limitation: claims processing only. Notices at intake explain retention,
        cross-border transfer (if EU/UAE policy), and principal rights. Authenticity model
        features exclude protected attributes. Data minimisation: do not collect medical cause
        unless exclusion/investigation requires it.
      </Card>

      <h3 className="text-lg font-semibold text-foreground">
        Death certificate vs cause of death
      </h3>
      <DataTable
        headers={["Document", "Typical content", "Claims use", "Authenticity checks"]}
        rows={[
          [
            "Civil death certificate (RBD)",
            "Name, date, place; usually no detailed cause",
            "Proof of death for most natural claims",
            "State template, seal, registration number format, QR where issued",
          ],
          [
            "Medical cause (Form 4/4A)",
            "Cause/manner of death",
            "Suicide, accident, excluded cause investigations",
            "Hospital letterhead; match to hospital record hash; higher sensitivity",
          ],
          [
            "Cremation/burial permit",
            "Local authority confirmation",
            "Supplementary when cert delayed",
            "Cross-check date/place vs cert",
          ],
        ]}
      />

      <Card title="Knowledge graph — India pack" tone="ok">
        Jurisdiction node IN activates Rule nodes for IRDAI TAT, Section 45 DecisionGate, RBD
        vs Form 4/4A document types, and Ombudsman route. Document authenticity templates
        per state issuer. Claim traverses NOMINEE_OF, COVERED_BY, REQUIRES edges before any
        recommendation.
      </Card>
    </SectionShell>
  );
}

/* ── 05 UAE ────────────────────────────────────────────────────────────── */

export function UaeSection() {
  return (
    <SectionShell kicker="Country mode 02 · UAE" title="Route the regulatory perimeter first.">
      <p className="text-foreground/70">
        UAE claims touch Federal mainland, DIFC, and ADGM perimeters—each with different
        licensing and conduct rules. Families expect Arabic and English parity. Adjusters
        must classify the policy perimeter before any AI prompt runs, then apply CBUAE-aligned
        human oversight on high-impact decisions.
      </p>

      <div className="grid gap-3 md:grid-cols-3">
        <Card title="Federal (CBUAE)" tone="warn">
          Mainland retail and commercial insurers under CBUAE supervision. Consumer protection
          and AML/sanctions rules apply. AI guidance expects meaningful human oversight for
          high-impact automated processes.
        </Card>
        <Card title="DIFC" tone="info">
          DFSA-regulated entities; common-law framework. Data protection under DIFC DP Law.
          Perimeter affects licensing, dispute resolution and outsourcing notifications.
        </Card>
        <Card title="ADGM" tone="info">
          FSRA-regulated; Abu Dhabi global market rules. Separate conduct and data requirements
          from mainland. Policy booklet governs succession/nomination interpretation.
        </Card>
      </div>

      <h3 className="text-lg font-semibold text-foreground">Perimeter routing (first system step)</h3>
      <DataTable
        headers={["Signal", "Likely perimeter", "Pack activated"]}
        rows={[
          ["Policy issuer license + registered office", "Federal vs free zone", "UAE-FED / DIFC / ADGM node"],
          ["Governing law clause in policy", "Confirm—not override—license facts", "Rule nodes for succession law"],
          ["Beneficiary bank in AE vs offshore", "AML/sanctions intensity", "Sanctions DecisionGate"],
          ["Arabic-only family correspondence preference", "UX + template selection", "Bilingual comms nodes"],
        ]}
      />

      <h3 className="text-lg font-semibold text-foreground">Claim journey (family view)</h3>
      <ol className="space-y-3 text-sm text-foreground/70">
        {[
          ["Notice of death", "Portal or call centre; case ID in Arabic + English; PDPL notice"],
          ["Identity & nomination", "Emirates ID / passport, beneficiary KYC, succession docs if no nomination"],
          ["Death certificate bundle", "UAE cert or foreign cert + attestation; authenticity score + human verify for foreign"],
          ["Medical / police (if unnatural)", "Hospital letter, police report; UNNATURAL_DEATH gate"],
          ["Policy & premium verification", "KG retrieves in-force status, exclusions, takaful vs conventional if applicable"],
          ["Sanctions & AML", "Screen beneficiary and payout corridor; hold if hit"],
          ["Recommendation & CBUAE HITL", "Adjuster reviews AI package; meaningful oversight logged"],
          ["Payout & closure", "Bank verification; retain master record in UAE where required"],
        ].map(([step, detail], i) => (
          <li key={step} className="rounded-xl border border-border bg-white/70 p-4">
            <strong className="text-foreground">
              {i + 1}. {step}
            </strong>
            <br />
            {detail}
          </li>
        ))}
      </ol>

      <h3 className="text-lg font-semibold text-foreground">Bilingual & PDPL</h3>
      <div className="grid gap-3 md:grid-cols-2">
        <Card title="Arabic / English UX" tone="ok">
          All claimant-facing requirements, timers and decisions available in both languages.
          AI drafts in family-selected language; legal terms use approved glossary. Authenticity
          model trained on bilingual UAE issuer layouts and attestation stamps.
        </Card>
        <Card title="UAE PDPL" tone="info">
          Lawful basis: contract + legal obligation. Cross-border transfer to EU/IN processors
          needs documented safeguards. Sensitive personal data (health, biometrics on ID) minimised.
          Data subject access requests routed to insurer DPO—not vendor black box.
        </Card>
      </div>

      <h3 className="text-lg font-semibold text-foreground">Sanctions & CBUAE AI guidance</h3>
      <DataTable
        headers={["Control", "Implementation", "AI role"]}
        rows={[
          ["Sanctions screening", "UN/UAE lists on beneficiary and intermediaries", "Flag only; compliance releases hold"],
          ["AML payout verification", "Source of premium, unusual routing", "Chronology assist; no auto-block without review"],
          ["CBUAE HITL", "High-impact adverse outcomes", "Full evidence package + override reason mandatory"],
          ["Consumer challenge", "Right to human review of automated influence", "Portal button → adjuster queue within SLA"],
          ["Model inventory", "Documented AI systems affecting customers", "Authenticity + recommendation models registered"],
        ]}
      />

      <Card title="Authenticity + KG — UAE pack" tone="warn">
        Classifier distinguishes UAE MOHAP death cert, embassy attestations, Indian/Pakistani/
        Filipino foreign certs common in expatriate claims. KG links PERimeter → Rule →
        ATTESTATION_REQUIRED edges. Medium authenticity on attestation stamp → mandatory human
        verify before payout. No score-only denial.
      </Card>
    </SectionShell>
  );
}

/* ── 06 Germany / EU ───────────────────────────────────────────────────── */

export function EuSection() {
  return (
    <SectionShell
      kicker="Country mode 03 · Germany / EU"
      title="Assisted workbench with contestability."
    >
      <p className="text-foreground/70">
        German and wider EU term-life claims operate under VVG conduct rules, GDPR, the EU AI
        Act and DORA ICT resilience expectations. Families have strong rights to explanation
        and human review when automated processing significantly affects them. Adjusters get
        an evidence workbench—not an auto-adjudicator.
      </p>

      <Card title="Controls that shape the pack" tone="info">
        <ul className="list-disc space-y-1 pl-4">
          <li>VVG — prompt processing, transparent information, good-faith claims handling</li>
          <li>GDPR — DPIA for bereavement + health data; data minimisation; processor DPAs</li>
          <li>Art. 22 GDPR — analysis when decisions are &quot;solely automated&quot;; safeguards required</li>
          <li>EU AI Act — logging, transparency, human oversight for high-risk classification posture</li>
          <li>DORA — ICT risk register, incident reporting, third-party register for cloud/AI vendors</li>
          <li>Indian documents: apostille alone does not satisfy German verification practice for many insurers</li>
        </ul>
      </Card>

      <h3 className="text-lg font-semibold text-foreground">VVG operational timers</h3>
      <DataTable
        headers={["Stage", "Conduct expectation", "Workbench behaviour"]}
        rows={[
          ["Acknowledgement", "Prompt confirmation of receipt", "Auto within 48h with case owner"],
          ["Information requests", "Specific, necessary, documented", "KG-sourced checklist only"],
          ["Decision", "Reasoned acceptance or denial", "Cited policy clauses + human sign-off"],
          ["Payment", "Without undue delay after acceptance", "Separate from remains/repatriation track"],
        ]}
      />

      <h3 className="text-lg font-semibold text-foreground">GDPR Art. 22 & contestability</h3>
      <div className="grid gap-3 md:grid-cols-2">
        <Card title="What triggers enhanced scrutiny" tone="warn">
          Any adverse outcome where authenticity score, checklist engine or recommendation
          model materially influenced the decision. System assumes Art. 22 analysis required
          unless legal confirms exemption. Claimant offered human review, plain-language
          explanation and right to contest.
        </Card>
        <Card title="What we log" tone="ok">
          Model version, input features, KG nodes cited, adjuster override, final decision
          author. Immutable store retained per retention schedule. DPIA references updated
          when models change.
        </Card>
      </div>

      <h3 className="text-lg font-semibold text-foreground">EU AI Act & DORA posture</h3>
      <DataTable
        headers={["Framework", "Requirement", "Programme response"]}
        rows={[
          ["EU AI Act", "Risk management, data governance, logging", "Model cards; authenticity + recommendation in inventory"],
          ["EU AI Act", "Human oversight", "Named adjuster; no auto-adverse on score alone"],
          ["DORA", "ICT third-party register", "Cloud + Neo4j + LLM vendors registered"],
          ["DORA", "Incident reporting", "Runbooks for KG/AI outage → manual fallback mode"],
          ["GDPR", "DPIA", "Closed before production; covers cross-border doc transfer"],
        ]}
      />

      <h3 className="text-lg font-semibold text-foreground">
        Apostille vs Germany verification (Indian death abroad)
      </h3>
      <Card title="Hard rule for adjusters and families" tone="danger">
        An Hague apostille on an Indian death certificate is often necessary but{" "}
        <strong>not sufficient</strong> for many German insurers. Expect additional
        verification: sworn translation, consular confirmation, direct issuer verification,
        or lawyer-certified copy chain. The XB overseer opens a verification tracker; authenticity
        score never substitutes for this path.
      </Card>
      <DataTable
        headers={["Step", "Document", "Purpose"]}
        rows={[
          ["1", "Indian civil death certificate (original chain)", "Prove death event"],
          ["2", "Apostille (India competent authority)", "International formality"],
          ["3", "Certified German translation", "VVG information duty"],
          ["4", "Insurer-specific verification (issuer/consular)", "German fraud/precedent practice"],
          ["5", "Medical cause (if suicide/exclusion)", "Separate sensitivity tier; DPIA controls"],
        ]}
      />

      <Card title="Knowledge graph — DE-EU pack" tone="ok">
        DE-EU Jurisdiction node activates VVG timers, Art. 22 DecisionGate, GDPR retention
        Rule nodes, and VERIFICATION_REQUIRED for non-EU issuers. Authenticity templates for
        Indian states linked via ISSUED_IN edges. Conflicts between apostille date and travel
        chronology preserved for human resolution.
      </Card>
    </SectionShell>
  );
}

/* ── 07 Cross-border case lab ──────────────────────────────────────────── */

export function XbSection() {
  const runbook = [
    ["Open XB case", "Flag multi-jurisdiction facts at intake; never infer governing law from passport alone", "XB Overseer", "Claim → ACTIVATES → XbCase"],
    ["Establish connecting facts", "Place of death, policy law, beneficiary residence, payout corridor", "System + adjuster", "Person → DIED_IN → Country; policy → GOVERNED_BY"],
    ["Perimeter & pack selection", "Activate IN + DE-EU (+ UAE if payout) country subgraphs", "XB legal review", "Multiple Jurisdiction nodes without merge"],
    ["Combined docket", "Single claimant checklist union; duplicates collapsed with citations", "Portal UX", "REQUIRES edges union with source tags"],
    ["Document authenticity pass", "Score each doc; foreign certs → human verify reserve", "Authenticity model + adjuster", "SCORED_BY per Document"],
    ["Legalisation tracker", "Apostille, translation, consular, Germany verification tasks", "Ops + legal", "Task nodes with SLA"],
    ["Conflict surfacing", "Date/name/cause mismatches; no silent resolve", "Workbench", "CONFLICTS_WITH edges visible"],
    ["Recommendation (assisted)", "Options + gaps only; cite both country Rule sets", "AI + senior adjuster", "GraphRAG multi-hop"],
    ["Human authority", "Named decision-maker; separate remains vs entitlement tracks", "CRC / XB lead", "Decision node with jurisdiction tags"],
    ["Closure & audit", "Regulator packs per country; retain 7-year evidence graph", "Compliance", "Immutable audit subgraph"],
  ];

  return (
    <SectionShell
      kicker="Cross-border case lab"
      title="Passport is one fact—not the governing rule."
    >
      <p className="text-foreground/70">
        Flagship scenario: EU/German policyholder dies in India; beneficiary may be in UAE.
        The family needs one clear checklist—not three contradictory letters. The overseer
        coordinates packs; it does not pick governing law silently or deny on authenticity score alone.
      </p>

      <div className="overflow-hidden rounded-xl border border-border bg-white">
        <Image
          src="/assets/l4-crossborder.png"
          alt="Cross-border overseer"
          width={1600}
          height={900}
          className="h-auto w-full"
        />
      </div>

      <h3 className="text-lg font-semibold text-foreground">
        10-step XB runbook — EU dies in India
      </h3>
      <DataTable
        headers={["Step", "Action", "Owner", "KG / authenticity"]}
        rows={runbook}
      />

      <h3 className="text-lg font-semibold text-foreground">Authority map</h3>
      <DataTable
        headers={["Question", "Who decides", "Who must not decide"]}
        rows={[
          ["Is the death proved?", "Adjuster after doc + verification tasks", "Authenticity score alone"],
          ["Which succession rules apply?", "XB legal + policy law clause", "AI nationality inference"],
          ["Is Indian civil cert enough?", "DE-EU pack + verification tracker", "Portal generic checklist"],
          ["Payout to UAE bank?", "UAE sanctions + AML compliance", "Unscreened STP"],
          ["Repudiation on exclusion?", "Named CRC with cited clauses", "Recommendation model"],
          ["Governing law conflict?", "Legal opinion; human recorded", "Overseer auto-merge"],
        ]}
      />

      <Card title="Hard limits (non-negotiable)" tone="danger">
        <ul className="list-disc space-y-1 pl-4">
          <li>No governing-law inference from nationality or passport alone</li>
          <li>No assumption that apostille alone satisfies Germany for Indian documents</li>
          <li>No silent global move of medical or police files across borders without legal basis</li>
          <li>Remains / repatriation track ≠ insurance claim entitlement track</li>
          <li>Overseer coordinates—it does not override country pack human authority</li>
          <li>Conflicts stay visible in the graph until a named human resolves them</li>
        </ul>
      </Card>

      <div className="grid gap-3 md:grid-cols-2">
        <Card title="What the family sees" tone="info">
          One portal timeline: Indian death cert upload, apostille tracker, German translation
          status, UAE KYC if payout there. Plain-language status—not legal jargon. Human contact
          for any hold related to authenticity or cross-border verification.
        </Card>
        <Card title="What the adjuster sees" tone="ok">
          Combined docket with source tags (IN / DE-EU / UAE), authenticity heatmap, open
          verification tasks, conflict list, and GraphRAG recommendation with only cited nodes.
        </Card>
      </div>
    </SectionShell>
  );
}

/* ── 08 Dockets ────────────────────────────────────────────────────────── */

export function DocketSection() {
  return (
    <SectionShell kicker="Dockets" title="Claimant packs + regulator-facing packs">
      <p className="text-foreground/70">
        Dockets are the evidence bundles families upload and regulators may inspect. Each item
        links to a Document node with authenticity score, issuer type and country pack citation.
        Nothing appears on a checklist without a REQUIRES edge in the knowledge graph.
      </p>

      <h3 className="text-lg font-semibold text-foreground">Universal claimant core</h3>
      <DataTable
        headers={["Item", "Purpose", "Authenticity notes"]}
        rows={[
          ["Claim form (signed)", "Instruction to insurer", "Wet or qualified e-sign"],
          ["Death certificate", "Proof of death", "Country-specific template scoring"],
          ["Policy certificate / number", "Cover verification", "Matched to policy admin node"],
          ["Nominee / beneficiary ID", "Payee verification", "KYC template match"],
          ["Bank proof / IBAN", "Payout routing", "Name match to beneficiary"],
          ["Nomination or succession docs", "Legal payee if no nomination", "Court orders scored medium → legal review"],
        ]}
      />

      <h3 className="text-lg font-semibold text-foreground">India claimant pack</h3>
      <div className="grid gap-3 md:grid-cols-2">
        <Card title="Standard natural death" tone="ok">
          <ul className="list-disc space-y-1 pl-4">
            <li>Civil death certificate (RBD) — primary</li>
            <li>Nominee Aadhaar/PAN + cancelled cheque</li>
            <li>Hospital discharge (if late registration)</li>
            <li>Employer certificate (group term rider if applicable)</li>
          </ul>
        </Card>
        <Card title="Investigation / exclusion path" tone="warn">
          <ul className="list-disc space-y-1 pl-4">
            <li>Form 4/4A medical cause of death</li>
            <li>Police FIR / post-mortem (unnatural)</li>
            <li>Underwriting file access (Section 45)</li>
            <li>Legal heir certificate if nominee disputed</li>
          </ul>
        </Card>
      </div>

      <h3 className="text-lg font-semibold text-foreground">India regulator / Ombudsman pack</h3>
      <Card title="IRDAI + Ombudsman readiness" tone="info">
        <ul className="list-disc space-y-1 pl-4">
          <li>Full chronology with TAT milestones and breach analysis if any</li>
          <li>Section 45 assessment worksheet with policy dates</li>
          <li>Every document: authenticity score, model version, adjuster override</li>
          <li>Repudiation grounds mapped to specific policy clauses (KG Rule citations)</li>
          <li>DPDP notices and consent records</li>
          <li>Outsourcing register showing vendor had no decision authority</li>
        </ul>
      </Card>

      <h3 className="text-lg font-semibold text-foreground">UAE claimant pack</h3>
      <DataTable
        headers={["Scenario", "Additional docs", "Compliance"]}
        rows={[
          ["UAE resident death", "MOHAP death cert, Emirates ID, visa status", "PDPL notice; bilingual comms"],
          ["Expatriate — death abroad", "Foreign cert + embassy attestation", "Human verify on attestation"],
          ["DIFC policy", "Perimeter confirmation in docket", "DFSA conduct references"],
          ["Payout offshore", "SWIFT / correspondent details", "Sanctions + AML clearance log"],
        ]}
      />

      <h3 className="text-lg font-semibold text-foreground">UAE regulator pack (CBUAE / free zone)</h3>
      <Card title="Supervisory evidence" tone="warn">
        Perimeter classification record, CBUAE HITL logs for any adverse path, AI model
        inventory entry, PDPL cross-border transfer assessment, sanctions screening audit,
        Arabic/English decision letters, consumer challenge handling record.
      </Card>

      <h3 className="text-lg font-semibold text-foreground">Germany / EU claimant pack</h3>
      <div className="grid gap-3 md:grid-cols-2">
        <Card title="Domestic DE death">
          <ul className="list-disc space-y-1 pl-4">
            <li>Standesamt death certificate extract</li>
            <li>Medical certificate if cause relevant to exclusion</li>
            <li>Beneficiary ID + IBAN</li>
            <li>Heirship docs if no beneficiary designation</li>
          </ul>
        </Card>
        <Card title="EU citizen dies in India" tone="danger">
          <ul className="list-disc space-y-1 pl-4">
            <li>Indian civil death certificate + apostille</li>
            <li>Certified German translation</li>
            <li>Insurer verification task (issuer/consular)</li>
            <li>Passport/travel evidence if timeline contested</li>
            <li>Separate medical cause tier if suicide/exclusion</li>
          </ul>
        </Card>
      </div>

      <h3 className="text-lg font-semibold text-foreground">EU regulator pack (BaFin / DPA)</h3>
      <Card title="Supervisory + GDPR evidence" tone="info">
        VVG decision letter with reasons, Art. 22 assessment where applicable, DPIA reference,
        EU AI Act logging sample, DORA ICT incident register excerpt, processor DPAs, KG
        Decision node export with cited Rule nodes, authenticity model card, human override log.
      </Card>

      <Card title="Death abroad — always consider" tone="warn">
        Local death extract, apostille or consular legalisation, sworn translation, police/hospital
        if unnatural death, travel evidence (passport stamps, tickets), FX payout declarations,
        and separate remains/repatriation documentation that must not be confused with claim entitlement.
      </Card>
    </SectionShell>
  );
}

/* ── 09 Change & ESG ───────────────────────────────────────────────────── */

export function ChangeSection() {
  return (
    <SectionShell kicker="Change management · ESG · ethics" title="Trust is the scarce resource.">
      <p className="text-foreground/70">
        Bereaved families do not care about your architecture—they care whether the insurer
        treats them fairly and quickly. Change management makes the programme believable for
        adjusters, compliant for regulators, and humane for claimants.
      </p>

      <h3 className="text-lg font-semibold text-foreground">Full programme roadmap</h3>
      <DataTable
        headers={["Phase", "Duration", "Activities", "Success criteria"]}
        rows={[
          [
            "0 — Mobilise",
            "Weeks 1–4",
            "CRO + CCO co-sponsor; RACI; union/works council where applicable; adjuster co-design workshops",
            "Signed charter; no-go rules published",
          ],
          [
            "1 — Design & legal",
            "Weeks 5–12",
            "Country pack legal opinions; DPIA; Art. 22 / CBUAE HITL design; KG schema",
            "G1 legal gates drafted",
          ],
          [
            "2 — Build & shadow",
            "Weeks 13–24",
            "Authenticity shadow run; Neo4j seed; portal alpha with adjusters",
            "Dual-run metrics baseline",
          ],
          [
            "3 — Pilot",
            "Weeks 25–36",
            "Domestic IN simple claims; then UAE perimeter; then DE-EU assisted",
            "Override rate stable; complaints not elevated",
          ],
          [
            "4 — XB restricted",
            "Weeks 37–44",
            "EU-dies-in-India fixtures with overseer; no STP on XB",
            "G6 gate closed",
          ],
          [
            "5 — Scale",
            "Week 45+",
            "Progressive rollout; kill switch tested quarterly",
            "ROI + fairness dashboards green",
          ],
        ]}
      />

      <h3 className="text-lg font-semibold text-foreground">RACI (summary)</h3>
      <DataTable
        headers={["Workstream", "Accountable", "Responsible", "Consulted", "Informed"]}
        rows={[
          ["Programme", "CRO", "PMO", "CCO, Claims", "Board risk committee"],
          ["Country packs", "General Counsel", "Local counsel", "Claims ops", "Regulators via insurer"],
          ["Authenticity model", "CRO", "Model risk", "SIU, Audit", "DPO"],
          ["Knowledge graph", "CTO", "Architecture", "Compliance, Claims", "Vendors"],
          ["Human authority", "Head of Claims", "CRC leads", "Works council", "Ombudsman liaison"],
        ]}
      />

      <h3 className="text-lg font-semibold text-foreground">ESG ledger — make the name real</h3>
      <div className="grid gap-3 md:grid-cols-3">
        <Card title="Environmental (E)" tone="ok">
          <ul className="list-disc space-y-1 pl-4">
            <li>Right-sized cloud landing zones; no duplicate full-doc OCR in three regions</li>
            <li>Inference batching for authenticity model; retire idle GPU</li>
            <li>Digital dockets reduce courier flights for physical attestations where e-legalisation allowed</li>
            <li>Measure carbon per claim processed; report in insurer ESG disclosure</li>
          </ul>
        </Card>
        <Card title="Social (S)" tone="warn">
          <ul className="list-disc space-y-1 pl-4">
            <li>Grief-aware UX; no blame language in Section 45 comms</li>
            <li>Arabic, Hindi, German, English inclusion—not English-only AI</li>
            <li>Vulnerable claimant flags: elderly nominee, recent bereavement support referral</li>
            <li>Fairness testing: authenticity false positives by region/doc type, not nationality proxy</li>
            <li>Adjuster wellbeing: AI reduces drudge, not headcount surprise</li>
          </ul>
        </Card>
        <Card title="Governance (G)" tone="info">
          <ul className="list-disc space-y-1 pl-4">
            <li>Named human authority on every adverse outcome</li>
            <li>Immutable audit + KG Decision nodes</li>
            <li>Vendor accountability: no black-box sole decider</li>
            <li>Kill switch owned by CRO; tested quarterly</li>
            <li>Board risk dashboard: overrides, complaints, TAT breach, model drift</li>
          </ul>
        </Card>
      </div>

      <h3 className="text-lg font-semibold text-foreground">Resistance playbook</h3>
      <DataTable
        headers={["Resistance", "Root cause", "Response"]}
        rows={[
          [
            "Adjusters fear deskilling",
            "Opaque AI; past vendor failures",
            "Co-design workshops; AI shows sources; override celebrated not punished",
          ],
          [
            "Legal says too risky",
            "Art. 22 / CBUAE uncertainty",
            "Assisted-only posture; legal signs per gate; no auto-adverse",
          ],
          [
            "IT prefers single global workflow",
            "Cost pressure",
            "Show XB failure modes; country isolation is non-negotiable",
          ],
          [
            "Vendor promises full STP",
            "Sales oversell",
            "CRO no-go: core decision in-house; pilot metrics required",
          ],
          [
            "Families distrust bots",
            "Generic chatbots",
            "Named adjuster + human review button + plain language",
          ],
          [
            "Regulator scepticism",
            "Weak audit trails",
            "Ombudsman-ready packs from day one; invite supervisory dialogue",
          ],
        ]}
      />

      <Card title="Training curriculum (8–12 week dual-run)" tone="ok">
        <ol className="list-decimal space-y-1 pl-4">
          <li>Programme ethics and no-go rules (all adjusters)</li>
          <li>Authenticity score interpretation — triage not verdict (SIU + desk)</li>
          <li>Knowledge graph workbench and citation reading (power users)</li>
          <li>Section 45 and contestability scenarios (IN senior desk)</li>
          <li>UAE perimeter routing and bilingual comms (Gulf desk)</li>
          <li>GDPR Art. 22 and EU AI Act logging (DE-EU desk)</li>
          <li>XB overseer runbook — EU dies in India (specialist squad)</li>
          <li>Override documentation and Ombudsman pack export (all)</li>
        </ol>
      </Card>
    </SectionShell>
  );
}

/* ── 10 Cloud, ROI & patent ────────────────────────────────────────────── */

export function CloudSection() {
  const [claims, setClaims] = React.useState(12000);
  const [cost, setCost] = React.useState(180);
  const [save, setSave] = React.useState(25);
  const [rework, setRework] = React.useState(18);
  const [reworkSave, setReworkSave] = React.useState(35);
  const [reworkCost, setReworkCost] = React.useState(60);
  const [prog, setProg] = React.useState(650000);

  const touch = claims * cost * (save / 100);
  const reworkGain = claims * (rework / 100) * (reworkSave / 100) * reworkCost;
  const net = touch + reworkGain - prog;

  return (
    <SectionShell
      kicker="Cloud · ROI · patent"
      title="Isolate the data. Measure the impact. Protect only real invention."
    >
      <p className="text-foreground/70">
        Cloud landing zones enforce country data boundaries. ROI models honest touch-time and
        rework savings—not fictional wrongful-denial &quot;savings.&quot; Patent counsel reviews only
        technical effects with evidence, not workflow diagrams alone.
      </p>

      <h3 className="text-lg font-semibold text-foreground">Landing zone architecture</h3>
      <DataTable
        headers={["Zone", "Workloads", "Data residency", "Key controls"]}
        rows={[
          [
            "IN — Mumbai / Hyderabad",
            "Portal, OCR, authenticity inference, IN KG shard",
            "India personal data; DPDP cross-border rules",
            "IRDAI outsourcing register; encrypt at rest; private endpoints",
          ],
          [
            "UAE — Dubai / Abu Dhabi",
            "Bilingual portal, sanctions screening, UAE KG shard",
            "PDPL; in-state master where required",
            "Perimeter tags; CBUAE audit logs; AML integration",
          ],
          [
            "EU — Frankfurt",
            "DE-EU workbench, Neo4j primary, explainability store",
            "GDPR; no silent transfer to IN/UAE without safeguards",
            "DORA register; DPIA; Art. 22 logging",
          ],
          [
            "Global — restricted",
            "XB overseer read-only fan-out; no merged PII store",
            "Connecting facts only; doc blobs stay in origin zone",
            "Tokenised case refs; overseer cannot override country authority",
          ],
        ]}
      />

      <div className="grid gap-3 md:grid-cols-2">
        <Card title="Shared platform services" tone="info">
          <ul className="list-disc space-y-1 pl-4">
            <li>Identity (OIDC) with country-scoped RBAC</li>
            <li>Immutable audit lake (WORM) per zone</li>
            <li>Model registry with version pins</li>
            <li>Neo4j: zone-local primary; federated read for XB with redaction</li>
            <li>Secrets vault; no API keys in portal bundle</li>
          </ul>
        </Card>
        <Card title="Resilience (DORA-aligned)" tone="warn">
          <ul className="list-disc space-y-1 pl-4">
            <li>RPO/RTO defined per zone; KG fallback to read-only seed graph</li>
            <li>Authenticity model offline → manual triage mode</li>
            <li>Incident runbook to BaFin/DPA/CBUAE notification thresholds</li>
            <li>Quarterly restore tests of Decision audit subgraph</li>
          </ul>
        </Card>
      </div>

      <h3 className="text-lg font-semibold text-foreground">Illustrative ROI (interactive)</h3>
      <div className="grid gap-4 md:grid-cols-2">
        <Card title="ROI inputs">
          <div className="space-y-2">
            {(
              [
                ["Annual claims", claims, setClaims],
                ["Cost / claim (touch-time USD)", cost, setCost],
                ["Touch-time saving %", save, setSave],
                ["Rework rate %", rework, setRework],
                ["Rework reduction %", reworkSave, setReworkSave],
                ["Cost / rework case USD", reworkCost, setReworkCost],
                ["Programme cost (annual USD)", prog, setProg],
              ] as const
            ).map(([label, value, setter]) => (
              <label key={label} className="block text-xs font-semibold">
                {label}
                <input
                  type="number"
                  value={value}
                  onChange={(e) => setter(Number(e.target.value))}
                  className="mt-1 w-full rounded-lg border border-border bg-white px-3 py-2 text-sm font-normal"
                />
              </label>
            ))}
          </div>
        </Card>
        <Card title="Estimated annual net benefit" tone="ok">
          <p className="text-3xl font-semibold text-accent-pro">
            {net.toLocaleString(undefined, {
              style: "currency",
              currency: "USD",
              maximumFractionDigits: 0,
            })}
          </p>
          <div className="mt-4 space-y-1 text-xs">
            <p>Touch-time savings: {touch.toLocaleString(undefined, { style: "currency", currency: "USD", maximumFractionDigits: 0 })}</p>
            <p>Rework savings: {reworkGain.toLocaleString(undefined, { style: "currency", currency: "USD", maximumFractionDigits: 0 })}</p>
            <p>Programme cost: ({prog.toLocaleString(undefined, { style: "currency", currency: "USD", maximumFractionDigits: 0 })})</p>
          </div>
          <p className="mt-3 text-xs text-foreground/60">
            Includes touch-time and rework only. Excludes goodwill, brand recovery and
            wrongful-denial avoidance until evidenced. Authenticity-driven SIU efficiency
            not counted until shadow-run baseline exists.
          </p>
        </Card>
      </div>

      <Card title="Patent posture" tone="warn">
        Workflow orchestration alone is a weak EPO position. Protect only evidenced technical
        effects with counsel: cross-border privacy-preserving document integrity verification,
        tamper-evident hash chains across legalisation steps, or KG-constrained GraphRAG with
        immutable Decision write-back. Do not file on &quot;AI claims processing&quot; generically.
      </Card>
    </SectionShell>
  );
}

/* Optional export of helpers for reuse */
export { Card, SectionShell };
