# ESGAI · Term Claims

Feasibility portal for an **insurer-controlled term-life death claims copilot** across **India, UAE, and Germany/EU**, including cross-border cases.

**Programme verdict: Conditional GO** — AI assists evidence work; named humans retain settlement authority. Fully autonomous multinational settlement is a **NO-GO**.

![Next.js](https://img.shields.io/badge/Next.js-16-black) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![Tailwind](https://img.shields.io/badge/Tailwind-4-38bdf8)

## What this is

An executive / academic **feasibility deliverable** (not a production claims system) that walks through:

| Area | Contents |
|------|----------|
| **Decision** | Board-level Conditional GO, launch gates, claim archetypes |
| **AI fit** | What / why / where AI runs — and hard HITL limits |
| **Architecture** | L0–L4 layers (inline L0 SVG + Eraser L1–L4 exports) |
| **Document authenticity** | Triage score pipeline — never a fraud/law verdict |
| **Knowledge graph** | Neo4j (optional) + in-memory isomorphic seed + React Flow |
| **Country packs** | India (TAT, §45, DPDP), UAE (perimeter first), Germany/EU |
| **Cross-border** | Case lab + dockets (claimant + regulator packs) |
| **Change & ESG** | Adoption, RACI, E/S/G ledger |
| **Cloud · ROI · patent** | Landing zones, interactive ROI, EPO posture |

## Quick start

```bash
cd esgai-app   # if you cloned a parent folder; otherwise repo root
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (or the port shown in the terminal).

The knowledge graph **works without Docker** via an in-memory seed (demo claim `CLM-2026-0912`).

### Optional Neo4j

```bash
cp .env.example .env.local   # edit credentials if needed
npm run kg:up                # docker compose
npm run dev
```

```bash
npm run kg:down              # stop Neo4j
```

## Project structure

```
src/
  app/                 # Next.js App Router + API routes (/api/kg/*)
  components/          # Portal UI, hero, architecture L0, KG canvas
  lib/kg/              # Types, seed ontology, memory store, Neo4j driver
public/assets/         # Architecture diagram exports (L1–L4)
docker-compose.yml     # Optional Neo4j
```

## Design principles (locked)

1. **Claims-only** — not underwriting.
2. **AI recommends** — named humans settle; CRC for repudiation; XB Legal for jurisdiction mismatch.
3. **Authenticity = triage** — prioritise / flag; never declare fraud as law.
4. **No silent law-pick** — nationality alone does not set governing law.
5. **Remains ≠ entitlement** — repatriation track is separate from claim entitlement.
6. **Country packs own rules** — cross-border overseer routes and escalates only.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Dev server |
| `npm run build` | Production build |
| `npm run start` | Serve production build |
| `npm run lint` | ESLint |
| `npm run kg:up` | Start Neo4j via Docker |
| `npm run kg:down` | Stop Neo4j |

## Environment

See [`.env.example`](.env.example). **Never commit** `.env.local` (already gitignored).

| Variable | Purpose |
|----------|---------|
| `NEO4J_URI` | Bolt URI (default `bolt://localhost:7687`) |
| `NEO4J_USER` / `NEO4J_PASSWORD` | Neo4j auth |
| `KG_MODE` | e.g. `auto` — fall back to memory if Neo4j unreachable |

## Presentation

Demo / viva scripts (2-minute pitch + page-by-page walkthrough): see **[SPEECH.md](SPEECH.md)**.

## Disclaimer

Regulatory and operational content is for **feasibility / education**. Validate with local counsel, insurer data contracts, and regulator-facing review before any production use. ROI figures in the portal are **illustrative inputs**, not audited forecasts.

## License

Private course / portfolio deliverable unless otherwise stated by the author.
