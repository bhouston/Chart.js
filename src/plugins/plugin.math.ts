type HitBox = {left: number, width: number};

/**
 * @requires y >= 0 && height >= 0 && chartHeight >= height && Number.isFinite(chartHeight)
 * @ensures top: (result === 'top') === (y < height / 2)
 * @ensures bottom: implies(result === 'bottom', y > chartHeight - height / 2)
 * @ensures center: implies(result === 'center', y >= height / 2 && y <= chartHeight - height / 2)
 */
export function determineYAlign(y: number, height: number, chartHeight: number): string {
  if (y < height / 2) {
    return 'top';
  } else if (y > (chartHeight - height / 2)) {
    return 'bottom';
  }
  return 'center';
}

/**
 * Whether the tooltip with its caret reaches over the side of the chart.
 * @requires Number.isFinite(x) && Number.isFinite(width) && Number.isFinite(caret)
 * @ensures left: implies(xAlign === 'left', result === (x + width + caret > chartWidth))
 * @ensures right: implies(xAlign === 'right', result === (x - width - caret < 0))
 * @ensures center: implies(xAlign === 'center', !result)
 */
export function doesNotFitWithAlign(xAlign: string, x: number, width: number, caret: number, chartWidth: number): boolean {
  if (xAlign === 'left' && x + width + caret > chartWidth) {
    return true;
  }
  if (xAlign === 'right' && x - width - caret < 0) {
    return true;
  }
  return false;
}

/**
 * The side of the tooltip that is at the element, before the fit is checked.
 * @requires Number.isFinite(x) && Number.isFinite(middle) && Number.isFinite(width) && width >= 0 && Number.isFinite(chartWidth)
 * @ensures beside: implies(yAlign === 'center', result === (x <= middle ? 'left' : 'right'))
 * @ensures left: implies(yAlign !== 'center' && result === 'left', x <= width / 2)
 * @ensures right: implies(yAlign !== 'center' && result === 'right', x >= chartWidth - width / 2)
 */
export function preferredXAlign(x: number, width: number, middle: number, chartWidth: number, yAlign: string): string {
  if (yAlign === 'center') {
    return x <= middle ? 'left' : 'right';
  } else if (x <= width / 2) {
    return 'left';
  } else if (x >= chartWidth - width / 2) {
    return 'right';
  }
  return 'center';
}

/**
 * The left side of a box that is aligned to `x`.
 * @requires !Number.isNaN(x)
 * @ensures left: implies(xAlign === 'left', result === x)
 * @ensures right: implies(xAlign === 'right' && Number.isFinite(x) && Number.isFinite(width), result === x - width)
 * @ensures center: implies(xAlign === 'center' && Number.isFinite(x) && Number.isFinite(width), result === x - width / 2)
 */
export function alignX(x: number, width: number, xAlign: string): number {
  if (xAlign === 'right') {
    return x - width;
  }
  if (xAlign === 'center') {
    return x - width / 2;
  }
  return x;
}

/**
 * The top side of a box above, below or beside `y`, with room for the caret.
 * @requires Number.isFinite(y) && Number.isFinite(height) && Number.isFinite(paddingAndSize)
 * @ensures top: implies(yAlign === 'top', result === y + paddingAndSize)
 * @ensures bottom: implies(yAlign === 'bottom', result === y - (height + paddingAndSize))
 * @ensures center: implies(yAlign === 'center', result === y - height / 2)
 */
export function alignY(y: number, height: number, yAlign: string, paddingAndSize: number): number {
  if (yAlign === 'top') {
    return y + paddingAndSize;
  }
  if (yAlign === 'bottom') {
    return y - (height + paddingAndSize);
  }
  return y - height / 2;
}

/**
 * Where the text of a tooltip starts.
 * @requires Number.isFinite(x) && Number.isFinite(width) && Number.isFinite(padLeft) && Number.isFinite(padRight)
 * @ensures left: implies(align === 'left', result === x + padLeft)
 * @ensures right: implies(align === 'right', result === x + width - padRight)
 * @ensures center: implies(align === 'center', result === x + width / 2)
 */
export function getAlignedX(x: number, width: number, align: string, padLeft: number, padRight: number): number {
  if (align === 'center') {
    return x + width / 2;
  }
  if (align === 'right') {
    return x + width - padRight;
  }
  return x + padLeft;
}

/**
 * The height of the lines of a section with the space between them.
 * @requires 1 <= lines && lines <= 1e6 && Number.isFinite(lineHeight) && Number.isFinite(spacing)
 * @ensures one: implies(lines === 1, result === lineHeight)
 */
export function sectionHeight(lines: number, lineHeight: number, spacing: number): number {
  const text = lines * lineHeight;
  /** @assert implies(lines === 1, text === lineHeight) */
  const gaps = (lines - 1) * spacing;
  /** @assert implies(lines === 1, gaps === 0) */
  return text + gaps;
}

/**
 * @requires Number.isFinite(lineHeight) && Number.isFinite(boxHeight) && lineHeight >= 0
 * @ensures positive: result >= 0
 * @ensures none: implies(boxHeight >= lineHeight, result === 0)
 */
export function colorBoxOffset(boxHeight: number, lineHeight: number): number {
  return boxHeight < lineHeight ? (lineHeight - boxHeight) / 2 : 0;
}

/**
 * The opacity that is drawn. An animation that ends very close to 0 is complete.
 * @requires !Number.isNaN(opacity)
 * @ensures visible: implies(opacity >= 1e-3, result === opacity)
 * @ensures hidden: implies(Math.abs(opacity) < 1e-3, result === 0)
 */
export function visibleOpacity(opacity: number): number {
  return Math.abs(opacity) < 1e-3 ? 0 : opacity;
}

/**
 * The height of a legend box: never higher than the font in the point style.
 * @requires !Number.isNaN(boxHeight) && !Number.isNaN(fontSize)
 * @ensures style: implies(usePointStyle, result <= fontSize && result <= boxHeight)
 * @ensures box: implies(!usePointStyle, result === boxHeight)
 */
export function legendBoxHeight(boxHeight: number, fontSize: number, usePointStyle: boolean): number {
  return usePointStyle ? Math.min(boxHeight, fontSize) : boxHeight;
}

/**
 * @requires !Number.isNaN(boxWidth) && !Number.isNaN(fontSize) && !Number.isNaN(pointStyleWidth)
 * @ensures box: implies(!usePointStyle, result === boxWidth)
 * @ensures given: implies(usePointStyle && pointStyleWidth !== 0, result === pointStyleWidth)
 * @ensures style: implies(usePointStyle && pointStyleWidth === 0, result <= fontSize && result <= boxWidth)
 */
export function legendBoxWidth(boxWidth: number, fontSize: number, usePointStyle: boolean, pointStyleWidth: number): number {
  return usePointStyle ? pointStyleWidth || Math.min(boxWidth, fontSize) : boxWidth;
}

/**
 * Whether two legend items stand for the same dataset and data index.
 * @ensures result === (datasetA === datasetB && indexA === indexB)
 */
export function sameLegendItem(datasetA: number | undefined, indexA: number | undefined, datasetB: number | undefined, indexB: number | undefined): boolean {
  return datasetA === datasetB && indexA === indexB;
}

/**
 * Covers both the symbol and the aligned text in LTR coordinates.
 * @requires Math.abs(x) <= 1e6 && 0 <= boxWidth && boxWidth <= 1e6 && Math.abs(textLeft) <= 1e6 && 0 <= textWidth && textWidth <= 1e6
 * @ensures left: result.left <= x && result.left <= textLeft && (result.left === x || result.left === textLeft)
 */
export function coverSymbolAndText(x: number, boxWidth: number, textLeft: number, textWidth: number): Readonly<HitBox> {
  const left = Math.min(x, textLeft);
  return {left, width: Math.max(x + boxWidth, textLeft + textWidth) - left};
}

/**
 * How far the text is to the left of its anchor.
 * @requires textWidth >= 0
 * @ensures range: 0 <= result && result <= textWidth
 * @ensures implies(textAlign === 'left', result === 0) && implies(textAlign === 'right', result === textWidth)
 */
export function textStartOffset(textAlign: string, textWidth: number): number {
  return textAlign === 'center' ? textWidth / 2 : textAlign === 'right' ? textWidth : 0;
}

/**
 * Whether the next item goes to a new row or column. The first item always stays.
 * @requires Number.isFinite(used) && Number.isFinite(size) && Number.isFinite(padding)
 * @ensures first: implies(index === 0, !result)
 * @ensures fits: implies(index > 0, result === (used + size + 2 * padding > limit))
 */
export function needsNewLine(index: number, used: number, size: number, padding: number, limit: number): boolean {
  return index > 0 && used + size + 2 * padding > limit;
}

/**
 * The limit of the legend: the smaller one of the space and the option, if there is one.
 * @requires available >= 0 && option >= 0
 * @ensures result <= available
 * @ensures none: implies(option === 0, result === available)
 * @ensures given: implies(option > 0, result <= option)
 */
export function legendLimit(available: number, option: number): number {
  return Math.min(available, option || Infinity);
}

/**
 * The dataset that a relative or absolute fill index stands for, or false.
 * @requires Number.isSafeInteger(index) && 0 <= index && index < count && Number.isSafeInteger(target) && Math.abs(target) <= 1e9 && count <= 1e9
 * @ensures other: result !== index
 * @ensures inside: result === false || (0 <= (result as number) && (result as number) < count)
 */
export function decodeTargetIndex(relative: boolean, index: number, target: number, count: number): number | false {
  if (relative) {
    target = index + target;
  }

  if (target === index || target < 0 || target >= count) {
    return false;
  }

  return target;
}

/**
 * The value that an area of a radial chart is filled to.
 * @ensures start: implies(fill === 'start', Object.is(result, startValue))
 * @ensures end: implies(fill === 'end', Object.is(result, reverse ? min : max))
 * @ensures origin: implies(fill === 'origin', Object.is(result, base))
 */
export function boundaryValue(fill: string, startValue: number, min: number, max: number, reverse: boolean, base: number): number {
  if (fill === 'start') {
    return startValue;
  }
  if (fill === 'end') {
    return reverse ? min : max;
  }
  return base;
}

/**
 * The pixel that an area is filled to: the bottom or the top of a vertical scale.
 * @ensures start: implies(fill === 'start', Object.is(result, bottom))
 * @ensures end: implies(fill === 'end', Object.is(result, top))
 * @ensures origin: implies(fill === 'origin', Object.is(result, base))
 */
export function boundaryPixel(fill: string, bottom: number, top: number, base: number): number {
  if (fill === 'start') {
    return bottom;
  }
  if (fill === 'end') {
    return top;
  }
  return base;
}

/**
 * @ensures result === (value >= previous)
 */
export function isAscending(value: number, previous: number): boolean {
  return value >= previous;
}

/**
 * The column of pixels that a point is in. `ratio` is its position between the first point, 0, and the last one, 1.
 * @requires 0 <= ratio && ratio <= 1 && 0 <= width && width <= 1e6
 * @ensures first: implies(ratio === 0, result === 0)
 * @ensures last: implies(ratio === 1, result === Math.trunc(width))
 */
export function pixelColumn(ratio: number, width: number): number {
  return (ratio * width) | 0;
}

/**
 * The area of the triangle of a point, the last selected point and the average of the next bucket.
 * @ensures positive: !(result < 0)
 */
export function triangleArea(ax: number, ay: number, x: number, y: number, avgX: number, avgY: number): number {
  return 0.5 * Math.abs((ax - avgX) * (y - ay) - (ax - x) * (avgY - ay));
}

/**
 * The average after one more value.
 */
export function nextAverage(average: number, count: number, value: number): number {
  return (count * average + value) / (count + 1);
}

/**
 * The number of the next color.
 * @numeric int
 * @requires 0 <= index && 0 < count
 * @ensures inside: 0 <= result && result < count
 * @ensures same: implies(index < count, result === index)
 */
export function colorIndex(index: number, count: number): number {
  return index % count;
}
