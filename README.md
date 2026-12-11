# Dynamics 365 Verse
Learn. Visualize. Build. Master.

Independent learning platform for Microsoft Dynamics 365 and Power Platform developers. Not affiliated with Microsoft.

## Start here
- [AGENTS.md](AGENTS.md): mandatory AI development instructions
- [MASTER_CHECKLIST.md](MASTER_CHECKLIST.md): canonical feature backlog and acceptance gates
- [PRD.md](docs/PRD.md): product requirements and user journeys
- [ARCHITECTURE.md](docs/ARCHITECTURE.md): architecture, database and security
- [DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md): visual and interaction guidelines
- [CURRICULUM_MAP.md](docs/CURRICULUM_MAP.md): proposed course and lesson structure
- [BUILD_WORKFLOW.md](docs/BUILD_WORKFLOW.md): Lovable → GitHub → Codex → Supabase
- [PROJECT_STATUS.md](PROJECT_STATUS.md): verified progress and next tasks
- [CHANGELOG.md](CHANGELOG.md): decision and implementation history

## Portfolio projects

[Hospital Appointment Management](projects/hospital-appointments/README.md) is a Dataverse and model-driven Power Apps capstone. Start with its four-table schema, fictional seed data and developer-environment maker lab.

## Scope
Personal learning first; optional multi-user educational SaaS later. Cinematic 3D homepage, clean dashboard, connected course materials, visual CRM simulations, JavaScript IDE, interview arena, source-grounded AI tutor, knowledge vault and career hub. One excellent RetrieveRecord lesson before scaling.

## Project memory
Read the linked files before each coding task, use stable checklist IDs, record acceptance evidence and update status after every change. This repository contains the Phase 1 frontend and the canonical backlog. See the project status for verification and open work.

Keep private course sources, user records, and secrets out of Git.

## Develop locally

Use Node 24 (see `.nvmrc`) and the committed npm lockfile.

```sh
npm ci
npm run dev
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

If Chromium is supplied by your development environment, set `PLAYWRIGHT_CHROMIUM_EXECUTABLE` to its executable path for the browser tests. The production build is static. A production host must serve `index.html` for direct requests to client routes.

All dashboard progress is labeled mock data. The demo lesson shows where authorized material and practice tools will connect. The homepage land geometry uses Natural Earth data distributed through [World Atlas](https://github.com/topojson/world-atlas).

## Owner requirements (mandatory)
- [ORIGINAL_REQUIREMENTS.md](docs/ORIGINAL_REQUIREMENTS.md): 60 source-derived requirements from all three notebook pages mapped to the original 164 checkpoints. Consult before planning or coding.

- [PRODUCT_INSPIRATION.md](docs/PRODUCT_INSPIRATION.md): module-by-module reference patterns and unified learning experience.

- [VISUAL_REFERENCE_PACK.md](docs/VISUAL_REFERENCE_PACK.md): 13 screenshot-derived references S01–S13, screen behavior, examples and acceptance gates.
