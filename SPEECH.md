# ESGAI · Presentation Speeches

Two versions for demos and viva: a short board pitch, and a longer page-by-page walkthrough of the portal.

---

## 2-minute speech

Good evening. I’m presenting **ESGAI** — a feasibility study for an AI-assisted **term-life death claims** portal for bereaved families across **India, the UAE, and Germany/EU**, including hard **cross-border** cases.

The question we asked is simple: *can we even do this safely?* Our answer is a **Conditional GO**.

AI should do the evidence work — intake, OCR, document authenticity triage, chronology, and policy-rule retrieval through a **knowledge graph**. It should **not** settle, repudiate, invent document demands, or silently pick governing law. Named humans — adjusters, CRC, compliance — keep authority.

Why that matters: a death claim is not a chatbot ticket. Families need clear checklists and a named contact. Insurers need country isolation — **India** with TAT and Section 45, **UAE** with Federal vs DIFC vs ADGM perimeter first, **Germany/EU** with GDPR, AI Act logging, and no assumption that an apostille alone is enough. Cross-border cases — for example an EU policyholder who dies in India while the family claims from the UAE — need a combined docket and legal escalation, not three conflicting emails.

Architecturally we show a shared foundation with isolated country packs, authenticity as a **triage signal not a fraud verdict**, and GraphRAG so recommendations cite real rules. The verdict stays the same for the board: build an insurer-controlled **claims copilot**. Do **not** build an autonomous multinational claims judge.

That’s ESGAI — feasible if we keep humans in charge, jurisdictions honest, and evidence grounded. Thank you.

**Tip:** ~260 words ≈ 2 minutes at a calm pace. Pause briefly after “Conditional GO” and again before the closing line.

---

## Page-by-page walkthrough (~5–6 minutes)

Use this while clicking through the portal. Say the **one-liner first**, point at **one card or table**, then move on.

### Landing (hero)

Welcome. This is **ESGAI** — our feasibility portal for an insurer-controlled **term-life death claims** copilot. The hero sets the tone: bereaved families, serious stakes, and one clear promise — AI assists; **humans retain settlement authority**. The verdict you’ll see throughout is **Conditional GO**. From here we enter the ledger.

### 01 Decision

This is the board answer. We say **yes — conditionally**. Build a guided claims workbench with country isolation, grounded evidence, and meaningful human oversight. Do **not** build an autonomous multinational claims judge.

You’ll see three country modes, one restricted cross-border overseer, **zero** autonomous adverse decisions, and **six** production gates that must close before go-live. For families: plain-language checklists and a named contact. For adjusters: options, gaps, and sources — not a rubber stamp.

### 02 AI fit

Here we draw the line. **What AI does:** extract facts, completeness checks, authenticity scoring, knowledge-graph retrieval, chronology, draft explanations. **Why:** fewer document cycles, consistent sourced requirements, earlier specialist routing. **Where:** intake, document ops, policy navigation, QA, communication.

Hard no-gos: no invented requirements, no adverse decision from a score alone, no silent conflict resolution, authenticity never “declares fraud as law.”

### 03 Architecture

Shared foundation, isolated country authority. **L0** shows the full flow — claimant portal, orchestrator, authenticity + knowledge graph, country packs, cross-border overseer, recommendation, then **human authority**. L1–L4 go deeper: intake, evidence, country packs, cross-border. Country packs own the rules; the overseer only routes and escalates.

### Document authenticity

This model sits in evidence, after quarantine and before recommendation. It **scores integrity** — high trust continues, medium goes to adjuster review, low goes to investigation. Cross-border death certificates keep a human reserve. It is a **triage signal**, not a settlement or fraud verdict.

### Knowledge graph

Documents alone aren’t enough — claims need **relationships**: policy → jurisdiction → rules → exclusions → documents → decision gates. We use a graph (Neo4j preferred, in-memory for demos) so recommendations cite real rule nodes. Conflicts stay visible; nothing is silently resolved. That’s GraphRAG for regulated claims.

### 04 India

India mode: **claims authority stays with the insurer**. Binding rules — roughly 15/45-day TAT, Section 45 contestability, DPDP notices now, civil death certificate ≠ medical cause record, Ombudsman path. No-gos — vendor/AI decides settlement, invented document demands, early claim treated as fraud by default. Workflow ties authenticity and the graph into each state.

### 05 UAE

UAE starts with **perimeter**: Federal vs DIFC vs ADGM — licensing and data rules before any model prompt. Then bilingual UX, PDPL, sanctions/AML on payouts, and CBUAE-aligned **meaningful human oversight** for high-impact claims. Route the regulatory perimeter first; then assist.

### 06 Germany / EU

An assisted workbench with contestability: VVG conduct, GDPR + DPIA, Article 22 analysis, EU AI Act logging, DORA resilience. Critical line for families and adjusters: **do not assume an apostille alone satisfies Germany** for Indian documents. Enhanced scrutiny and full audit trails are the default.

### 07 Case lab (cross-border)

Passport is **one fact**, not the governing rule. Walk the runbook: connecting facts — policy country, place of death, claimant residence, payout bank — then escalate to XB Legal when they diverge. Example: EU policy, death in India, family claiming from UAE. Hard limits — no silent law-pick, remains/repatriation ≠ claim entitlement, no silent global move of medical/police files.

### 08 Dockets

What must be in the pack. **Always:** claim form, death certificate, policy ID, beneficiary KYC/bank, nomination/succession. **Death abroad:** local extract, verification/apostille/consular trail, translation, police/hospital if unnatural. **EU dies in India:** Indian civil + medical, passport trail, heirship under policy law, UAE KYC if payout in AE. Claimant-facing and regulator-facing packs stay distinct.

### 09 Change & ESG

Trust is the scarce resource. Change programme: CRO/CCO sponsorship, co-design with adjusters, dual-run, domestic pilot before cross-border assist, kill switch on fairness drift. **E** — efficient cloud/inference; **S** — grief-aware UX, language inclusion; **G** — named authority, immutable audit, vendor accountability. ESG is the operating system, not a label.

### 10 Cloud, ROI & patent

Isolate data by jurisdiction landing zones, measure impact with honest ROI — touch-time and rework only; no fake “wrongful denial savings.” Patent posture: workflow alone is weak; protect real technical effect with counsel. Close with the same board line: **Conditional GO** for a governed copilot; **NO-GO** for fully autonomous multinational settlement.

### Close (optional, ~20 seconds)

So end-to-end: Decision sets the gate, AI fit draws the line, Architecture shows the system, authenticity and the graph ground evidence, country packs and dockets make it real for families and regulators, and Change plus Cloud prove we can deliver it responsibly. That’s ESGAI. Thank you.
