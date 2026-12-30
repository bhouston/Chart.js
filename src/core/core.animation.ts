import effects from '../helpers/helpers.easing.js';
import {resolve} from '../helpers/helpers.options.js';
import {color as helpersColor} from '../helpers/helpers.color.js';
import {animationFactor, isAnimating, mixBooleans, mixNumbers, updatedDuration} from './core.math.js';
import type {AnyObject} from '../types/basic.js';

const transparent = 'transparent';
const interpolators = {
  boolean(from: boolean, to: boolean, factor: number) {
    return mixBooleans(from, to, factor);
  },
  color(from: string, to: string, factor: number) {
    const c0 = helpersColor(from || transparent);
    const c1 = c0.valid && helpersColor(to || transparent);
    return c1 && c1.valid
      ? c1.mix(c0, factor).hexString()
      : to;
  },
  number(from: number, to: number, factor: number) {
    return mixNumbers(from, to, factor);
  }
};

export default class Animation {
  /** @internal */
  declare _active: boolean;
  /** @internal */
  declare _cancelled: boolean;
  /** @internal */
  declare _fn: (from: unknown, to: unknown, factor: number) => unknown;
  /** @internal */
  declare _easing: (t: number) => number;
  /** @internal */
  declare _start: number;
  /** @internal */
  declare _duration: number;
  /** @internal */
  declare _total: number;
  /** @internal */
  declare _loop: boolean;
  /** @internal */
  declare _target: AnyObject;
  /** @internal */
  declare _prop: string;
  /** @internal */
  declare _from: unknown;
  declare _to: unknown;
  /** @internal */
  declare _promises: {res: () => void, rej: () => void}[];

  constructor(cfg: AnyObject, target: AnyObject, prop: string, to?: unknown, date = Date.now()) {
    const currentValue = target[prop];

    to = resolve([cfg.to, to, currentValue, cfg.from]);
    const from = resolve([cfg.from, currentValue, to]);

    this._active = true;
    this._cancelled = false;
    this._fn = cfg.fn || interpolators[cfg.type || typeof from];
    this._easing = effects[cfg.easing] || effects.linear;
    this._start = Math.floor(date + (cfg.delay || 0));
    this._duration = this._total = Math.floor(cfg.duration);
    this._loop = !!cfg.loop;
    this._target = target;
    this._prop = prop;
    this._from = from;
    this._to = to;
    this._promises = undefined;
  }

  active(): boolean {
    return this._active;
  }

  update(cfg: AnyObject, to: unknown, date: number): void {
    if (this._active) {
      this._notify(false);

      const currentValue = this._target[this._prop];
      const elapsed = date - this._start;
      const remain = this._duration - elapsed;
      this._start = date;
      this._duration = updatedDuration(remain, cfg.duration);
      this._total += elapsed;
      this._loop = !!cfg.loop;
      this._to = resolve([cfg.to, to, currentValue, cfg.from]);
      this._from = resolve([cfg.from, currentValue, to]);
    }
  }

  cancel(): void {
    if (this._active) {
      // update current evaluated value, for smoother animations
      this.tick(Date.now());
      this._active = false;
      this._cancelled = true;
      this._notify(false);
    }
  }

  tick(date: number): void {
    const elapsed = date - this._start;
    const duration = this._duration;
    const prop = this._prop;
    const from = this._from;
    const loop = this._loop;
    const to = this._to;

    this._active = isAnimating(from === to, loop, elapsed, duration);

    if (!this._active) {
      this._target[prop] = to;
      this._notify(true);
      return;
    }

    if (elapsed < 0) {
      this._target[prop] = from;
      return;
    }

    const factor = this._easing(animationFactor((elapsed / duration) % 2, loop));

    this._target[prop] = this._fn(from, to, factor);
  }

  wait(): Promise<void> {
    const promises = this._promises || (this._promises = []);
    return new Promise<void>((res, rej) => {
      promises.push({res, rej});
    });
  }

  /** @internal */
  _notify(resolved: boolean): void {
    const method = resolved ? 'res' : 'rej';
    const promises = this._promises || [];
    this._promises = undefined;
    for (let i = 0; i < promises.length; i++) {
      promises[i][method]();
    }
  }
}
