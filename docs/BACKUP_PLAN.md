# Photo backup plan

Design/checklist only: no backup feature exists. Provider documentation reviewed **2026-11-29**; recheck before implementation because policies and capabilities change.

## Goal and boundaries

Unattended copying of selected phone photos to the user's Google Photos account, with responsive UI and recoverable jobs. Other jobs are future scope. Initially retain originals: upload does not authorize deletion. No two-way sync or deletion propagation.

Phone details and Google configuration have not been provided. No real consent, upload, storage availability, background behavior, or production eligibility has been validated. Establish feasibility before building an extensive engine.

## Verified provider constraints

1. Since March 31, 2025, Library API access centers on app-created content. Broad `photoslibrary`, `photoslibrary.readonly`, and sharing scopes were removed. Do not plan whole-library reconciliation/deduplication around them. [API changes](https://developers.google.com/photos/support/updates).
2. `photoslibrary.appendonly` supports appending; reading app-created results requires a separate scope. Request the minimum needed. Google sign-in alone is not Photos authorization. [Scopes](https://developers.google.com/photos/overview/authorization).
3. Byte upload and media-item creation are separate steps; successful byte transfer is not a saved photo. Resumable uploads are supported. API album use is limited to app-created albums. Verify current file limits, token lifetime, retry rules, and response semantics during the live proof. [Upload guide](https://developers.google.com/photos/library/guides/upload-media).
4. API uploads consume account storage at original quality. Storage is shared with Gmail/Drive; an allowance is not remaining free space. Do not calculate a storage meter from API request quotas. [API storage rules](https://developers.google.com/photos/overview/api-limits-quotas), [Account storage](https://support.google.com/accounts/answer/9312312).
5. Google requires an appropriate use case and prohibits making a Photos substitute. Review the concrete background-backup product against that policy; upload capability is not proof of eligibility. Personal use does not establish exemption from every OAuth or policy constraint. [Developer policy](https://developers.google.com/photos/support/api-policy).

The Picker API provides user-selected access to cloud content, not phone scans or unattended whole-library access. Keep local Android media access distinct from remote Photos access. [API changes](https://developers.google.com/photos/support/updates).

If this integration is unsuitable, present evidence before changing destination. Drive would be a separate product choice; it does not automatically put files in the Photos library. Never silently substitute a provider.

## Android constraints

WorkManager is the candidate for persistent deferrable work across process restarts/reboots, not an exact timer. OS limits and changing constraints can stop workers. Design checkpoints and cooperative cancellation; verify force-stop, long transfers, target-SDK limits, and battery/OEM restrictions on the phone. JS timers and React effects cannot be the reliability foundation. [Task scheduling](https://developer.android.com/develop/background-work/background-tasks/persistent), [stopping work](https://developer.android.com/develop/background-work/background-tasks/persistent/how-to/manage-work).

## Milestones and exit evidence

All stages are **pending**. Record evidence as completed: date, build/device/account configuration without secrets, check, observed result, remaining limit.

### 1. Provider and device proof

- Confirm phone/Android version, personal-only vs distribution, initial folders/photos/videos, library size, and existing official Photos backup.
- Review concrete use-case suitability. Configure Google project, Android OAuth identity/signing fingerprint, consent audience/test users, scopes, and session lifecycle. Document configuration without secrets.
- With disposable media, prove consent, foreground byte upload, media-item creation, authorized app-created readback, and visibility in the user's Google Photos. Record granted scopes and actual refresh behavior.
- Exercise cancelled consent, missing scope, revoked session, and wrong account. A foreground proof does not validate background sync.
- Exit: documented provider decision and live evidence, or an explicit blocker. Do not build broad backup on mock success.

### 2. Controlled phone media access

- Choose MediaStore/permission strategy for supported Android versions; handle denied, permanently denied, limited, and revoked access without loops.
- Establish understandable selection, photo/video scope, and exclusions before scanning widely.
- Page scans and size thumbnails. Content URIs are capabilities, not permanent file paths; recheck execution-time access.
- Exit: test selection/read works on the phone without blocking scrolling; missing, changed, unreadable, and empty files produce recoverable states.

### 3. Durable foreground transfers

- Choose one queue store and secure token storage. Bind jobs to account plus media identity/version; enforce atomic duplicate enqueue protection. Filename alone is not identity.
- Persist states for waiting, transferring, committing, complete, retryable failure, and required user action as needed. Define restart recovery at each boundary; retain committed remote IDs.
- Stream/resume natively with bounded concurrency and capped exponential backoff/jitter; honor provider delays. Separate auth, quota/storage, unsupported/missing source, and transient errors.
- Handle per-item batch outcomes; HTTP success does not make all items successful.
- Handle uncertain commits: the server may save an item before its response is lost. Reconcile app-created results if possible; otherwise expose an uncertain outcome. Never blindly create another item or promise exactly-once behavior. Whole-library dedupe against other apps' uploads is unavailable.
- Exit: interrupt transfer/commit/persistence and verify recovery without false completion or lost jobs.

### 4. Native scheduled execution

- Prove the worker reads the same queue without React. Prevent concurrent workers claiming the same job.
- Respect selected network/charging settings, pause/resume, disconnect, cancellation, and execution limits.
- Test screen-off, dismissal, process kill, reboot, force-stop/reopen, Doze, battery saver, and OEM restrictions separately. No battery-exemption request by default.
- Exit: measured recovery and bounded work on the phone with honest waiting/retry status. Exact timing is not an acceptance criterion.

### 5. UX, performance, and release

- Show account, selection, known progress, last successful backup, and recovery action. Unknown totals remain unknown. No fake capacity/success.
- Check narrow layouts, large fonts, dark/light, screen reader, interrupted dialogs, large libraries, and scrolling during uploads.
- Measure scan/queue/thumbnail memory, battery, transfer/retry behavior, and UI responsiveness on the phone. Establish concrete budgets from that baseline rather than inventing numbers now.
- Configure private signing and test a release installation; debug behavior is insufficient.
- Exit: documented device/provider evidence and limitations before claiming reliability. Define other jobs separately.

## Edge-case acceptance matrix

Required future checks, **not completed tests or exhaustive coverage**. Use disposable fixtures and verify fresh local/provider state.

| Scenario                                                  | Required behavior/evidence                                                                         |
| --------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Consent cancelled, scope denied, expired/revoked auth     | No unauthorized upload; bounded refresh; clear reconnect; no token leakage                         |
| Account switch/disconnect mid-transfer                    | Stop old session; preserve ownership; no cross-account resume; acknowledge already committed items |
| Offline, captive portal, Wi-Fi change, metered data       | Preserve jobs, obey settings, bounded retry, accurate waiting reason                               |
| 429/5xx, request quota, storage full                      | Classify provider response, honor delay, block for user action when needed                         |
| Timeout after commit, partial batch                       | Reconcile or retain uncertainty; preserve per-item outcomes; no exactly-once claim                 |
| Limited/revoked media access, moved/deleted/edited source | Revalidate access/identity; retain originals; explain unavailable items                            |
| Duplicate scans/enqueues, concurrent workers              | Atomic account-scoped uniqueness/claim; skip known app uploads; disclose external dedupe limit     |
| Crash/process death/reboot/update                         | Recover durable state without React memory; test database migration                                |
| Force-stop, Doze, battery saver, OEM limits               | Honest delays; recover on permitted execution/reopen; no continuous guarantee                      |
| Pause/cancel during commit                                | Stop further work; record completed remote result truthfully; cancellation cannot undo commit      |
| Unsupported/huge/empty/corrupt media                      | Verified limits, actionable item error, bounded RAM/retries                                        |
| Low local storage/persistence failure                     | No false completion; safe recovery; preserve source and remote ambiguity                           |
| Large library/font, rotation, screen reader               | Paged work, virtualized lists, responsive controls, readable/announced states                      |
| Reinstall/clear data/existing official backup             | Document lost history and reconstruction limits; no silent mass re-upload or false dedupe          |

## Inputs needed before implementation

- Target phone/version; personal-only or distributed usage.
- Photos only or video too; folders, older-media scope, library size.
- Wi-Fi/charging defaults and user controls.
- Whether deletion is ever desired; excluded until separately designed.
- Google project/OAuth setup and concrete added value beyond official Photos backup.

Select libraries only after the provider proof establishes constraints. Verify compatibility with the installed React Native version/New Architecture before adding native dependencies. Keep unknowns explicit instead of inventing requirements.
