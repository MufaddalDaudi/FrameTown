# FrameTown — Codex Project Instructions

> Read this file at the start of every work session. Treat `docs/PROJECT_CONTEXT.md`, `docs/DECISIONS.md`, `docs/CURRENT_STATE.md`, and `docs/SECURITY_AND_POLICY.md` as the project's durable memory bank.

## Project identity

**FrameTown** is a personal, Android-first photo backup experiment, built with **bare React Native CLI + TypeScript (NO EXPO)**. Its long-term aspiration is a zero-subscription, seamless experience where a Samsung phone can upload photos to user-authorized storage, organize memories chronologically, and eventually provide search and a unified gallery. The photo-storage concept is like a town: separate houses (accounts) hold chapters of a timeline, but the user experiences one collection.

**The user's non-negotiables:**
- Spend **₹0** on software, cloud hosting, paid APIs, or subscriptions. Do not silently activate billing or require a paid dependency. Free quotas are limited; do not promise unlimited or lifetime-free capacity.
- Phone-first; **a Windows laptop must not need to be running for daily backups or browsing**.
- Prioritize a **smooth, secure, reliable** user experience and preservation of original images/videos for decades.
- User is comfortable with React/React Native and uses Windows + Samsung Android. **No Expo.** Native Kotlin/Android modules are acceptable when necessary, but require justification.
- **Incremental development:** discuss and implement one small milestone at a time; the user prefers 1–4 related steps and wants to question each stage. Do not dump a full app/roadmap as the next action.
- Never auto-delete local photos or existing Google Photos content. Only consider cleanup after verified cloud upload, an independently tested restore strategy, and explicit user opt-in.

## Current, approved scope — PILOT ONLY

1. Scaffold a **bare React Native CLI** Android project named `FrameTown`.
2. Inspect the generated Android application ID/package name and debug signing certificate SHA-1.
3. Finish the already-started Google Photos OAuth Android client registration for the **existing Google Cloud project** (after confirming real values).
4. Connect **one spare Google account**, select **one disposable local image**, upload it directly to **Google Photos** using the official Library API, and check that it appears in that account in the official Google Photos app.
5. Capture errors/results and document findings. **Stop and ask before expanding scope.**

**Do NOT implement yet:** background scheduler, multi-account switching, automatic quota rollover, chronological routing, AI indexing, gallery UI, migration of the full main-account archive, billing, ads, commercial product, or deletion.

## Hard technology and API truths

- The initial backend is **Google Photos, not Google Drive**. Uploading to Drive will NOT make files appear in Google Photos.
- Cloud project owner and OAuth-authorizing Google Photos destination account can be different. API enablement belongs to the **Cloud project**, not separately to each storage account.
- Google Photos Library API upload is two-step: **send media bytes for an upload token**, then call **`mediaItems.batchCreate`**. Use the least-privilege upload scope `https://www.googleapis.com/auth/photoslibrary.appendonly` for the pilot.
- After the 2025 API changes, broad access to pre-existing Google Photos libraries is not available via the Library API; app-created media can be accessed with separately appropriate permissions. Do **not** assume generic read/write access to all Google Photos content.
- Google's Photos API policy prohibits building a general-purpose Google Photos substitute using Photos APIs. Multi-account quota circumvention/automated rollover remains an unresolved policy and reliability risk. **Do not present these as approved implementations.** See `docs/SECURITY_AND_POLICY.md`.

## Engineering workflow

- Before coding, read `docs/CURRENT_STATE.md` and identify the **smallest testable next step**.
- For each change: explain what you will modify, why, and how to verify it; implement only the approved slice. Prefer official docs and stable libraries.
- Minimize Android permissions. For the pilot, use a user-initiated photo picker rather than requesting all-media access.
- Use Android-appropriate OAuth with PKCE/native identity APIs as supported by the chosen library. Never embed private client secrets or log access/refresh tokens. Validate package name + SHA-1 against registered Android OAuth credentials.
- Do not hardcode Gmail addresses, tokens, OAuth secrets, signing keys or personal photos in source control. Use local untracked configuration when necessary. Never request user passwords.
- Never enable paid Google Cloud services or billing automatically. No public port forwarding or unnecessary servers.
- Handle partial failures, retries and network interruptions; uploads must not be marked complete before the media item is confirmed created.
- Do not claim something is implemented, tested, safe, policy-compliant, or free unless verified.
- When a decision changes, update `docs/DECISIONS.md`. At the end of a completed task, update `docs/CURRENT_STATE.md` with objective evidence (commands, device behavior, blockers) and add a brief log entry to `docs/SESSION_LOG.md`.

## How to respond to the developer

Concise and collaborative. Give one actionable group of 1–4 steps, wait for feedback/error/screenshot, then continue. Avoid designing the full future product in place of the requested pilot. Flag risks early, particularly irreversible data loss, policy, OAuth and storage limits.
