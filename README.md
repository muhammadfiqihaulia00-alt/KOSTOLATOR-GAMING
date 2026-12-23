# KOSTOLATOR GAMING

KOSTOLATOR GAMING is an Android handheld gaming project with a Mali-first integration target.

## Android application

The Android build now uses the pinned [Winlator Mali](https://github.com/GunaCharanTeja/WinlatorMali) source module as the in-process Windows runtime foundation. The build pipeline changes its standard flavor application ID to `com.kostolator.gaming` and its app label to `KOSTOLATOR GAMING`; it also packages the runtime filesystem asset into the application. This is intended to avoid requiring a separate emulator app.

The integration build is currently being validated in [GitHub Actions](https://github.com/muhammadfiqihaulia00-alt/KOSTOLATOR-GAMING/actions). A successful compile is not yet proof that it runs correctly on the Realme Note 60; on-device validation is still required. See [Android build and runtime status](android/README.md).

## Repository map
- `index.html`: KOSTOLATOR dashboard web/PWA prototype.
- `controller/bridge-contract.js`: controller event and Android bridge contract.
- `android/`: Android build configuration and pinned runtime integration.
- `android/runtime/winlator-mali`: pinned upstream runtime source submodule.
- `manifest.webmanifest` and `sw.js`: PWA shell.

## Target device

Realme Note 60 / UNISOC T612 / ARM Mali-G57 MP1. This is an entry-level GPU; game compatibility and performance must be tested on-device. No FPS or compatibility guarantees are made. Windows EXE/MSI support is mediated by Wine; ISO handling depends on image type and may require mounting or extraction. Console-disc images need a console-specific emulator.

## Roadmap
- [x] Pin Mali-oriented runtime source.
- [x] Make runtime module the primary Android application build target.
- [ ] Verify native runtime APK build.
- [ ] Add the KOSTOLATOR dashboard as an in-app screen in the same package.
- [ ] Connect dashboard file imports and controller input to Wine containers.
- [ ] Test installation, container creation, and representative software on the target device.

## Licensing

The upstream runtime has a top-level MIT license file, while its README identifies third-party components under separate licenses. Preserve all upstream notices and review each bundled component's redistribution terms.
