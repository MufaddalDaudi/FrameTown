# FrameTown — Vision & Product Context

_Last captured: 2026-11-29. Status: concept established; implementation not yet started._

## One-sentence mission

Create a **privacy-conscious, phone-first photo experience** that automatically protects memories without the owner having to manage multiple small storage accounts manually.

## Why FrameTown exists

The owner has a Samsung Android phone, a good Windows development laptop, and roughly 10–20 Google accounts with unused free storage. The main Google account is full largely due to photos. The owner wants to free both **phone space** and the **main account's storage** while preserving access to memories for the next 20+ years without monthly chores or subscriptions.

They currently enjoy the frictionless feeling of Google Photos: take a photo, let it sync, and later search for it. The aim is to preserve that ease — not replace it with manual folders and accounts.

### Product metaphor

**FrameTown** = one town for your memories. Each storage account is like a home holding a chapter of photos. The user ideally sees one story, not the individual houses. Working tagline: **“Every memory deserves a home.”** Name chosen as `FrameTown` for the project; commercial branding is not a priority.

## Non-negotiable constraints

- ₹0 budget: no paid subscriptions, paid API usage, paid hosting or hardware purchase assumed. The project must fail clearly rather than incur unexpected charges.
- Android-first; Samsung device. Windows laptop is only a development tool, **not an always-on production server**.
- Bare React Native CLI with TypeScript; NO Expo.
- Personal use only for now. A commercial photo product was discussed, but is deliberately parked.
- Privacy, security and recovery before convenience. No irreversible deletion based only on a network request appearing to succeed.
- Incremental workflow: pilot -> test -> discuss -> approve next milestone.

## Approved first milestone (M0)

A deliberately tiny **Google Photos direct-upload proof of concept**:

1. Register an Android app for the existing Google Cloud project.
2. Connect ONE secondary Google account through OAuth.
3. User explicitly chooses ONE disposable image from the Samsung.
4. Upload that image via the Google Photos Library API.
5. Open official Google Photos, switch to the secondary account, and visibly confirm the image appears.

No background automation, multi-account routing, photo indexing, permanent storage mapping or data deletion in M0.

## Desired future user experience (NOT IMPLEMENTED)

1. Take a photo using Samsung Camera normally.
2. FrameTown, on the phone, detects new local media and waits for sensible conditions (e.g., Wi-Fi, charging or battery threshold).
3. FrameTown reads and preserves capture metadata, indexes the original locally (potentially on-device AI), and uploads to the chosen provider/account.
4. It confirms and records a durable cloud reference; any local cleanup is separate, deliberate, and recovery-safe.
5. When the current authorized account nears capacity, the user hopes new photos will go to the **next account**, yielding chronological ranges (e.g., 2023–2024 in one account; later dates in the next), **rather than round-robin distribution**.
6. User can browse/search decades of photos from the Samsung, ideally without a PC running.
7. The app restores its metadata/index after phone replacement, including mapping from photos to account and remote ID.

This is a *vision*, not a promise. In particular, using Google Photos APIs as a backend for a competing gallery is restricted by Google policy. The platform/backend for a future custom gallery may need to change, with further user approval.

## Important distinctions

- **Google Photos vs Google Drive:** user currently prioritizes Google Photos so images appear in Google's existing gallery and search. Uploading files to Drive is NOT equivalent.
- **New photos vs old photos:** M0 is for one new local test photo. Migrating existing photos out of the full main account is a separate, later task (possibly Google Takeout); do not initiate migration or deletion now.
- **Google Cloud project owner vs photo destination:** project credentials belong to a Cloud project, while each destination Google account must separately authorize via OAuth. They can be different accounts.
- **20 accounts != unlimited storage:** free capacity, account inactivity rules, API access and platform policies can change. Never promise a 20-year guarantee.

## Measures of success for M0

- The signed debug Android app can obtain consent for the intended destination Google account.
- Exactly one deliberately selected image is created successfully as a media item in that account's Google Photos library.
- The user confirms visibility in official Google Photos.
- Zero charges incurred; no Google Cloud paid service enabled by the app.
- No main-account images changed; no local images removed; no secrets leaked.

## Out of scope today

Automatic cron/scheduled backup, custom Round Sync replacement, multi-account routing, capacity management, custom gallery/AI search, face recognition, local SQLite index, zero-touch device cleanup, app store publication, branding, monetization and long-term infrastructure.
