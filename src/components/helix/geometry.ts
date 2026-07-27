/**
 * 3D ring layout math for the helix. Adapts to any project count: cards are
 * packed RING_SIZE-per-ring, rings stack vertically and are recentered so
 * the whole stack stays vertically balanced no matter how many rings exist.
 */
export const RING_SIZE = 3;
export const RADIUS = 420;
export const RING_SPACING = 260;
export const FOCUS_POP = 340;
export const AUTO_ROTATE_DEG_PER_SEC = 6;
export const DRAG_SENSITIVITY = 0.35;
export const VELOCITY_DECAY_PER_SEC = 0.001;
export const FOCUS_EASE = 0.08;
export const CLICK_DRAG_THRESHOLD_PX = 5;

export type CardLayout = {
  baseAngle: number;
  ringY: number;
};

export function getRingLayout(count: number): CardLayout[] {
  const ringCount = Math.max(1, Math.ceil(count / RING_SIZE));
  const halfStep = 360 / RING_SIZE / 2;

  return Array.from({ length: count }, (_, i) => {
    const ring = Math.floor(i / RING_SIZE);
    const slot = i % RING_SIZE;
    const slotsInRing = Math.min(RING_SIZE, count - ring * RING_SIZE);
    const angleStep = 360 / slotsInRing;
    const baseAngle = slot * angleStep + ring * halfStep;
    const ringY = (ring - (ringCount - 1) / 2) * RING_SPACING;
    return { baseAngle, ringY };
  });
}

/** Shortest-path angle interpolation so easing never spins the long way around. */
export function lerpAngle(current: number, target: number, t: number): number {
  let delta = ((target - current + 180) % 360 + 360) % 360 - 180;
  return current + delta * t;
}

/**
 * Card transform: rotate to its ring angle, push out to the ring radius,
 * rise/fall to its ring height, then rotate back so the card always faces
 * the camera. Focused cards pop forward (additive translateZ) and recenter
 * vertically instead of sitting at their ring height.
 */
export function cardTransform(
  theta: number,
  baseAngle: number,
  ringY: number,
  focused: boolean
): string {
  const z = focused ? RADIUS + FOCUS_POP : RADIUS;
  const y = focused ? 0 : ringY;
  const angle = theta + baseAngle;
  return `rotateY(${angle}deg) translateZ(${z}px) translateY(${y}px) rotateY(${-angle}deg)`;
}
