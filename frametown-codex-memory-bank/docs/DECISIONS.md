# Decision Ledger

Use **DECIDED**, **PROPOSED**, **DEFERRED**, or **BLOCKED** explicitly. Update this ledger whenever the user changes direction.

| ID | Status | Decision / rationale |
|---|---|---|
| D-001 | DECIDED | Project name: **FrameTown**. Working tagline: “Every memory deserves a home.” |
| D-002 | DECIDED | **Bare React Native CLI + TypeScript**, Android-first; **NO Expo**. Native Kotlin is allowed for Android-only capabilities when justified. |
| D-003 | DECIDED | Personal project first; monetization/commercial development is **deferred**. |
| D-004 | DECIDED | Strict software/services budget of **₹0**; never activate paid services or incur charges without explicit review, and prefer no-billing setup. |
| D-005 | DECIDED | No daily always-on Windows laptop/server. Samsung phone must eventually own the upload pipeline. |
| D-006 | DECIDED | **Google Photos**, not Google Drive, is the **pilot** destination because user wants to use Google's existing Photos app. |
| D-007 | DECIDED | **M0 = one manually selected disposable image -> one spare Google Photos account**. Confirm end-to-end before adding anything. |
| D-008 | DECIDED | Project owner account and receiving account are separate concepts. Cloud project can remain under the main account; OAuth destination is the spare account. |
| D-009 | PROPOSED | Later use one Android app for backup + indexing + gallery, rather than Round Sync plus unrelated services. Not approved for implementation. |
| D-010 | PROPOSED | Later, if platform allows, fill destination accounts **sequentially by capacity**, producing a roughly chronological history. Not round-robin distribution. |
| D-011 | PROPOSED | Later, build an on-device searchable metadata index and cached thumbnails, with encrypted/versioned recovery copies. |
| D-012 | DEFERRED | Automatic backup using WorkManager with Wi-Fi, charging and battery rules. User wants this, but not during pilot. |
| D-013 | DEFERRED | Main Google Photos account migration, Google Takeout, any deletion or cleanup, and restoration testing. |
| D-014 | DEFERRED | Full-fledged custom gallery and AI search. Google Photos API policies may make Photos an inappropriate backend. |
| D-015 | BLOCKED | Automatic 20-account storage rollover as a Google Photos quota workaround is **not approved/verified** under provider policies; validate before coding. |
| D-016 | DECIDED | Build in small steps. Present 1–4 closely related actions, then wait for developer feedback. |

## Historical options considered, NOT current decisions

- **Immich + laptop server:** rejected as primary daily architecture because server must stay on.
- **Round Sync:** useful open-source backup tool, but user prefers one custom app ultimately; it is not part of M0.
- **MyPhotosAnywhere:** user is uneasy about granting 20 accounts to a third-party app; not selected.
- **Google Drive via Rclone Union:** not the currently chosen storage backend, and uploading to Drive does not populate Google Photos.
- **Alternative app names:** brainstorming concluded with FrameTown. Stop re-litigating naming unless the user requests it.
