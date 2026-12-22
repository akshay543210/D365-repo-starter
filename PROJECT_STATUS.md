# Project status — 2026-12-22

## CLASS002 · Part 1 integration

First 19:37 reviewed; original teaching material and fictional practice rows for Customer Information and Power Bill are stored in docs/lessons/class002-part1.md. The course sequence now includes an interactive schema, form publish and record validation simulation, six quiz questions and five interview cards. Customer lookup and ASK1001 workbook verification remain pending. The lab is session-local, not Dataverse. Existing CLASS001 and course ordering are unchanged. Related requirements R18–R23, R30 and engineering checkpoints P05-03–05, P05-09, P08-02–03, P08-11 and P09-01–05 receive partial evidence only; their full gates remain open. Lint and TypeScript passed, five unit tests passed, and the production build succeeded. The full browser suite was attempted but the cloud Chromium executable was missing; no browser assertions ran. The shared lesson component also passed compile and unit tests in the separately hosted Site checkout.


## Batch 27 · first five tracker entries

Courses follows the learner-supplied tracker through CLASS002. The three unnumbered entries between CLASS001 and CLASS002 retain their original order and titles. A course selector and previous/next links preserve the selected entry on reload. CLASS001 has timestamps and practice steps; the remaining rows display only supplied recording, assignment and resource metadata. Recording playback links are pending for the intro, navigation and CLASS002. The trial row lists no recording. Next input: rows immediately after CLASS002 and their explicit resource associations.

## Phase 1 · Frontend foundation

React, TypeScript, Vite, and Tailwind power the landing page and all ten module routes. The landing page has a lazy-loaded Three.js/R3F globe with orbiting technology controls, camera focus, data signals, and a static interactive alternative. The workspace includes a responsive sidebar, module search, persistent theme preference, and labeled mock progress. The sample RetrieveRecord route preserves a shared topic ID across its linked workspace foundations.

Validated locally on Node 24 and Chromium with ESLint, TypeScript, the production build, two Vitest tests and four Playwright tests. Browser checks cover the globe controls, unavailable WebGL, desktop resume and module search, all routes, and mobile drawer and theme persistence. Screenshots show the [desktop homepage](phase-1-screenshots/home.webp), [dashboard](phase-1-screenshots/dashboard.webp), and [mobile homepage](phase-1-screenshots/mobile.webp). Vite reports a size warning for the separately loaded WebGL bundle.

Next delivery is one connected RetrieveRecord lesson using authorized course material and a synthetic CRM example. Course permissions and source links are pending. Authentication, live progress, persistence, CRM simulation, code execution, AI, and production deployment remain open. Physical-device performance and comprehensive accessibility testing remain open.

## Historical planning status — 2026-11-28
Planning stage. GitHub repository access verified with admin/read/write; public visibility. Prior local HTML prototype created with sample content and browser storage; syntax validation reported, full browser testing not verified. No deployed app, Lovable project, Supabase project, real course import or AI integration verified. Planning docs are being committed. Next: make repo private, supply authorized course Docs/Sheets, review design scope, initialize Lovable UI, connect generated app repo, copy canonical docs, configure Codex, integrate independent Supabase, verify one lesson end-to-end. Decisions provisional: personal-first, PWA, hybrid Lovable/Codex, free-tier infrastructure, dark design. Blockers: actual course structure and permission, backend credentials/config, final design approval. Maintain checklist and changelog each session.

## Notebook requirements reconciliation — 2026-11-28
All three notebook pages reviewed; 60 normalized source requirements recorded in docs/ORIGINAL_REQUIREMENTS.md and mapped to engineering checkpoints. Original 164-point MASTER_CHECKLIST.md restored to GitHub. Requirements documentation completed; implementation remains unverified. Next: private repo setting, authorized course source links, content schema and UI design foundation; then one complete lesson. Original prototype has not been uploaded. Public repository: no raw notebook images, private course content or secrets. Ambiguous top-of-page giveaway note kept out of D365 scope; JS parameter wording interpreted provisionally.

## Product inspiration
Added docs/PRODUCT_INSPIRATION.md with 12 module-level reference patterns, implementation ideas, acceptance gates and priorities. Conceptual planning only; no live competitive audit or UI implementation verified.

## Screenshot reference reconciliation — 2026-11-28
Reviewed all 13 supplied screenshots (23408–23420) and committed docs/VISUAL_REFERENCE_PACK.md with S01–S13, exact visible feature intent, examples and acceptance gates linked to the existing backlog. Raw screenshots not committed; repository public. No implementation status changed. Next: authorized course source links, design foundation and first end-to-end lesson. Keep original 164 checklist items as canonical backlog.
