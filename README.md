# KOSTOLATOR GAMING

KOSTOLATOR GAMING is an Android-oriented handheld game hub UI prototype with a Mali-first design direction.

## Current repository
- `index.html`: KOSTOLATOR handheld dashboard UI.
- `controller/bridge-contract.js`: documented controller event/Android bridge contract.
- `android/`: native Android Studio shell, bundled WebView UI, Android document picker, controller bridge, Orion app handoff, and debug APK CI workflow.
- `manifest.webmanifest` and `sw.js`: basic PWA shell.

## Native Android shell
The initial Android Studio project is in [`android/`](android/README.md). It bundles the dashboard locally and maps Android D-pad, face buttons, shoulders, Start and Select into the UI. Build instructions and current limitations are documented there. The current shell can import game-file metadata, detect/open a separately installed Windows runtime (Winlator Mali or Orion), and receive Android controller keys. It does not yet pass imported files into Orion or inject controller state into an emulator. See [Android implementation status](android/README.md).

## Controller support
The dashboard polls the browser Gamepad API and supports common Xbox-style mappings:
- A/B/X/Y: primary actions
- LB/RB: previous/next tab
- D-pad: move selection
- Touch controls: same UI navigation actions

The UI emits `kostolator:controller` CustomEvents and optionally forwards button edges and continuous controller snapshots to a native Android WebView bridge:
- `window.KostolatorBridge.sendControllerInput(jsonString)`
- `window.KostolatorBridge.sendControllerState(jsonString)`

**Important:** This is the front-end controller layer, not yet a native emulator input driver. A real Android build must implement the bridge in Kotlin/Java and connect it to the selected emulator/runtime. Browser Gamepad API support requires a secure context (HTTPS or localhost), and browser restrictions vary by device.

## Emulator/runtime status
The dashboard now detects and launches the separately installed Winlator Mali (`com.winlator.mali`) or Orion (`com.orion.emu`) Windows runtime. The runtime itself is not merged into the KOSTOLATOR APK: it contains hundreds of MB of native libraries and filesystem assets, has separate licensing/notices, and maintains its own container data. Imported KOSTOLATOR files are not yet passed directly into the runtime. EXE/MSI execution therefore happens only after the user opens the runtime and selects files there. Hardware FPS, temperature, GPU load and battery telemetry remain unavailable until a native device bridge supplies real readings.

## Mali strategy
Keep the dashboard lightweight; benchmark each Mali generation, Android version, Vulkan/OpenGL driver, codec and game. No universal performance guarantee is made.

## Roadmap
- [x] Add Android package detection and launch handoff for Winlator Mali and Orion companion runtimes.
- [ ] Transfer imported files to the runtime through Android Storage Access Framework and a verified import API.
- [ ] Implement Kotlin controller bridge and native input injection.
- [ ] Add runtime/container management API.
- [ ] Add PC streaming host integration.
- [ ] Device compatibility matrix and thermal/latency tests.
- [ ] Authorized console remote-play integrations.

## Licensing
Runtime components must retain their original licenses and notices. Before redistributing any third-party engine or binaries, verify its license and comply with its source, attribution, and distribution obligations.
