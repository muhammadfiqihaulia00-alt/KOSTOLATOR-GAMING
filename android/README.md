# KOSTOLATOR GAMING — Android build

The Android build is being moved from the lightweight WebView prototype to the pinned Winlator Mali Android application as the in-process Windows runtime foundation.

## Build requirements

- JDK 17
- Gradle 8.10.2
- Android SDK Platform 34
- Android NDK 29.0.14206865
- CMake 3.22.1
- ARM64-v8a target

The app module is sourced from the pinned Git submodule at `runtime/winlator-mali/app`. CI checks out submodules recursively and applies a small reproducible build-time adaptation: the standard flavor application ID becomes `com.kostolator.gaming`, the visible app label becomes `KOSTOLATOR GAMING`, and the upstream image filesystem asset is downloaded into the correct module assets directory so it is packaged with the app.

## Runtime packaging

The upstream build includes the ARM64 native CMake/JNI engine and downloads the approximately 200 MB `imagefs.tzst` asset during the build. This is intended to package the Windows runtime inside the KOSTOLATOR application rather than requiring a second emulator app. The final APK will be much larger than the old dashboard-shell APK.

## Current integration stage

- [x] Pin Winlator Mali source in the KOSTOLATOR repository.
- [x] Remove UI flow that asked users to install a separate runtime app.
- [x] Make the upstream runtime Android module the primary app build target.
- [ ] Verify native CMake and Android APK build in CI.
- [ ] Merge the KOSTOLATOR dashboard as an in-app screen in the same package.
- [ ] Connect dashboard file selection and controller events to the runtime's container APIs.
- [ ] Install and test the APK on Realme Note 60 / UNISOC T612 / Mali-G57 MP1.

## Honest limitations

Until the CI build succeeds and the APK is installed and tested on the target device, this is an integration build attempt—not a verified working release. The engine is sourced from Winlator Mali; game compatibility and performance on Mali-G57 MP1 must be measured on-device. EXE/MSI Windows installers may be supported by Wine, while ISO files need extraction/mounting and console-disc images require a different emulator.

## Licensing

The Winlator Mali source has a top-level MIT license file but its README identifies multiple third-party components under distinct licenses. Preserve upstream notices and review the license for every binary and source component redistributed in the resulting APK.
