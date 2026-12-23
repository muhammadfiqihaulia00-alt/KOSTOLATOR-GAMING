# KOSTOLATOR GAMING — Android shell

This is the first native Android wrapper for the KOSTOLATOR web UI.

## Build locally

Requirements:
- Android Studio Ladybug or newer
- JDK 17
- Android SDK Platform 35
- Gradle 8.9

Open the `android/` directory in Android Studio, allow Gradle sync, then run the `app` configuration on an Android device (API 26+).

From a machine with Gradle 8.9 installed:
```sh
cd android
gradle :app:assembleDebug
```
The debug APK is written to `app/build/outputs/apk/debug/app-debug.apk`.

## Automated APK build

GitHub Actions workflow `.github/workflows/android.yml` builds a debug APK when Android project files change, and on manual workflow dispatch. Download the artifact named `kostolator-gaming-debug-apk` from the workflow run.

## Current implementation

- Local WebView UI bundled in `app/src/main/assets/index.html`
- Android document picker for adding EXE/MSI/ISO/archive entries to the UI library
- HTML5 Gamepad API and touch controls
- Android KeyEvent mapping for D-pad, face buttons, shoulders, Start and Select
- JavaScript bridge for controller events and state snapshots
- Orion package detection and an explicit handoff button that opens the separately installed Orion app

## Important runtime boundary

The Orion handoff currently opens Orion's own application. It does **not** send a selected game file to Orion, embed Orion's runtime inside KOSTOLATOR, or inject controller state into Orion's game process. The library import currently records file metadata in the WebView UI; it does not create a Wine prefix or execute the file.

Orion upstream is a separate Android application (package `com.orion.emu`) on its `beta-1` branch. Its published README identifies Android 9+ and `arm64-v8a`, with DXML described as experimental for Mali. It is GPL-3.0 and carries third-party notices. A true in-process merge requires porting its Android/NDK build, external native dependencies, rootfs/runtime packaging, license notices, and testing on target Mali hardware. This repository does not copy Orion binaries or claim that integration is complete.

## Not implemented yet

- In-process Orion/Wine/Box64/FEX runtime integration
- File handoff into Orion's import/install pipeline
- Controller injection into the emulator's native input subsystem
- Mali driver selection or GPU performance controls
- EXE/MSI/ISO execution from KOSTOLATOR itself
- Signed release APK

Before redistributing any third-party runtime or binary, review its exact license and notices, comply with GPL-3.0 and all bundled component terms, and verify redistribution rights.
