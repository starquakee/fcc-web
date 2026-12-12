# Ralph Worker Contract — fcc-web Editorial Visual Refresh

## Source of Truth
- Repository rules: `AGENTS.md`
- Active PRD: `tasks/prd-editorial-refresh.md`
- Story checklist: `prd.json`
- Progress log: `progress.txt`

## Scope & Safety Rules
1. Implement **only** the single assigned story (`story.id`) within its `ownedPaths`.
2. **Frozen files:** Never edit `prd.json`, `progress.txt`, `tasks/prd-editorial-refresh.md`, or anything under `scripts/ralph/`. The Orchestrator owns state updates, squashed commits, and pushes.
3. **Offline constraint:** Never add external CDN links (e.g., Google Fonts). `tests/e2e/site.spec.ts` aborts and fails on any external HTTP request.
4. **Preservation rules:** Preserve all multi-page routes, bilingual `en`/`zh` parity, two-column research focus layout, `Name Sans SC` Chinese greeting, `prefers-reduced-motion`, near-sharp corners (`--radius: 2px`), and no drop shadows or backdrop blur.
5. **No git push or commit:** Workers must leave changes in the working tree for the Orchestrator's deterministic gate and read-only Reviewer.

## Validation Commands
Run after implementation:
- `npm run build`
- `npm run check:content`
- `npm run test:e2e`
- `git diff --check`

## Commit Convention (Orchestrator)
- Format: `style(scope): concise summary` (no story IDs like `(US-001)`, no AI co-author trailers).
- Push to `origin/main` after deterministic validation and Reviewer `APPROVED`.
