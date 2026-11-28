# FrameTown

An Android-first React Native app planned for personal phone-photo backup and, later, other background jobs. The intended destination is the user's Google Photos account. Provider suitability and real-device behavior must be established before promising automatic backup.

**Current state:** a starter app with a disconnected home screen. No Google sign-in, media access, uploads, database, background worker, or deletion exists. Android is the first target; the iOS starter is retained but is not validated.

## Start here

- [Project index](docs/INDEX.md): reading order, current status, and file map.
- [Agent and contributor rules](AGENTS.md): development and consistency rules.
- [Architecture](docs/ARCHITECTURE.md): actual structure and intended boundaries.
- [Backup plan](docs/BACKUP_PLAN.md): provider constraints, milestones, unresolved choices, and edge cases.

## Local development

Use npm and the committed lockfile. Node >=22.11.0 is required. Android builds also need the React Native-compatible JDK, Android SDK/NDK versions declared in `android/build.gradle`, and a device/emulator. See the [React Native environment guide](https://reactnative.dev/docs/set-up-your-environment). Do not change SDK versions merely to match a local machine.

```powershell
npm ci
npm start
```

In a second terminal from the repository root:

```powershell
npm run android
```

Checks:

```powershell
npm run lint
npm run typecheck
node node_modules/jest/bin/jest.js --runInBand
```

Build an Android debug APK from `android` with `./gradlew.bat assembleDebug`. This is separate from JavaScript checks and requires the native toolchain. Google integration will additionally require the user's Cloud/OAuth configuration; none is configured yet. Never send passwords, tokens, or signing keys in chat or commit them.

iOS requires macOS/Xcode and CocoaPods: run `bundle install` at the root, then `bundle exec pod install` from `ios`, then `npm run ios` at the root. iOS background scheduling needs separate design and validation.

## Safety and cleanup scope

Backup initially means **copy to cloud while retaining phone originals**. Automatic deletion and bidirectional sync are outside the initial scope. Google Account storage is shared with Gmail and Drive; 15 GB is not guaranteed available space. Read the source-backed provider notes in the backup plan before implementing an integration.

The template demo screen/dependency has been removed. Native projects, wrappers, icons, development keystore, lockfile, and tooling remain because they support building/testing the app. Android release signing still uses the starter debug configuration and needs private signing before distribution.
