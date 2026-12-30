type Lookup = {lo: number, hi: number};

/**
 * Binary search for a whole number, such as a timestamp, in a sorted table.
 */
export function lookupNumber(table: readonly number[], value: number): Readonly<Lookup> {
  let hi = table.length - 1;
  let lo = 0;

  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (table[mid] < value) {
      lo = mid;
    } else {
      hi = mid;
    }
  }

  return {lo, hi};
}

export function capControlPoint(pt: number, min: number, max: number): number {
  return Math.max(Math.min(pt, max), min);
}

export const getValueAxis = (indexAxis: 'x' | 'y') => indexAxis === 'x' ? 'y' : 'x';

/**
 * The part of the tension for one side of a point: the share of its distance to the neighbor.
 */
export function tensionShare(distance: number, other: number): number {
  const share = distance / (distance + other);
  return isNaN(share) ? 0 : share;
}

/**
 * The tangent of a point from the slopes on both sides. It is flat at a minimum or a maximum.
 */
export function monotoneTangent(before: number, after: number): number {
  return Math.sign(before) !== Math.sign(after) ? 0 : (before + after) / 2;
}

export const round1 = (value: number) => Math.round(value * 10) / 10;

/**
 * The size of the canvas inside its margins, never negative.
 */
export function insideMargin(size: number, margin: number): number {
  return Math.max(0, size - margin);
}

/**
 * Mirrors a pixel in a rectangle that is laid out from right to left.
 */
export function mirrorX(rectX: number, width: number, x: number): number {
  return rectX + rectX + width - x;
}

export function mirrorAlign(align: 'center' | 'left' | 'right'): 'center' | 'left' | 'right' {
  if (align === 'center') {
    return align;
  }
  return align === 'right' ? 'left' : 'right';
}

export function isPointIn(x: number, y: number, xMin: number, xMax: number, yMin: number, yMax: number, margin: number): boolean {
  return x > xMin - margin && x < xMax + margin && y > yMin - margin && y < yMax + margin;
}

/**
 * The next nice number: 1, 2, 5 or 10.
 */
export function niceStep(fraction: number): number {
  return fraction <= 1 ? 1 : fraction <= 2 ? 2 : fraction <= 5 ? 5 : 10;
}

/**
 * How far a side of the clip area is outside the chart area. Without clipping the side is the edge of the chart.
 */
export function clipSide(disabled: boolean, side: number, edge: number, clip: number): number {
  return disabled ? edge : side + clip;
}

/**
 * The padding of both sides together.
 */
export function bothSides(a: number, b: number): number {
  return a + b;
}

/**
 * The value plus its grace. A zero is kept if the scale begins at zero.
 */
export function keepZero(value: number, add: number, beginAtZero: boolean): number {
  return beginAtZero && value === 0 ? 0 : value + add;
}

/**
 * The visible index range: `start` and the number of elements up to `end`, limited to the existing ones.
 */
export function visibleCount(start: number, end: number, count: number): number {
  return Math.max(start, Math.min(count, end)) - start;
}

/**
 * The height of a canvas with the given aspect ratio, never negative.
 */
export function aspectHeight(width: number, height: number, aspectRatio: number): number {
  return Math.max(0, aspectRatio ? Math.floor(width / aspectRatio) : height);
}

/**
 * The line height in pixels of a value with its unit.
 */
export function lineHeightInUnit(value: number, unit: string, size: number): number {
  if (unit === 'px') {
    return value;
  }
  if (unit === '%') {
    return size * (value / 100);
  }
  return size * value;
}

/**
 * The index of a point on a closed line, after the end of the points it starts from the beginning.
 */
export function wrapIndex(index: number, count: number): number {
  return index % count;
}
