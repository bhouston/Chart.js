type Range = {min: number, max: number};
type Span = {start: number, end: number};
type Offsets = {start: number, end: number, factor: number};

/**
 * A scale range that is never empty: the range of a single value is widened on both sides, except at a limit of the user.
 */
export function tickRange(min: number, max: number, beginAtZero: boolean, minDefined: boolean, maxDefined: boolean): Readonly<Range> {
  if (beginAtZero) {
    if (min < 0 && max < 0) {
      max = maxDefined ? max : 0;
    } else if (min > 0 && max > 0) {
      min = minDefined ? min : 0;
    }
  }

  if (min === max) {
    const offset = max === 0 ? 1 : Math.abs(max * 0.05);
    max = maxDefined ? max : max + offset;
    if (!beginAtZero) {
      min = minDefined ? min : min - offset;
    }
  }
  return {min, max};
}

/**
 * The number of ticks: at most the limit of the user, if there is one.
 */
export function limitedTickCount(available: number, limit: number): number {
  return limit ? Math.min(limit, available) : available;
}

/**
 * How many ticks a range has with the given step.
 */
export function stepTickCount(min: number, max: number, stepSize: number): number {
  return Math.ceil(max / stepSize) - Math.floor(min / stepSize) + 1;
}

/**
 * Half of the distance between two ticks, the room before the first and after the last one.
 */
export function halfTickSpace(start: number, end: number, ticks: number): number {
  const space = end - start;
  const count = Math.max(ticks - 1, 1);
  const step = space / count;
  return step / 2;
}

/**
 * The range of a logarithmic scale stays positive.
 */
export function positiveLimit(value: number): number | null {
  return Number.isFinite(value) ? Math.max(0, value) : null;
}

/**
 * The next significand of a logarithmic tick: 1 to 10, then 15 and 20.
 */
export function nextSignificand(significand: number): number {
  if (significand >= 10) {
    return significand < 15 ? 15 : 20;
  }
  return significand + 1;
}

/**
 * The extent of a point label from its anchor: around it, before it or behind it.
 */
export function determineLimits(angle: number, pos: number, size: number, min: number, max: number): Readonly<Span> {
  if (angle === min || angle === max) {
    return {
      start: pos - (size / 2),
      end: pos + (size / 2)
    };
  } else if (angle < min || angle > max) {
    return {
      start: pos - size,
      end: pos
    };
  }

  return {
    start: pos,
    end: pos + size
  };
}

export function getTextAlignForAngle(angle: number): string {
  if (angle === 0 || angle === 180) {
    return 'center';
  } else if (angle < 180) {
    return 'left';
  }

  return 'right';
}

/**
 * The left side of a point label that is aligned to `x`.
 */
export function leftForTextAlign(x: number, w: number, align: string): number {
  if (align === 'right') {
    return x - w;
  }
  if (align === 'center') {
    return x - w / 2;
  }
  return x;
}

/**
 * The top of a point label: above the point in the upper half of the circle, below it in the lower half.
 */
export function yForAngle(y: number, h: number, angle: number): number {
  if (angle === 90 || angle === 270) {
    return y - h / 2;
  }
  if (angle > 270 || angle < 90) {
    return y - h;
  }
  return y;
}

/**
 * How far the radius has to shrink for the part of a label outside the area.
 */
export function labelMovement(outside: number, share: number): number {
  return outside / share;
}

/**
 * How much smaller the drawing area becomes: never more than half of it.
 */
export function reducedArea(drawingArea: number, left: number, right: number, top: number, bottom: number): number {
  return drawingArea - Math.min(drawingArea / 2, Math.max(left, right, top, bottom));
}

/**
 * The number of the closest label.
 */
export function closestIndex(index: number, last: number): number {
  return Math.max(0, Math.min(last, Math.round(index)));
}

/**
 * How many labels a category scale covers, at least 1.
 */
export function categoryRange(count: number, offset: boolean): number {
  return Math.max(count - (offset ? 0 : 1), 1);
}

export function strictRange(min: number, max: number): Readonly<Range> {
  return {min: Math.min(min, max - 1), max: Math.max(min + 1, max)};
}

export function padRange(min: number, max: number, minDefined: boolean, maxDefined: boolean): Readonly<Range> {
  if (min === max && minDefined === maxDefined) {
    return {min: min - 1, max: max + 1};
  }
  if (min >= max && minDefined !== maxDefined) {
    return minDefined ? {min, max: min + 1} : {min: max - 1, max};
  }
  return {min, max};
}

/**
 * The relative space before the first and after the last time.
 */
export function limitOffsets(start: number, end: number, count: number): Readonly<Offsets> {
  const max = offsetLimit(count);
  start = Math.max(0, Math.min(max, start));
  end = Math.max(0, Math.min(max, end));
  return {start, end, factor: 1 / (start + 1 + end)};
}

export function offsetLimit(count: number): number {
  return count < 3 ? 0.5 : 0.25;
}

export function labelCapacity(width: number, size: number): number {
  const capacity = Math.floor(width / size) - 1;
  return capacity > 0 ? capacity : 1;
}

/**
 * The value at `val` on the line through two entries of a table.
 */
export function interpolateEntry(prevSource: number, nextSource: number, prevTarget: number, nextTarget: number, val: number): number {
  const span = nextSource - prevSource;
  return span ? prevTarget + (nextTarget - prevTarget) * (val - prevSource) / span : prevTarget;
}

/**
 * Whether the tick is at the start of the drawn grid.
 */
export function drawsGridLine(index: number, min: number): boolean {
  return index !== 0 || (index === 0 && min < 0);
}
