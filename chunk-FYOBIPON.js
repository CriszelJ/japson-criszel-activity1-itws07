import {
  __spreadValues
} from "./chunk-PAXKX5KU.js";

// node_modules/@ionic/core/components/p-TXPDHL13.js
var t = class {
  id;
  name;
  disableScroll;
  ctrl;
  priority;
  constructor(t3, s3, i3, e2, h) {
    this.id = s3, this.name = i3, this.disableScroll = h, this.priority = 1e6 * e2 + s3, this.ctrl = t3;
  }
  canStart() {
    return !!this.ctrl && this.ctrl.canStart(this.name);
  }
  start() {
    return !!this.ctrl && this.ctrl.start(this.name, this.id, this.priority);
  }
  capture() {
    if (!this.ctrl) return false;
    const t3 = this.ctrl.capture(this.name, this.id, this.priority);
    return t3 && this.disableScroll && this.ctrl.disableScroll(this.id), t3;
  }
  release() {
    this.ctrl && (this.ctrl.release(this.id), this.disableScroll && this.ctrl.enableScroll(this.id));
  }
  destroy() {
    this.release(), this.ctrl = void 0;
  }
};
var s = class {
  id;
  disable;
  disableScroll;
  ctrl;
  constructor(t3, s3, i3, e2) {
    this.id = s3, this.disable = i3, this.disableScroll = e2, this.ctrl = t3;
  }
  block() {
    if (this.ctrl) {
      if (this.disable) for (const t3 of this.disable) this.ctrl.disableGesture(t3, this.id);
      this.disableScroll && this.ctrl.disableScroll(this.id);
    }
  }
  unblock() {
    if (this.ctrl) {
      if (this.disable) for (const t3 of this.disable) this.ctrl.enableGesture(t3, this.id);
      this.disableScroll && this.ctrl.enableScroll(this.id);
    }
  }
  destroy() {
    this.unblock(), this.ctrl = void 0;
  }
};
var i = "backdrop-no-scroll";
var e = new class {
  gestureId = 0;
  requestedStart = /* @__PURE__ */ new Map();
  disabledGestures = /* @__PURE__ */ new Map();
  disabledScroll = /* @__PURE__ */ new Set();
  capturedId;
  createGesture(s3) {
    return new t(this, this.newID(), s3.name, s3.priority ?? 0, !!s3.disableScroll);
  }
  createBlocker(t3 = {}) {
    return new s(this, this.newID(), t3.disable, !!t3.disableScroll);
  }
  start(t3, s3, i3) {
    return this.canStart(t3) ? (this.requestedStart.set(s3, i3), true) : (this.requestedStart.delete(s3), false);
  }
  capture(t3, s3, i3) {
    if (!this.start(t3, s3, i3)) return false;
    const e2 = this.requestedStart;
    let h = -1e4;
    if (e2.forEach(((t4) => {
      h = Math.max(h, t4);
    })), h === i3) {
      this.capturedId = s3, e2.clear();
      const i4 = new CustomEvent("ionGestureCaptured", { detail: { gestureName: t3 } });
      return document.dispatchEvent(i4), true;
    }
    return e2.delete(s3), false;
  }
  release(t3) {
    this.requestedStart.delete(t3), this.capturedId === t3 && (this.capturedId = void 0);
  }
  disableGesture(t3, s3) {
    let i3 = this.disabledGestures.get(t3);
    void 0 === i3 && (i3 = /* @__PURE__ */ new Set(), this.disabledGestures.set(t3, i3)), i3.add(s3);
  }
  enableGesture(t3, s3) {
    const i3 = this.disabledGestures.get(t3);
    void 0 !== i3 && i3.delete(s3);
  }
  disableScroll(t3) {
    this.disabledScroll.add(t3), 1 === this.disabledScroll.size && document.body.classList.add(i);
  }
  enableScroll(t3) {
    this.disabledScroll.delete(t3), 0 === this.disabledScroll.size && document.body.classList.remove(i);
  }
  canStart(t3) {
    return void 0 === this.capturedId && !this.isDisabled(t3);
  }
  isCaptured() {
    return void 0 !== this.capturedId;
  }
  isScrollDisabled() {
    return this.disabledScroll.size > 0;
  }
  isDisabled(t3) {
    const s3 = this.disabledGestures.get(t3);
    return !!(s3 && s3.size > 0);
  }
  newID() {
    return this.gestureId++, this.gestureId;
  }
}();

// node_modules/@ionic/core/components/p-UIBJkZf8.js
var t2 = (e2, t3, o2, n2) => {
  const r2 = { capture: false, passive: !!n2.passive };
  let s3, i3;
  return e2.__zone_symbol__addEventListener ? (s3 = "__zone_symbol__addEventListener", i3 = "__zone_symbol__removeEventListener") : (s3 = "addEventListener", i3 = "removeEventListener"), e2[s3](t3, o2, r2), () => {
    e2[i3](t3, o2, r2);
  };
};
var o = (e2) => e2 instanceof Document ? e2 : e2.ownerDocument;
var n = (n2) => {
  let c = false, a = false, d = true, u = false;
  const v = __spreadValues({ direction: "x", passive: true, maxAngle: 40, threshold: 10 }, n2), l = v.canStart, m = v.onWillStart, p = v.onStart, f = v.onEnd, _ = v.notCaptured, h = v.onMove, y = v.threshold, D = v.passive, b = v.blurOnStart, L = { type: "pan", startX: 0, startY: 0, startTime: 0, currentX: 0, currentY: 0, velocityX: 0, velocityY: 0, deltaX: 0, deltaY: 0, currentTime: 0, event: void 0, data: void 0 }, X = ((e2, t3, o2) => {
    const n3 = o2 * (Math.PI / 180), r2 = "x" === e2, s3 = Math.cos(n3), i3 = t3 * t3;
    let c2 = 0, a2 = 0, d2 = false, u2 = 0;
    return { start(e3, t4) {
      c2 = e3, a2 = t4, u2 = 0, d2 = true;
    }, detect(e3, t4) {
      if (!d2) return false;
      const o3 = e3 - c2, n4 = t4 - a2, v2 = o3 * o3 + n4 * n4;
      if (v2 < i3) return false;
      const l2 = Math.sqrt(v2), m2 = (r2 ? o3 : n4) / l2;
      return u2 = m2 > s3 ? 1 : m2 < -s3 ? -1 : 0, d2 = false, true;
    }, isGesture: () => 0 !== u2, getDirection: () => u2 };
  })(v.direction, v.threshold, v.maxAngle), x = e.createGesture({ name: n2.gestureName, priority: n2.gesturePriority, disableScroll: n2.disableScroll }), E = () => {
    c && (u = false, h && h(L));
  }, Y = () => !!x.capture() && (c = true, d = false, L.startX = L.currentX, L.startY = L.currentY, L.startTime = L.currentTime, m ? m(L).then(M) : M(), true), M = () => {
    b && (() => {
      if ("undefined" != typeof document) {
        const e2 = document.activeElement;
        e2?.blur && e2.blur();
      }
    })(), p && p(L), d = true;
  }, T = () => {
    c = false, a = false, u = false, d = true, x.release();
  }, g = (e2) => {
    const t3 = c, o2 = d;
    T(), o2 && (r(L, e2), t3 ? f && f(L) : _ && _(L));
  }, z = /* @__PURE__ */ ((e2, n3, r2, s3, i3) => {
    let c2, a2, d2, u2, v2, l2, m2, p2 = 0;
    const f2 = (o2) => {
      p2 = Date.now() + 2e3, n3(o2) && (!a2 && r2 && (a2 = t2(e2, "touchmove", r2, i3)), d2 || (d2 = t2(o2.target, "touchend", h2, i3)), u2 || (u2 = t2(o2.target, "touchcancel", h2, i3)));
    }, _2 = (s4) => {
      p2 > Date.now() || n3(s4) && (!l2 && r2 && (l2 = t2(o(e2), "mousemove", r2, i3)), m2 || (m2 = t2(o(e2), "mouseup", y2, i3)));
    }, h2 = (e3) => {
      D2(), s3 && s3(e3);
    }, y2 = (e3) => {
      b2(), s3 && s3(e3);
    }, D2 = () => {
      a2 && a2(), d2 && d2(), u2 && u2(), a2 = d2 = u2 = void 0;
    }, b2 = () => {
      l2 && l2(), m2 && m2(), l2 = m2 = void 0;
    }, L2 = () => {
      D2(), b2();
    }, X2 = (o2 = true) => {
      o2 ? (c2 || (c2 = t2(e2, "touchstart", f2, i3)), v2 || (v2 = t2(e2, "mousedown", _2, i3))) : (c2 && c2(), v2 && v2(), c2 = v2 = void 0, L2());
    };
    return { enable: X2, stop: L2, destroy: () => {
      X2(false), s3 = r2 = n3 = void 0;
    } };
  })(v.el, ((e2) => {
    const t3 = i2(e2);
    return !(a || !d) && (s2(e2, L), L.startX = L.currentX, L.startY = L.currentY, L.startTime = L.currentTime = t3, L.velocityX = L.velocityY = L.deltaX = L.deltaY = 0, L.event = e2, (!l || false !== l(L)) && (x.release(), !!x.start() && (a = true, 0 === y ? Y() : (X.start(L.startX, L.startY), true))));
  }), ((e2) => {
    c ? !u && d && (u = true, r(L, e2), requestAnimationFrame(E)) : (r(L, e2), X.detect(L.currentX, L.currentY) && (X.isGesture() && Y() || A()));
  }), g, { passive: D }), A = () => {
    T(), z.stop(), _ && _(L);
  };
  return { enable(e2 = true) {
    e2 || (c && g(void 0), T()), z.enable(e2);
  }, destroy() {
    x.destroy(), z.destroy();
  } };
};
var r = (e2, t3) => {
  if (!t3) return;
  const o2 = e2.currentX, n2 = e2.currentY, r2 = e2.currentTime;
  s2(t3, e2);
  const c = e2.currentX, a = e2.currentY, d = (e2.currentTime = i2(t3)) - r2;
  if (d > 0 && d < 100) {
    const t4 = (a - n2) / d;
    e2.velocityX = (c - o2) / d * 0.7 + 0.3 * e2.velocityX, e2.velocityY = 0.7 * t4 + 0.3 * e2.velocityY;
  }
  e2.deltaX = c - e2.startX, e2.deltaY = a - e2.startY, e2.event = t3;
};
var s2 = (e2, t3) => {
  let o2 = 0, n2 = 0;
  if (e2) {
    const t4 = e2.changedTouches;
    if (t4 && t4.length > 0) {
      const e3 = t4[0];
      o2 = e3.clientX, n2 = e3.clientY;
    } else void 0 !== e2.pageX && (o2 = e2.pageX, n2 = e2.pageY);
  }
  t3.currentX = o2, t3.currentY = n2;
};
var i2 = (e2) => e2.timeStamp || Date.now();

export {
  i,
  e,
  n
};
//# sourceMappingURL=chunk-FYOBIPON.js.map
