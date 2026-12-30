type XY = {x: number, y: number};
export type ControlledXY = {x: number, y: number, cp1x: number, cp1y: number, cp2x: number, cp2y: number};

/**
 * @private
 * @ensures startX: implies(t === 0 && Number.isFinite(p2.x - p1.x), result.x === p1.x)
 * @ensures startY: implies(t === 0 && Number.isFinite(p2.y - p1.y), result.y === p1.y)
 */
export function _pointInLine(p1: XY, p2: XY, t: number, _mode?: string): Readonly<XY> { // eslint-disable-line @typescript-eslint/no-unused-vars
  return {
    x: p1.x + t * (p2.x - p1.x),
    y: p1.y + t * (p2.y - p1.y)
  };
}

/**
 * @private
 * @requires Number.isFinite(p2.x - p1.x) && Number.isFinite(t) && Number.isFinite(p1.y) && Number.isFinite(p2.y)
 * @ensures step: result.y === p1.y || result.y === p2.y
 * @ensures middle: implies(mode === 'middle', result.y === (t < 0.5 ? p1.y : p2.y))
 * @ensures start: implies(t === 0, result.x === p1.x && result.y === p1.y)
 * @ensures end: implies(t === 1, result.y === p2.y)
 */
export function _steppedInterpolation(
  p1: XY,
  p2: XY,
  t: number,
  mode?: string
): Readonly<XY> {
  return {
    x: p1.x + t * (p2.x - p1.x),
    y: mode === 'middle' ? t < 0.5 ? p1.y : p2.y
      : mode === 'after' ? t < 1 ? p1.y : p2.y
        : t > 0 ? p2.y : p1.y
  };
}

/**
 * @private
 */
export function _bezierInterpolation(p1: ControlledXY, p2: ControlledXY, t: number, _mode?: string): Readonly<XY> { // eslint-disable-line @typescript-eslint/no-unused-vars
  const cp1 = {x: p1.cp2x, y: p1.cp2y};
  const cp2 = {x: p2.cp1x, y: p2.cp1y};
  const a = _pointInLine(p1, cp1, t);
  const b = _pointInLine(cp1, cp2, t);
  const c = _pointInLine(cp2, p2, t);
  const d = _pointInLine(a, b, t);
  const e = _pointInLine(b, c, t);
  return _pointInLine(d, e, t);
}
