# Current State & Next Tiny Step

_Recorded: 2026-11-29. Update after every work session; this is the primary resume point for Codex._

## Where the user is now

- **Project name chosen:** FrameTown.
- **Framework chosen:** React Native Community CLI (bare) + TypeScript, Android-first; no Expo.
- **Device:** Samsung Android phone; development PC is Windows.
- **Google Cloud:** An existing project selected in Console, previously seen as **“My First Project”**. The **Google Photos Library API was enabled** in the prior interactive setup, according to the user's screenshots.
- **OAuth registration:** Google Cloud displayed the Android OAuth client ID and confirmed publishing status is **Testing**. Runtime consent on the Samsung is pending.
- **Previous temporary OAuth app label:** `PhotoPilot` was suggested before the final name `FrameTown`. Actual OAuth brand/name must be checked and may be updated later.
- **Android project:** the bare React Native starter exists locally. A launch on Samsung remains pending.
- **Google Cloud billing:** user has previously used a $300 promotional credit; do not assume whether billing is currently attached or active. Confirm costs before touching paid settings.
- **Destination:** one spare, user-controlled Google account (NOT the full primary account). Exact Gmail addresses intentionally excluded from repository docs for privacy; user enters/selects account interactively during OAuth.
- **Android OAuth client ID:** `365699131323-hvvlbsil1o79nn7oldvt4dia65qb560e.apps.googleusercontent.com`.
- **Local signing identity:** Gradle application ID `com.frametown`. The certificate in `android/app/debug.keystore` has SHA-1 `5E:8F:16:06:2E:A3:CD:2C:4A:0D:54:78:76:BA:A6:F3:8C:AB:F6:25`.
- **Downloaded JSON:** the local download contains a matching installed-client ID. Keep it outside the repo as a reference. Android's foreground [Google Identity authorization flow](https://developer.android.com/identity/authorization) uses the registered package and signing identity with an authorization request for the required scope. The pilot can use that flow without packaging the download.
- **Status of source files/test upload:** no upload code or verified test exists yet.

## Next user-approved milestone

In Google Auth Platform, add the spare destination account under **Audience → Test users** and confirm **Data Access** includes `https://www.googleapis.com/auth/photoslibrary.appendonly`. Then verify native Android authorization and the one-image upload on the Samsung.

## Minimal M0 acceptance test

- [ ] FrameTown builds and launches on Samsung.
- [x] Actual Android application ID/package name recorded.
- [x] Debug SHA-1 obtained and Android OAuth client created in Google Cloud, as shown in the user's screenshot. Device authorization remains pending.
- [ ] One spare account grants `photoslibrary.appendonly` permission.
- [ ] One manually selected **disposable** photo is uploaded using bytes -> token -> `batchCreate`.
- [ ] User confirms that photo appears in **official Google Photos**, signed into the spare account.
- [ ] No photo deletion, no main-account migration, no duplicate bulk sync, and no charge.

## Pending console checks

- Confirm the spare destination account is listed as a test user and the project requests the upload scope.

## Next-session template

**Date:**
**User-approved task:**
**Files changed:**
**Build/test performed:**
**Result / evidence:**
**Unresolved blocker:**
**Smallest next step:**
