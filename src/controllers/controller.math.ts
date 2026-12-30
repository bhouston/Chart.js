type BarEnds = {start: number, end: number, min: number, max: number};
type Traits = {chunk: number, start: number};

/**
 * The end of a floating bar that is closer to zero, and the other end.
 * @requires !Number.isNaN(startValue) && !Number.isNaN(endValue)
 * @ensures order: result.min <= result.max && Math.abs(result.start) <= Math.abs(result.end)
 * @ensures ends: result.min === startValue && result.max === endValue || result.min === endValue && result.max === startValue
 * @ensures same: result.start === result.min && result.end === result.max || result.start === result.max && result.end === result.min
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
 * @requires Number.isFinite(pixel) && Number.isFinite(min) && Number.isFinite(categoryPercentage) && stackCount >= 1
 * @ensures none: implies(min === 0, result.start === pixel && result.chunk === 0)
 */
export function fitCategoryTraits(pixel: number, min: number, categoryPercentage: number, stackCount: number): Readonly<Traits> {
  const size = min * categoryPercentage;
  return {chunk: size / stackCount, start: pixel - (size / 2)};
}

/**
 * @requires Number.isFinite(pixel) && Number.isFinite(thickness) && 1 <= stackCount && stackCount <= 1e3
 * @ensures none: implies(thickness === 0, result.start === pixel && result.chunk === 0)
 */
export function fixedCategoryTraits(pixel: number, thickness: number, stackCount: number): Readonly<Traits> {
  const size = thickness * stackCount;
  return {chunk: size / stackCount, start: pixel - (size / 2)};
}

/**
 * The smallest distance of two pixels. The same pixel twice does not count.
 * @requires min > 0 && Number.isFinite(curr) && Number.isFinite(prev)
 * @ensures positive: result > 0 && result <= min
 * @ensures same: implies(curr === prev, result === min)
 */
export function minSampleSize(min: number, curr: number, prev: number): number {
  return Math.min(min, Math.abs(curr - prev) || min);
}

/**
 * @ensures implies(orig === v1, result === v2) && implies(orig === v2, result === v1)
 * @ensures implies(orig !== v1 && orig !== v2, result === orig)
 */
export function swap(orig: string, v1: string, v2: string): string {
  return orig === v1 ? v2 : orig === v2 ? v1 : orig;
}

/**
 * @ensures implies(v === 'start', result === start) && implies(v === 'end', result === end)
 * @ensures implies(v !== 'start' && v !== 'end', result === v)
 */
export function startEnd(v: string, start: string, end: string): string {
  return v === 'start' ? start : v === 'end' ? end : v;
}

/**
 * The side of the edge. A reversed bar starts at the opposite side.
 * @requires a !== b && a !== 'start' && a !== 'end' && b !== 'start' && b !== 'end'
 * @ensures start: implies(edge === 'start', result === (reverse ? b : a))
 * @ensures end: implies(edge === 'end', result === (reverse ? a : b))
 * @ensures side: implies(edge === a, result === (reverse ? b : a)) && implies(edge === b, result === (reverse ? a : b))
 */
export function parseEdge(edge: string, a: string, b: string, reverse: boolean): string {
  if (reverse) {
    return startEnd(swap(edge, a, b), b, a);
  }
  return startEnd(edge, a, b);
}

/**
 * Whether a bar points against the direction in which its values usually increase.
 * @ensures horizontal: implies(horizontal, result === (base > value))
 * @ensures vertical: implies(!horizontal, result === (base < value))
 */
export function isReversedBar(horizontal: boolean, base: number, value: number): boolean {
  return horizontal ? base > value : base < value;
}

/**
 * How much a bar is enlarged to hide the gap to the next bar.
 * @ensures implies(ratio === 1, result === 0.33) && implies(ratio !== 1, result === 0)
 */
export function autoInflateAmount(ratio: number): number {
  return ratio === 1 ? 0.33 : 0;
}

/**
 * The part of the circle for a value.
 * @requires turn > 6 && turn < 7
 * @requires Number.isNaN(value) || Math.abs(value) <= total
 * @ensures none: implies(Number.isNaN(value) || !(total > 0), result === 0)
 * @ensures zero: implies(value === 0, result === 0)
 */
export function valueCircumference(value: number, total: number, turn: number): number {
  if (total > 0 && !isNaN(value)) {
    return turn * (Math.abs(value) / total);
  }
  return 0;
}

/**
 * The largest radius in an area, minus the space around it.
 * @requires Number.isFinite(width) && Number.isFinite(height) && Number.isFinite(spacing) && spacing >= 0 && width >= 0 && height >= 0
 * @ensures positive: result >= 0
 * @ensures none: implies(width <= spacing || height <= spacing, result === 0)
 */
export function maxRadius(width: number, height: number, spacing: number): number {
  return Math.max((Math.min(width, height) - spacing) / 2, 0);
}

/**
 * @requires outerRadius >= 0 && Number.isFinite(outerRadius) && Number.isFinite(cutout) && cutout <= 1
 * @ensures positive: result >= 0
 * @ensures none: implies(cutout <= 0, result === 0)
 * @ensures all: implies(cutout === 1, result === outerRadius)
 */
export function cutoutRadius(outerRadius: number, cutout: number): number {
  return Math.max(outerRadius * cutout, 0);
}

/**
 * The larger one of two optional widths and a maximum.
 * @requires max >= 0 && !Number.isNaN(width) && !Number.isNaN(hoverWidth)
 * @ensures result >= max && result >= width && result >= hoverWidth
 * @ensures result === max || result === width || result === hoverWidth
 */
export function maxOption(max: number, width: number, hoverWidth: number): number {
  return Math.max(max, width || 0, hoverWidth || 0);
}

/**
 * How far a line and its first and last point reach over the chart area.
 * @requires Number.isFinite(border) && Number.isFinite(first) && Number.isFinite(last) && border >= 0
 * @ensures positive: result >= 0
 */
export function lineOverflow(border: number, first: number, last: number): number {
  return Math.max(border, first, last) / 2;
}

/**
 * Whether the line stops before a point, because the gap to the previous one is too long.
 * @requires Number.isFinite(value) && Number.isFinite(previous) && maxGapLength >= 0
 * @ensures same: implies(value === previous, !result)
 * @ensures none: implies(maxGapLength === Infinity && Number.isFinite(value - previous), !result)
 */
export function isGap(value: number, previous: number, maxGapLength: number): boolean {
  return Math.abs(value - previous) > maxGapLength;
}

/**
 * The size of a ring, relative to the other rings.
 * @requires !Number.isNaN(weight)
 * @ensures positive: result >= 0
 * @ensures given: implies(weight >= 0, result === weight)
 */
export function ringWeight(weight: number): number {
  return Math.max(weight, 0);
}

/**
 * The radius that is left inside a ring.
 * @requires Number.isFinite(outer - length)
 * @ensures positive: result >= 0
 * @ensures none: implies(length >= outer, result === 0)
 */
export function ringInnerRadius(outer: number, length: number): number {
  return Math.max(outer - length, 0);
}
