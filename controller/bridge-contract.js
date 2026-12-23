// KOSTOLATOR controller integration contract
// Android WebView/native runtime may expose window.KostolatorBridge:
//   sendControllerInput(jsonString)  // button edge: {button, pressed, source}
//   sendControllerState(jsonString)  // continuous axes + buttons snapshot
// The web UI emits "kostolator:controller" CustomEvents as a portable fallback.
// Physical gamepads are read with navigator.getGamepads() (HTTPS/localhost on browsers).
// This module intentionally does not synthesize Gamepad objects or claim native runtime support.
export const CONTROLLER_EVENT = "kostolator:controller";
export const DEFAULT_BUTTON_MAP = Object.freeze({
  0:"A",1:"B",2:"X",3:"Y",4:"LB",5:"RB",8:"BACK",9:"START",
  12:"UP",13:"DOWN",14:"LEFT",15:"RIGHT"
});
