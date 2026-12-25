/**
 * Stiff R6 pose-to-pose motion helpers.
 * Intentionally avoids smooth cubic easing on punch beats:
 * transitions snap sharply, overshoot briefly, and lock to the target pose.
 */

export const snapOvershoot = (
  localFrame: number,
  from: number,
  to: number,
  overshootFactor = 0.22,
  snapFrames = 2,
  settleFrames = 3
): number => {
  if (localFrame < 0) return from;
  if (localFrame < snapFrames) {
    const t = (localFrame + 1) / snapFrames;
    const peak = to + (to - from) * overshootFactor;
    return from + (peak - from) * t;
  }
  const settleFrame = localFrame - snapFrames;
  if (settleFrame < settleFrames) {
    const t = (settleFrame + 1) / settleFrames;
    const peak = to + (to - from) * overshootFactor;
    return peak + (to - peak) * t;
  }
  return to;
};

/**
 * Deterministic stepped hold (quantizes frames for stiff R6 stop-motion feel).
 */
export const holdStep = (frame: number, stepFrames = 2): number => {
  return Math.floor(frame / stepFrames) * stepFrames;
};

/**
 * Deterministic hard camera shake using stepped pseudo-random impulses.
 * Zero smooth sin-wave drift — snaps cleanly between offset corners.
 */
export const stiffShake = (
  localFrame: number,
  intensity: number,
  decayFrames: number,
  floorRatio = 0.18
): {x: number; y: number; rotate: number} => {
  if (localFrame < 0) {
    return {x: 0, y: 0, rotate: 0};
  }
  const f = Math.floor(localFrame);
  const progress = Math.min(1, f / Math.max(1, decayFrames));
  const amp = intensity * (1 - progress * (1 - floorRatio));

  // Stepped deterministic hash per frame
  const hx = Math.sin(f * 12.9898 + 78.233) * 43758.5453;
  const hy = Math.sin(f * 93.9898 + 19.133) * 24634.6345;
  const hr = Math.sin(f * 41.1234 + 63.726) * 19532.1234;

  const nx = (hx - Math.floor(hx)) * 2 - 1;
  const ny = (hy - Math.floor(hy)) * 2 - 1;
  const nr = (hr - Math.floor(hr)) * 2 - 1;

  return {
    x: Math.round(nx * amp),
    y: Math.round(ny * amp),
    rotate: Number((nr * (amp * 0.09)).toFixed(2)),
  };
};
