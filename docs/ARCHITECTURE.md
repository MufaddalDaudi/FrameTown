# Architecture

## Existing implementation

Bare React Native CLI, not Expo. Repository baseline (not a claim about latest versions): React Native `0.88.1`, React `19.3.0`, TypeScript `^6.0.3`. Android enables Hermes and New Architecture. Safe areas use `react-native-safe-area-context`. Jest, ESLint, and Prettier retain their React Native configuration.

Startup: `index.js` -> `App.tsx` -> `src/screens/HomeScreen.tsx`. Root owns global providers. Home owns layout and system theme selection; shared tokens live in `src/theme.ts`. No startup network/media side effects. No navigation, database, shared state library, OAuth/media library, backend, or worker exists.

## Native map

| Path                                       | Responsibility / baseline                                                                   |
| ------------------------------------------ | ------------------------------------------------------------------------------------------- |
| `app.json`                                 | JS registration/display name `FrameTown`                                                    |
| `android/app/build.gradle`                 | Package/namespace `com.frametown`; versionCode 1, versionName 1.0; signing/build types      |
| `android/build.gradle`                     | minSdk 24, targetSdk 36, compileSdk 37, build tools 37.0.0, NDK 27.1.12297006, Kotlin 2.2.0 |
| `android/gradle.properties`                | Hermes, architecture, edge-to-edge, build options                                           |
| `android/settings.gradle`                  | Project name and autolinking                                                                |
| `android/app/src/main/AndroidManifest.xml` | App/activity declarations; INTERNET is the only current permission                          |
| `android/app/src/main/java/com/frametown/` | Kotlin entry points                                                                         |
| `ios/`                                     | Xcode project, Swift entry points, plist, privacy manifest, assets, Podfile                 |

npm version and Android versionName are independent starter values. Release signing currently reuses the debug key; private signing is required before distribution. Wrappers, resources, and development keystore are build inputs, not demo clutter.

## Proposed organization (create only when needed)

```text
src/
  screens/             screen composition and rendered states
  components/          controls reused by real screens
  features/
    backup/            types, orchestration, transitions, UI hooks
    account/           Google session lifecycle and account-facing state
  services/            concrete external boundaries used by features
  theme.ts             shared visual tokens
android/.../frametown/  native media access, worker, persistence when needed
```

Only `screens/` and `theme.ts` exist today. Keep feature helpers/types nearby. Avoid speculative `utils`/`common` folders, barrel hierarchies, and generic frameworks. Services represent actual boundaries such as a Google upload or native queue bridge, not one-line wrappers.

## Proposed backup ownership (not implemented)

React Native owns setup, selection, settings, and observing durable status. Native Android owns media access and scheduled execution that must survive loss of the React runtime. WorkManager is the candidate for deferrable work, subject to current platform restrictions and a target-phone proof.

Choose one authoritative durable queue accessible by worker and UI bridge, not separate JS/Kotlin queues. Select storage after a worker/persistence proof. Account identity, local media identity/version, state, attempt metadata, and remote committed identity must survive process death. Credentials stay in secure storage outside queue rows.

Intended flow: consent -> selected-media scan -> durable enqueue -> native scheduled work -> provider commit -> durable outcome -> UI observation. UI is not responsible for keeping transfers alive. Progress may be throttled; durable transitions are authoritative.

Start with one destination and job type. Share proven patterns with future jobs after requirements exist. No backend is selected; if OAuth/session constraints require one, document the evidence and tradeoff before adding it.

## Decisions

Chosen: npm, TypeScript, Android first, existing native projects, system light/dark appearance, safe areas, retaining originals, incremental implementation.

Open: target phone, personal-only vs distributed use, media/folder scope, network/charging defaults, provider suitability, OAuth refresh behavior, and storage/worker libraries. See the backup plan. Proposed ownership is not evidence of installed dependencies or completed features.
