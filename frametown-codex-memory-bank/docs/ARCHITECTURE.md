# Architecture — Pilot now, possibilities later

> This document deliberately distinguishes **APPROVED / IMPLEMENT NOW**, **PLANNED IDEA**, and **UNRESOLVED FEASIBILITY**.

## M0 — Approved, minimal pipeline

```text
Samsung Camera / local photo
            |
            v
FrameTown (bare React Native Android app)
            |  user selects a disposable image
            |  OAuth consent for one spare account
            v
Google Photos Library API
  1) upload image bytes -> uploadToken
  2) mediaItems.batchCreate(uploadToken) -> mediaItem result
            |
            v
Google Photos library of the authorized spare account
            |
            v
User verifies the test image in official Google Photos
```

- Do not route via the main Google account.
- Do not use Google Drive for M0.
- Do not ask for broad photo-library permissions for selecting a single picture; prefer Android's system picker.
- Treat success as `batchCreate` indicating a successful media item, then verify visibly with the user; the raw upload token alone is NOT success.
- Check the response for per-item errors, not just HTTP 200.
- If authentication or upload fails, show actionable error text without exposing tokens or sensitive payloads.

## M0 code structure (proposal, only after scaffold approval)

```text
src/
  screens/          # temporary sign-in and one-photo upload UI
  auth/             # native Google OAuth interface
  photos/           # Google Photos upload service + typed responses
  shared/           # minimal error handling / types
android/            # generated bare RN Android project
```

Keep networking and UI separate so the upload implementation can evolve without rebuilding navigation. Avoid premature libraries or a large Redux/state architecture.

## Future M1+ (not approved yet)

A potential single mobile app could eventually contain:

- **Capture discovery:** Android MediaStore or another permission-appropriate source for newly created local images/videos.
- **Scheduler:** native Android WorkManager, with network/power constraints and retries.
- **Uploader:** provider-specific auth, efficient/resumable uploads, validation and idempotent retries.
- **Metadata:** local Room/SQLite (or suitable RN SQLite bridge), EXIF capture dates, optional checksum, remote account alias, media ID, upload/restore state.
- **Gallery:** local timeline and cached thumbnails, optional on-device index/search, and verified lazy retrieval where the chosen provider permits it.
- **Recovery:** portable and encrypted index snapshots, tested restore on a fresh device.

Potential conceptual data fields (NOT a committed schema): `localAssetId`, `capturedAt`, `contentHash`, `storageProvider`, `accountAlias`, `remoteMediaItemId`, `uploadStatus`, `verifiedAt`, `thumbnailRef`. Never store passwords or raw tokens in this photo table.

## Sequential, chronological account placement (idea only)

User specifically prefers **account 1 until near capacity, then account 2, etc.**, with an audit trail of date ranges, instead of distributing individual photos evenly among all accounts. If an eventual permitted implementation is possible:

- Persist an append-only placement ledger mapping photo IDs to one remote account and media ID.
- Record actual EXIF capture time separately from *upload time* and *account rollover time*; imported historical photos can be out of chronological upload order.
- Use each account's safety margin and file size estimates; do not upload until quota is exhausted.
- Keep rollover rules explicit and auditable. Never silently mix or delete accounts.
- Define behavior for oversized videos, failed uploads, retries and duplicate media before attempting automation.

**Policy warning:** We have NOT established that using the Google Photos API to roll across many free accounts as one storage pool is authorized. Check current Google rules and seek appropriate authorization before implementing or scaling this feature.

## Gallery feasibility fork — IMPORTANT

The official Google Photos Library API is not an unrestricted filesystem or general library API. After March 2025, it largely exposes media created by the requesting app. Its developer policy says not to use Photos APIs to build a competing general-purpose gallery. Therefore:

- **Near term:** Use the **official Google Photos app** for viewing and Google-provided searching of the destination account. A single consolidated search over all accounts is NOT delivered by M0.
- **Later:** Investigate whether a genuinely separate personal index can work under current API terms and actual retrieval capabilities. Do not make a policy-restricted gallery dependent on unrestricted Google Photos access.
- **Alternative only after approval:** Other user-controlled storage, such as interoperable cloud/file backends, might make a custom gallery technically easier, but must be evaluated against each provider's terms and the user's preference for Google Photos.

## No always-on server

Daily sync and browsing should not depend on the Windows laptop, Immich, a paid VPS, or a self-hosted always-on server. Immich was discussed and deferred because it requires a server for gallery/indexing. Round Sync was considered for backup, but the current intent is a **single app** if a custom implementation proves feasible.
