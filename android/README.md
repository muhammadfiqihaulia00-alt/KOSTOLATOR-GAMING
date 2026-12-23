# KOSTOLATOR GAMING — Android shell

This is the first native Android wrapper for the KOSTOLATOR web UI.

## Build

- Android Studio Ladybug or newer
- JDK 17
- Android SDK Platform 35
- Gradle 8.9+ (Android Gradle Plugin 8.7.3)

Open the `android/` directory in Android Studio, allow Gradle sync, then run the `app` configuration on an Android device (API 26+).

## Current scope

- Local WebView UI bundled in `app/src/main/assets/index.html`
- JavaScript bridge contract for controller events and state
- Android KeyEvent mapping for D-pad, A/B/X/Y, L1/R1, Start and Select
- HTML5 Gamepad API and touch controller in the UI

## Not implemented yet

- Wine/Box64/FEX runtime, Orion/Winlator engine integration
- Mali driver selection or GPU performance controls
- Injection of controller events into an emulator process
- EXE/MSI/ISO execution, filesystem/container management, APK release signing

The JavaScript bridge deliberately validates/accepts only the controller contract; it does not run shell commands or claim to launch games. Before integrating a third-party runtime, review its license and preserve required notices/source offers (Orion is GPL-3.0).
