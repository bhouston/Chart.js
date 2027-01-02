type Range = {min: number, max: number};
type Span = {start: number, end: number};
type Offsets = {start: number, end: number, factor: number};

/**
 * A scale range that is never empty: the range of a single value is widened on both sides, except at a limit of the user.
 * @requires min <= max
 * @ensures user: implies(minDefined, result.min === min) && implies(maxDefined, result.max === max)
 * @ensures zero: implies(beginAtZero && min > 0 && !minDefined, result.min === 0) && implies(beginAtZero && max < 0 && !maxDefined, result.max === 0)
 * @ensures kept: implies(min < max && !beginAtZero, result.min === min && result.max === max)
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
 * @requires available >= 0 && limit >= 0
 * @ensures space: result <= available
 * @ensures limited: implies(limit > 0, result <= limit)
 * @ensures none: implies(limit === 0, result === available)
 */
export function limitedTickCount(available: number, limit: number): number {
  return limit ? Math.min(limit, available) : available;
}

/**
 * How many ticks a range has with the given step.
 * @requires Number.isFinite(min) && Number.isFinite(max) && stepSize > 0
 * @ensures one: implies(min === 0 && max === 0, result === 1)
 */
export function stepTickCount(min: number, max: number, stepSize: number): number {
  return Math.ceil(max / stepSize) - Math.floor(min / stepSize) + 1;
}

/**
 * Half of the distance between two ticks, the room before the first and after the last one.
 * @requires Number.isFinite(start) && Number.isFinite(end) && ticks >= 1
 * @ensures none: implies(start === end, result === 0)
 */
export function halfTickSpace(start: number, end: number, ticks: number): number {
  const space = end - start;
  /** @assert implies(start === end, space === 0) */
  const count = Math.max(ticks - 1, 1);
  /** @assert count >= 1 */
  const step = space / count;
  /** @assert implies(space === 0, step === 0) */
  return step / 2;
}

/**
 * The range of a logarithmic scale stays positive.
 * @ensures positive: result === null || result >= 0
 * @ensures none: (result === null) === !Number.isFinite(value)
 * @ensures same: implies(Number.isFinite(value) && value >= 0, result === value)
 */
export function positiveLimit(value: number): number | null {
  return Number.isFinite(value) ? Math.max(0, value) : null;
}

/**
 * The next significand of a logarithmic tick: 1 to 10, then 15 and 20.
 * @numeric int
 * @requires 0 <= significand && significand <= 15
 * @ensures grows: result > significand
 * @ensures steps: implies(significand < 10, result === significand + 1)
 * @ensures end: result <= 20
 */
export function nextSignificand(significand: number): number {
  if (significand >= 10) {
    return significand < 15 ? 15 : 20;
  }
  return significand + 1;
}

/**
 * The extent of a point label from its anchor: around it, before it or behind it.
 * @requires Math.abs(pos) <= 1e6 && 0 <= size && size <= 1e6 && min < max
 * @ensures behind: implies(angle > min && angle < max, result.start === pos)
 * @ensures before: implies(angle < min || angle > max, result.end === pos)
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

/**
 * @requires 0 <= angle && angle <= 360
 * @ensures implies(angle === 0 || angle === 180, result === 'center')
 * @ensures implies(angle > 0 && angle < 180, result === 'left')
 * @ensures implies(angle > 180, result === 'right')
 */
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
 * @requires Number.isFinite(x) && Number.isFinite(w)
 * @ensures left: implies(align === 'left', result === x)
 * @ensures right: implies(align === 'right', result === x - w)
 * @ensures center: implies(align === 'center', result === x - w / 2)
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
 * @requires Number.isFinite(y) && Number.isFinite(h) && 0 <= angle && angle <= 360
 * @ensures side: implies(angle === 90 || angle === 270, result === y - h / 2)
 * @ensures upper: implies(angle < 90 || angle > 270, result === y - h)
 * @ensures lower: implies(angle > 90 && angle < 270, result === y)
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
 * @requires Number.isFinite(outside) && outside >= 0 && share > 0
 * @ensures none: implies(outside === 0, result === 0)
 */
export function labelMovement(outside: number, share: number): number {
  return outside / share;
}

/**
 * How much smaller the drawing area becomes: never more than half of it.
 * @requires drawingArea >= 0 && Number.isFinite(drawingArea) && !Number.isNaN(left) && !Number.isNaN(right) && !Number.isNaN(top) && !Number.isNaN(bottom)
 * @ensures positive: result >= 0
 */
export function reducedArea(drawingArea: number, left: number, right: number, top: number, bottom: number): number {
  return drawingArea - Math.min(drawingArea / 2, Math.max(left, right, top, bottom));
}

/**
 * The number of the closest label.
 * @requires Number.isFinite(index) && Number.isFinite(last) && last >= 0
 * @ensures lower: result >= 0
 * @ensures upper: result <= last
 */
export function closestIndex(index: number, last: number): number {
  return Math.max(0, Math.min(last, Math.round(index)));
}

/**
 * How many labels a category scale covers, at least 1.
 * @requires Number.isSafeInteger(count) && count >= 0
 * @ensures atLeast: result >= 1
 * @ensures offset: implies(offset && count > 0, result === count)
 */
export function categoryRange(count: number, offset: boolean): number {
  return Math.max(count - (offset ? 0 : 1), 1);
}

/**
 * @numeric int
 * @requires Math.abs(min) <= 8.64e15 && Math.abs(max) <= 8.64e15
 * @ensures higher: result.min < result.max
 * @ensures covers: implies(min <= max, result.min <= min && max <= result.max)
 * @ensures same: implies(min < max, result.min === min && result.max === max)
 */
export function strictRange(min: number, max: number): Readonly<Range> {
  return {min: Math.min(min, max - 1), max: Math.max(min + 1, max)};
}

/**
 * @numeric int
 * @requires Math.abs(min) <= 8.64e15 && Math.abs(max) <= 8.64e15
 * @ensures higher: implies(min <= max || minDefined !== maxDefined, result.min < result.max)
 * @ensures user: implies(minDefined && !maxDefined, result.min === min) && implies(maxDefined && !minDefined, result.max === max)
 */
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
 * @requires !Number.isNaN(start) && !Number.isNaN(end)
 * @ensures start: 0 <= result.start && result.start <= 0.5 && implies(count >= 3, result.start <= 0.25)
 * @ensures end: 0 <= result.end && result.end <= 0.5 && implies(count >= 3, result.end <= 0.25)
 */
export function limitOffsets(start: number, end: number, count: number): Readonly<Offsets> {
  const max = offsetLimit(count);
  start = Math.max(0, Math.min(max, start));
  end = Math.max(0, Math.min(max, end));
  return {start, end, factor: 1 / (start + 1 + end)};
}

/**
 * @ensures result === (count < 3 ? 0.5 : 0.25)
 */
export function offsetLimit(count: number): number {
  return count < 3 ? 0.5 : 0.25;
}

/**
 * @requires Number.isFinite(width) && size > 0
 * @ensures atLeast: result >= 1
 */
export function labelCapacity(width: number, size: number): number {
  const capacity = Math.floor(width / size) - 1;
  return capacity > 0 ? capacity : 1;
}

/**
 * The value at `val` on the line through two entries of a table.
 * @requires Number.isFinite(prevSource) && Number.isFinite(nextSource) && !Number.isNaN(prevTarget)
 * @ensures single: implies(prevSource === nextSource, result === prevTarget)
 */
export function interpolateEntry(prevSource: number, nextSource: number, prevTarget: number, nextTarget: number, val: number): number {
  const span = nextSource - prevSource;
  /** @assert implies(prevSource === nextSource, span === 0) */
  return span ? prevTarget + (nextTarget - prevTarget) * (val - prevSource) / span : prevTarget;
}

/**
 * Whether the tick is at the start of the drawn grid.
 * @ensures first: implies(index === 0, result === (min < 0)) && implies(index !== 0, result)
 */
export function drawsGridLine(index: number, min: number): boolean {
  return index !== 0 || (index === 0 && min < 0);
}
