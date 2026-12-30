type Span = {min: number, max: number};
type Inflated = {start: number, size: number};

/**
 * The bounds of a bar along its value axis.
 */
export function valueBounds(value: number, base: number): Readonly<Span> {
  return {min: Math.min(value, base), max: Math.max(value, base)};
}

/**
 * The bounds of a bar across its value axis, around the center.
 */
export function centeredBounds(center: number, size: number): Readonly<Span> {
  const half = size / 2;
  return {min: center - half, max: center + half};
}

export function skipOrLimit(skip: boolean, value: number, min: number, max: number): number {
  return skip ? 0 : Math.max(min, Math.min(max, value));
}

/**
 * The radius of the inner side of a border.
 */
export function innerCornerRadius(radius: number, borderA: number, borderB: number): number {
  return Math.max(0, radius - Math.max(borderA, borderB));
}

/**
 * Moves the sides of a rectangle outwards, except a side that is also a side of the reference rectangle.
 */
export function inflateSide(start: number, size: number, amount: number, refStart: number, refSize: number): Readonly<Inflated> {
  const move = start !== refStart ? -amount : 0;
  const grow = (start + size !== refStart + refSize ? amount : 0) - move;
  return {start: start + move, size: size + grow};
}

/**
 * The diameter of a point with its border. The hover radius counts only for a point that has a radius.
 */
export function pointSize(radius: number, hoverRadius: number, borderWidth: number): number {
  const size = Math.max(radius, radius && hoverRadius || 0);
  return (size + (size && borderWidth || 0)) * 2;
}

export function isInPointRange(pos: number, value: number, radius: number, hitRadius: number): boolean {
  return Math.abs(pos - value) < radius + hitRadius;
}

/**
 * The middle of the part of a bar that is inside the chart area, or null if no part is inside.
 */
export function middle(low: number, high: number): number | null {
  if (!(low <= high)) {
    return null;
  }
  return (low + high) / 2;
}

/**
 * The outer radius of an arc that is drawn, never negative.
 */
export function drawnOuterRadius(radius: number, spacing: number, offset: number, pixelMargin: number): number {
  return Math.max(radius + spacing + offset - pixelMargin, 0);
}

export function drawnInnerRadius(radius: number, spacing: number, offset: number, pixelMargin: number): number {
  return radius > 0 ? radius + spacing + offset + pixelMargin : 0;
}

/**
 * The largest border radius of the outer corners of an arc.
 */
export function outerCornerRadius(value: number, halfThickness: number, outerArcLimit: number): number {
  return Math.max(0, Math.min(Math.min(halfThickness, outerArcLimit), value));
}

/**
 * How many times the arc goes around completely.
 */
export function fullCircles(circumference: number, fullCircle: number): number {
  return circumference > fullCircle ? Math.floor(circumference / fullCircle) : 0;
}

/**
 * How far the outer edge of an arc with an offset is away from the pointer that is hit.
 */
export function outerOffset(radius: number, distance: number, offsetDistance: number): number {
  return Math.max(0, radius + distance - offsetDistance);
}

/**
 * How many points follow the start of a segment. A segment that ends before its start goes around the end of the points.
 */
export function segmentLength(count: number, start: number, end: number, outside: boolean): number {
  return end < start && !outside ? count + end - start : end - start;
}
