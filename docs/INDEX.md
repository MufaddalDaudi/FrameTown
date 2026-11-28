# Project index

Navigation entry point for developers and AI agents. A planned feature is not an implemented capability.

## Reading order

| Document                        | Purpose                                                       |
| ------------------------------- | ------------------------------------------------------------- |
| [README](../README.md)          | Goal, current capabilities, development commands              |
| [AGENTS.md](../AGENTS.md)       | Code, UI/UX, security, documentation, verification rules      |
| [Architecture](ARCHITECTURE.md) | Actual file map and proposed ownership boundaries             |
| [Backup plan](BACKUP_PLAN.md)   | Provider constraints, milestones, decisions, edge-case checks |
| [Pilot setup](../frametown-codex-memory-bank/docs/CURRENT_STATE.md) | Android OAuth registration and one-photo pilot status |

## Status as of 2026-11-29

| Area                                | State                                               |
| ----------------------------------- | --------------------------------------------------- |
| Starter cleanup                     | Foundation only; disconnected FrameTown home screen |
| Visual tokens                       | Light/dark colors and spacing in `src/theme.ts`     |
| Google auth / Photos integration    | Not implemented; live capability proof required     |
| Media access / selection            | Not implemented; permission/folder policy undecided |
| Queue / uploads / background worker | Not implemented; proposals only                     |
| Phone deletion / two-way sync       | Outside initial scope                               |
| Other background jobs               | Future intent; no requirements yet                  |
| Android build / installation        | Requires separate native/device verification        |
| iOS                                 | Scaffold retained; not validated                    |

## Code map

Foundation verification on 2026-11-29: `npm run lint`, `npm run typecheck`, and `node node_modules/jest/bin/jest.js --runInBand` passed (one existing render smoke test). No native build, phone installation, visual/device check, or live Google integration was performed. This machine's npm rejected forwarded `--runInBand` flags, so README uses the verified direct Jest command.

- `index.js`: app registration using `app.json`.
- `App.tsx`: safe-area provider and home screen.
- `src/screens/HomeScreen.tsx`: disconnected state.
- `src/theme.ts`: shared visual tokens.
- `__tests__/App.test.tsx`: render smoke check, not backup verification.
- `android/`, `ios/`: native apps; key settings in architecture.
- `package.json`, `package-lock.json`: scripts, dependencies, locked npm resolution.

Keep progress here and details in the owning documents. Record future validation evidence next to backup milestones, including device/build/provider context. Documentation cannot guarantee exhaustive coverage or replace checking assumptions against code and real behavior.
