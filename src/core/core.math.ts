type Range = {min: number, max: number};
type Span = {start: number, end: number};
type Lookup = {lo: number, hi: number};

/**
 * Returns the index that the element `index` has after `move` elements are added at `start`,
 * or after `-move` elements are removed there. Returns null for a removed element.
 * @numeric int
 * @requires 0 <= start && start <= index && index <= 1e9 && Math.abs(move) <= 1e9
 * @requires move > 0 || move === -1
 * @ensures added: implies(move > 0, result === index + move)
 * @ensures removed: implies(move < 0 && index === start, result === null)
 * @ensures kept: implies(move < 0 && index > start, result === index - 1)
 */
export function movedIndex(index: number, start: number, move: number): number | null {
  return move > 0 || index > start ? index + move : null;
}

/**
 * @ensures implies(position === 'top' || position === 'bottom', result)
 * @ensures implies(position === 'left' || position === 'right' || position === 'chartArea', !result)
 * @ensures implies(result, position === 'top' || position === 'bottom' || axis === 'x')
 */
export function positionIsHorizontal(position: string, axis?: string): boolean {
  return position === 'top' || position === 'bottom' ||
    (position !== 'left' && position !== 'right' && position !== 'chartArea' && axis === 'x');
}

/**
 * @ensures implies(align === 'left', result === 'right') && implies(align === 'right', result === 'left')
 * @ensures implies(align !== 'left' && align !== 'right', result === align)
 */
export function reverseAlign(align: 'left' | 'right' | 'center'): 'left' | 'right' | 'center' {
  return align === 'left' ? 'right' : align === 'right' ? 'left' : align;
}

/**
 * @requires 0 <= ticksLength && ticksLength <= 1e9 && 0 <= maxTicksLimit
 * @ensures limited: implies(maxTicksLimit > 0, result <= maxTicksLimit)
 * @ensures none: implies(maxTicksLimit === 0, result === ticksLength)
 * @ensures exists: result <= ticksLength
 */
export function getTicksLimit(ticksLength: number, maxTicksLimit: number): number {
  return Math.min(maxTicksLimit || ticksLength, ticksLength);
}

/**
 * The position that is `offset` away from the side at the start or the end of a scale, towards the inside.
 * @requires Math.abs(value) <= 1e9 && 0 <= offset && offset <= 1e9
 * @ensures implies(atStart, result >= value)
 * @ensures implies(!atStart, result <= value)
 */
export function offsetFromEdge(value: number, atStart: boolean, offset: number): number {
  if (atStart) {
    return value + offset;
  }
  return value - offset;
}

/**
 * @requires !Number.isNaN(tickLength)
 * @ensures implies(drawTicks, result === tickLength) && implies(!drawTicks, result === 0)
 */
export function tickMarkLength(drawTicks: boolean, tickLength: number): number {
  return drawTicks ? tickLength : 0;
}

/**
 * @requires 0 <= lines && lines <= 1e6 && 0 <= lineHeight && lineHeight <= 1e6 && 0 <= padding && padding <= 1e6
 * @ensures none: implies(lines === 0, result === padding)
 */
export function textBlockHeight(lines: number, lineHeight: number, padding: number): number {
  return (lines * lineHeight) + padding;
}

/**
 * The decimal of a pixel in a scale from `start` with the given `length`.
 * @requires Number.isFinite(pixel) && Number.isFinite(start) && length > 0
 * @ensures start: implies(pixel === start, result === (reverse ? 1 : 0))
 */
export function pixelToDecimal(pixel: number, start: number, length: number, reverse: boolean): number {
  const offset = pixel - start;
  /** @assert implies(pixel === start, offset === 0) */
  const decimal = offset / length;
  /** @assert implies(pixel === start, decimal === 0) */
  return reverse ? 1 - decimal : decimal;
}

/**
 * @requires 0 <= decimal && decimal <= 1 && Number.isFinite(start) && Number.isFinite(length)
 * @ensures start: implies(decimal === (reverse ? 1 : 0), result === start)
 */
export function decimalToPixel(decimal: number, start: number, length: number, reverse: boolean): number {
  if (reverse) {
    decimal = 1 - decimal;
  }

  return start + decimal * length;
}

/**
 * The value that the bars and the areas of a scale start from: 0, or the bound that is closest to 0.
 * @requires min <= max
 * @ensures inRange: min <= result && result <= max
 * @ensures zero: implies(min <= 0 && 0 <= max, result === 0)
 * @ensures closest: implies(min > 0, result === min) && implies(max < 0, result === max)
 */
export function baseValue(min: number, max: number): number {
  return min < 0 && max < 0 ? max :
    min > 0 && max > 0 ? min :
      0;
}

/**
 * The top of the box behind a label.
 * @requires Number.isFinite(top) && Number.isFinite(height)
 * @ensures implies(baseline === 'middle', result === top - height / 2)
 * @ensures implies(baseline === 'bottom', result === top - height)
 * @ensures implies(baseline === 'top', result === top)
 */
export function backdropTop(top: number, height: number, baseline: string): number {
  if (baseline === 'middle') {
    return top - height / 2;
  }
  if (baseline === 'bottom') {
    return top - height;
  }
  return top;
}

/**
 * The left side of the box behind a label.
 * @requires Number.isFinite(left) && Number.isFinite(width)
 * @ensures implies(align === 'center', result === left - width / 2)
 * @ensures implies(align === 'right', result === left - width)
 * @ensures implies(align === 'left', result === left)
 */
export function backdropLeft(left: number, width: number, align: string): number {
  if (align === 'center') {
    return left - width / 2;
  }
  if (align === 'right') {
    return left - width;
  }
  return left;
}

/**
 * The minimum and maximum of the range, in order, when only one of them is set by the user.
 * @requires !Number.isNaN(min) && !Number.isNaN(max)
 * @ensures ordered: implies(minDefined !== maxDefined, result.min <= result.max)
 * @ensures user: implies(minDefined, result.min === min || maxDefined) && implies(maxDefined, result.max === max || minDefined)
 * @ensures same: implies(min <= max, result.min === min && result.max === max)
 */
export function orderRange(min: number, max: number, minDefined: boolean, maxDefined: boolean): Readonly<Range> {
  min = maxDefined && min > max ? max : min;
  max = minDefined && min > max ? min : max;
  return {min, max};
}

/**
 * How far the text of a label below the scale is from the ticks.
 * @requires 0 <= lineHeight && lineHeight <= 1e6 && 0 <= highest && highest <= 1e6 && 0 <= lineCount && lineCount <= 1e6
 * @ensures near: implies(crossAlign === 'near' || rotated, result === lineHeight / 2)
 * @ensures center: implies(crossAlign === 'center' && !rotated && lineCount === 0, result === highest / 2)
 */
export function bottomLabelOffset(crossAlign: string, rotated: boolean, lineHeight: number, lineCount: number, highest: number): number {
  if (crossAlign === 'near' || rotated) {
    return lineHeight / 2;
  }
  if (crossAlign === 'center') {
    return highest / 2 - (lineCount / 2) * lineHeight;
  }
  return highest - lineCount * lineHeight;
}

/**
 * @ensures rotated: implies(rotated, result === (position === 'top' ? 'left' : 'right'))
 * @ensures start: implies(!rotated && align === 'start', result === 'left')
 * @ensures end: implies(!rotated && align === 'end', result === 'right')
 * @ensures center: implies(!rotated && align === 'center', result === 'center')
 */
export function xLabelAlignment(position: string, align: string, rotated: boolean): 'left' | 'right' | 'center' | 'inner' {
  if (rotated) {
    return position === 'top' ? 'left' : 'right';
  }

  if (align === 'start') {
    return 'left';
  } else if (align === 'end') {
    return 'right';
  } else if (align === 'inner') {
    return 'inner';
  }

  return 'center';
}

/**
 * @requires 0 <= firstHeight && 0 <= lastHeight && Number.isFinite(firstHeight) && Number.isFinite(lastHeight)
 * @ensures positive: result.start >= 0 && result.end >= 0
 * @ensures start: implies(align === 'start', result.start === 0 && result.end === firstHeight)
 * @ensures end: implies(align === 'end', result.start === lastHeight && result.end === 0)
 */
export function verticalPadding(firstHeight: number, lastHeight: number, align: string): Readonly<Span> {
  if (align === 'start') {
    return {start: 0, end: firstHeight};
  }
  if (align === 'end') {
    return {start: lastHeight, end: 0};
  }
  return {start: lastHeight / 2, end: firstHeight / 2};
}

/**
 * @requires Number.isFinite(first) && Number.isFinite(last)
 * @ensures start: implies(align === 'start', result.start === 0 && result.end === last)
 * @ensures end: implies(align === 'end', result.start === first && result.end === 0)
 * @ensures inner: implies(align === 'inner', result.start === 0 && result.end === 0)
 * @ensures center: implies(align === 'center', result.start === first / 2 && result.end === last / 2)
 */
export function horizontalPadding(first: number, last: number, align: string): Readonly<Span> {
  if (align === 'start') {
    return {start: 0, end: last};
  }
  if (align === 'end') {
    return {start: first, end: 0};
  }
  if (align === 'inner') {
    return {start: 0, end: 0};
  }
  return {start: first / 2, end: last / 2};
}

/**
 * The room that the first or the last label needs outside the scale, when the scale becomes narrower by it.
 * @requires Number.isFinite(label) && Number.isFinite(padding) && Number.isFinite(width) && Number.isFinite(offset) && offset < width
 * @ensures positive: !(result < 0)
 */
export function edgePadding(label: number, offset: number, padding: number, width: number): number {
  return Math.max((label - offset + padding) * width / (width - offset), 0);
}

/**
 * The part of the chart area that a box in a stack takes. All boxes with the weight 0 share it equally.
 * @requires 0 <= stackWeight && stackWeight <= total && 0 < total && total <= 1e6
 * @ensures none: implies(stackWeight === 0, result === 1)
 */
export function stackShare(stackWeight: number, total: number): number {
  return (stackWeight / total) || 1;
}

/**
 * @requires 0 <= padA && padA <= 1e6 && 0 <= padB && padB <= 1e6 && Math.abs(areaA) <= 1e6 && Math.abs(areaB) <= 1e6
 * @ensures area: implies(areaA >= padA && areaB >= padB, result === areaA + areaB)
 * @ensures padding: implies(areaA <= padA && areaB <= padB, result === padA + padB)
 */
export function combinedMax(padA: number, areaA: number, padB: number, areaB: number): number {
  return Math.max(padA, areaA) + Math.max(padB, areaB);
}

/**
 * The room that is left inside the outer size.
 * @requires !Number.isNaN(outer) && Number.isFinite(taken)
 * @ensures positive: result >= 0
 * @ensures inside: implies(outer >= 0 && taken >= 0, result <= outer)
 */
export function remaining(outer: number, taken: number): number {
  return Math.max(0, outer - taken);
}

/**
 * How much the chart area has to move for the padding.
 * @requires Number.isFinite(maxPadding) && Number.isFinite(area) && Number.isFinite(maxPadding - area)
 * @ensures positive: result >= 0
 * @ensures none: (result === 0) === (area >= maxPadding)
 */
export function paddingChange(maxPadding: number, area: number): number {
  return Math.max(maxPadding - area, 0);
}

/**
 * The widest a vertical box may become, so that all of them take at most half of the chart.
 * @requires Number.isFinite(available) && count >= 1
 * @ensures none: implies(available === 0, result === 0)
 */
export function maxBoxWidth(available: number, count: number): number {
  return available / 2 / count;
}

/**
 * Orders by weight, and by index if the weights are the same.
 * @requires Number.isFinite(indexA) && Number.isFinite(indexB) && Number.isFinite(weightA) && Number.isFinite(weightB)
 * @ensures lighter: implies(weightA < weightB, result < 0)
 * @ensures heavier: implies(weightA > weightB, result > 0)
 * @ensures index: implies(weightA === weightB && indexA < indexB, result < 0)
 */
export function compareWeights(weightA: number, indexA: number, weightB: number, indexB: number): number {
  if (weightA === weightB) {
    return indexA - indexB;
  }
  return weightA - weightB;
}

/**
 * @requires 0 <= factor && factor <= 1 && Math.abs(from) <= 1e9 && Math.abs(to) <= 1e9
 * @ensures start: implies(factor === 0, result === from)
 */
export function mixNumbers(from: number, to: number, factor: number): number {
  return from + (to - from) * factor;
}

/**
 * @ensures implies(factor > 0.5, result === to) && implies(!(factor > 0.5), result === from)
 */
export function mixBooleans(from: boolean, to: boolean, factor: number): boolean {
  return factor > 0.5 ? to : from;
}

/**
 * The position in an animation that runs forwards and then backwards in a loop. `rounds` is below 2.
 * @requires 0 <= rounds && rounds < 2
 * @ensures range: 0 <= result && result <= 1
 * @ensures forwards: implies(rounds <= 1, result === rounds)
 * @ensures ended: implies(!loop && rounds > 1, result === 1)
 * @ensures backwards: implies(loop && rounds > 1, result === 2 - rounds)
 */
export function animationFactor(rounds: number, loop: boolean): number {
  const factor = loop && rounds > 1 ? 2 - rounds : rounds;
  return Math.min(1, Math.max(0, factor));
}

/**
 * @requires Number.isFinite(remain) && Number.isFinite(duration)
 * @ensures positive: implies(duration >= 0, result >= 0)
 */
export function updatedDuration(remain: number, duration: number): number {
  return Math.floor(Math.max(remain, duration));
}

/**
 * @ensures ended: implies(same, !result)
 * @ensures running: implies(!same && (loop || elapsed < duration), result)
 * @ensures result === (!same && (loop || elapsed < duration))
 */
export function isAnimating(same: boolean, loop: boolean, elapsed: number, duration: number): boolean {
  return !same && (loop || (elapsed < duration));
}

/**
 * How much the scale may be overflown at its start and its end. A limit of the user leaves no overflow.
 * @ensures min: implies(minDefined, (reverse ? result.end : result.start) === 0)
 * @ensures max: implies(maxDefined, (reverse ? result.start : result.end) === 0)
 * @ensures free: implies(!minDefined && !maxDefined && Number.isFinite(allowedOverflow), result.start === allowedOverflow && result.end === allowedOverflow)
 */
export function scaleClip(minDefined: boolean, maxDefined: boolean, reverse: boolean, allowedOverflow: number): Readonly<Span> {
  const min = minDefined ? 0 : allowedOverflow;
  const max = maxDefined ? 0 : allowedOverflow;
  return {
    start: reverse ? max : min,
    end: reverse ? min : max
  };
}

/**
 * @ensures result === (mode === 'reset' || mode === 'none')
 */
export const isDirectUpdateMode = (mode: string) => mode === 'reset' || mode === 'none';

/**
 * Whether a value is stacked on top of another value: in the mode 'single' always, otherwise if the signs are the same.
 * @requires Number.isFinite(value) && Number.isFinite(otherValue)
 * @ensures zero: implies(value === 0, result)
 * @ensures sameSign: implies(!singleMode && value !== 0, result === (value > 0 && otherValue > 0 || value < 0 && otherValue < 0))
 */
export function isStackedOn(value: number, otherValue: number, singleMode: boolean): boolean {
  return singleMode || value === 0 || value > 0 && otherValue > 0 || value < 0 && otherValue < 0;
}

/**
 * @ensures result === (positive && value > 0 || !positive && value < 0)
 */
export function isOnSide(value: number, positive: boolean): boolean {
  return (positive && value > 0) || (!positive && value < 0);
}

/**
 * The spacing from the ticks with a label to the next one, at least one tick.
 * @requires 0 <= length && length <= 1e9 && 1 <= ticksLimit && ticksLimit <= 1e9
 * @ensures atLeast: result >= 1
 */
export function tickSpacing(length: number, ticksLimit: number): number {
  return Math.max(length / ticksLimit, 1);
}

/**
 * How many labels of the given length fit on the axis and on the chart.
 */
export function fittingLabels(length: number, maxLength: number, tickLength: number, offset: boolean): number {
  return Math.floor(Math.min(length / tickLength + (offset ? 0 : 1), maxLength / tickLength));
}

/**
 * The number of decimals that show a tick interval: `logDelta` is the base 10 logarithm of the interval.
 * @ensures range: 0 <= result && result <= 20
 * @ensures whole: implies(logDelta >= 0, result === 0)
 * @ensures fallback: implies(Number.isNaN(logDelta), result === 1)
 */
export function decimalsForLog(logDelta: number): number {
  return isNaN(logDelta) ? 1 : Math.max(Math.min(-1 * Math.floor(logDelta), 20), 0);
}

/**
 * Whether all ticks are small or there are huge numbers.
 * @requires !Number.isNaN(first) && !Number.isNaN(last)
 * @ensures implies(result, Math.abs(first) < 1e-4 && Math.abs(last) < 1e-4 || Math.abs(first) > 1e15 || Math.abs(last) > 1e15)
 * @ensures implies(!result, Math.abs(first) >= 1e-4 || Math.abs(last) >= 1e-4)
 */
export function needsScientific(first: number, last: number): boolean {
  const maxTick = Math.max(Math.abs(first), Math.abs(last));
  return maxTick < 1e-4 || maxTick > 1e+15;
}

/**
 * The axis of a position: 'x' at the top and the bottom, 'y' at the left and the right.
 * @ensures implies(position === 'top' || position === 'bottom', result === 'x')
 * @ensures implies(position === 'left' || position === 'right', result === 'y')
 * @ensures implies(result === 'x', position === 'top' || position === 'bottom')
 */
export function axisFromPosition(position: string): 'x' | 'y' | undefined {
  if (position === 'top' || position === 'bottom') {
    return 'x';
  }
  if (position === 'left' || position === 'right') {
    return 'y';
  }
}

/**
 * @ensures result === (id === 'x' || id === 'y' || id === 'r' ? id : undefined)
 */
export function idMatchesAxis(id: string): string | undefined {
  if (id === 'x' || id === 'y' || id === 'r') {
    return id;
  }
}

/**
 * @ensures index: implies(axis === indexAxis, result === '_index_')
 * @ensures value: implies(axis !== indexAxis, result === '_value_')
 */
export function getDefaultScaleIDFromAxis(axis: string, indexAxis: string): string {
  return axis === indexAxis ? '_index_' : '_value_';
}

/**
 * @requires indexAxis === 'x' || indexAxis === 'y'
 * @ensures index: implies(id === '_index_', result === indexAxis)
 * @ensures value: implies(id === '_value_', result === (indexAxis === 'x' ? 'y' : 'x'))
 * @ensures other: implies(id !== '_index_' && id !== '_value_', result === id)
 */
export function getAxisFromDefaultScaleID(id: string, indexAxis: 'x' | 'y'): string {
  if (id === '_index_') {
    return indexAxis;
  }
  if (id === '_value_') {
    return indexAxis === 'x' ? 'y' : 'x';
  }
  return id;
}

/**
 * The indexes of the elements in a range, from the ones found for its lower end to the ones found for its upper end.
 * The elements for the lower end must not come after the ones for the upper end, as they do on a reversed axis.
 * @numeric int
 * @requires 0 <= startLo && startLo <= startHi && 0 <= endLo && endLo <= endHi && startLo <= endLo && startHi <= endHi
 * @ensures lower: result.lo <= startLo && startHi <= result.hi
 * @ensures upper: result.lo <= endLo && endHi <= result.hi
 */
export function rangeIndexes(startLo: number, startHi: number, endLo: number, endHi: number): Readonly<Lookup> {
  return {lo: startLo, hi: endHi};
}

/**
 * The step from one measured label to the next. Each label is measured if the limit is not below the number of labels.
 * @numeric int
 * @requires 0 < length && length <= 1e9 && 0 <= limit && limit <= 1e9
 * @requires limit === 0 || limit >= length
 * @ensures positive: result >= 0
 * @ensures each: implies(length > 0, result === 1)
 */
export function labelSizeStep(length: number, limit: number): number {
  return Math.floor(length / Math.min(limit || length, length));
}
