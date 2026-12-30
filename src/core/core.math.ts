type Range = {min: number, max: number};
type Span = {start: number, end: number};
type Lookup = {lo: number, hi: number};

/**
 * Returns the index that the element `index` has after `move` elements are added at `start`,
 * or after `-move` elements are removed there. Returns null for a removed element.
 */
export function movedIndex(index: number, start: number, move: number): number | null {
  return move > 0 || index > start ? index + move : null;
}

export function positionIsHorizontal(position: string, axis?: string): boolean {
  return position === 'top' || position === 'bottom' ||
    (position !== 'left' && position !== 'right' && position !== 'chartArea' && axis === 'x');
}

export function reverseAlign(align: 'left' | 'right' | 'center'): 'left' | 'right' | 'center' {
  return align === 'left' ? 'right' : align === 'right' ? 'left' : align;
}

export function getTicksLimit(ticksLength: number, maxTicksLimit: number): number {
  return Math.min(maxTicksLimit || ticksLength, ticksLength);
}

/**
 * The position that is `offset` away from the side at the start or the end of a scale, towards the inside.
 */
export function offsetFromEdge(value: number, atStart: boolean, offset: number): number {
  if (atStart) {
    return value + offset;
  }
  return value - offset;
}

export function tickMarkLength(drawTicks: boolean, tickLength: number): number {
  return drawTicks ? tickLength : 0;
}

export function textBlockHeight(lines: number, lineHeight: number, padding: number): number {
  return (lines * lineHeight) + padding;
}

/**
 * The decimal of a pixel in a scale from `start` with the given `length`.
 */
export function pixelToDecimal(pixel: number, start: number, length: number, reverse: boolean): number {
  const offset = pixel - start;
  const decimal = offset / length;
  return reverse ? 1 - decimal : decimal;
}

export function decimalToPixel(decimal: number, start: number, length: number, reverse: boolean): number {
  if (reverse) {
    decimal = 1 - decimal;
  }

  return start + decimal * length;
}

/**
 * The value that the bars and the areas of a scale start from: 0, or the bound that is closest to 0.
 */
export function baseValue(min: number, max: number): number {
  return min < 0 && max < 0 ? max :
    min > 0 && max > 0 ? min :
      0;
}

/**
 * The top of the box behind a label.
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
 */
export function orderRange(min: number, max: number, minDefined: boolean, maxDefined: boolean): Readonly<Range> {
  min = maxDefined && min > max ? max : min;
  max = minDefined && min > max ? min : max;
  return {min, max};
}

/**
 * How far the text of a label below the scale is from the ticks.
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

export function verticalPadding(firstHeight: number, lastHeight: number, align: string): Readonly<Span> {
  if (align === 'start') {
    return {start: 0, end: firstHeight};
  }
  if (align === 'end') {
    return {start: lastHeight, end: 0};
  }
  return {start: lastHeight / 2, end: firstHeight / 2};
}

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
 */
export function edgePadding(label: number, offset: number, padding: number, width: number): number {
  return Math.max((label - offset + padding) * width / (width - offset), 0);
}

/**
 * The part of the chart area that a box in a stack takes. All boxes with the weight 0 share it equally.
 */
export function stackShare(stackWeight: number, total: number): number {
  return (stackWeight / total) || 1;
}

export function combinedMax(padA: number, areaA: number, padB: number, areaB: number): number {
  return Math.max(padA, areaA) + Math.max(padB, areaB);
}

/**
 * The room that is left inside the outer size.
 */
export function remaining(outer: number, taken: number): number {
  return Math.max(0, outer - taken);
}

/**
 * How much the chart area has to move for the padding.
 */
export function paddingChange(maxPadding: number, area: number): number {
  return Math.max(maxPadding - area, 0);
}

/**
 * The widest a vertical box may become, so that all of them take at most half of the chart.
 */
export function maxBoxWidth(available: number, count: number): number {
  return available / 2 / count;
}

/**
 * Orders by weight, and by index if the weights are the same.
 */
export function compareWeights(weightA: number, indexA: number, weightB: number, indexB: number): number {
  if (weightA === weightB) {
    return indexA - indexB;
  }
  return weightA - weightB;
}

export function mixNumbers(from: number, to: number, factor: number): number {
  return from + (to - from) * factor;
}

export function mixBooleans(from: boolean, to: boolean, factor: number): boolean {
  return factor > 0.5 ? to : from;
}

/**
 * The position in an animation that runs forwards and then backwards in a loop. `rounds` is below 2.
 */
export function animationFactor(rounds: number, loop: boolean): number {
  const factor = loop && rounds > 1 ? 2 - rounds : rounds;
  return Math.min(1, Math.max(0, factor));
}

export function updatedDuration(remain: number, duration: number): number {
  return Math.floor(Math.max(remain, duration));
}

export function isAnimating(same: boolean, loop: boolean, elapsed: number, duration: number): boolean {
  return !same && (loop || (elapsed < duration));
}

/**
 * How much the scale may be overflown at its start and its end. A limit of the user leaves no overflow.
 */
export function scaleClip(minDefined: boolean, maxDefined: boolean, reverse: boolean, allowedOverflow: number): Readonly<Span> {
  const min = minDefined ? 0 : allowedOverflow;
  const max = maxDefined ? 0 : allowedOverflow;
  return {
    start: reverse ? max : min,
    end: reverse ? min : max
  };
}

export const isDirectUpdateMode = (mode: string) => mode === 'reset' || mode === 'none';

/**
 * Whether a value is stacked on top of another value: in the mode 'single' always, otherwise if the signs are the same.
 */
export function isStackedOn(value: number, otherValue: number, singleMode: boolean): boolean {
  return singleMode || value === 0 || value > 0 && otherValue > 0 || value < 0 && otherValue < 0;
}

export function isOnSide(value: number, positive: boolean): boolean {
  return (positive && value > 0) || (!positive && value < 0);
}

/**
 * The spacing from the ticks with a label to the next one, at least one tick.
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
 */
export function decimalsForLog(logDelta: number): number {
  return isNaN(logDelta) ? 1 : Math.max(Math.min(-1 * Math.floor(logDelta), 20), 0);
}

/**
 * Whether all ticks are small or there are huge numbers.
 */
export function needsScientific(first: number, last: number): boolean {
  const maxTick = Math.max(Math.abs(first), Math.abs(last));
  return maxTick < 1e-4 || maxTick > 1e+15;
}

/**
 * The axis of a position: 'x' at the top and the bottom, 'y' at the left and the right.
 */
export function axisFromPosition(position: string): 'x' | 'y' | undefined {
  if (position === 'top' || position === 'bottom') {
    return 'x';
  }
  if (position === 'left' || position === 'right') {
    return 'y';
  }
}

export function idMatchesAxis(id: string): string | undefined {
  if (id === 'x' || id === 'y' || id === 'r') {
    return id;
  }
}

export function getDefaultScaleIDFromAxis(axis: string, indexAxis: string): string {
  return axis === indexAxis ? '_index_' : '_value_';
}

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
 */
export function rangeIndexes(startLo: number, startHi: number, endLo: number, endHi: number): Readonly<Lookup> {
  return {lo: startLo, hi: endHi};
}

/**
 * The step from one measured label to the next. Each label is measured if the limit is not below the number of labels.
 */
export function labelSizeStep(length: number, limit: number): number {
  return Math.floor(length / Math.min(limit || length, length));
}
