type Lookup = {lo: number, hi: number};

/**
 * Binary search for a whole number, such as a timestamp, in a sorted table.
 * @numeric int
 * @requires table.length > 0 && table.length <= 1000000000
 * @ensures bounds: 0 <= result.lo && result.lo <= result.hi && result.hi < table.length
 * @ensures neighbors: result.hi - result.lo <= 1
 */
export function lookupNumber(table: readonly number[], value: number): Readonly<Lookup> {
  let hi = table.length - 1;
  let lo = 0;

  /**
   * @invariant 0 <= lo && lo <= hi && hi < table.length
   * @decreases hi - lo
   */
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

/**
 * @requires !Number.isNaN(pt) && !Number.isNaN(min) && !Number.isNaN(max) && min <= max
 * @ensures range: min <= result && result <= max
 * @ensures inside: implies(min <= pt && pt <= max, result === pt)
 */
export function capControlPoint(pt: number, min: number, max: number): number {
  return Math.max(Math.min(pt, max), min);
}

/**
 * @ensures result === (indexAxis === 'x' ? 'y' : 'x')
 */
export const getValueAxis = (indexAxis: 'x' | 'y') => indexAxis === 'x' ? 'y' : 'x';

/**
 * The part of the tension for one side of a point: the share of its distance to the neighbor.
 * @requires distance >= 0 && other >= 0 && Number.isFinite(distance + other)
 * @ensures none: implies(distance === 0, result === 0)
 */
export function tensionShare(distance: number, other: number): number {
  const share = distance / (distance + other);
  return isNaN(share) ? 0 : share;
}

/**
 * The tangent of a point from the slopes on both sides. It is flat at a minimum or a maximum.
 * @requires Math.abs(before) <= 1e9 && Math.abs(after) <= 1e9
 * @ensures flat: implies(before > 0 && after < 0 || before < 0 && after > 0 || (before === 0) !== (after === 0), result === 0)
 * @ensures sign: implies(before >= 0 && after >= 0, result >= 0) && implies(before <= 0 && after <= 0, result <= 0)
 */
export function monotoneTangent(before: number, after: number): number {
  return Math.sign(before) !== Math.sign(after) ? 0 : (before + after) / 2;
}

/**
 * @requires Number.isFinite(value * 10)
 * @ensures whole: implies(value === 0, result === 0)
 * @ensures positive: implies(value >= 0, result >= 0)
 */
export const round1 = (value: number) => Math.round(value * 10) / 10;

/**
 * The size of the canvas inside its margins, never negative.
 * @requires Number.isFinite(size) && Number.isFinite(margin)
 * @ensures positive: result >= 0
 * @ensures inside: implies(margin >= 0 && size >= 0, result <= size)
 */
export function insideMargin(size: number, margin: number): number {
  return Math.max(0, size - margin);
}

/**
 * Mirrors a pixel in a rectangle that is laid out from right to left.
 * @requires Math.abs(rectX) <= 1e6 && 0 <= width && width <= 1e6 && Math.abs(x) <= 1e7
 * @ensures left: implies(rectX === 0 && x === 0, result === width)
 */
export function mirrorX(rectX: number, width: number, x: number): number {
  return rectX + rectX + width - x;
}

/**
 * @ensures implies(align === 'left', result === 'right') && implies(align === 'right', result === 'left')
 * @ensures implies(align === 'center', result === 'center')
 */
export function mirrorAlign(align: 'center' | 'left' | 'right'): 'center' | 'left' | 'right' {
  if (align === 'center') {
    return align;
  }
  return align === 'right' ? 'left' : 'right';
}

/**
 * @requires !Number.isNaN(margin)
 * @ensures nan: implies(Number.isNaN(x) || Number.isNaN(y), !result)
 * @ensures before: implies(x <= xMin - margin || y <= yMin - margin, !result)
 * @ensures behind: implies(x >= xMax + margin || y >= yMax + margin, !result)
 */
export function isPointIn(x: number, y: number, xMin: number, xMax: number, yMin: number, yMax: number, margin: number): boolean {
  return x > xMin - margin && x < xMax + margin && y > yMin - margin && y < yMax + margin;
}

/**
 * The next nice number: 1, 2, 5 or 10.
 * @requires 0 < fraction && fraction < 10
 * @ensures atLeast: result >= fraction
 * @ensures nice: result === 1 || result === 2 || result === 5 || result === 10
 * @ensures closest: implies(result === 2, fraction > 1) && implies(result === 5, fraction > 2) && implies(result === 10, fraction > 5)
 */
export function niceStep(fraction: number): number {
  return fraction <= 1 ? 1 : fraction <= 2 ? 2 : fraction <= 5 ? 5 : 10;
}

/**
 * How far a side of the clip area is outside the chart area. Without clipping the side is the edge of the chart.
 * @requires Number.isFinite(side) && Number.isFinite(edge) && Number.isFinite(clip)
 * @ensures off: implies(disabled, result === edge)
 * @ensures on: implies(!disabled && clip === 0, result === side)
 */
export function clipSide(disabled: boolean, side: number, edge: number, clip: number): number {
  return disabled ? edge : side + clip;
}

/**
 * The padding of both sides together.
 * @requires Math.abs(a) <= 1e9 && Math.abs(b) <= 1e9
 * @ensures positive: implies(a >= 0 && b >= 0, result >= a && result >= b)
 */
export function bothSides(a: number, b: number): number {
  return a + b;
}

/**
 * The value plus its grace. A zero is kept if the scale begins at zero.
 * @requires Math.abs(value) <= 1e9 && Math.abs(add) <= 1e9
 * @ensures zero: implies(beginAtZero && value === 0, result === 0)
 * @ensures none: implies(add === 0, result === value)
 */
export function keepZero(value: number, add: number, beginAtZero: boolean): number {
  return beginAtZero && value === 0 ? 0 : value + add;
}

/**
 * The visible index range: `start` and the number of elements up to `end`, limited to the existing ones.
 * @numeric int
 * @requires 0 <= start && start <= count && Math.abs(end) <= 1e9 && count <= 1e9
 * @ensures positive: result >= 0
 * @ensures inside: start + result <= count
 * @ensures none: implies(end <= start, result === 0)
 * @ensures all: implies(end >= count, result === count - start)
 */
export function visibleCount(start: number, end: number, count: number): number {
  return Math.max(start, Math.min(count, end)) - start;
}

/**
 * The height of a canvas with the given aspect ratio, never negative.
 * @requires Number.isFinite(width) && width >= 0 && Number.isFinite(height)
 * @requires aspectRatio === 0 || aspectRatio >= 0.01 && aspectRatio <= 100
 * @ensures positive: result >= 0
 * @ensures free: implies(aspectRatio === 0 && height >= 0, result === height)
 */
export function aspectHeight(width: number, height: number, aspectRatio: number): number {
  return Math.max(0, aspectRatio ? Math.floor(width / aspectRatio) : height);
}

/**
 * The line height in pixels of a value with its unit.
 * @requires Number.isFinite(value) && Number.isFinite(size)
 * @ensures pixels: implies(unit === 'px', result === value)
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
 * @numeric int
 * @requires 0 <= index && 0 < count
 * @ensures range: 0 <= result && result < count
 * @ensures same: implies(index < count, result === index)
 */
export function wrapIndex(index: number, count: number): number {
  return index % count;
}
