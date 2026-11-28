# Security, Reliability & Platform Constraints

_Reference date: 2026-11-29. Platform docs and policies can change; recheck before implementing sensitive features._

## Absolute safety rules

1. Do not delete any Samsung/Google Photos originals during M0, and do not enable automated cleanup during the proof of concept.
2. Never log, check in, screenshot, or share OAuth access tokens, refresh tokens, private credentials, signing keys, API secrets or real personal photo bytes. Google account identifiers should stay in private local configuration, not repository documentation.
3. Request only the scopes needed **now**. Pilot scope: `https://www.googleapis.com/auth/photoslibrary.appendonly`. Do not request unrestricted library access to future-proof an unbuilt gallery.
4. Use the OS Google OAuth/user-consent workflow suited to Android. Do not collect Gmail passwords. No hardcoded Android client secret.
5. Keep remote upload bookkeeping deterministic; use explicit status transitions (`selected` -> `bytes_uploaded` -> `media_item_created` -> `user_verified` for M0). Never equate an upload token with a completed Google Photos media item.
6. Do not enable Google Cloud billing, paid APIs, trial activation or a paid tier on the user's behalf. If a requested feature cannot work under a no-payment requirement, flag and stop.
7. Future automatic cleanup must require at least one verified restorable copy, user authorization, and preferably independent backup; cloud sync is not itself disaster recovery.
8. Don't promise permanent storage or 100% unattended operation across changing Google policies and Android battery restrictions.

## Verified Google Photos API behavior

- Media upload is two-step: upload bytes for a token, then `mediaItems.batchCreate`. Use status/error checks and retry with backoff for transient errors.
- The Library API's current documentation limits access/listing to media that the *app itself created*. You cannot enumerate all pre-existing Google Photos memories from a connected account using the normal Library API after the 2025 changes.
- Google Photos APIs require consented OAuth, not service accounts.
- In the official Google Photos UI, app-uploaded photos should be verified manually for the pilot; actual metadata/date behavior should be tested, not assumed.
- Google Photos and Google Drive are separate interfaces; Drive uploads do not automatically become Google Photos library items.

## Policy gate — do NOT skip

Google's Photos API User Data and Developer Policy says not to create a competing general-purpose Google Photos/gallery application using Photos APIs and not to use the API to train competing products. This directly affects the long-term 'custom indexed gallery on top of Google Photos' idea.

The user hopes to use many free accounts sequentially to expand aggregate capacity. That may raise policy/limits/circumvention issues and has NOT been validated or authorized. Do not treat this as a guaranteed supported feature merely because OAuth and uploads work for one account. Prior to implementation, recheck Google's current terms and revise the architecture or obtain authorization where needed.

The Drive API also separately restricts storage sharding/circumvention of Drive storage limits. Do not silently switch to Drive assuming it removes policy concerns.

## Authoritative reference links

- Google Photos media uploads: https://developers.google.com/photos/library/guides/upload-media
- Google Photos Library API guide: https://developers.google.com/photos/library/guides/get-started-library
- Photos OAuth scopes: https://developers.google.com/photos/overview/authorization
- Photos API policy: https://developers.google.com/photos/support/api-policy
- Photos API release notes: https://developers.google.com/photos/support/release-notes
- Google Drive API terms (if ever considering Drive): https://developers.google.com/workspace/drive/api/terms
- OpenAI Codex project instructions: https://learn.chatgpt.com/docs/agent-configuration/agents-md
