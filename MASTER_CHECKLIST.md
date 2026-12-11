# Dynamics 365 Verse — Master product checklist
Version 1.0 | Phase 1 evidence recorded 2026-11-30 | Production release pending

## How to use
Keep this file in the Git repository. Check an item only after implementation and acceptance evidence exist. Track every item in a GitHub issue with owner, priority, dependency, branch/PR, tests and status (Backlog / In progress / Blocked / Review / Done). P0 = launch-critical; P1 = enhancement; P2 = later. Scope below combines the handwritten requirements with proposed improvements; approvals are pending.

## Phase 1 acceptance evidence — 2026-11-30

- R48–R51 and S01/S04/S12: shared color and UI tokens, two themes, responsive workspace navigation, module search with keyboard shortcut, and fixture-based dashboard. P01-04, P01-07 and P10-02–06 have partial coverage. Real progress and broader assistive technology checks remain open.
- R52–R60 and S02/S03: original 3D globe with technology orbits, data signals, camera focus, and linked DOM controls. Playwright covers desktop selection and pause, mobile navigation, and unavailable WebGL. P02-08 remains open for frame-rate, battery, and physical-device measurements.
- S04–S11 and S13: all ten route foundations are reachable. The RetrieveRecord demo has six places for linked resources and preserves topic ID across active practice links. P05-01–09 and P07–P12 feature gates remain open for integrated course material and working learning tools.
- P03-01: locked React, TypeScript and Vite scaffold with format, lint, typecheck, Vitest, and Playwright commands. P13-02 has partial coverage through a separately loaded 3D scene.

## 00 — Discovery and project governance (P0)
- [ ] P00-01 Confirm personal learning first, optional multi-user product later.
- [ ] P00-02 Confirm product name, independent brand and Microsoft non-affiliation disclaimer.
- [ ] P00-03 Define core user journey: watch → understand → visualize → practice → build → revise → interview.
- [ ] P00-04 Inventory authorized Google Docs/Sheets, recordings, class notes, assignments, job links, and interview material.
- [ ] P00-05 Record source permissions, private/public access, and redistribution limitations.
- [ ] P00-06 Map every source to class number, topic, module, lesson, assignment and related interview questions.
- [ ] P00-07 Create PRD, architecture decisions, design system, curriculum map, data model and backlog.
- [ ] P00-08 Create private Git repository; establish branch/PR and release process.
- [ ] P00-09 Set MVP scope, non-goals, budget caps and success metrics.
- [ ] P00-10 Review prototype; mark sample data explicitly and record feedback.
Gate: scope, sources inventory, architecture and MVP criteria approved.

## 01 — Design and navigation (P0)
- [ ] P01-01 Create responsive sitemap and user-flow diagrams.
- [ ] P01-02 Design desktop/mobile wireframes for landing, dashboard, course, IDE, interview, AI, vault, career, admin.
- [x] P01-03 Establish accessible color tokens (midnight/blue/violet/teal), typography, spacing, elevation and component states.
- [ ] P01-04 Build reusable component library (cards, tabs, sidebar, dialogs, tables, forms, alerts, breadcrumbs).
- [x] P01-05 Implement responsive sidebar, mobile navigation, search and command palette.
- [ ] P01-06 Define loading, empty, error, offline and permission-denied states.
- [ ] P01-07 Add keyboard support, focus indicators, sufficient contrast and screen-reader labels.
- [x] P01-08 Add dark/light theme and reduced-motion preference.
- [ ] P01-09 Validate navigation with real tasks; resume last lesson in one action.
- [ ] P01-10 Avoid excessive animation on reading and coding pages.
Gate: navigate core flows on phone and desktop, with keyboard and reduced motion.

## 02 — Cinematic 3D homepage (P1; simple landing P0)
- [x] P02-01 Create hero storyboard and static fallback.
- [x] P02-02 Implement real WebGL globe with Three.js/React Three Fiber.
- [x] P02-03 Add orbiting CRM, Dataverse, JavaScript, API and other learning module objects.
- [x] P02-04 Add interactive module selection and camera focus transitions, with explanatory text.
- [x] P02-05 Animate data objects moving into/out of the universe; keep visual hierarchy clear.
- [x] P02-06 Use company references only when accurate and permitted; do not imply endorsements.
- [x] P02-07 Lazy-load 3D; provide no-WebGL, reduced-motion and low-power alternatives.
- [ ] P02-08 Test frame rate, mobile battery impact, responsive layout and interaction.
Gate: all navigation works without WebGL; scene doesn't block landing content.

## 03 — Infrastructure, auth and database (P0)
- [x] P03-01 Scaffold TypeScript app with consistent formatter, lint, tests and locked dependencies.
- [ ] P03-02 Use Lovable-supported scaffold if hybrid; retain framework rather than rewrite without a decision.
- [ ] P03-03 Configure separately owned Supabase project and development/staging/production settings.
- [ ] P03-04 Create versioned SQL migrations, sample seeds and typed data access.
- [ ] P03-05 Model profiles, roles, courses, modules, lessons, resources, source revisions and tags.
- [ ] P03-06 Model assignments, submissions, questions, attempts, progress, study sessions and bookmarks.
- [ ] P03-07 Model code projects/files, flashcards/reviews, chat sessions/messages, jobs/applications, import jobs and audit logs.
- [ ] P03-08 Add foreign keys, constraints, indexes, unique keys and content ordering.
- [ ] P03-09 Implement signup/login/logout, recovery, protected routes and optional Google sign-in.
- [ ] P03-10 Enforce server-side authorization and RLS; learner/admin roles; private content storage.
- [ ] P03-11 Store secrets server-side; validate inputs, rate-limit endpoints, redact logs.
- [ ] P03-12 Test user A cannot read/write user B data; test unauthenticated access.
- [ ] P03-13 Configure backups, restore drill, error tracking and migration rollback strategy.
Gate: auth, persistence and isolation tests pass; no client secrets.

## 04 — Course ingestion and content management (P0)
- [ ] P04-01 Obtain exact Docs/Sheets links and authorized recording links.
- [ ] P04-02 Inspect schema, headings, tabs, links, dates, class numbering and notes.
- [ ] P04-03 Define import mapping and import preview with manual corrections.
- [ ] P04-04 Implement Google OAuth with least-privilege access; do not bypass permissions.
- [ ] P04-05 Extract Docs/Sheets structured content and original links; preserve provenance.
- [ ] P04-06 Store source IDs, revision/hash, original URL, import timestamp and topic mapping.
- [ ] P04-07 Deduplicate repeated imports and preserve manual edits; show changed records before publishing.
- [ ] P04-08 Handle revoked access, missing links, API quotas, sync errors, retry and import logs.
- [ ] P04-09 Add manual lesson/resource entry and CSV/JSON import fallback.
- [ ] P04-10 Create admin CRUD, drafts, preview, publish, archive and audit history.
- [ ] P04-11 Support source-linked content generation with review before publication.
- [ ] P04-12 Schedule incremental sync only after manual import is reliable (P1).
Gate: reimport same source without duplicates; new revisions visible; unauthorized files not imported.

## 05 — Course learning workspace (P0)

Partial evidence (2026-12-11): CLASS001 has a recording with timestamp links and its listed assignment/reference titles. The first five rows through CLASS002 preserve tracker order, recording titles, assignments and resource associations. Additional classes, intro playback and full assignment workflows remain pending.
- [ ] P05-01 Display class recordings in original class order with title, topic, duration if known and source link.
- [ ] P05-02 Provide recording playback or authorized external link; never bypass restricted video access.
- [ ] P05-03 Display class notes and important links under their exact topics.
- [ ] P05-04 Link assignments with text, practical examples, visual walkthrough, starter code and expected output.
- [ ] P05-05 Link interview questions, related syntax, visual labs and references on each lesson.
- [ ] P05-06 Add next/previous lessons, resume, bookmarks, search, filters and personal notes.
- [ ] P05-07 Allow completion based on meaningful practice, not video play alone.
- [ ] P05-08 Support assignment submission, feedback, retries and solution reveal after attempt.
- [ ] P05-09 Show clearly whether material is course-sourced, official docs, or generated explanation.
Gate: one imported lesson connects to video, notes, assignment, practice, interview and persistent completion.

## 06 — Curriculum coverage (P0 foundations; advanced P1)
- [ ] P06-01 CRM fundamentals, Dynamics 365 apps, environments, solutions, publishers.
- [ ] P06-02 Dataverse tables, columns, choices, lookups, GUIDs, primary keys and relationships.
- [ ] P06-03 Model-driven apps, forms, tabs, sections, views, subgrids and business rules.
- [ ] P06-04 Security roles, ownership, business units, teams, field security and sharing.
- [ ] P06-05 JavaScript fundamentals: values/types, operators, conditionals, loops, arrays, objects, functions.
- [ ] P06-06 JS advanced: scope, callbacks, promises, async/await, error handling and debugging.
- [ ] P06-07 Client API: executionContext, formContext, getAttribute/getControl, getValue/setValue.
- [ ] P06-08 Form events: OnLoad, OnChange, OnSave; getIsDirty; required levels, visibility, notifications.
- [ ] P06-09 Lookups, IDs, retrieveRecord, retrieveMultipleRecords, create/update/delete, OData and pagination.
- [ ] P06-10 FetchXML filtering, ordering, linking, aggregation, paging and query construction.
- [ ] P06-11 Power Automate, business process flows, canvas app basics and approvals.
- [ ] P06-12 C#/.NET and plugin execution pipeline, stages, images, context, tracing and registration (P1).
- [ ] P06-13 Custom APIs, integrations, PCF, ALM, solution deployment and testing (P1).
- [ ] P06-14 Real projects: library/student tracking, product pricing, customer relationships and capstone.
- [ ] P06-15 Label current APIs vs legacy patterns (e.g., Xrm.Page); verify against Microsoft docs before publication.
Gate: each published topic has objective, prerequisites, explanation, runnable or clearly simulated example, exercise and assessment.

## 07 — JavaScript Studio and utilities (P0 basic; P1 advanced)
- [ ] P07-01 Monaco editor or suitable mobile fallback, syntax highlighting, formatting, line numbers.
- [ ] P07-02 Create, rename, save, open, delete, import and export .js files; file tree and autosave.
- [ ] P07-03 Console, output, run/reset/stop, errors with line numbers and input examples.
- [ ] P07-04 Isolate untrusted JavaScript in a sandboxed worker/frame with restricted network/storage, bounded runtime and termination; never eval in privileged app origin or backend.
- [ ] P07-05 Implement deterministic exercise test harness, visible/hidden cases and useful feedback.
- [ ] P07-06 Implement JavaScript syntax checker/linter and CRM-specific snippets/templates.
- [ ] P07-07 Build FetchXML → JavaScript converter with escaping and proper query construction examples.
- [ ] P07-08 Validate XML, highlight invalid input, copy/export output, test quotes/newlines/escaping.
- [ ] P07-09 Build JS parameter reference, method cards, return types and before/after examples.
- [ ] P07-10 Interactive step-by-step JS chapters with exercise → run → test → next.
- [ ] P07-11 Add execution visualization for arrays, loops, objects and functions (P1).
- [ ] P07-12 Add optional AI explain/fix/review with consent before sending code (P1).
Gate: code runs safely, infinite loops can stop, files persist/export, exercises give accurate results.

## 08 — Virtual CRM and visual learning lab (P0 small simulator; P1 expansion)
- [ ] P08-01 Define mock Xrm API contract and supported/unsupported method list.
- [ ] P08-02 Seed synthetic student, library, book, product and customer records.
- [ ] P08-03 Build interactive model-driven form mimic with editable fields, choices, lookups and events.
- [ ] P08-04 Simulate executionContext/formContext/attributes/controls and getIsDirty accurately for supported cases.
- [ ] P08-05 Simulate lookup ID retrieval and Xrm.WebApi retrieveRecord/retrieveMultipleRecords; demonstrate errors and null handling.
- [ ] P08-06 Simulate CRUD, relationships, FetchXML and supported event interactions (P1).
- [ ] P08-07 Add step debugger: before/after values, highlighted code, data flow, replay, next/previous/reset.
- [ ] P08-08 Create visual labs: table relationship, lookup/GUID, form events, getIsDirty, retrieveRecord, FetchXML.
- [ ] P08-09 Add plugin pipeline and solution/ALM visual labs (P1).
- [ ] P08-10 Use lightweight SVG/CSS for simple diagrams; 3D only where spatial reasoning helps.
- [ ] P08-11 Clearly mark simulation limitations; test examples against a real authorized CRM test environment before calling them verified.
- [ ] P08-12 Optional real CRM test environment connection with OAuth, explicit approvals for writes and least privilege (P2).
Gate: student can select library and see the correct mock contact fetched with every code step explained.

## 09 — Interview Arena (P0 basic; P1 advanced)
- [ ] P09-01 Topic/difficulty filters; questions linked to lessons and course material.
- [ ] P09-02 For each question: concise interview answer, detailed explanation, bullets, diagram, real scenario, code if relevant, pitfalls and follow-up.
- [ ] P09-03 Add flashcards with reveal, self-rating and spaced repetition.
- [ ] P09-04 Add quizzes, practice history, incorrect answers and weak-topic revision.
- [ ] P09-05 Add scenario-based questions and coding interview tasks.
- [ ] P09-06 Add mock interview mode, evaluation rubric and feedback (P1).
- [ ] P09-07 Optional voice interviews with permission, privacy and transcript controls (P2).
Gate: completed question updates review queue; learner can revisit underlying lesson and code.

## 10 — Learning dashboard and productivity (P0)
- [ ] P10-01 Onboarding: level, daily study target and goal; editable preferences.
- [ ] P10-02 Today dashboard: continue lesson, pending task, due flashcards and study goal.
- [ ] P10-03 Roadmap/skill tree: prerequisites, completed/available lessons and progress.
- [ ] P10-04 Track active study time with pause/idle handling; distinguish time from mastery.
- [ ] P10-05 Track completion, assignment outcomes, quiz results, strengths and weaknesses.
- [ ] P10-06 Add focus timer, notes, bookmarks, global search and keyboard shortcuts.
- [ ] P10-07 Add optional learning streaks and meaningful XP; avoid punishment for missed days.
- [ ] P10-08 Weekly review and personalized next-step recommendations (P1).
- [ ] P10-09 Persist learning state across sessions/devices and export user data.
Gate: progress survives login/device change; dashboard metrics trace to real events.

## 11 — AI tutor and knowledge system (P1)
- [ ] P11-01 Choose provider based on quality, latency, privacy and budget; no model subscription assumed to cover API calls.
- [ ] P11-02 Implement server-side provider adapter and quotas/cost limits.
- [ ] P11-03 Create authorized document ingestion, chunking, embeddings and pgvector retrieval with access filters.
- [ ] P11-04 Ground answers in course notes and official Microsoft docs; citations, source dates and uncertainty.
- [ ] P11-05 Explain code line by line, diagnose errors, generate practical examples and offer hints before solutions.
- [ ] P11-06 Create structured diagram/animation specs; validate before rendering.
- [ ] P11-07 Optional image generation with moderation, usage caps and clear source labels.
- [ ] P11-08 Add topic-aware chat, history, deletion, consent and private-data filtering.
- [ ] P11-09 Defend against prompt injection from imported content and cross-user retrieval leaks.
- [ ] P11-10 Evaluate on curated CRM questions; check factual answers, citations, unsupported queries and latency.
- [ ] P11-11 Add feedback and admin content correction; do not auto-publish unchecked AI content.
Gate: tutor cites authorized sources, admits uncertainty, passes privacy and quality evals.

## 12 — Knowledge Vault and Career Hub (P1)
- [ ] P12-01 Topic-organized important links, notes, cheat sheets, code snippets and error solutions.
- [ ] P12-02 Search and filter by tag, class, source and last review; personal bookmarks.
- [ ] P12-03 Job search keywords, job-board links, skill requirements and application tracker.
- [ ] P12-04 Portfolio projects with README, screenshots, problem, solution and demonstration.
- [ ] P12-05 Resume checklist and LinkedIn post ideas tied to completed work.
- [ ] P12-06 Validate job links and dates; do not fabricate openings or scrape restricted job boards.
Gate: user can find course references and track career tasks without leaving the workflow unnecessarily.

## 13 — PWA, performance and quality (P0 web; P1 installable app)
- [ ] P13-01 Responsive screens at phone/tablet/desktop widths; accessible touch targets.
- [ ] P13-02 Lazy-load 3D/editor and optimize assets; avoid blocking core learning content.
- [ ] P13-03 Aim for LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 at 75th percentile; measure with real traffic when available.
- [ ] P13-04 Test reduced motion, keyboard navigation, screen readers and contrast.
- [ ] P13-05 Unit tests for converters, progress, mocks and data transformations.
- [ ] P13-06 Integration tests for auth, RLS, content imports, assignments and AI permissions.
- [ ] P13-07 Playwright end-to-end: signup/login → lesson → exercise → interview → save → resume.
- [ ] P13-08 Test mobile browsers, failed network, invalid input, errors, empty data and low-end devices.
- [ ] P13-09 Add PWA manifest/installability and optional safe offline caching (P1).
- [ ] P13-10 Ensure private cached content is removed on logout and inaccessible to other users.
- [ ] P13-11 Run dependency/security audit; resolve critical/high findings or document approved exceptions.
Gate: automated checks pass, mobile flows manually verified, no known critical blockers.

## 14 — Release and operations (P0)
- [ ] P14-01 Setup CI: install, lint, typecheck, unit/integration tests, build and E2E for core paths.
- [ ] P14-02 Connect preview hosting to PRs; maintain separate staging and production databases.
- [ ] P14-03 Configure production variables, custom domain if wanted, TLS and security headers.
- [ ] P14-04 Publish privacy policy, terms, content rights and non-affiliation disclosure as applicable.
- [ ] P14-05 Test user data export/delete, backups and rollback; confirm monitoring and budget alerts.
- [ ] P14-06 Run launch acceptance test with real authorized course content.
- [ ] P14-07 Record release notes, deployment URL, known limitations and next backlog items.
- [ ] P14-08 Track activation, meaningful practice completion, return learning and user feedback without collecting unnecessary data.
- [ ] P14-09 Review content/API changes periodically and update stale lessons.
Gate: staging acceptance evidence, production smoke tests and documented rollback.

## 15 — Future expansion (P2; do not build until justified)
- [ ] P15-01 Multi-learner course publishing and instructor/admin workflow.
- [ ] P15-02 Subscription/payment only after demand and content rights are verified.
- [ ] P15-03 Native mobile app only if PWA is insufficient.
- [ ] P15-04 Community study groups, collaborative coding, certifications (clearly non-official).

## Definition of done for every issue
- [ ] Acceptance criteria met and evidence attached.
- [ ] Tests and build pass; failures disclosed.
- [ ] Mobile/accessibility/error states reviewed where relevant.
- [ ] Authorization and data safety reviewed.
- [ ] Documentation, checklist, changelog and relevant architecture decision updated.
- [ ] Changes reviewed, committed and merged through the agreed workflow.
