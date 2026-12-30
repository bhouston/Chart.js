type Span = {min: number, max: number};
type Inflated = {start: number, size: number};

/**
 * The bounds of a bar along its value axis.
 * @requires !Number.isNaN(value) && !Number.isNaN(base)
 * @ensures ordered: result.min <= result.max
 * @ensures ends: result.min === value && result.max === base || result.min === base && result.max === value
 */
export function valueBounds(value: number, base: number): Readonly<Span> {
  return {min: Math.min(value, base), max: Math.max(value, base)};
}

/**
 * The bounds of a bar across its value axis, around the center.
 * @requires Number.isFinite(center) && Number.isFinite(size)
 * @ensures none: implies(size === 0, result.min === center && result.max === center)
 */
export function centeredBounds(center: number, size: number): Readonly<Span> {
  const half = size / 2;
  return {min: center - half, max: center + half};
}

/**
 * @requires !Number.isNaN(min) && !Number.isNaN(max) && !Number.isNaN(value) && min <= max
 * @ensures skipped: implies(skip, result === 0)
 * @ensures limited: implies(!skip, min <= result && result <= max)
 * @ensures inside: implies(!skip && min <= value && value <= max, result === value)
 */
export function skipOrLimit(skip: boolean, value: number, min: number, max: number): number {
  return skip ? 0 : Math.max(min, Math.min(max, value));
}

/**
 * The radius of the inner side of a border.
 * @requires !Number.isNaN(radius) && borderA >= 0 && borderB >= 0 && Number.isFinite(borderA) && Number.isFinite(borderB)
 * @ensures positive: result >= 0
 * @ensures smaller: implies(radius >= 0, result <= radius)
 * @ensures none: implies(radius <= borderA || radius <= borderB, result === 0)
 */
export function innerCornerRadius(radius: number, borderA: number, borderB: number): number {
  return Math.max(0, radius - Math.max(borderA, borderB));
}

/**
 * Moves the sides of a rectangle outwards, except a side that is also a side of the reference rectangle.
 * @requires Number.isFinite(start) && Number.isFinite(size) && Number.isFinite(amount)
 * @ensures kept: implies(start === refStart, result.start === start)
 * @ensures same: implies(start === refStart && start + size === refStart + refSize, result.size === size)
 */
export function inflateSide(start: number, size: number, amount: number, refStart: number, refSize: number): Readonly<Inflated> {
  const move = start !== refStart ? -amount : 0;
  const grow = (start + size !== refStart + refSize ? amount : 0) - move;
  return {start: start + move, size: size + grow};
}

/**
 * The diameter of a point with its border. The hover radius counts only for a point that has a radius.
 * @requires 0 <= radius && radius <= 1e6 && 0 <= hoverRadius && hoverRadius <= 1e6 && 0 <= borderWidth && borderWidth <= 1e6
 * @ensures none: implies(radius === 0, result === 0)
 * @ensures plain: implies(radius >= hoverRadius && borderWidth === 0, result === radius * 2)
 * @ensures hover: implies(radius > 0 && hoverRadius > radius && borderWidth === 0, result === hoverRadius * 2)
 */
export function pointSize(radius: number, hoverRadius: number, borderWidth: number): number {
  const size = Math.max(radius, radius && hoverRadius || 0);
  return (size + (size && borderWidth || 0)) * 2;
}

/**
 * @requires Number.isFinite(pos) && Number.isFinite(value) && radius >= 0 && hitRadius >= 0
 * @ensures center: implies(pos === value && radius > 0, result)
 * @ensures none: implies(radius === 0 && hitRadius === 0, !result)
 */
export function isInPointRange(pos: number, value: number, radius: number, hitRadius: number): boolean {
  return Math.abs(pos - value) < radius + hitRadius;
}

/**
 * The middle of the part of a bar that is inside the chart area, or null if no part is inside.
 * @requires Math.abs(low) <= 1e9 && Math.abs(high) <= 1e9
 * @ensures outside: (result === null) === (low > high)
 */
export function middle(low: number, high: number): number | null {
  if (!(low <= high)) {
    return null;
  }
  return (low + high) / 2;
}

/**
 * The outer radius of an arc that is drawn, never negative.
 * @requires Number.isFinite(radius + spacing + offset - pixelMargin)
 * @ensures positive: result >= 0
 * @ensures plain: implies(spacing === 0 && offset === 0 && pixelMargin === 0 && radius >= 0, result === radius)
 */
export function drawnOuterRadius(radius: number, spacing: number, offset: number, pixelMargin: number): number {
  return Math.max(radius + spacing + offset - pixelMargin, 0);
}

/**
 * @requires 0 <= radius && radius <= 1e6 && 0 <= spacing && spacing <= 1e6 && 0 <= offset && offset <= 1e6 && 0 <= pixelMargin && pixelMargin <= 1
 * @ensures center: implies(radius === 0, result === 0)
 * @ensures plain: implies(spacing === 0 && offset === 0 && pixelMargin === 0, result === radius)
 */
export function drawnInnerRadius(radius: number, spacing: number, offset: number, pixelMargin: number): number {
  return radius > 0 ? radius + spacing + offset + pixelMargin : 0;
}

/**
 * The largest border radius of the outer corners of an arc.
 * @requires !Number.isNaN(value) && 0 <= halfThickness && 0 <= outerArcLimit
 * @ensures range: 0 <= result && result <= halfThickness && result <= outerArcLimit
 * @ensures none: implies(value <= 0, result === 0)
 * @ensures given: implies(0 <= value && value <= halfThickness && value <= outerArcLimit, result === value)
 */
export function outerCornerRadius(value: number, halfThickness: number, outerArcLimit: number): number {
  return Math.max(0, Math.min(Math.min(halfThickness, outerArcLimit), value));
}

/**
 * How many times the arc goes around completely.
 * @requires circumference >= 0 && fullCircle > 6
 * @ensures none: implies(circumference <= fullCircle, result === 0)
 * @ensures positive: result >= 0 && implies(circumference > fullCircle, result >= 1)
 */
export function fullCircles(circumference: number, fullCircle: number): number {
  return circumference > fullCircle ? Math.floor(circumference / fullCircle) : 0;
}

/**
 * How far the outer edge of an arc with an offset is away from the pointer that is hit.
 * @requires Number.isFinite(radius + distance) && Number.isFinite(offsetDistance)
 * @ensures positive: result >= 0
 */
export function outerOffset(radius: number, distance: number, offsetDistance: number): number {
  return Math.max(0, radius + distance - offsetDistance);
}

/**
 * How many points follow the start of a segment. A segment that ends before its start goes around the end of the points.
 * @numeric int
 * @requires 0 <= start && start < count && 0 <= end && end < count && count <= 1e9
 * @ensures straight: implies(end >= start, result === end - start)
 * @ensures outside: implies(outside, result === end - start)
 * @ensures around: implies(end < start && !outside, result === count + end - start && result > 0)
 */
export function segmentLength(count: number, start: number, end: number, outside: boolean): number {
  return end < start && !outside ? count + end - start : end - start;
}
