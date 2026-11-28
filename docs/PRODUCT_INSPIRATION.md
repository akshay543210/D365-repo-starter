# Product inspiration and unified experience
Status: proposed implementation patterns, 2026-11-28. Owner endorsed the principle of combining useful patterns from popular products into one coherent Dynamics 365 learning workspace. Existing requirements and 164 checkpoints remain canonical. Reference sites are conceptual inspiration; not a live competitive audit, endorsement or request to copy assets.
## Module-by-module inspiration
| Module | Reference | Adapt into D365 Verse | Checkpoint |
|---|---|---|---|
| Homepage | [Spline](https://spline.design/), [Three.js examples](https://threejs.org/examples/) | Original interactive globe, orbiting tools, camera focus and accessible explanations | P02-01–08 |
| Navigation and design system | [Linear](https://linear.app/) | Command palette, consistent spacing, fast navigation, clear states | P01-01–10 |
| Dashboard and learning path | [Duolingo](https://www.duolingo.com/), [roadmap.sh](https://roadmap.sh/) | Skill dependencies, daily learning goals, resume, optional streaks and progress based on practice | P10-01–09 |
| Course workspace | [Coursera](https://www.coursera.org/), [Microsoft Learn](https://learn.microsoft.com/training/) | Class sequence, recording, notes, linked assignments, prerequisites and official references | P05-01–09 |
| Visual learning lab | [Brilliant](https://brilliant.org/), [Python Tutor](https://pythontutor.com/) | Manipulable diagrams, step execution, before/after, explain causal changes | P07-11, P08-07 |
| JavaScript learning path | [freeCodeCamp](https://www.freecodecamp.org/), [W3Schools](https://www.w3schools.com/), [Codecademy](https://www.codecademy.com/) | Learn, edit, run, test, feedback, then next; syntax reference and real projects | P07-05–10 |
| JavaScript Studio | [VS Code](https://code.visualstudio.com/), [StackBlitz](https://stackblitz.com/) | File tree, tabs, editor, output, errors, save/export and isolated code runtime | P07-01–09 |
| CRM Playground | [Power Apps](https://make.powerapps.com/) | Synthetic model-driven forms, tables, lookups, events and mock Xrm API; clearly label simulation | CRM simulator checkpoints in master backlog |
| Interview Arena | [LeetCode](https://leetcode.com/), [Anki](https://apps.ankiweb.net/), [Quizlet](https://quizlet.com/) | Topic filters, practical scenarios, concise/detailed visual answers, flashcards and spaced repetition | P09-01–07 |
| AI Tutor | [ChatGPT](https://chatgpt.com/), [NotebookLM](https://notebooklm.google.com/) | Topic-aware chat, source-grounded responses, selected code explanation, citations, diagrams and uncertainty | P11-01–11 |
| Knowledge Vault | [Notion](https://www.notion.so/), [Obsidian](https://obsidian.md/) | Linked topic notes, snippets, tags, error notebook and search; not a second course database | P12-01–02 |
| Career Hub | [LinkedIn](https://www.linkedin.com/), [Teal](https://www.tealhq.com/) | Skill-to-job mapping, bookmarks, application stages and portfolio evidence; no unapproved job scraping | P12-03–06 |
## One product, not separate clones
Single account, shared topic IDs, global search, consistent components and progress. Course lesson is the hub: recording → notes → visual simulation → code editor → assignment → interview → revision. AI tutor receives current topic and approved sources, with explicit consent for code. Every linked section preserves lesson context and allows return. Dashboard resumes at last meaningful activity. Skill mastery is evidence-based, not just time or video completion. Avoid manipulative gamification.
## Acceptance gates
- Each module has a defined learner problem, reference pattern, original implementation, relevant checkpoint ID and test.
- One design language, responsive navigation, mobile/touch and keyboard alternatives, dark/light and reduced-motion preferences.
- No copied trademarks, protected course content, proprietary illustrations or pixel-perfect clones; use original assets or permitted assets and accurate attribution.
- Build one end-to-end RetrieveRecord lesson first; learner can visualize lookup → GUID → API → returned contact, run simulated code, practice and revise without switching websites.
- Avoid duplicating backend logic; shared course/resource/progress model, secure Supabase storage, GitHub documentation, authorized Drive references.
- Lovable: visual foundations and screen composition; Codex: complex interactions, simulator, safe IDE, integrations and tests. Validate actual product reference details before any detailed imitation; do not treat current UI or feature availability as verified.
## Priority
MVP: navigation/design, dashboard, course workspace, starter visual lab/IDE/interview. Later: richer 3D, spaced repetition, AI tutor, career features and advanced code visualization. Any scope expansion requires status/changelog update and must preserve original R01–R60.
