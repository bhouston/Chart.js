import {PI, TAU, HALF_PI} from './helpers.math.js';

/**
 * @ensures result === (t === 0 || t === 1)
 */
const atEdge = (t: number) => t === 0 || t === 1;
function elasticIn(t: number, s: number, p: number) {
  t -= 1;
  return -(Math.pow(2, 10 * t) * Math.sin((t - s) * TAU / p));
}
const elasticOut = (t: number, s: number, p: number) => Math.pow(2, -10 * t) * Math.sin((t - s) * TAU / p) + 1;

/**
 * @requires 0 <= t && t <= 1
 * @ensures start: implies(t === 0, result === 0)
 * @ensures end: implies(t === 1, result === 1)
 * @ensures range: 0 <= result && result <= 1
 */
const linear = (t: number) => t;

/**
 * @requires 0 <= t && t <= 1
 * @ensures start: implies(t === 0, result === 0)
 * @ensures end: implies(t === 1, result === 1)
 * @ensures range: 0 <= result && result <= 1
 */
const easeInQuad = (t: number) => t * t;

/**
 * @requires 0 <= t && t <= 1
 * @ensures start: implies(t === 0, result === 0)
 * @ensures end: implies(t === 1, result === 1)
 */
const easeOutQuad = (t: number) => -t * (t - 2);

/**
 * @requires 0 <= t && t <= 1
 * @ensures start: implies(t === 0, result === 0)
 * @ensures end: implies(t === 1, result === 1)
 */
function easeInOutQuad(t: number) {
  t /= 0.5;
  if (t < 1) {
    return 0.5 * t * t;
  }
  t -= 1;
  return -0.5 * (t * (t - 2) - 1);
}

/**
 * @requires 0 <= t && t <= 1
 * @ensures start: implies(t === 0, result === 0)
 * @ensures end: implies(t === 1, result === 1)
 * @ensures range: 0 <= result && result <= 1
 */
const easeInCubic = (t: number) => t * t * t;

/**
 * @requires 0 <= t && t <= 1
 * @ensures start: implies(t === 0, result === 0)
 * @ensures end: implies(t === 1, result === 1)
 */
function easeOutCubic(t: number) {
  t -= 1;
  return t * t * t + 1;
}

/**
 * @requires 0 <= t && t <= 1
 * @ensures start: implies(t === 0, result === 0)
 */
function easeInOutCubic(t: number) {
  t /= 0.5;
  if (t < 1) {
    return 0.5 * t * t * t;
  }
  t -= 2;
  return 0.5 * (t * t * t + 2);
}

/**
 * @requires 0 <= t && t <= 1
 * @ensures start: implies(t === 0, result === 0)
 * @ensures end: implies(t === 1, result === 1)
 */
const easeInQuart = (t: number) => t * t * t * t;

/**
 * @requires 0 <= t && t <= 1
 * @ensures start: implies(t === 0, result === 0)
 * @ensures end: implies(t === 1, result === 1)
 */
function easeOutQuart(t: number) {
  t -= 1;
  return -(t * t * t * t - 1);
}

/**
 * @requires 0 <= t && t <= 1
 * @ensures start: implies(t === 0, result === 0)
 */
function easeInOutQuart(t: number) {
  t /= 0.5;
  if (t < 1) {
    return 0.5 * t * t * t * t;
  }
  t -= 2;
  return -0.5 * (t * t * t * t - 2);
}

/**
 * @requires 0 <= t && t <= 1
 * @ensures start: implies(t === 0, result === 0)
 * @ensures end: implies(t === 1, result === 1)
 */
const easeInQuint = (t: number) => t * t * t * t * t;

/**
 * @requires 0 <= t && t <= 1
 * @ensures start: implies(t === 0, result === 0)
 * @ensures end: implies(t === 1, result === 1)
 */
function easeOutQuint(t: number) {
  t -= 1;
  return t * t * t * t * t + 1;
}

function easeInOutQuint(t: number) {
  t /= 0.5;
  if (t < 1) {
    return 0.5 * t * t * t * t * t;
  }
  t -= 2;
  return 0.5 * (t * t * t * t * t + 2);
}

/**
 * @requires 0 <= t && t <= 1
 * @ensures start: implies(t === 0, result === 0)
 */
const easeInSine = (t: number) => -Math.cos(t * HALF_PI) + 1;

/**
 * @requires 0 <= t && t <= 1
 * @ensures start: implies(t === 0, result === 0)
 * @ensures range: result <= 1
 */
const easeOutSine = (t: number) => Math.sin(t * HALF_PI);

/**
 * @requires 0 <= t && t <= 1
 * @ensures start: implies(t === 0, result === 0)
 */
const easeInOutSine = (t: number) => -0.5 * (Math.cos(PI * t) - 1);

/**
 * @requires 0 <= t && t <= 1
 * @ensures start: implies(t === 0, result === 0)
 * @ensures end: implies(t === 1, result === 1)
 * @ensures range: 0 <= result && result <= 1
 */
const easeInExpo = (t: number) => (t === 0) ? 0 : Math.pow(2, 10 * (t - 1));

/**
 * @requires 0 <= t && t <= 1
 * @ensures start: implies(t === 0, result === 0)
 * @ensures end: implies(t === 1, result === 1)
 * @ensures range: 0 <= result && result <= 1
 */
const easeOutExpo = (t: number) => (t === 1) ? 1 : -Math.pow(2, -10 * t) + 1;

/**
 * @requires 0 <= t && t <= 1
 * @ensures start: implies(t === 0, result === 0)
 * @ensures end: implies(t === 1, result === 1)
 * @ensures range: 0 <= result && result <= 1
 */
const easeInOutExpo = (t: number) => atEdge(t) ? t : t < 0.5
  ? 0.5 * Math.pow(2, 10 * (t * 2 - 1))
  : 0.5 * (-Math.pow(2, -10 * (t * 2 - 1)) + 2);

/**
 * @requires 0 <= t && t <= 1
 * @ensures end: implies(t === 1, result === 1)
 */
const easeInCirc = (t: number) => (t >= 1) ? t : -(Math.sqrt(1 - t * t) - 1);

function easeOutCirc(t: number) {
  t -= 1;
  return Math.sqrt(1 - t * t);
}

function easeInOutCirc(t: number) {
  t /= 0.5;
  if (t < 1) {
    return -0.5 * (Math.sqrt(1 - t * t) - 1);
  }
  t -= 2;
  return 0.5 * (Math.sqrt(1 - t * t) + 1);
}

const easeInElastic = (t: number) => atEdge(t) ? t : elasticIn(t, 0.075, 0.3);

const easeOutElastic = (t: number) => atEdge(t) ? t : elasticOut(t, 0.075, 0.3);

function easeInOutElastic(t: number) {
  const s = 0.1125;
  const p = 0.45;
  return atEdge(t) ? t :
    t < 0.5
      ? 0.5 * elasticIn(t * 2, s, p)
      : 0.5 + 0.5 * elasticOut(t * 2 - 1, s, p);
}

/**
 * @requires 0 <= t && t <= 1
 * @ensures start: implies(t === 0, result === 0)
 */
function easeInBack(t: number) {
  const s = 1.70158;
  return t * t * ((s + 1) * t - s);
}

/**
 * @requires 0 <= t && t <= 1
 * @ensures end: implies(t === 1, result === 1)
 */
function easeOutBack(t: number) {
  const s = 1.70158;
  t -= 1;
  return t * t * ((s + 1) * t + s) + 1;
}

/**
 * @requires 0 <= t && t <= 1
 * @ensures start: implies(t === 0, result === 0)
 * @ensures end: implies(t === 1, result === 1)
 */
function easeInOutBack(t: number) {
  const s = 1.70158 * 1.525;
  t /= 0.5;
  if (t < 1) {
    return 0.5 * (t * t * ((s + 1) * t - s));
  }
  t -= 2;
  return 0.5 * (t * t * ((s + 1) * t + s) + 2);
}

/**
 * @requires 0 <= t && t <= 1
 * @ensures end: implies(t === 1, result === 1)
 * @ensures start: implies(t === 0, result === 0)
 */
const easeInBounce = (t: number) => 1 - easeOutBounce(1 - t);

/**
 * @requires 0 <= t && t <= 1
 * @ensures start: implies(t === 0, result === 0)
 * @ensures end: implies(t === 1, result === 1)
 */
function easeOutBounce(t: number) {
  const m = 7.5625;
  const d = 2.75;
  if (t < (1 / d)) {
    return m * t * t;
  }
  if (t < (2 / d)) {
    t -= 1.5 / d;
    return m * t * t + 0.75;
  }
  if (t < (2.5 / d)) {
    t -= 2.25 / d;
    return m * t * t + 0.9375;
  }
  t -= 2.625 / d;
  return m * t * t + 0.984375;
}

/**
 * @requires 0 <= t && t <= 1
 * @ensures start: implies(t === 0, result === 0)
 * @ensures end: implies(t === 1, result === 1)
 */
const easeInOutBounce = (t: number) => (t < 0.5)
  ? easeInBounce(t * 2) * 0.5
  : easeOutBounce(t * 2 - 1) * 0.5 + 0.5;

/**
 * Easing functions adapted from Robert Penner's easing equations.
 * @namespace Chart.helpers.easing.effects
 * @see http://www.robertpenner.com/easing/
 */
const effects = {
  linear,
  easeInQuad,
  easeOutQuad,
  easeInOutQuad,
  easeInCubic,
  easeOutCubic,
  easeInOutCubic,
  easeInQuart,
  easeOutQuart,
  easeInOutQuart,
  easeInQuint,
  easeOutQuint,
  easeInOutQuint,
  easeInSine,
  easeOutSine,
  easeInOutSine,
  easeInExpo,
  easeOutExpo,
  easeInOutExpo,
  easeInCirc,
  easeOutCirc,
  easeInOutCirc,
  easeInElastic,
  easeOutElastic,
  easeInOutElastic,
  easeInBack,
  easeOutBack,
  easeInOutBack,
  easeInBounce,
  easeOutBounce,
  easeInOutBounce,
} as const;

export type EasingFunction = keyof typeof effects

export default effects;
