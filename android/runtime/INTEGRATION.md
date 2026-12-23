# Windows runtime integration — engineering notes

## Decision

Use [GunaCharanTeja/WinlatorMali](https://github.com/GunaCharanTeja/WinlatorMali) release tag `bionic-mali-1.2.1` as the initial Mali-first source base.

- Tag: `bionic-mali-1.2.1`
- Pinned source commit: `dfcdd4aaeff6def126ad8173619790806a5830db`
- Standard flavor application ID upstream: `com.winlator.mali`
- Upstream root license: MIT
- Upstream build requirements: JDK 17, Android SDK 34, NDK `29.0.14206865`, CMake 3.22.1+
- ABI: `arm64-v8a`

## Why this is not a drop-in dependency

The upstream repository is a complete Android application. Its app module owns the launcher activity, application manifest, resources, providers, services, native CMake build, JNI libraries, and container management. It also runs a Gradle `downloadAssets` task during `preBuild` to fetch `imagefs.tzst` from the Winlator-Extras release. The Windows root filesystem and native components are integral to runtime operation.

Therefore, adding a Maven dependency, copying only `.so` files, or launching another package cannot provide an embedded Windows runtime.

## Integration sequence

1. The upstream source is now pinned as the Git submodule at `android/runtime/winlator-mali` (commit above). Checkout must use recursive submodules to also retrieve its required `libadrenotools` submodule.
2. Make the upstream Android application module the runtime foundation for the KOSTOLATOR package. Reconcile application ID, manifest authorities, launcher activity, resources, and app label without breaking container services.
3. Include the upstream ARM64 native libraries and root filesystem using a reproducible build step. Verify checksums and keep large generated assets out of Git history.
4. Merge KOSTOLATOR's dashboard as an in-app screen in the same application, not as a second package.
5. Connect document-picker URIs to the upstream container import/install API. Do not copy user files without consent; preserve URI permissions and handle large files.
6. Route controller button/axis events to the upstream native input subsystem.
7. Build and test on the Realme Note 60 (UNISOC T612 / Mali-G57 MP1), then publish a compatibility report. Do not claim game support or performance before tests.

## Licensing and redistribution

The upstream top-level license is MIT, but its README identifies dependencies under separate terms (including LGPL, MIT, zlib/libpng, GPL, Apache-2.0, BSD and SIL OFL). Preserve the upstream MIT notice and inspect the exact license/notice files for every bundled component before redistribution. Do not assume the root license overrides dependency licenses.

## Current status

This document records source investigation and the selected architecture. It does not mean the runtime has been merged. The current KOSTOLATOR APK remains a dashboard shell and cannot execute EXE/MSI/ISO files.
