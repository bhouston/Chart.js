type HitBox = {left: number, width: number};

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
 */
export function sectionHeight(lines: number, lineHeight: number, spacing: number): number {
  const text = lines * lineHeight;
  const gaps = (lines - 1) * spacing;
  return text + gaps;
}

export function colorBoxOffset(boxHeight: number, lineHeight: number): number {
  return boxHeight < lineHeight ? (lineHeight - boxHeight) / 2 : 0;
}

/**
 * The opacity that is drawn. An animation that ends very close to 0 is complete.
 */
export function visibleOpacity(opacity: number): number {
  return Math.abs(opacity) < 1e-3 ? 0 : opacity;
}

/**
 * The height of a legend box: never higher than the font in the point style.
 */
export function legendBoxHeight(boxHeight: number, fontSize: number, usePointStyle: boolean): number {
  return usePointStyle ? Math.min(boxHeight, fontSize) : boxHeight;
}

export function legendBoxWidth(boxWidth: number, fontSize: number, usePointStyle: boolean, pointStyleWidth: number): number {
  return usePointStyle ? pointStyleWidth || Math.min(boxWidth, fontSize) : boxWidth;
}

/**
 * Whether two legend items stand for the same dataset and data index.
 */
export function sameLegendItem(datasetA: number | undefined, indexA: number | undefined, datasetB: number | undefined, indexB: number | undefined): boolean {
  return datasetA === datasetB && indexA === indexB;
}

/**
 * Covers both the symbol and the aligned text in LTR coordinates.
 */
export function coverSymbolAndText(x: number, boxWidth: number, textLeft: number, textWidth: number): Readonly<HitBox> {
  const left = Math.min(x, textLeft);
  return {left, width: Math.max(x + boxWidth, textLeft + textWidth) - left};
}

/**
 * How far the text is to the left of its anchor.
 */
export function textStartOffset(textAlign: string, textWidth: number): number {
  return textAlign === 'center' ? textWidth / 2 : textAlign === 'right' ? textWidth : 0;
}

/**
 * Whether the next item goes to a new row or column. The first item always stays.
 */
export function needsNewLine(index: number, used: number, size: number, padding: number, limit: number): boolean {
  return index > 0 && used + size + 2 * padding > limit;
}

/**
 * The limit of the legend: the smaller one of the space and the option, if there is one.
 */
export function legendLimit(available: number, option: number): number {
  return Math.min(available, option || Infinity);
}

/**
 * The dataset that a relative or absolute fill index stands for, or false.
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

export function isAscending(value: number, previous: number): boolean {
  return value >= previous;
}

/**
 * The column of pixels that a point is in. `ratio` is its position between the first point, 0, and the last one, 1.
 */
export function pixelColumn(ratio: number, width: number): number {
  return (ratio * width) | 0;
}

/**
 * The area of the triangle of a point, the last selected point and the average of the next bucket.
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
 */
export function colorIndex(index: number, count: number): number {
  return index % count;
}
