// SPDX-License-Identifier: GPL-2.0-or-later
// Der Ring wie im Startknopf von NyuOS: ein Druck, eine Runde. Ab drei schnellen dreht er auf, ab sechs sprühen Funken.
// Ring und Punkt lassen sich einzeln eindrücken. Beide hängen an einer Feder: Gehalten bleiben sie unten, losgelassen schwingen sie zurück.
const COLORS = ["#ff4d8d", "#ff9a3c", "#ffd93b", "#3ddc84", "#38b6ff", "#9b5cff"].map((c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)));
const rainbow = (place) => {
  const at = ((place % 6) + 6) % 6, i = Math.floor(at);
  return `rgb(${COLORS[i].map((v, k) => Math.round(v + (COLORS[(i + 1) % 6][k] - v) * (at - i)))})`;
};
const ease = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t < 0.5 ? 4 * t * t * t : 1 - (2 - 2 * t) ** 3 / 2);
const LONG = 0.6, FAST = 0.45, LEAST = 0.07, calm = matchMedia("(prefers-reduced-motion: reduce)");

// `pad` ist der Rand für Funken, als Vielfaches der Ringgröße
export function ring(canvas, { ink = "#1b1a1f", pad = 0, depth = 0.05 } = {}) {
  const g = canvas.getContext("2d");
  let now = 0, last = -9, count = 0, t = 1, more = 0, spin = false, phase = 0, speed = 0, stop = null, sparks = [], frame = 0, before = 0;
  const spring = (depth) => ({ depth, at: 0, speed: 0, held: false, since: -9 });
  const outer = spring(depth), inner = spring(0.2);
  const isDown = (s) => s.held || now - s.since < LEAST; // Auch ein kurzer Tipp drückt sichtbar ein.
  const swing = (s, dt) => {
    const down = isDown(s);
    for (let left = dt; left > 0; left -= 1 / 240) {
      const part = Math.min(left, 1 / 240);
      s.speed += ((down ? 2600 : 700) * (down - s.at) - (down ? 95 : 24) * s.speed) * part;
      s.at += s.speed * part;
    }
    if (!down && Math.abs(s.at) + Math.abs(s.speed) / 30 < 0.002) s.at = s.speed = 0;
  };
  const burst = (n) => {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * 2 * Math.PI, v = 45 + Math.random() * 75;
      sparks.push({ x: Math.sin(a) * 22, y: -Math.cos(a) * 22, vx: Math.sin(a) * v, vy: -Math.cos(a) * v - 20, born: now, life: 0.45 + Math.random() * 0.4, color: Math.random() * 6 });
    }
  };
  const step = (dt) => {
    now += dt;
    swing(outer, dt), swing(inner, dt);
    if (spin && !stop) {
      phase += speed * dt;
      if (now - last > FAST) {
        const to = Math.ceil(phase + speed * 0.23);
        stop = { from: phase, to, at: now, time: (3 * (to - phase)) / speed };
        if (count >= 6) burst(26);
      }
    } else if (spin) {
      const k = Math.min(1, (now - stop.at) / stop.time);
      phase = stop.from + (stop.to - stop.from) * (1 - (1 - k) ** 3);
      if (k >= 1 || stop.to - phase < 0.004) [spin, speed, t, more] = [false, 0, 0.5, 0];
    } else {
      // Eine angefangene Runde läuft erst zu Ende, nur schneller. Bei der Hälfte ist der Ring ganz bunt, ab da kann er drehen.
      const next = t + (dt / LONG) * (more ? 1.8 : 1);
      if (more === 2 && t < 0.5 && next >= 0.5) [spin, phase, speed, more, t] = [true, 0, Math.min(4.5, 1 + 0.45 * (count - 2)), 0, 0.5];
      else if (next >= 1 && more) [t, more] = [0, more === 2 ? 2 : 0];
      else t = Math.min(1, next);
    }
    sparks = sparks.filter((s) => now - s.born < s.life);
    for (const s of sparks) [s.vy, s.x, s.y] = [s.vy + 150 * dt, s.x + s.vx * dt, s.y + s.vy * dt];
  };
  const draw = () => {
    const box = canvas.clientWidth, dpr = Math.min(2, devicePixelRatio || 1);
    if (canvas.width !== Math.round(box * dpr)) canvas.width = canvas.height = Math.round(box * dpr);
    const unit = canvas.width / (64 * (1 + 2 * pad)), rad = (a) => ((a - 90) * Math.PI) / 180;
    const place = (s) => g.setTransform(unit * (1 - s.depth * s.at), 0, 0, unit * (1 - s.depth * s.at), canvas.width / 2, canvas.height / 2);
    let from = 30 + 360 * phase, length = 360;
    if (!spin) {
      const back = 360 * ease((t - 0.4) / 0.6);
      [from, length] = [30 + back, Math.min(360, 30 + 360 * ease(t / 0.6) - back)];
    }
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, canvas.width, canvas.height);
    place(inner);
    g.lineWidth = 10;
    g.lineCap = "round";
    g.strokeStyle = g.fillStyle = typeof ink === "function" ? ink() : ink;
    g.beginPath(), g.arc(0, 0, 6, 0, 7), g.fill();
    place(outer);
    // Unter dem bunten Bogen bleibt das Dunkle weg, sonst schiene es an dessen geglätteten Kanten durch.
    if (!spin) for (const turn of [-360, 0, 360]) {
      const start = Math.max(94, from + length - 360 + turn), end = Math.min(356, from + turn);
      if (start >= end) continue;
      g.lineCap = "butt";
      g.beginPath(), g.arc(0, 0, 22, rad(start), rad(end)), g.stroke();
      for (const at of [94, 356]) if (at === start || at === end) g.beginPath(), g.arc(22 * Math.cos(rad(at)), 22 * Math.sin(rad(at)), 5, 0, 7), g.fill();
    }
    // Ein einziger Strich mit Verlauf. Er beginnt mitten in der Lücke, damit jede runde Kappe einfarbig ist.
    const gap = 360 - length, colors = 5 + (length - 30) / 330;
    const paint = g.createConicGradient(rad(from - gap / 2), 0, 0);
    for (let i = 0; i <= colors; i++) paint.addColorStop((gap / 2 + (length * i) / colors) / 360, rainbow(i));
    paint.addColorStop(1 - gap / 720, rainbow(colors)), paint.addColorStop(1, rainbow(colors));
    g.strokeStyle = paint;
    g.lineCap = gap ? "round" : "butt";
    g.beginPath(), g.arc(0, 0, 22, rad(from), rad(from + length)), g.stroke();
    g.setTransform(unit, 0, 0, unit, canvas.width / 2, canvas.height / 2);
    for (const s of sparks) {
      const left = 1 - (now - s.born) / s.life;
      g.fillStyle = rainbow(s.color);
      g.globalAlpha = Math.min(1, left * 2);
      g.beginPath(), g.arc(s.x, s.y, 1 + 1.4 * left, 0, 7), g.fill();
    }
    g.globalAlpha = 1;
  };
  const tick = (time) => {
    step(Math.min(0.05, (time - before) / 1000));
    before = time;
    draw();
    const moves = (s) => (isDown(s) ? now - s.since < LEAST || Math.abs(s.at - 1) > 0.001 || Math.abs(s.speed) > 0.01 : s.at || s.speed);
    frame = spin || t < 1 || sparks.length || moves(outer) || moves(inner) ? requestAnimationFrame(tick) : 0;
  };
  new ResizeObserver(draw).observe(canvas);
  draw();
  const wake = () => { if (!frame) [before, frame] = [performance.now(), requestAnimationFrame(tick)]; };
  const turn = () => {
    count = now - last < FAST ? count + 1 : 1;
    last = now;
    if (spin) [stop, speed] = [null, Math.min(4.5, speed + 0.45)];
    else if (t < 1) more = count < 3 ? 1 : 2;
    else [t, more] = [0, count < 3 ? 0 : 2];
    if (count >= 6) burst(8);
  };
  return {
    // Neu malen, wenn sich die Farbe geändert hat. `ink` darf dafür auch eine Funktion sein.
    draw,
    // Was liegt unter der Maus? Nur, wo wirklich etwas gezeichnet ist, dazu ein schmaler Rand für Finger.
    find(event) {
      const box = canvas.getBoundingClientRect(), unit = box.width / (64 * (1 + 2 * pad)), edge = event.pointerType === "touch" ? 2 : 0.5;
      const x = (event.clientX - box.left - box.width / 2) / unit, y = (event.clientY - box.top - box.height / 2) / unit, far = Math.hypot(x, y);
      if (far <= 6 + edge) return "inner";
      if (Math.abs(far - 22) > 5 + edge) return null;
      const angle = ((Math.atan2(x, -y) * 180) / Math.PI + 360) % 360;
      const on = (from, to) => {
        const near = angle >= from && angle <= to;
        return near || [from, to].some((a) => Math.hypot(x - Math.sin((a * Math.PI) / 180) * 22, y + Math.cos((a * Math.PI) / 180) * 22) <= 5 + edge);
      };
      return spin || t < 1 || on(94, 356) || on(30, 60) ? "outer" : null;
    },
    down(...parts) {
      if (calm.matches) return;
      for (const part of parts) Object.assign(part === "inner" ? inner : outer, { held: true, since: now });
      wake();
    },
    // `turns`: Der Druck zählt, der Ring dreht seine Runde.
    up(turns) {
      if (calm.matches) return;
      if (turns) turn();
      inner.held = outer.held = false;
      wake();
    },
  };
}
