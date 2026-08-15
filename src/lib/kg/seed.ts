import type { KgEdge, KgGraph, KgNode } from "./types";

/** Seed graph: EU/German insured dies in India; family claims from UAE. */
export function buildSeedGraph(): KgGraph {
  const nodes: KgNode[] = [
    {
      id: "person:hans",
      labels: ["Person"],
      properties: {
        name: "Hans Mueller",
        role: "insured",
        nationality: "DE",
        habitualResidence: "DE",
      },
    },
    {
      id: "person:anna",
      labels: ["Person", "Beneficiary"],
      properties: {
        name: "Anna Mueller",
        role: "beneficiary_claimant",
        nationality: "DE",
        residence: "AE",
      },
    },
    {
      id: "policy:term-eu-88421",
      labels: ["Policy"],
      properties: {
        number: "TERM-EU-88421",
        product: "Term Life",
        sumAssured: 500000,
        currency: "EUR",
        status: "in_force",
        contestabilityEnds: "2024-03-01",
      },
    },
    {
      id: "claim:clm-2026-0912",
      labels: ["Claim"],
      properties: {
        number: "CLM-2026-0912",
        type: "death_benefit",
        status: "investigation_assist",
        intimatedAt: "2026-07-10",
      },
    },
    {
      id: "jur:de",
      labels: ["Jurisdiction"],
      properties: { code: "DE", name: "Germany", pack: "germany_eu" },
    },
    {
      id: "jur:eu",
      labels: ["Jurisdiction"],
      properties: { code: "EU", name: "European Union", pack: "germany_eu" },
    },
    {
      id: "jur:in",
      labels: ["Jurisdiction"],
      properties: { code: "IN", name: "India", pack: "india" },
    },
    {
      id: "jur:ae",
      labels: ["Jurisdiction"],
      properties: { code: "AE", name: "United Arab Emirates", pack: "uae" },
    },
    {
      id: "doc:death-in-civil",
      labels: ["Document"],
      properties: {
        type: "civil_death_certificate",
        origin: "IN",
        authenticityScore: 72,
        authenticityBand: "medium",
        hash: "sha256:a1b2c3",
      },
    },
    {
      id: "doc:medical-cause",
      labels: ["Document"],
      properties: {
        type: "medical_cause_of_death",
        origin: "IN",
        authenticityScore: 81,
        authenticityBand: "medium",
        hash: "sha256:d4e5f6",
      },
    },
    {
      id: "doc:passport-hans",
      labels: ["Document"],
      properties: {
        type: "passport",
        origin: "DE",
        authenticityScore: 94,
        authenticityBand: "high",
        hash: "sha256:p7q8r9",
      },
    },
    {
      id: "doc:kyc-anna-ae",
      labels: ["Document"],
      properties: {
        type: "emirates_id_kyc",
        origin: "AE",
        authenticityScore: 90,
        authenticityBand: "high",
        hash: "sha256:k1y2c3",
      },
    },
    {
      id: "auth:municipal-mumbai",
      labels: ["Authority"],
      properties: { name: "Municipal Death Registrar (Mumbai)", country: "IN" },
    },
    {
      id: "auth:german-mission-in",
      labels: ["Authority"],
      properties: { name: "German Consular Mission India", country: "IN" },
    },
    {
      id: "bank:anna-aed",
      labels: ["BankAccount"],
      properties: { ibanMasked: "AE** **** 4412", currency: "AED", country: "AE" },
    },
    {
      id: "rule:irdai-tat-15-45",
      labels: ["Rule"],
      properties: {
        title: "IRDAI death claim TAT 15/45",
        source: "IRDAI Master Circular PPI 2024",
        pack: "india",
      },
    },
    {
      id: "rule:sec45",
      labels: ["Rule"],
      properties: {
        title: "Insurance Act Section 45 contestability",
        source: "Insurance Act India",
        pack: "india",
      },
    },
    {
      id: "rule:vvg-conduct",
      labels: ["Rule"],
      properties: {
        title: "VVG claims conduct / information duties",
        source: "German VVG",
        pack: "germany_eu",
      },
    },
    {
      id: "rule:gdpr-transfer",
      labels: ["Rule"],
      properties: {
        title: "GDPR cross-border transfer basis required",
        source: "GDPR Arts. 44-49",
        pack: "germany_eu",
      },
    },
    {
      id: "rule:cbuae-hitl",
      labels: ["Rule"],
      properties: {
        title: "CBUAE meaningful human oversight for high-impact AI",
        source: "CBUAE AI Guidance",
        pack: "uae",
      },
    },
    {
      id: "excl:suicide-waiting",
      labels: ["Exclusion"],
      properties: {
        title: "Suicide waiting period",
        windowMonths: 12,
        status: "not_triggered",
      },
    },
    {
      id: "sig:seal-medium",
      labels: ["AuthenticitySignal"],
      properties: {
        name: "Seal region integrity",
        severity: "medium",
        detail: "Stamp edge compression anomaly",
      },
    },
    {
      id: "sig:template-ok",
      labels: ["AuthenticitySignal"],
      properties: {
        name: "Municipal template match",
        severity: "low",
        detail: "Layout matches known Mumbai civil death form family",
      },
    },
    {
      id: "gate:adjuster",
      labels: ["DecisionGate"],
      properties: { name: "Named Claims Adjuster", authority: "approve_investigate" },
    },
    {
      id: "gate:xb-legal",
      labels: ["DecisionGate"],
      properties: {
        name: "Cross-Border Legal & Compliance",
        authority: "jurisdiction_escalation",
      },
    },
    {
      id: "gate:crc",
      labels: ["DecisionGate"],
      properties: { name: "Claims Review Committee", authority: "repudiation_only" },
    },
    {
      id: "agent:authenticity",
      labels: ["Agent"],
      properties: { name: "Document Authenticity Model", role: "triage_only" },
    },
    {
      id: "agent:xb-overseer",
      labels: ["Agent"],
      properties: { name: "Cross-Border Overseer", role: "routing_metadata" },
    },
  ];

  const edges: KgEdge[] = [
    { id: "e1", type: "ISSUED_IN", from: "policy:term-eu-88421", to: "jur:de" },
    { id: "e2", type: "GOVERNED_BY", from: "policy:term-eu-88421", to: "jur:de" },
    { id: "e3", type: "COVERS", from: "policy:term-eu-88421", to: "person:hans" },
    { id: "e4", type: "NOMINATED", from: "policy:term-eu-88421", to: "person:anna" },
    { id: "e5", type: "ABOUT", from: "claim:clm-2026-0912", to: "person:hans" },
    { id: "e6", type: "FILED_BY", from: "claim:clm-2026-0912", to: "person:anna" },
    { id: "e7", type: "CITES", from: "claim:clm-2026-0912", to: "policy:term-eu-88421" },
    { id: "e8", type: "DIED_IN", from: "person:hans", to: "jur:in" },
    { id: "e9", type: "RESIDES_IN", from: "person:anna", to: "jur:ae" },
    { id: "e10", type: "PAYS_TO", from: "claim:clm-2026-0912", to: "bank:anna-aed" },
    { id: "e11", type: "SUPPORTED_BY", from: "claim:clm-2026-0912", to: "doc:death-in-civil" },
    { id: "e12", type: "SUPPORTED_BY", from: "claim:clm-2026-0912", to: "doc:medical-cause" },
    { id: "e13", type: "SUPPORTED_BY", from: "claim:clm-2026-0912", to: "doc:passport-hans" },
    { id: "e14", type: "SUPPORTED_BY", from: "claim:clm-2026-0912", to: "doc:kyc-anna-ae" },
    { id: "e15", type: "ISSUED_BY", from: "doc:death-in-civil", to: "auth:municipal-mumbai" },
    { id: "e16", type: "REQUIRES", from: "claim:clm-2026-0912", to: "auth:german-mission-in" },
    { id: "e17", type: "SUBJECT_TO", from: "claim:clm-2026-0912", to: "rule:vvg-conduct" },
    { id: "e18", type: "SUBJECT_TO", from: "claim:clm-2026-0912", to: "rule:gdpr-transfer" },
    { id: "e19", type: "SUBJECT_TO", from: "claim:clm-2026-0912", to: "rule:irdai-tat-15-45" },
    { id: "e20", type: "SUBJECT_TO", from: "claim:clm-2026-0912", to: "rule:cbuae-hitl" },
    { id: "e21", type: "SUBJECT_TO", from: "policy:term-eu-88421", to: "excl:suicide-waiting" },
    { id: "e22", type: "SCORED_BY", from: "doc:death-in-civil", to: "sig:seal-medium" },
    { id: "e23", type: "SCORED_BY", from: "doc:death-in-civil", to: "sig:template-ok" },
    { id: "e24", type: "ASSISTS", from: "agent:authenticity", to: "doc:death-in-civil" },
    { id: "e25", type: "ASSISTS", from: "agent:xb-overseer", to: "claim:clm-2026-0912" },
    { id: "e26", type: "ROUTES_TO", from: "claim:clm-2026-0912", to: "gate:adjuster" },
    { id: "e27", type: "ROUTES_TO", from: "claim:clm-2026-0912", to: "gate:xb-legal" },
    {
      id: "e28",
      type: "TRIGGERS",
      from: "doc:death-in-civil",
      to: "gate:adjuster",
      properties: { reason: "authenticity_band_medium" },
    },
    {
      id: "e29",
      type: "CONFLICTS_WITH",
      from: "jur:de",
      to: "jur:in",
      properties: {
        note: "Policy law DE vs place of death IN — do not auto-resolve",
      },
    },
    {
      id: "e30",
      type: "CONFLICTS_WITH",
      from: "jur:ae",
      to: "jur:de",
      properties: {
        note: "Claimant/payout AE vs governing law DE — transfer + sanctions gates",
      },
    },
    { id: "e31", type: "REQUIRES", from: "claim:clm-2026-0912", to: "rule:sec45" },
  ];

  return { nodes, edges };
}
