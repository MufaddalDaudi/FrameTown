# FrameTown development rules

## Read before changing code

1. Read [README.md](README.md) and [docs/INDEX.md](docs/INDEX.md).
2. Read [architecture](docs/ARCHITECTURE.md) for code ownership and the [backup plan](docs/BACKUP_PLAN.md) for backup work.
3. Inspect affected code, package versions, and native settings. Documentation records intent; code and checks establish what exists.
4. Explain uncertainty before consequential work. Ask about material product/data-loss decisions; resolve routine implementation choices directly.

This is the canonical agent file. Keep its name `AGENTS.md`; do not create an overlapping `agent.md`.

## Product invariants

- Android first. Never claim iOS validation from Android or JavaScript checks.
- Originals stay on the phone. No automatic deletion, overwrite, or propagation of remote deletion. Future cleanup needs explicit scope, verified remote results, and separate user consent.
- A mock, queued task, or successful byte upload is not a completed backup. Completion requires the provider's committed media-item result and durable recording of that result.
- Jobs belong to a specific Google account. Disconnect/switch must stop old-session work and cannot silently send queued media to another account.
- Android controls background execution. Do not promise continuous execution, exact schedules, or operation after force-stop.
- Never invent Google scopes, whole-library access, storage capacity, duplicate detection, or exactly-once writes. Verify current official sources before provider changes.

## Practical code conventions

- TypeScript, functional React components, and hooks. Respect strict TypeScript, existing ESLint, and Prettier. Avoid `any`, suppressed diagnostics, and untyped provider payloads; validate external input at boundaries.
- PascalCase for components/screens and their files; camelCase for other modules/functions/variables. Hooks start with `use`. Prefer named shared exports; screens/root may use default exports.
- Keep one coherent operation together. Do not split every few lines into tiny functions or one-use wrappers. Extract for real reuse, independent side effects, meaningful testing, or clarity.
- Reuse existing controls, tokens, and domain operations. Similar lines do not automatically justify an abstraction. No speculative base classes, factories, dependency containers, or generic job/provider frameworks.
- Start with local state. Add routing, shared state, persistence, or dependencies only for a concrete flow; document purpose and native compatibility.
- Screens render state and dispatch actions. HTTP, token handling, persistence, and scheduling do not belong in JSX or render effects. Create proposed directories only when needed.
- Keep scanning, hashing, file I/O, and transfers away from the JS/UI thread. Do not put original photo bytes in React state or transport them as base64.
- Use explicit states and typed errors as job logic grows. Bound concurrency and retries; no swallowed exceptions or infinite retry. Separate user recovery messages from diagnostics.
- Comments explain decisions/constraints. No placeholder modules, fake data, unused dependencies, or helper folders for hypothetical needs.

## UI and UX

- Reuse `src/theme.ts` colors/spacing and extend tokens for actual needs. Keep typography, corners, and controls consistent; support semantic light/dark colors.
- Honor safe areas, edge-to-edge, system theme, font scaling, and narrow screens. Scroll when needed; avoid fixed screen heights and truncating important status text.
- Android touch targets should be at least 48 dp. Use visible labels for important actions, accessibility roles/labels, and adequate contrast. Status cannot rely on color alone.
- Render actual setup, limited/denied access, waiting, running, paused, failure, and completion states as implemented. No fake counters, success, storage meters, or inert action buttons.
- Explain permissions before a user-triggered request. Make account, selected scope, transfer conditions, progress, and recovery understandable.
- Protect responsiveness through paged scans, virtualized media lists, sized thumbnails, and bounded progress updates. Measure large-library behavior on the target phone before calling it smooth.

## Security and user data

- Request only permissions/scopes needed by the current feature. Sign-in is not proof that Photos authorization was granted.
- Store tokens using platform-backed secure storage, never plain preferences/AsyncStorage, source, logs, or job payloads. No embedded client secrets or service-account keys in the app.
- Redact tokens, session URLs, filenames, content URIs, account identifiers, and photos from diagnostics. Use synthetic fixtures; never commit private media or credentials. Ignore rules are only a safeguard.
- Do not casually change signing, package IDs, SDK versions, or architecture settings. Debug signing is not production signing.

## Workflow and verification

- Inspect `git status` first; preserve unrelated work and user data. No bulk deletion of native projects/caches or stopping shared processes.
- Use npm with the lockfile. Keep updates focused; no forced audit fixes or incidental stack upgrades.
- Run lint/typecheck for code changes and relevant existing Jest checks. Add meaningful tests for transitions, account isolation, retries/recovery, and boundaries when implemented; avoid tests that merely repeat style values.
- Native/config/dependency changes need relevant Android build checks when the toolchain is available. Background reliability needs real-device evidence.
- Report what passed, failed, or was not run and why. Never claim installation, live provider access, cloud persistence, or edge-case coverage without evidence.
- Keep README current for setup/status, architecture for ownership, and backup plan for decisions/evidence. Mark proposals and unknowns explicitly. Update the index when durable documents change.
- Inspect the final diff, remove disposable artifacts, and explain behavior and limitations. Do not commit/publish unless requested.
