"use client";

/** Clean L0 architecture diagram as React SVG — always loads (no broken img). */
export default function ArchitectureL0() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1400 980"
      className="h-auto w-full"
      role="img"
      aria-labelledby="l0-title"
    >
      <title id="l0-title">ESGAI L0 Agentic Claims Architecture</title>
      <defs>
        <marker id="a" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill="#64748b" />
        </marker>
        <marker id="ar" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill="#b91c1c" />
        </marker>
      </defs>
      <rect width="1400" height="980" fill="#f7f5f0" />
      <text x="28" y="36" fill="#163f31" fontFamily="system-ui,sans-serif" fontSize="22" fontWeight="700">
        Agentic AI Death Claims Settlement
      </text>
      <text x="28" y="56" fill="#5a645e" fontFamily="system-ui,sans-serif" fontSize="12">
        B2C Term Life · HITL · Authenticity · Knowledge Graph · Cross-Border Aware
      </text>

      {/* Claimant */}
      <rect x="24" y="80" width="220" height="420" rx="14" fill="#eef6fb" stroke="#90caf9" strokeWidth="1.5" />
      <text x="40" y="106" fill="#1a1f1c" fontFamily="system-ui,sans-serif" fontSize="13" fontWeight="700">Claimant Channel</text>
      <rect x="44" y="124" width="180" height="70" rx="10" fill="#fff" stroke="#64b5f6" />
      <text x="56" y="152" fill="#1a1f1c" fontFamily="system-ui,sans-serif" fontSize="13" fontWeight="700">Claimant Portal</text>
      <text x="56" y="170" fill="#5a645e" fontFamily="system-ui,sans-serif" fontSize="11">Bereaved family / beneficiaries</text>
      <rect x="44" y="210" width="180" height="260" rx="10" fill="#fff" stroke="#bbdefb" />
      <text x="56" y="234" fill="#1a1f1c" fontFamily="system-ui,sans-serif" fontSize="13" fontWeight="700">Portal actions</text>
      {["Upload death certificate", "KYC submission", "Policy lookup", "Claim status", "Human review request", "Appeal / grievance", "EN / HI / AR"].map((t, i) => (
        <text key={t} x="56" y={258 + i * 20} fill="#5a645e" fontFamily="system-ui,sans-serif" fontSize="11">• {t}</text>
      ))}

      {/* Orchestrator */}
      <rect x="268" y="80" width="240" height="420" rx="14" fill="#f4f0fb" stroke="#b39ddb" strokeWidth="1.5" />
      <text x="284" y="106" fill="#1a1f1c" fontFamily="system-ui,sans-serif" fontSize="13" fontWeight="700">Orchestration Layer</text>
      <rect x="288" y="124" width="200" height="110" rx="12" fill="#ede7f6" stroke="#7e57c2" />
      <text x="304" y="156" fill="#1a1f1c" fontFamily="system-ui,sans-serif" fontSize="13" fontWeight="700">Orchestrator Agent</text>
      <text x="304" y="176" fill="#5a645e" fontFamily="system-ui,sans-serif" fontSize="11">Routes cases</text>
      <text x="304" y="194" fill="#5a645e" fontFamily="system-ui,sans-serif" fontSize="11">Complexity class</text>
      <text x="304" y="212" fill="#5a645e" fontFamily="system-ui,sans-serif" fontSize="11">XB + KG flags</text>
      <rect x="288" y="252" width="200" height="220" rx="10" fill="#fff8e1" stroke="#f9a825" />
      <text x="304" y="278" fill="#9a3412" fontFamily="system-ui,sans-serif" fontSize="13" fontWeight="700">Cross-Border Scenario</text>
      <text x="304" y="302" fill="#5a645e" fontFamily="system-ui,sans-serif" fontSize="11">Policy country ≠</text>
      <text x="304" y="320" fill="#5a645e" fontFamily="system-ui,sans-serif" fontSize="11">place of death ≠</text>
      <text x="304" y="338" fill="#5a645e" fontFamily="system-ui,sans-serif" fontSize="11">claimant residence ≠</text>
      <text x="304" y="356" fill="#5a645e" fontFamily="system-ui,sans-serif" fontSize="11">payout bank</text>
      <text x="304" y="384" fill="#5a645e" fontFamily="system-ui,sans-serif" fontSize="11">Example: EU policy,</text>
      <text x="304" y="402" fill="#5a645e" fontFamily="system-ui,sans-serif" fontSize="11">death in India,</text>
      <text x="304" y="420" fill="#5a645e" fontFamily="system-ui,sans-serif" fontSize="11">family claims from UAE</text>
      <text x="304" y="448" fill="#5a645e" fontFamily="system-ui,sans-serif" fontSize="11">→ escalate to XB Legal</text>

      {/* Agents */}
      <rect x="532" y="80" width="460" height="420" rx="14" fill="#f1faf3" stroke="#81c784" strokeWidth="1.5" />
      <text x="548" y="106" fill="#1a1f1c" fontFamily="system-ui,sans-serif" fontSize="13" fontWeight="700">Specialist AI Agents (recommend only)</text>
      {[
        [552, 124, "#fff", "#66bb6a", "Document Intake", "& OCR Agent"],
        [772, 124, "#fff", "#66bb6a", "Identity & Beneficiary", "Verification Agent"],
        [552, 210, "#fff", "#66bb6a", "Policy & Coverage", "Eligibility Agent"],
        [772, 210, "#fff8e1", "#fb8c00", "Fraud & Anomaly", "Risk Agent"],
        [552, 296, "#fff8e1", "#f9a825", "Document Authenticity", "Model (triage only)"],
        [772, 296, "#eef2ff", "#6366f1", "Knowledge Graph", "Grounding (Neo4j)"],
        [552, 382, "#fff", "#66bb6a", "ESG & Ethics", "Guardrail Agent"],
        [772, 382, "#fff", "#66bb6a", "Settlement Recommend", "never final authority"],
      ].map(([x, y, fill, stroke, t1, t2]) => (
        <g key={String(t1)}>
          <rect x={x as number} y={y as number} width="200" height="70" rx="10" fill={fill as string} stroke={stroke as string} />
          <text x={(x as number) + 14} y={(y as number) + 28} fill="#1a1f1c" fontFamily="system-ui,sans-serif" fontSize="13" fontWeight="700">{t1 as string}</text>
          <text x={(x as number) + 14} y={(y as number) + 46} fill="#5a645e" fontFamily="system-ui,sans-serif" fontSize="11">{t2 as string}</text>
        </g>
      ))}

      {/* HITL */}
      <rect x="1020" y="80" width="356" height="420" rx="14" fill="#fdf2f7" stroke="#f06292" strokeWidth="1.5" />
      <text x="1036" y="106" fill="#1a1f1c" fontFamily="system-ui,sans-serif" fontSize="13" fontWeight="700">Human-in-the-Loop · Authority</text>
      <polygon points="1198,150 1298,200 1198,250 1098,200" fill="#fce4ec" stroke="#ec407a" />
      <text x="1148" y="196" textAnchor="middle" fill="#1a1f1c" fontFamily="system-ui,sans-serif" fontSize="13" fontWeight="700">Claims Adjuster</text>
      <text x="1148" y="214" textAnchor="middle" fill="#5a645e" fontFamily="system-ui,sans-serif" fontSize="11">Reviews AI package</text>
      <polygon points="1198,280 1298,330 1198,380 1098,330" fill="#fce4ec" stroke="#ec407a" />
      <text x="1148" y="322" textAnchor="middle" fill="#1a1f1c" fontFamily="system-ui,sans-serif" fontSize="12" fontWeight="700">Claims Review Committee</text>
      <text x="1148" y="340" textAnchor="middle" fill="#5a645e" fontFamily="system-ui,sans-serif" fontSize="11">Repudiation only</text>
      <polygon points="1198,410 1298,450 1198,490 1098,450" fill="#fff8e1" stroke="#f9a825" />
      <text x="1148" y="444" textAnchor="middle" fill="#1a1f1c" fontFamily="system-ui,sans-serif" fontSize="12" fontWeight="700">XB Legal &amp; Compliance</text>
      <text x="1148" y="462" textAnchor="middle" fill="#5a645e" fontFamily="system-ui,sans-serif" fontSize="11">Jurisdiction escalation</text>

      {/* Outcomes */}
      <rect x="1020" y="540" width="356" height="140" rx="14" fill="#f1f9f8" stroke="#4db6ac" strokeWidth="1.5" />
      <text x="1036" y="568" fill="#1a1f1c" fontFamily="system-ui,sans-serif" fontSize="13" fontWeight="700">Final Human Outcomes</text>
      <rect x="1050" y="590" width="140" height="64" rx="10" fill="#c8e6c9" stroke="#43a047" />
      <text x="1120" y="628" textAnchor="middle" fill="#1a1f1c" fontFamily="system-ui,sans-serif" fontSize="13" fontWeight="700">Payout</text>
      <rect x="1220" y="590" width="140" height="64" rx="10" fill="#ffcdd2" stroke="#e53935" />
      <text x="1290" y="628" textAnchor="middle" fill="#1a1f1c" fontFamily="system-ui,sans-serif" fontSize="13" fontWeight="700">Rejection</text>

      {/* Core systems - own row */}
      <rect x="24" y="540" width="968" height="140" rx="14" fill="#fafafa" stroke="#90a4ae" strokeWidth="1.5" />
      <text x="40" y="568" fill="#1a1f1c" fontFamily="system-ui,sans-serif" fontSize="13" fontWeight="700">Core Systems of Record</text>
      {[
        [48, "Policy Admin", "read-only snapshot"],
        [238, "Document Vault", "hash + quarantine"],
        [428, "Case Management", "workflow state"],
        [618, "Knowledge Graph", "Neo4j / memory"],
        [808, "Audit & Explain", "immutable ledger"],
      ].map(([x, t1, t2], idx) => (
        <g key={String(t1)}>
          <rect x={x as number} y="590" width={idx === 4 ? 164 : 170} height="64" rx="10" fill={idx === 3 ? "#eef2ff" : "#fff"} stroke={idx === 3 ? "#6366f1" : "#90a4ae"} />
          <text x={(x as number) + (idx === 4 ? 82 : 85)} y="618" textAnchor="middle" fill="#1a1f1c" fontFamily="system-ui,sans-serif" fontSize="13" fontWeight="700">{t1 as string}</text>
          <text x={(x as number) + (idx === 4 ? 82 : 85)} y="636" textAnchor="middle" fill="#5a645e" fontFamily="system-ui,sans-serif" fontSize="11">{t2 as string}</text>
        </g>
      ))}

      {/* arrows */}
      <path d="M244 200 H268" stroke="#64748b" strokeWidth="1.5" markerEnd="url(#a)" fill="none" />
      <text x="246" y="192" fill="#4a5560" fontFamily="system-ui,sans-serif" fontSize="10">submit</text>
      <path d="M508 180 H532" stroke="#64748b" strokeWidth="1.5" markerEnd="url(#a)" fill="none" />
      <text x="510" y="172" fill="#4a5560" fontFamily="system-ui,sans-serif" fontSize="10">fan-out</text>
      <path d="M992 360 H1020" stroke="#64748b" strokeWidth="1.5" markerEnd="url(#a)" fill="none" />
      <text x="994" y="352" fill="#4a5560" fontFamily="system-ui,sans-serif" fontSize="10">AI recommends</text>
      <path d="M1198 250 V280" stroke="#64748b" strokeWidth="1.5" markerEnd="url(#a)" fill="none" />
      <path d="M1298 330 H1340 V470 H1298" stroke="#b91c1c" strokeWidth="1.5" markerEnd="url(#ar)" fill="none" />
      <text x="1344" y="400" fill="#b91c1c" fontFamily="system-ui,sans-serif" fontSize="10">deny</text>
      <path d="M1098 330 H1060 V622 H1050" stroke="#163f31" strokeWidth="1.5" markerEnd="url(#a)" fill="none" />
      <text x="1040" y="520" fill="#4a5560" fontFamily="system-ui,sans-serif" fontSize="10">approve</text>
      <path d="M1198 490 V540" stroke="#b45309" strokeWidth="1.5" strokeDasharray="4 3" markerEnd="url(#a)" fill="none" />
      <path d="M134 500 V540" stroke="#94a3b8" strokeWidth="1.25" strokeDasharray="4 3" markerEnd="url(#a)" fill="none" />
      <path d="M388 500 V540" stroke="#94a3b8" strokeWidth="1.25" strokeDasharray="4 3" markerEnd="url(#a)" fill="none" />
      <path d="M872 452 V540" stroke="#6366f1" strokeWidth="1.25" strokeDasharray="4 3" markerEnd="url(#a)" fill="none" />

      <rect x="24" y="710" width="1352" height="240" rx="14" fill="#fff" stroke="#d9d3c6" />
      <text x="44" y="742" fill="#1a1f1c" fontFamily="system-ui,sans-serif" fontSize="13" fontWeight="700">How layers connect</text>
      <text x="44" y="770" fill="#5a645e" fontFamily="system-ui,sans-serif" fontSize="12">1. Family portal / phone desk creates the claim case.</text>
      <text x="44" y="792" fill="#5a645e" fontFamily="system-ui,sans-serif" fontSize="12">2. Authenticity Model scores documents; Knowledge Graph grounds people, policy, jurisdictions and rules.</text>
      <text x="44" y="814" fill="#5a645e" fontFamily="system-ui,sans-serif" fontSize="12">3. Humans decide — Adjuster / CRC (denials) / XB Legal on cross-border mismatch.</text>
      <text x="44" y="836" fill="#5a645e" fontFamily="system-ui,sans-serif" fontSize="12">4. Core Systems sit on their own row below — never overlapping agents or orchestration.</text>
      <text x="44" y="858" fill="#5a645e" fontFamily="system-ui,sans-serif" fontSize="12">5. Payout or Rejection is issued only after named human authority.</text>
      <text x="44" y="890" fill="#5a645e" fontFamily="system-ui,sans-serif" fontSize="12">Solid arrows = primary flow · Dashed = systems writeback · Yellow = XB/authenticity caution · Pink = human gates</text>
    </svg>
  );
}
