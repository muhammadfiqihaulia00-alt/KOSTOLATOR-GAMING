# KOSTOLATOR GAMING — Android build

The Android build uses the pinned Winlator Mali Android application as the in-process Windows runtime foundation. The KOSTOLATOR dashboard is compiled as the launcher Activity in the **same application package**; its Windows Runtime screen opens the native Wine container manager Activity internally.

## Build requirements

- JDK 17
- Gradle 8.10.2
- Android SDK Platform 34
- Android NDK 29.0.14206865
- CMake 3.22.1
- ARM64-v8a target

The app module is sourced from the pinned Git submodule at `runtime/winlator-mali/app`. CI checks out submodules recursively and applies reproducible build-time changes: standard flavor application ID becomes `com.kostolator.gaming`, visible app label becomes `KOSTOLATOR GAMING`, root filesystem is downloaded into the runtime module's assets, and the dashboard Activity/assets are added to the same app.

## Runtime packaging

The upstream build compiles ARM64 native CMake/JNI components and downloads the approximately 200 MB `imagefs.tzst` asset during the build. The root filesystem is packaged with the app. The dashboard launches the embedded native runtime Activity inside the same package, not a companion app.

## Current integration stage

- [x] Pin Mali-oriented runtime source.
- [x] Make runtime module the primary Android application build target.
- [x] Add KOSTOLATOR dashboard as launcher Activity in the same app module.
- [x] Add in-app transition from dashboard to native Wine container manager.
- [ ] Verify native CMake and APK build in CI.
- [ ] Connect dashboard file imports and controller events to Wine container APIs.
- [ ] Install and test on Realme Note 60 / UNISOC T612 / Mali-G57 MP1.

## Honest limitations

Until CI succeeds and the APK is installed and tested on the target device, this is an integration build attempt—not a verified working release. Library file selection still records metadata only; the bridge to install selected EXE/MSI files into a Wine container is not complete. ISO handling depends on image type; console-disc images require a console-specific emulator.

## Licensing

Preserve the upstream notices and review each bundled component's redistribution terms. The upstream repository's top-level MIT file does not replace the distinct licenses of its bundled components.
