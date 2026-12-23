# KOSTOLATOR GAMING

**Status:** Prototype v0.1 — lightweight web/PWA game-library interface.

KOSTOLATOR GAMING is an Android-friendly game hub concept with a Mali-first UI philosophy.

## Included
- Responsive gaming dashboard.
- Session library for recording selected game filenames (.exe, .msi, .iso, etc.).
- Search/filter for imported entries.
- PWA manifest and basic service-worker cache.

## Technical scope
This prototype does **not** execute Windows or console games. A browser/PWA on Android cannot directly run Windows executables or console ISO images. Supporting those formats requires separate, legally distributable runtime components and substantial per-device compatibility work.

A realistic architecture:
1. Android client: lightweight Kotlin app/PWA shell, controller input, library, settings, video decoding.
2. PC host: companion service that captures and encodes game display and receives controller input.
3. Streaming: WebRTC or another low-latency transport with adaptive bitrate and hardware video decode where supported.
4. Optional local compatibility runtime: evaluated per architecture/game/driver. Mali support must be tested on real devices; no universal performance guarantee is possible.
5. Console: supported, authorized remote-play methods only. ISO mounting and firmware handling are not implemented.

## Run
Open index.html in a browser or serve this folder with a static web server. PWA install/service-worker behavior requires HTTPS or localhost.

## Mali optimization
- Lightweight UI; avoid unnecessary WebGL effects.
- Prefer supported hardware video decoding.
- Adapt resolution, bitrate and frame rate to measured network/device capability.
- Benchmark by exact device, Android version, GPU driver, codec and game.

## Roadmap
- [ ] Android native shell and device capability detection.
- [ ] PC host companion application.
- [ ] WebRTC streaming and controller mapping.
- [ ] Adaptive bitrate/resolution and latency telemetry.
- [ ] Mali device compatibility matrix.
- [ ] Authorized console remote-play integrations.
- [ ] Automated tests and release builds.

## Legal
No games, copyrighted firmware, BIOS files, keys, or proprietary emulator binaries are included. Use only games and system files you are authorized to use.
