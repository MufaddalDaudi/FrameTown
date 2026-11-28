# FrameTown Development Session Log

Use this as a short, append-only log of verified implementation work. Do not record hypothetical accomplishments as completed.

## 2026-11-29 — Project context initialized

- Agreed to use the name `FrameTown`.
- Selected bare React Native CLI + TypeScript; no Expo.
- Chose the first pilot as one Samsung photo uploaded into a spare account's **Google Photos** via API.
- Decided to document the project for Codex before creating the app.
- Confirmed, based on prior screenshots, that a Google Cloud project exists, the Google Photos Library API appears enabled, and user is at Android OAuth credential setup stage.
- **No React Native build, OAuth upload or production synchronization confirmed yet.**
- Next: create/inspect RN project, obtain actual package name and debug SHA-1, finish Android OAuth client setup.

## 2026-11-29 — Android OAuth client created

- Google Cloud displayed the client ID and Testing status. The downloaded installed-client JSON matches the supplied ID. The local package and debug certificate fingerprint are recorded in `CURRENT_STATE.md`.
- FrameTown still needs runtime authorization on Samsung. The spare test account and upload scope settings remain unverified.

### Template for future entries

```text
## YYYY-MM-DD — short task title
Approved scope:
Files changed:
Tests/evidence:
Result:
Known limitation:
Next tiny action:
```
