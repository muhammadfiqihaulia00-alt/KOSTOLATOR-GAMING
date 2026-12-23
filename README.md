# KOSTOLATOR GAMING

KOSTOLATOR GAMING is an Android handheld gaming project targeting Mali GPUs.

## Android application

The Android build now uses the pinned [Winlator Mali](https://github.com/GunaCharanTeja/WinlatorMali) source as the in-process Windows runtime foundation. The KOSTOLATOR dashboard is compiled as the launcher Activity in the **same application package**. Its Windows Runtime screen opens the native Wine container manager internally, not a separate emulator app.

The build is being validated in [GitHub Actions](https://github.com/muhammadfiqihaulia00-alt/KOSTOLATOR-GAMING/actions). The app has not yet been verified on a physical device. The selected file list currently records metadata only; connecting selected EXE/MSI files to Wine containers remains unfinished. See [Android integration status](android/README.md).

## Repository map
- `index.html`: KOSTOLATOR web/PWA prototype.
- `controller/bridge-contract.js`: controller event and Android bridge contract.
- `android/`: Android build configuration, dashboard Activity, and embedded runtime integration.
- `android/runtime/winlator-mali`: pinned upstream runtime source submodule.
- `manifest.webmanifest` and `sw.js`: PWA shell.

## Target device

Realme Note 60 / UNISOC T612 / ARM Mali-G57 MP1. This is an entry-level GPU; compatibility and performance need on-device testing. No FPS or game compatibility guarantees are made. Wine supports Windows software through its compatibility layer; EXE/MSI and disc images have different install workflows. Console-disc images require a console-specific emulator.

## Roadmap
- [x] Pin Mali-oriented runtime source.
- [x] Make runtime the primary Android application module.
- [x] Add KOSTOLATOR dashboard Activity in the same app package.
- [ ] Verify native CMake and APK build in CI.
- [ ] Connect dashboard file imports and controller input to Wine containers.
- [ ] Test installation, container creation and representative software on the target device.

## Licensing

Preserve upstream notices and review each bundled component's redistribution terms. The upstream top-level MIT license does not replace the distinct licenses of bundled components.
