# KOSTOLATOR GAMING

KOSTOLATOR GAMING is an Android-oriented handheld game hub with a Mali-first design direction.

## Current repository
- `index.html`: KOSTOLATOR handheld dashboard UI.
- `controller/bridge-contract.js`: documented controller event/Android bridge contract.
- `android/`: native Android dashboard shell, document picker, controller bridge, and debug APK CI workflow.
- `manifest.webmanifest` and `sw.js`: basic PWA shell.

## Current Android status

The Android project currently builds a dashboard shell. It can import EXE/MSI/ISO/archive file metadata and receive Android controller keys, but it does not execute those files. KOSTOLATOR no longer asks users to install a separate Winlator/Orion companion app through its runtime screen. See [Android implementation status](android/README.md).

## Runtime integration direction

The selected starting point for a future in-app Windows runtime is [Winlator Mali](https://github.com/GunaCharanTeja/WinlatorMali), pinned to release tag `bionic-mali-1.2.1`. It contains a full Android application, native ARM64 libraries, CMake/NDK build, and a Windows root filesystem download step; it cannot be integrated by merely adding a dependency or copying an APK. The work still required is described in [android/README.md](android/README.md).

## Controller support

The dashboard polls the browser Gamepad API and supports common Xbox-style mappings: A/B/X/Y, LB/RB, D-pad and touch controls. The UI emits `kostolator:controller` CustomEvents and forwards button edges and controller snapshots to the Android WebView bridge. This is not yet connected to a native emulator input driver.

## Mali strategy

The target device is Realme Note 60 / UNISOC T612 / ARM Mali-G57 MP1. Keep the dashboard lightweight and benchmark compatibility on-device. No universal performance guarantee is made. Optimizer profiles are guidance only; they do not change GPU clocks, drivers, or governors.

## Roadmap
- [x] Build the Android dashboard shell.
- [x] Add file selection and controller event plumbing.
- [ ] Integrate the Winlator Mali application module into one KOSTOLATOR package.
- [ ] Connect selected files to Wine container install/launch flows.
- [ ] Implement native controller input injection.
- [ ] Add verified device telemetry and compatibility tests.
- [ ] Add PC streaming host integration.

## Licensing

The selected runtime base is MIT-licensed at repository level, but its bundled components have separate licenses. Preserve upstream notices and comply with every component's source and redistribution obligations.
