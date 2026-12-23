# KOSTOLATOR GAMING — Android application

This Android Studio project currently builds the KOSTOLATOR dashboard shell. It is **not yet a Windows execution environment**.

## Build

Requirements: Android Studio Ladybug or newer, JDK 17, Android SDK Platform 35, Gradle 8.9.

Open `android/` in Android Studio or run:

```sh
gradle :app:assembleDebug
```

The debug APK is written to `app/build/outputs/apk/debug/app-debug.apk`. GitHub Actions builds the same shell APK.

## Implemented

- Local dashboard bundled in Android WebView
- Android document picker for EXE/MSI/ISO/archive selection
- Touch controls, HTML5 Gamepad API and Android KeyEvent mapping
- Kotlin-to-JavaScript controller event bridge

## Runtime status — important

The current APK does **not** contain Wine, Box64, FEX, a Windows root filesystem, or a Mali graphics translation stack. Selecting a file only records its name and size; it does not execute the file. No separate emulator app is launched by KOSTOLATOR.

## Selected integration base

The engineering investigation selected [GunaCharanTeja/WinlatorMali](https://github.com/GunaCharanTeja/WinlatorMali), release tag `bionic-mali-1.2.1` (source commit `dfcdd4aaeff6def126ad8173619790806a5830db`) as the initial Mali-oriented integration base.

Verified source/build facts:
- Android application source with an `arm64-v8a` ABI target
- Native C/C++ build through CMake, including a Winlator JNI library and Mali-specific renderer code
- NDK version `29.0.14206865`, CMake 3.22.1+, JDK 17
- The upstream Gradle build downloads `imagefs.tzst` from the Winlator-Extras release during `preBuild`
- Upstream standard flavor uses application ID `com.winlator.mali`
- Upstream repository's top-level license is MIT; individual bundled components retain their own licenses and notices

The upstream source is a complete Android application, not a drop-in library. A real single-APK integration requires adopting/merging its application module, reconciling manifests/resources/application IDs, including the native build and root filesystem, preserving third-party notices, and then connecting KOSTOLATOR's dashboard, file picker and controller input to the actual container APIs. Simply copying an APK or adding a package-detection button does not achieve this.

## Target device and performance

The current optimization target is Realme Note 60 / UNISOC T612 / ARM Mali-G57 MP1. This is an entry-level GPU. Compatibility and frame rate must be measured on the device; no FPS, thermal, or game-compatibility guarantee is made.

## Not implemented yet

- Winlator/Wine/Box64 runtime inside the KOSTOLATOR process/package
- Root filesystem installation and container lifecycle
- Passing selected EXE/MSI files into a Wine container
- Native controller injection into the emulator input subsystem
- Real GPU/FPS/temperature telemetry
- Signed release APK

## Licensing

Before redistribution, preserve the Winlator Mali MIT notice and review every bundled dependency's individual license. The upstream README lists components under different licenses, including LGPL, MIT, zlib/libpng, GPL, Apache-2.0, BSD and SIL OFL terms. Source publication and corresponding notices must follow each component's actual terms.
