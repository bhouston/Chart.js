type BarEnds = {start: number, end: number, min: number, max: number};
type Traits = {chunk: number, start: number};

/**
 * The end of a floating bar that is closer to zero, and the other end.
 */
export function floatBarEnds(startValue: number, endValue: number): Readonly<BarEnds> {
  const min = Math.min(startValue, endValue);
  const max = Math.max(startValue, endValue);
  if (Math.abs(min) > Math.abs(max)) {
    return {start: max, end: min, min, max};
  }
  return {start: min, end: max, min, max};
}

/**
 * The size of all bars of a category, and where they start.
 */
export function fitCategoryTraits(pixel: number, min: number, categoryPercentage: number, stackCount: number): Readonly<Traits> {
  const size = min * categoryPercentage;
  return {chunk: size / stackCount, start: pixel - (size / 2)};
}

export function fixedCategoryTraits(pixel: number, thickness: number, stackCount: number): Readonly<Traits> {
  const size = thickness * stackCount;
  return {chunk: size / stackCount, start: pixel - (size / 2)};
}

/**
 * The smallest distance of two pixels. The same pixel twice does not count.
 */
export function minSampleSize(min: number, curr: number, prev: number): number {
  return Math.min(min, Math.abs(curr - prev) || min);
}

export function swap(orig: string, v1: string, v2: string): string {
  return orig === v1 ? v2 : orig === v2 ? v1 : orig;
}

export function startEnd(v: string, start: string, end: string): string {
  return v === 'start' ? start : v === 'end' ? end : v;
}

/**
 * The side of the edge. A reversed bar starts at the opposite side.
 */
export function parseEdge(edge: string, a: string, b: string, reverse: boolean): string {
  if (reverse) {
    return startEnd(swap(edge, a, b), b, a);
  }
  return startEnd(edge, a, b);
}

/**
 * Whether a bar points against the direction in which its values usually increase.
 */
export function isReversedBar(horizontal: boolean, base: number, value: number): boolean {
  return horizontal ? base > value : base < value;
}

/**
 * How much a bar is enlarged to hide the gap to the next bar.
 */
export function autoInflateAmount(ratio: number): number {
  return ratio === 1 ? 0.33 : 0;
}

/**
 * The part of the circle for a value.
 */
export function valueCircumference(value: number, total: number, turn: number): number {
  if (total > 0 && !isNaN(value)) {
    return turn * (Math.abs(value) / total);
  }
  return 0;
}

/**
 * The largest radius in an area, minus the space around it.
 */
export function maxRadius(width: number, height: number, spacing: number): number {
  return Math.max((Math.min(width, height) - spacing) / 2, 0);
}

export function cutoutRadius(outerRadius: number, cutout: number): number {
  return Math.max(outerRadius * cutout, 0);
}

/**
 * The larger one of two optional widths and a maximum.
 */
export function maxOption(max: number, width: number, hoverWidth: number): number {
  return Math.max(max, width || 0, hoverWidth || 0);
}

/**
 * How far a line and its first and last point reach over the chart area.
 */
export function lineOverflow(border: number, first: number, last: number): number {
  return Math.max(border, first, last) / 2;
}

/**
 * Whether the line stops before a point, because the gap to the previous one is too long.
 */
export function isGap(value: number, previous: number, maxGapLength: number): boolean {
  return Math.abs(value - previous) > maxGapLength;
}

/**
 * The size of a ring, relative to the other rings.
 */
export function ringWeight(weight: number): number {
  return Math.max(weight, 0);
}

/**
 * The radius that is left inside a ring.
 */
export function ringInnerRadius(outer: number, length: number): number {
  return Math.max(outer - length, 0);
}
