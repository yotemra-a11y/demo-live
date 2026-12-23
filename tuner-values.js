/* Tuner values of the whole-site demo - the one place that decides how every page moves.
   index.html reads this file every time it opens, so these values are always the ones in force. */
window.TUNER_VALUES = {
  "version": "2026-12-23-j",
  "defaults": {
    "turn": 60,
    "dOut": 1.75,
    "dIn": 1.75,
    "curve": 0.6,
    "stagger": 0.3,
    "enterAt": 0.7,
    "curveIn": 0.6,
    "sweepOut": 0,
    "sweepIn": 0,
    "fAmt": 0.55,
    "fSpd": 0.4,
    "exitA": 4.6,
    "enterB": 5.4,
    "dropT": 1.55,
    "loop": 1,
    "shipStart": 4,
    "shipTime": 60,
    "shipArc": 180,
    "shipSlalom": 55,
    "rocketSpd": 320,
    "rocketEase": 0,
    "rocketShake": 4,
    "rocketShakeEnd": 100
  },
  "pages": {
    "Liftoff": {
      "rocketSpd": 520,
      "rocketEase": -0.7,
      "rocketShake": 4,
      "rocketShakeEnd": 75,
      "fSpd": 0.65,
      "dOut": 3.2,
      "curve": 0.15,
      "enterAt": 1.4
    },
    "Day 1": {
      "turn": 60,
      "dOut": 1.6,
      "dIn": 1.45,
      "curve": 0.6,
      "stagger": 0.3,
      "enterAt": 0.7,
      "curveIn": 0.6,
      "sweepOut": 0.165,
      "sweepIn": 0,
      "fAmt": 0.55,
      "fSpd": 0.95,
      "exitA": 4.6,
      "enterB": 5.4,
      "dropT": 1.55,
      "loop": 1,
      "shipStart": 4,
      "shipTime": 60,
      "shipArc": 180,
      "shipSlalom": 55
    },
    "Day 2": {
      "turn": 60,
      "dOut": 1.75,
      "dIn": 1.75,
      "curve": 0.75,
      "stagger": 0.3,
      "enterAt": 0.7,
      "curveIn": 0.6,
      "sweepOut": 0.165,
      "sweepIn": 0.165,
      "fAmt": 0.55,
      "fSpd": 0.65,
      "exitA": 4.6,
      "enterB": 5.4,
      "dropT": 1.55,
      "loop": 1,
      "shipStart": 3,
      "shipTime": 62,
      "shipArc": 180,
      "shipSlalom": 55
    },
    "Day 3": {
      "shipStart": 0,
      "shipTime": 96,
      "shipArc": 205,
      "sweepOut": 0.165,
      "curveIn": 0.75,
      "fSpd": 0.85
    },
    "Day 4": {
      "turn": 60,
      "dOut": 1.75,
      "dIn": 1.75,
      "curve": 0.6,
      "stagger": 0.3,
      "enterAt": 0.7,
      "curveIn": 0.6,
      "sweepOut": 0,
      "sweepIn": 0,
      "fAmt": 0.55,
      "fSpd": 0.4,
      "exitA": 4.6,
      "enterB": 5.4,
      "dropT": 1.55,
      "loop": 1,
      "shipStart": 0,
      "shipTime": 150,
      "shipArc": 130,
      "shipSlalom": 50
    },
    "Connection to day 5": {
      "shipStart": 0,
      "shipTime": 40,
      "shipArc": 180,
      "shipSlalom": 55
    },
    "Day 5": {
      "fSpd": 0.6
    },
    "CTL": {
      "sweepOut": 0.5,
      "sweepIn": 0.5
    }
  }
};
