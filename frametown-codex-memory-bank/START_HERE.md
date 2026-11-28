# FrameTown Codex Memory Bank

This is project context/documentation, **not an app implementation**.

## Install into your repository

1. Initialize/open the bare React Native project `FrameTown` (if already initialized, keep the project as-is).
2. Copy `AGENTS.md` to the **root** of your `FrameTown` repository.
3. Copy the `docs/` folder beside it. Do not overwrite generated React Native app files.
4. In VS Code, open the repository and start a **new Codex session** so it can read `AGENTS.md`.
5. Say: **"Read AGENTS.md and the docs memory bank. Summarize the project, current milestone and blocking questions. Do not change code yet."**

Codex recognizes repository-root `AGENTS.md` as project instructions. The longer docs are linked from that file.

## Contents

- `AGENTS.md`: standing instructions for Codex, approved scope, technical and safety rules.
- `docs/PROJECT_CONTEXT.md`: why FrameTown exists, user goals, success criteria and long-term aspirations.
- `docs/ARCHITECTURE.md`: exact pilot flow versus speculative future architecture.
- `docs/DECISIONS.md`: decisions made, deferred work, historical alternatives.
- `docs/CURRENT_STATE.md`: resume point, what's confirmed vs missing and the next small milestone.
- `docs/SECURITY_AND_POLICY.md`: credentials, irreversible deletion precautions, Google Photos API limitations and documentation links.
- `docs/SESSION_LOG.md`: append-only implementation history; future Codex sessions should update it.

## Important

Don't put real Gmail addresses or OAuth secrets into these docs if the repository might ever be public. The destination Google account is selected through OAuth at runtime.

**Current next action:** Create/inspect bare React Native `FrameTown` and obtain real package ID + SHA-1 before finishing Google Cloud's Android OAuth client setup. Do not implement gallery, background backup or 20-account pooling yet.
