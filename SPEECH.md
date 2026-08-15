# ESGAI · Presentation Speeches

Use these as spoken scripts, not slides. The **full speech** is the one that explains the whole programme. The **board pitch** is the same argument compressed.

**How to deliver:** one idea per breath. Point at one card, then talk. Do not read tables.

---

## Full speech — explain everything (~8–10 minutes)

*Click through the portal as you go. Pause marks are in brackets.*

### Opening — hero

Good evening. This portal is **ESGAI**: a feasibility study for an insurer-controlled **term-life death claims** copilot, for bereaved families in **India, the UAE, and Germany / the EU**, including the hard cases that cross those borders.

A death claim is not a chatbot ticket. A family has just lost someone. They need a clear checklist, a named person, and a fair timeline. The insurer needs something else: evidence that is grounded, jurisdictions that stay honest, and a decision that a human can defend to an Ombudsman or a regulator.

So the question is not “can AI process claims?” The question is: *can we assist this work without building a multinational claims judge?* [pause]

Our answer is a **Conditional GO**.

### 01 Decision

This is the board page. The verdict is **Conditional GO** — not a blank cheque.

Three independently governed country solutions. One restricted cross-border overseer. **Zero** autonomous adverse decisions. **Six** production gates that must close before go-live.

What that means for a family: one portal, grief-aware language, a checklist sourced from the policy and the law — never invented by a model — a named contact, and a right to human review if AI holds a document. Cross-border families get **one combined docket**, not three conflicting emails.

What that means for the adjuster and CRC: a workbench of evidence, authenticity scores, and knowledge-graph citations. The recommendation is **options, gaps, and sources** — not a rubber stamp. Overrides are logged. SIU still exists.

The six gates are the conditions on the GO. Legal perimeter sign-off per country. A real policy and clause corpus. Authenticity model validation on a shadow dual-run. A complete knowledge graph with audited citations. Proof that humans actually judge, not click “accept.” And a cross-border boundary test: EU dies in India — no silent governing-law pick, no apostille-only shortcut.

If those gates stay open, we do not go live. That is what “conditional” means.

Pilot first on a **domestic India natural death with complete documents**. Freeze straight-through processing inside Section 45. Route UAE by legal perimeter before any model prompt. Treat the EU-dies-in-India case as overseer-mandatory. And if fraud is suspected, AI only triages the queue — it never declares fraud as law.

### 02 AI fit

Here we draw the line: **automate the evidence work, not the authority.**

What AI does: extract facts from certificates, hospital records, KYC; score document integrity; retrieve policy clauses and country rules from a knowledge graph; build a chronology; flag contradictions; draft communications with citations; route to SIU, legal, or the cross-border overseer.

Why: less adjuster time on repetitive comparison, fewer “please resend” cycles, consistent requirements, earlier escalation when contestability or a jurisdiction conflict appears, and an audit trail of what the model saw versus what the human decided.

Where it runs: intake, quarantine and OCR, authenticity, checklist, chronology, QA, drafts. Where it does **not** run: settlement, repudiation, fraud findings, governing-law picks, or legal interpretation of a cross-border clash.

The hard HITL limits sit on this page for a reason. No invented document demand without a citation. No adverse outcome from a score alone. No silent resolution when documents or jurisdictions disagree. No rubber-stamp human-in-the-loop. The claimant can demand a human. And there is a kill switch if false positives spike on vulnerable cohorts.

That is the spine of the whole programme.

### 03 Architecture

Shared foundation, isolated country authority.

Look at **L0**. The family uploads. Intake hardens the file. Authenticity scores it. The knowledge graph grounds what is required. The **country pack** owns the rules. If facts span borders, a restricted **overseer** routes and escalates — it does not become a fourth jurisdiction. Then a recommendation. Then a **named human**.

Country packs own law, timers, language, and appeal paths. The overseer only connects facts and opens verification tasks. Humans decide. That layering is the architecture, not a diagram decoration.

### Document authenticity

This model sits in evidence, after quarantine, before any recommendation.

It is a **triage signal**, not a fraud verdict, not a settlement.

The pipeline is seven steps. Ingest and hash. Classify the document type so an Indian civil death certificate is not treated as a medical cause form. Extract fields with per-field confidence. Score forensic and consistency signals. Cross-check identity and dates against the policy. Open a legalisation path if the country pack requires apostille, consular attestation, or Germany-specific verification. Then a human gate.

High trust — roughly 85 and above — continues with light QA. Medium holds auto-progress. Low goes to investigation. Critical is a hard stop. Cross-border death certificates **always** keep a human verification reserve.

The model may say “investigation recommended.” It must never write “fraudulent” as a finding. CRC still owns repudiation.

Worked example, which you will see again in the case lab: EU policyholder dies in India; family uploads from the UAE. The classifier splits civil certificate from medical cause. A medium seal score goes to an adjuster. The overseer opens verification. Nobody treats the score as governing law or as an automatic denial.

### Knowledge graph

Documents alone are not enough. Claims are **relationships**: who died, where, which policy, which law, which exclusions, which documents, which gates.

Without a graph, an agent flattens all of that into disconnected text and starts inventing. With a property graph, a recommendation can traverse typed edges and **cite real nodes**.

We use **Neo4j** as the primary store, with an in-memory isomorphic seed so this demo never depends on Docker. Agents retrieve a neighbourhood — GraphRAG — then prompt only with cited nodes. Conflicts stay visible. Human decisions write back as Decision nodes. Nothing is silently resolved.

That is how we keep the copilot grounded instead of fluent.

### 04 India

India mode: **claims authority stays with the insurer.**

Binding rules the family and the desk both feel. About 15 days for a simple settlement, about 45 if we investigate. **Section 45**: after three years, with exceptions, you cannot repudiate for misstatement — so inside that window there is no straight-through processing without legal. Core decisions cannot be outsourced. **DPDP** notices and purpose limitation from day zero. The civil death certificate is **not** the medical cause record. The Ombudsman path stays open.

Eight states, in order: intake with a DPDP notice; quarantine, OCR, authenticity; completeness and chronology from the graph; Section 45 assessment; human evidence review; a recommendation of options and gaps only; a named decision; then payout or appeal against the TAT clock.

No-gos: vendor or AI settles; invented document lists; treating an early claim as fraud by default; hiding medical-cause data where only a civil certificate is required.

### 05 UAE

UAE does not start with a model. It starts with **perimeter**.

Federal, DIFC, or ADGM — licensing, data rules, and which court you are actually in — **before** any prompt. Then Arabic and English parity. PDPL. Sanctions and AML on every payout corridor. CBUAE-aligned **meaningful human oversight** on high-impact paths.

If we cannot classify the perimeter, we do not assist. Route first; then help.

### 06 Germany / EU

This is an assisted workbench with contestability built in.

**VVG**: prompt acknowledgement, specific information requests, reasoned decisions, payment without undue delay. **GDPR** and a DPIA, because this is bereavement and health data. **Article 22** analysis whenever an authenticity score or recommendation materially influenced an adverse outcome — human review, explanation, right to contest. **EU AI Act** logging and oversight. **DORA** so the cloud and the model vendors are actually in the ICT register.

The line families and adjusters both need: a Hague **apostille on an Indian death certificate is often necessary and not sufficient** for German practice. Expect sworn translation, consular or issuer verification, a lawyer-certified chain. The score does not replace that path.

### 07 Case lab

Passport is **one fact**, not the governing rule.

Flagship case: EU or German policy, death in India, family claiming from the UAE. Connecting facts are policy country, place of death, claimant residence, and payout bank. When they diverge, we escalate to XB Legal. We do not silently pick a law because the passport is EU.

Hard limits: remains and repatriation are **not** claim entitlement. Medical and police files do not silently travel the world. Conflicts stay on the graph. The overseer routes; country packs still own the decision.

### 08 Dockets

This is what must be in the pack, said plainly.

Always: claim form, death certificate, policy ID, beneficiary KYC and bank, nomination or succession.

Death abroad: local extract, legalisation trail, translation, police or hospital if unnatural, travel evidence — and a separate remains file that must not be confused with money.

EU dies in India: Indian civil plus medical if the exclusion path needs it, passport trail, heirship under **policy** law, UAE KYC if the payout is in the UAE. Claimant-facing pack and regulator-facing pack stay distinct.

### 09 Change and ESG

Trust is the scarce resource. Families do not care about our layers. They care whether the insurer is fair and fast. Adjusters will not use a black box. Regulators will not accept a story without an audit trail.

Roadmap, in one breath: mobilise with CRO and CCO sponsorship; design and legal; build and shadow; **domestic India pilot first**; then UAE perimeter; then EU assisted; only then restricted cross-border; then scale with a kill switch tested every quarter.

ESG is not a label on the cover. **E** — right-sized landing zones, no triplicate OCR, measure carbon per claim. **S** — grief-aware language, Hindi, Arabic, German and English, fairness tests that do not use nationality as a fraud proxy, AI that cuts drudge rather than surprising people out of a desk. **G** — named authority, immutable decisions, vendor accountability, CRO-owned kill switch.

### 10 Cloud, ROI, patent

Data stays in jurisdiction landing zones: India, UAE, Frankfurt, and a restricted global overseer that sees connecting facts — not a merged PII lake.

ROI is honest: touch-time and rework only. We do not book fictional “wrongful denial savings.” If the authenticity model later helps SIU, we count it after a shadow baseline, not before.

Patent: workflow diagrams are weak at the EPO. Protect technical effect with counsel — hash chains across legalisation, privacy-preserving cross-border integrity checks, graph-constrained retrieval with immutable write-back. Do not file “AI claims processing.”

### Close

So the whole portal is one argument.

Decision sets the gate. AI fit draws the line. Architecture shows the system. Authenticity and the knowledge graph ground the evidence. Country packs and dockets make it real for families and regulators. Change and cloud show we can deliver it without pretending ESG is a sticker.

**Conditional GO** for a governed copilot. **NO-GO** for fully autonomous multinational settlement.

That’s ESGAI. Thank you.

---

## Board pitch (~2.5 minutes)

*Same argument, no page-walking. Use if you only have a board slot.*

Good evening. ESGAI asks one question: can an insurer use AI on **term-life death claims** across India, the UAE, and Germany — including deaths abroad — without handing settlement to a model?

A bereaved family needs a plain checklist and a named human. The insurer needs grounded evidence and a decision that survives Ombudsman and regulator review. Those two needs only meet if AI does the **evidence work** and named people keep **authority**.

So the programme verdict is **Conditional GO**. Build a copilot. Do not build a multinational claims judge.

AI extracts, scores document integrity as a **triage signal**, retrieves rules through a **knowledge graph**, builds chronology, and drafts with citations. It does not settle, repudiate, invent requirements, declare fraud as law, or silently pick governing law.

Three country packs stay isolated. **India**: TAT, Section 45, DPDP, civil certificate separate from medical cause. **UAE**: Federal versus DIFC versus ADGM **before** any prompt; bilingual; sanctions on payout. **Germany / EU**: VVG, GDPR Article 22, AI Act logging — and an apostille on an Indian certificate is **not** enough on its own. Cross-border cases get a combined docket and legal escalation. Remains are not entitlement.

We go live only when six gates close: legal perimeters, a real policy corpus, a validated authenticity model, a complete graph, proof of genuine human judgment, and a cross-border fixture that refuses silent law-picking.

That’s the feasibility case. Humans in charge, jurisdictions honest, evidence cited. Thank you.

---

## If they interrupt — six-line spine

1. **Verdict:** Conditional GO for a copilot; NO-GO for an autonomous judge.
2. **Family:** sourced checklist, named contact, human review, one docket abroad.
3. **AI:** evidence only — extract, triage, retrieve, draft; never adverse-decide.
4. **Grounding:** authenticity scores integrity; the graph cites rules; conflicts stay visible.
5. **Countries:** India TAT/§45/DPDP; UAE perimeter first; Germany apostille-plus-verification.
6. **Live only if:** six gates close, domestic pilot before cross-border, kill switch works.

---

## Delivery notes

| Version | Length | Words | Use |
| --- | --- | --- | --- |
| Full speech | 8–10 min | ~1,350 | Viva / portal walkthrough |
| Board pitch | ~2.5 min | ~280 | Committee slot |
| Spine | ~45 s | — | Questions, time cut |

Pause after **Conditional GO**, after the HITL line “that is the spine,” and before the closing pair **Conditional GO / NO-GO**.

If time is cut: opening + Decision stats + AI fit limits + one country + case lab + close.
