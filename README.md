# Synapsea Web Skills

Agent skill system for autonomously building award-grade marketing/landing websites from scratch.
Format: Claude Code plugin-compatible (skills / rules / agents), inspired by affaan-m/ECC.

Built and maintained by **Synapsea** — proprietary methodology for autonomous, award-grade web production.

## Architecture

```
skills/    Workflow + domain knowledge. Primary surface. Loaded on demand.
rules/     Always-on quality constraints. Copy to ~/.claude/rules/ or project .claude/rules/.
agents/    Subagents (design-reviewer) for delegated audits.
docs/      Coverage map + tooling reference.
```

## The pipeline (what the system does)

1. `website-build-workflow` — orchestrator: brief → design tokens → layout → build → motion → polish → ship
2. `design-foundations` — typography, color (HSL), grid & hierarchy → produces tokens.css
3. `motion-design` — CSS-first motion, library selection, scroll experiences, memory-layer moves
4. `site-polish-qa` — the final 5%: launch checklist, micro-details, Lighthouse gates
5. `build-playbooks` — 5 vertical archetypes: restaurant, agency, portfolio, SaaS, e-commerce
6. `seo-aeo` — technical SEO, Core Web Vitals, schema, dual-write content, llms.txt
7. `backend-integration` — when (not) to add a backend; Sanity, Supabase, auth, Stripe, forms/email, automation

8. `asset-generation` — capability-check protocol, asset decision matrix (image/video/3D/audio), delivery gates, provenance log; pairs with `docs/TOOLING.md` (recommended MCPs/keys)
9. `security-hardening` — headers/CSP, secrets, input boundaries, RLS negative tests, webhook verification; gate: securityheaders.com grade A

Plus: 3D/WebGL + flourish references in motion-design, reference-synthesis in design-foundations, local SEO in seo-aeo, and a full worked example in website-build-workflow.

## Install (Claude Code)

```bash
cp -r skills/* ~/.claude/skills/synapsea/
mkdir -p ~/.claude/rules/synapsea && cp rules/*.md ~/.claude/rules/synapsea/
cp agents/*.md ~/.claude/agents/
```

Or project-level: `.claude/skills/`, `.claude/rules/`, `.claude/agents/`.

## Status

See `docs/SOURCES.md` for the full skills coverage map and roadmap.
