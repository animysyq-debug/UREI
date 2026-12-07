// PART 3 · ТҮН — scenes 20–29 (256.6–371.9)
import { E, registerShot, shake, noise } from '/engine/core.js';
import { P, INK, frame, flicker, motes, snowfall, breath, fogBand, beam, spotDark, chalkText, film, tallies, time247,
  clamp, lerp, ease, prog, rng, alpha, mix, shade, glow, circle, linGrad, radGrad } from '../lib/look.js';
import { cemetery, kulpytas, corridor, corridorProj, DOOR14_Z, bellWall } from '../lib/sets.js';
import { village, register, inkBloom, doorCrack, stone, glyphMan, groundDots } from '../lib/sets2.js';
import { aibek, dana, ghost, ghostToon, aibekEyesECU, lipsECU, handOverMouth, grandmaFace } from '../lib/cast.js';
import { schoolFront, classroom, blackboard, wallClock, dog, tumar } from '../lib/sets3.js';
const W = E.W, H = E.H;
const push = (g, k, cx = W / 2, cy = H / 2) => { g.translate(cx, cy); g.scale(k, k); g.translate(-cx, -cy); };
const hh = (t, a = 5, f = 1.6, s = 3) => shake(t, a, f, s);
const imp = (t, at, amp = 12, dec = 9) => (t < at ? 0 : amp * Math.exp(-(t - at) * dec) * Math.sin((t - at) * 70));
// MOTIF: the three chalk tallies — one per call, drawn at the screen edge from the call onward
export const CALLS = [327.0, 333.8, 359.8];
export function tallyOverlay(g, gT) { const n = CALLS.filter(c => gT >= c + 0.45).length, cur = CALLS.findIndex(c => gT >= c && gT < c + 0.45); if (gT < CALLS[0]) return;
  tallies(g, n, cur >= 0 ? (gT - CALLS[cur]) / 0.45 : 0, { a: 0.9 }); }
// wrap: shot + frame + tallies
const R = (id, fn, o = {}) => registerShot(id, { draw(g, t, info) { fn(g, t, info); frame(g, t, o.orn); tallyOverlay(g, info.globalT); } });
function black(g) { g.fillStyle = '#000'; g.fillRect(-W, -H, W * 3, H * 3); }
function phoneUI(g, t, a = 1) { g.save(); g.globalAlpha = a; g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 3; const m = 70, L = 60;
  for (const [x, y, sx, sy] of [[m, m, 1, 1], [W - m, m, -1, 1], [m, H - m, 1, -1], [W - m, H - m, -1, -1]]) { g.beginPath(); g.moveTo(x, y + sy * L); g.lineTo(x, y); g.lineTo(x + sx * L, y); g.stroke(); }
  if ((t * 1.6) % 1 < 0.6) circle(g, 120, 118, 11, '#ff2a1a'); g.font = '700 34px "Heavy"'; g.fillStyle = '#fff'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('REC', 145, 120); g.restore(); }
// present-day corridor — the 14th door trace is clearer each time it is shown
const D14 = { s22: 0.5, s25: 0.65, s27: 0.8 };
function ghostAt(g, C, z, t, o = {}) { const p = C.pr(o.x ?? 0.2, 0, z); glow(g, p[0], p[1] - p[2] * 0.9, p[2] * 2.4, '#6F9690', o.glowA ?? 0.4); ghost(g, p[0], p[1], p[2] * 0.006, { t, ...o }); return p; }

// ---------- SCENE 20 ----------
R('P20a', (g, t) => { g.save(); g.translate(-t * 30, 0); village(g, t, { lightsOut: 0.3 }); g.restore(); snowfall(g, t, { n: 140 }); chalkText(g, '00:00', W - 230, 150, { size: 90, a: 0.85, seed: 12 }); });
R('P20b', (g, t) => { village(g, t, { lightsOut: 0.3, y: H * 0.86 }); for (let i = 0; i < 3; i++) dog(g, W * (0.2 + i * 0.3), H * 0.96, 1.4 - i * 0.2, { bark: (t * 1.3 + i * 0.37) % 1 < 0.4 ? t + i : 0, facing: i % 2 ? -1 : 1 }); snowfall(g, t, { n: 120 }); });
R('P20c', (g, t) => { push(g, 1.25, W * 0.5, H * 0.8); schoolFront(g, t, { fence: false, stones: true }); const k = t / 2.5;
  aibek(g, lerp(W * 0.05, W * 0.38, k), H * 0.98, 0.9, { t, facing: 1, walk: t * 1.4, phone: 'up', rim: P.moon.rim }); dana(g, lerp(W * -0.05, W * 0.3, k), H * 0.98, 0.85, { t, facing: 1, walk: t * 1.4 + 0.5 });
  snowfall(g, t, { n: 140 }); });
R('P20d', (g, t) => { black(g); push(g, 1.04);
  // inside the boiler room: the small window, a sneaker slides in through it, snow falls in
  g.fillStyle = '#0a0d14'; g.fillRect(0, 0, W, H); const x0 = W * 0.36, y0 = H * 0.14, w = W * 0.28, h = H * 0.22; g.fillStyle = linGrad(g, 0, y0, 0, y0 + h, ['#1a2846', '#3d5a85']); g.fillRect(x0, y0, w, h); g.strokeStyle = INK; g.lineWidth = 16; g.strokeRect(x0, y0, w, h);
  const k = ease.inOut(prog(t, 0.2, 1.6)); g.fillStyle = INK; g.beginPath(); g.ellipse(x0 + w * 0.5, y0 + h * 0.5 + k * 160, 70, 34, 0.3, 0, 7); g.fill(); g.fillRect(x0 + w * 0.42, y0 - 40, 50, h * 0.5 + k * 160);
  const r = rng(Math.floor(t * 4)); g.fillStyle = alpha('#e8f0ff', 0.6); for (let i = 0; i < 30; i++) g.fillRect(x0 + r() * w, y0 + h + ((r() * 400 + t * 120) % 500), 3, 3);
  glow(g, x0 + w / 2, y0 + h / 2, 300, P.moon.glow, 0.15); });

// ---------- SCENE 21 ----------
R('P21a', (g, t) => { const [x, y] = hh(t, 8, 2.2); g.save(); g.translate(x, y); const C = corridor(g, t, { dz: 0, x: -40 }, { door14: D14.s22, light: 0.55 });
  // selfie: Aibek big in the foreground (silhouette, eye dots), Dana tense behind
  dana(g, W * 0.72, H * 1.05, 1.5, { t, facing: -1, arm: 'mouth' }); aibek(g, W * 0.42, H * 1.55, 3.4, { t, facing: 1, phone: 'none', rim: '#e8eef8', rimDir: [0.3, -1] }); glow(g, W * 0.45, H * 0.6, 500, '#e8eef8', 0.18); g.restore(); phoneUI(g, t); });
R('P21b', (g, t) => { const C = corridor(g, t, { dz: 22 - t * 0.5 }, { door14: D14.s22, light: 0.4 }); const p = C.pr(0.2, 0, 23.5); aibek(g, p[0] - 30, p[1], p[2] / 380, { t, facing: -1, phone: 'up' }); dana(g, p[0] + 40, p[1], p[2] / 400, { t, facing: -1 });
  beam(g, p[0] - 40, p[1] - p[2] * 1.2, Math.PI, { a: 0.18, len: 900 });
  for (let k = 0; k < 3; k++) { const ph = (t * 0.9 + k / 3) % 1; g.strokeStyle = alpha('#cfe0ff', 0.25 * (1 - ph)); g.lineWidth = 3; g.beginPath(); g.ellipse(p[0], p[1] - 80, 60 + ph * 900, 30 + ph * 380, 0, 0, 7); g.stroke(); } });
R('P21c', (g, t) => { const C = corridor(g, t, { dz: 14 + t * 0.6 }, { door14: D14.s22, light: 0.3 }); for (let k = 0; k < 2; k++) { const ph = (t * 0.7 + k / 2) % 1; g.strokeStyle = alpha('#cfe0ff', 0.2 * (1 - ph)); g.lineWidth = 2; g.beginPath(); g.ellipse(C.VPx, C.VPy, 40 + ph * 600, 20 + ph * 300, 0, 0, 7); g.stroke(); } });
R('P21d', (g, t) => { g.fillStyle = '#05070c'; g.fillRect(0, 0, W, H); const C = corridor(g, t, { dz: 1 }, { door14: D14.s22, light: 0.35 }); push(g, 1.1 + t * 0.03, W * 0.4, H * 0.6);
  dana(g, W * 0.36, H * 1.3, 2.4, { t, facing: 1, arm: 'mouth', shake: 1 }); aibek(g, W * 0.72, H * 1.35, 2.5, { t, facing: -1, phone: 'down' }); });
R('P21e', (g, t) => { g.fillStyle = '#05080f'; g.fillRect(0, 0, W, H); const x0 = W * 0.2, y0 = H * 0.1, w = W * 0.6, h = H * 0.7; g.save(); g.beginPath(); g.rect(x0, y0, w, h); g.clip(); g.translate(x0, y0); g.scale(w / W, h / H); village(g, t, { lightsOut: 0.4 });
  for (let i = 0; i < 4; i++) dog(g, W * (0.1 + i * 0.2), H * 0.86, 0.7, { bark: (t * 1.5 + i * 0.3) % 1 < 0.4 ? t + i : 0, facing: 1 }); g.restore(); g.strokeStyle = INK; g.lineWidth = 30; g.strokeRect(x0, y0, w, h); g.beginPath(); g.moveTo(x0 + w / 2, y0); g.lineTo(x0 + w / 2, y0 + h); g.stroke(); });
R('P21f', (g, t) => { village(g, t, { lightsOut: 0.4, y: H * 0.86 }); const turn = ease.out(prog(t, 0.15, 0.45)); for (let i = 0; i < 5; i++) dog(g, W * (0.1 + i * 0.19), H * 0.97, 1.1, { bark: 0, head: turn * 1.2, facing: 1 }); snowfall(g, t, { n: 90 });
  // all heads turn to the school on the right at the same instant
});
R('P21g', (g, t) => { g.fillStyle = '#05080f'; g.fillRect(0, 0, W, H); push(g, 1.05 + t * 0.03); cemetery(g, t, { pal: P.green, y: H * 0.7, n: 20 }); snowfall(g, t, { n: 180, speed: 40, wind: 10 });
  g.strokeStyle = INK; g.lineWidth = 50; g.strokeRect(0, 0, W, H); g.lineWidth = 24; g.beginPath(); g.moveTo(W / 2, 0); g.lineTo(W / 2, H); g.stroke(); });

// ---------- SCENE 22 ----------
R('P22a', (g, t) => { g.fillStyle = '#0a1020'; g.fillRect(0, 0, W, H); push(g, 1 + t * 0.04);
  // door "12": number plate, handle, the door swings in a crack
  const k = ease.inOut(prog(t, 0.6, 2.2)); g.fillStyle = '#2a1c12'; g.fillRect(W * 0.3, H * 0.05, W * 0.4 - k * W * 0.12, H * 0.95); g.fillStyle = '#000'; g.fillRect(W * 0.7 - k * W * 0.12, H * 0.05, k * W * 0.12, H * 0.95);
  g.fillStyle = '#d8d4c8'; g.fillRect(W * 0.44, H * 0.2, 140, 90); g.fillStyle = INK; g.font = '700 70px "Engrave"'; g.textAlign = 'center'; g.fillText('12', W * 0.44 + 70, H * 0.2 + 70); circle(g, W * 0.64 - k * W * 0.12, H * 0.55, 18, '#8a8a80');
  g.save(); g.fillStyle = radGrad(g, W * 0.5, H * 0.45, 100, 700, ['rgba(0,0,0,0)', 'rgba(0,0,0,.8)']); g.fillRect(0, 0, W, H); g.restore(); glow(g, W * 0.5, H * 0.45, 300, '#fff2d8', 0.12); });
R('P22b', (g, t) => { classroom(g, t, { day: true, light: 1 }); film(g, t, { a: 0.35 }); g.save(); g.globalCompositeOperation = 'saturation'; g.fillStyle = 'rgba(128,128,128,.8)'; g.fillRect(0, 0, W, H); g.restore(); });
R('P22c', (g, t) => { const [x, y] = hh(t, 6); g.translate(x, y); classroom(g, t, { light: 0.8, beamX: lerp(W * 0.15, W * 0.85, ease.inOut(prog(t, 0, 2.4))) }); });
R('P22d', (g, t) => { push(g, 1.6 + t * 0.06, W * 0.5, H * 0.35); classroom(g, t, { light: 0.9 }); });
R('P22e', (g, t) => { blackboard(g, t, { text: '', beamX: lerp(W * 0.1, W * 0.5, ease.out(prog(t, 0, 1.8))), light: 0.6, clock: { h: 2, m: 46, s: t * 60 } }); });
R('P22f', (g, t) => { const [x, y] = hh(t, 3); g.translate(x, y); blackboard(g, t, { text: 'МЕН ДЕ ОҚЫҒЫМ КЕЛЕДІ', p: ease.inOut(prog(t, 2.2, 5.0)), beamX: W * 0.5, light: 0.75, clock: { h: 2, m: 46, s: 20 + t * 4 } }); });
R('P22g', (g, t) => { push(g, 1.8, W * 0.4, H * 0.82); blackboard(g, t, { text: 'МЕН ДЕ ОҚЫҒЫМ КЕЛЕДІ', p: 1, beamX: W * 0.45, light: 0.8, ledgeChalk: ease.out(prog(t, 0, 1.4)) }); });

// ---------- SCENE 23 ----------
R('P23a', (g, t) => { g.fillStyle = '#05070c'; g.fillRect(0, 0, W, H); push(g, 1 + t * 0.05);
  // teacher's desk, dusty register; the cover lifts (page turn)
  g.fillStyle = '#1a120a'; g.fillRect(-W, H * 0.6, W * 3, H); const k = ease.inOut(prog(t, 0.4, 1.4)); g.fillStyle = '#3a1a10'; g.fillRect(W * 0.3, H * 0.4, W * 0.4, H * 0.22);
  g.save(); g.translate(W * 0.3, H * 0.62); g.scale(1, 1 - 2 * k); g.fillStyle = k < 0.5 ? '#5a2416' : P.paper.bg; g.fillRect(0, -H * 0.22, W * 0.4, H * 0.22); g.restore();
  g.fillStyle = alpha('#d8d0c0', 0.5 * (1 - k)); g.font = 'italic 700 40px "Engrave"'; g.textAlign = 'center'; if (k < 0.3) g.fillText('СЫНЫП ЖУРНАЛЫ · 1976–1977', W * 0.5, H * 0.52);
  const r = rng(3); g.fillStyle = alpha('#e8e0d0', 0.5); for (let i = 0; i < 40 * k; i++) g.fillRect(W * 0.3 + r() * W * 0.4, H * 0.4 - (t - 0.4) * 80 * r(), 2, 2);
  glow(g, W * 0.5, H * 0.5, 400, '#fff2d8', 0.12); });
R('P23b', (g, t) => { push(g, 1.4 + t * 0.06, W * 0.4, H * 0.76); register(g, t, { inkP: 1, wet: 0.7, highlightRow: 8 }); });
R('P23c', (g, t) => { push(g, 1.9 - t * 0.1, W * 0.5, H * 0.16); register(g, t, { inkP: 1, wet: 0.4 }); });
R('P23d', (g, t) => { push(g, 2.6, W * 0.3, H * 0.76); register(g, t, { inkP: 1, wet: 1 }); glow(g, W * 0.3 + Math.sin(t * 2) * 40, H * 0.75, 60, '#ffffff', 0.25); });
R('P23e', (g, t) => { push(g, 2.6, W * 0.3, H * 0.76); register(g, t, { inkP: 1, wet: 1 });
  const k = ease.inOut(prog(t, 0.2, 1.2)); g.fillStyle = '#8b9299'; g.strokeStyle = '#14100e'; g.lineWidth = 6; g.beginPath(); g.ellipse(W * 0.34 + (1 - k) * 300, H * 0.72 + (1 - k) * 200, 34, 90, -0.6, 0, 7); g.fill(); g.stroke();
  if (t > 1.2) inkBloom(g, W * 0.33, H * 0.76, ease.out(prog(t, 1.2, 2.4)), { maxR: 50, seed: 3 }); });
R('P23f', (g, t) => { const k = ease.inOut(prog(t, 0, 2.9)); push(g, 2.2, lerp(W * 0.35, W * 0.85, k), H * 0.7); register(g, t, { inkP: 1, wet: 0.5 }); });
R('P23g', (g, t) => { const k = ease.inOut(prog(t, 0, 3.3)); push(g, lerp(2.2, 4.2, k), W * 0.895, H * 0.665); register(g, t, { inkP: 1, wet: 0.5 }); g.save(); g.fillStyle = radGrad(g, W / 2, H / 2, H * 0.2, W * 0.6, ['rgba(0,0,0,0)', `rgba(0,0,0,${0.6 * k})`]); g.fillRect(0, 0, W, H); g.restore(); });

// ---------- SCENE 24 ----------
R('P24a', (g, t) => { const [x, y] = [Math.sin(t * 140) * 3, Math.cos(t * 120) * 2]; g.translate(x, y); push(g, 1.3, W * 0.55, H * 0.5); bellWall(g, t, { ring: 1 }); });
R('P24b', (g, t) => { g.fillStyle = '#0a0f1b'; g.fillRect(0, 0, W, H); push(g, 1 + t * 0.03); const ph = (t % 1.0); wallClock(g, W / 2, H * 0.47, 300, { h: 2, m: 47, s: 0, glowA: 0.25 * Math.exp(-ph * 4) });
  time247(g, t, W / 2, H * 0.9, { size: 120, beat: 1.0 }); });
R('P24c', (g, t) => { push(g, 1.7, W * 0.62, H * 0.42); bellWall(g, t, { ring: 0 }); const r = rng(5); g.fillStyle = alpha('#d8d0c0', 0.7); for (let i = 0; i < 50; i++) { const x = W * 0.3 + r() * W * 0.5, y = (r() * H + t * (60 + r() * 80)) % H; g.fillRect(x, y, 2, 3); }
  const [bx] = hh(t, 30, 3); g.save(); g.fillStyle = radGrad(g, W * 0.5 + bx, H * 0.5, 200, 900, ['rgba(0,0,0,0)', 'rgba(0,0,0,.7)']); g.fillRect(0, 0, W, H); g.restore(); });

// ---------- SCENE 25 ----------
R('P25a', (g, t) => { const C = corridor(g, t, { dz: 22.2 + t * 0.2, x: -320 }, { door14: D14.s25, light: 0.5 }); spotDark(g, W * 0.72, H * 0.48, 600, 0.75); glow(g, W * 0.72, H * 0.48, 300, '#fff2d8', 0.1); });
// phone in hand: on the screen a real old door, ajar and black; around the phone — bare wall
function phoneDoor(g, t, o = {}) { const { open = 0.3, phoneY = 0, phoneA = 1, crack = 0.6 } = o;
  doorCrack(g, t, { p: crack, light: 1.1, beamX: W * 0.5 });
  if (phoneA <= 0) return; g.save(); g.globalAlpha = phoneA; g.translate(W * 0.5, H * 0.55 + phoneY); g.rotate(-0.04 + Math.sin(t * 2) * 0.01);
  const pw = 520, ph = 900; g.fillStyle = '#101216'; g.strokeStyle = '#14100e'; g.lineWidth = 10; g.beginPath(); g.roundRect(-pw / 2 - 20, -ph / 2 - 20, pw + 40, ph + 40, 46); g.fill(); g.stroke();
  g.save(); g.beginPath(); g.roundRect(-pw / 2, -ph / 2, pw, ph, 30); g.clip(); g.fillStyle = '#3a4250'; g.fillRect(-pw / 2, -ph / 2, pw, ph);
  // the door on screen
  g.fillStyle = '#4a3020'; g.fillRect(-170, -360, 340, 720); g.fillStyle = '#000'; g.fillRect(-170, -360, 340 * open, 720); g.fillStyle = '#5a3a24'; g.beginPath(); g.moveTo(-170 + 340 * open, -360); g.lineTo(170, -380); g.lineTo(170, 380); g.lineTo(-170 + 340 * open, 360); g.fill();
  g.strokeStyle = '#2a1a0c'; g.lineWidth = 8; g.strokeRect(-178, -368, 356, 736); glow(g, -170 + 170 * open, 0, 120, '#6F9690', 0.15 * open);
  const r = rng(Math.floor(t * 20)); g.fillStyle = alpha('#ffffff', 0.06); for (let i = 0; i < 8; i++) g.fillRect(-pw / 2, -ph / 2 + r() * ph, pw, 2); g.restore();
  g.fillStyle = '#fff'; g.font = '700 26px "Heavy"'; g.textAlign = 'left'; if ((t * 1.6) % 1 < 0.6) circle(g, -pw / 2 + 30, -ph / 2 + 30, 8, '#ff2a1a'); g.fillText('REC', -pw / 2 + 46, -ph / 2 + 40);
  // fingers
  for (const [fx, fy] of [[-pw / 2 - 30, 60], [-pw / 2 - 34, 160], [pw / 2 + 30, 120]]) { g.fillStyle = '#8b9299'; g.beginPath(); g.ellipse(fx, fy, 40, 30, 0, 0, 7); g.fill(); g.stroke(); }
  g.restore(); }
R('P25b', (g, t) => { const [x, y] = hh(t, 4, 3); g.translate(x, y); phoneDoor(g, t, { open: 0.25 + 0.05 * t }); });
R('P25c', (g, t) => { const k = ease.inOut(prog(t, 0, 0.6)); phoneDoor(g, t, { phoneY: k * 900, phoneA: 1, open: 0.35 }); });
R('P25d', (g, t) => { const k = ease.inOut(prog(t, 0, 0.5)); const [x, y] = hh(t, 6, 4); g.translate(x, y); phoneDoor(g, t, { phoneY: (1 - k) * 900, open: 0.42 + 0.06 * t }); });

// ---------- SCENE 26 ----------
const far = (g, t, o = {}) => { const C = corridor(g, t, { dz: o.dz ?? 14, x: o.x ?? 0 }, { door14: D14.s27, light: o.light ?? 0.45, door14Real: o.real ?? 0 }); return C; };
R('P26a', (g, t) => { const C = far(g, t, { dz: 14 + t * 0.3 }); ghostAt(g, C, 26, t, { a: ease.out(prog(t, 0, 0.5)) }); });
R('P26b', (g, t) => { g.fillStyle = '#05070c'; g.fillRect(0, 0, W, H); push(g, 1.1 + t * 0.06); lipsECU(g, W / 2, H / 2, 1.25, { t, open: ease.out(prog(t, 0.1, 0.6)) * 0.6, breathA: 0.5 }); });
R('P26c', (g, t) => { g.fillStyle = '#05070c'; g.fillRect(0, 0, W, H); g.translate(imp(t, 0.05, 16, 8), 0); handOverMouth(g, W / 2, H / 2, 1.2, { slam: ease.out(prog(t, 0, 0.15)), t }); });
R('P26d', (g, t) => { black(g); const s = imp(t, 0, 10, 8); g.translate(s, 0); chalkText(g, 'БІРІНШІ РЕТ', W / 2, H / 2, { size: 170, p: ease.out(prog(t, 0, 0.45)), seed: 1 }); });
R('P26e', (g, t) => { const C = far(g, t * 0.3, { dz: 1 }); const [x] = hh(t, 1.5, 1); g.translate(x, 0); dana(g, W * 0.42, H * 1.12, 1.9, { t: 0, facing: 1, arm: 'reach', shake: 0.4 }); aibek(g, W * 0.56, H * 1.12, 2.0, { t: 0, facing: 1, phone: 'up' });
  breath(g, t, W * 0.6, H * 0.34, { a: 0.35, size: 1.4, period: 3.2 }); breath(g, t + 1.1, W * 0.44, H * 0.38, { a: 0.3, size: 1.2, period: 3.2 }); });
R('P26f', (g, t) => { const C = far(g, t, { dz: 15, light: 0.45 * (t > 0.6 && t < 0.75 ? 0.2 : 1) }); ghostAt(g, C, 26, t); });

// ---------- SCENE 27 ----------
R('P27a', (g, t) => { const on = t < 0.25 ? 0.1 : 1; const C = far(g, t, { dz: 18, x: -120, light: 0.45 * on, real: 0.8 }); if (t > 0.25) { const p = C.pr(1.6, 0, DOOR14_Z + 0.3); glow(g, p[0], p[1] - p[2], p[2] * 2.6, '#6F9690', 0.55); ghost(g, p[0], p[1], p[2] * 0.006, { t }); } if (t < 0.25) black(g); });
R('P27b', (g, t) => { g.fillStyle = '#05070c'; g.fillRect(0, 0, W, H); push(g, 1.05 + t * 0.04); aibekEyesECU(g, W / 2, H / 2, 1.2, { t, pupil: 0.6, tear: ease.out(prog(t, 0.2, 1.4)), look: [0.2, 0] }); });
R('P27c', (g, t) => { g.fillStyle = '#05070c'; g.fillRect(0, 0, W, H); const C = corridor(g, t, { dz: 1 }, { door14: D14.s27, light: 0.3 }); push(g, 1.2, W * 0.4, H * 0.5);
  dana(g, W * 0.45, H * 1.45, 3.0, { t, facing: 1, arm: 'mouth', shake: 1 }); breath(g, t, W * 0.52, H * 0.34, { a: 0.35, size: 1.4, period: 1.0 }); });
R('P27d', (g, t) => { g.fillStyle = '#05070c'; g.fillRect(0, 0, W, H); push(g, 1 + t * 0.05); const [x, y] = hh(t, 6, 6); g.translate(x, y);
  // the тұмар squeezed in a trembling fist
  tumar(g, W * 0.5, H * 0.5, 1.6, { t }); g.fillStyle = '#8b9299'; g.strokeStyle = '#14100e'; g.lineWidth = 9; for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(W * 0.4 + k * 70, H * 0.62 - Math.abs(k - 1.5) * 10, 46, 66, 0.1, 0, 7); g.fill(); g.stroke(); } glow(g, W / 2, H * 0.4, 400, '#a9c4f0', 0.12); });
R('P27e', (g, t) => { black(g); g.translate(imp(t, 0, 10, 8), 0); chalkText(g, 'ЕКІНШІ РЕТ', W / 2, H / 2, { size: 170, p: ease.out(prog(t, 0, 0.45)), seed: 2 }); });
R('P27f', (g, t) => { g.fillStyle = '#0a0f1b'; g.fillRect(0, 0, W, H); push(g, 1 + t * 0.03);
  // floor ECU: dust lies untouched between us and the door — no footprints
  g.fillStyle = linGrad(g, 0, H * 0.3, 0, H, ['#121a2a', '#1e2840']); g.fillRect(-W, H * 0.3, W * 3, H); const r = rng(7); for (let i = 0; i < 900; i++) { g.fillStyle = alpha('#cfd8e8', 0.08 + r() * 0.15); g.fillRect(r() * W, H * 0.3 + r() * H * 0.7, 2, 2); }
  for (let k = 0; k < 10; k++) { g.strokeStyle = alpha('#05070c', 0.6); g.lineWidth = 3; g.beginPath(); g.moveTo(-50, H * (0.35 + k * 0.07)); g.lineTo(W + 50, H * (0.35 + k * 0.07) - 30); g.stroke(); }
  const bx = W * (0.3 + 0.4 * ease.inOut(prog(t, 0, 1.6))); g.save(); g.fillStyle = radGrad(g, bx, H * 0.65, 100, 700, ['rgba(0,0,0,0)', 'rgba(0,0,0,.8)']); g.fillRect(0, 0, W, H); g.restore(); });
R('P27g', (g, t) => { const C = far(g, t, { dz: 19 + t * 0.3, x: -160, real: 0.9 }); const p = C.pr(1.6, 0, DOOR14_Z + 0.3); glow(g, p[0], p[1] - p[2], p[2] * 2.8, '#6F9690', 0.6); ghost(g, p[0], p[1], p[2] * 0.006, { t }); });
R('P27h', (g, t) => { const k = ease.inOut(prog(t, 0, 2)); const C = far(g, t, { dz: 19.8 + k * 1.4, x: -200 - k * 80, real: 1, light: 0.45 * flicker(t, 1, 0.5, 5, 10) });
  const p = C.pr(1.6, 0, DOOR14_Z + 0.3); glow(g, p[0], p[1] - p[2], p[2] * 2.8, '#6F9690', 0.6); ghost(g, p[0], p[1], p[2] * 0.006, { t }); });

// ---------- SCENE 28 ----------
R('P28a', (g, t) => { const L = flicker(t, 1, 0.9, 7, 18) * (1 - prog(t, 0.6, 1.6)); const C = far(g, t, { dz: 2, light: 0.5 * L }); dana(g, W * 0.42, H * 1.12, 1.9, { t, facing: 1, arm: 'mouth' }); aibek(g, W * 0.56, H * 1.12, 2.0, { t, facing: 1, phone: 'up' }); g.fillStyle = alpha('#000', 1 - L); g.fillRect(0, 0, W, H); });
R('P28b', (g, t) => { black(g); });
R('P28c', (g, t) => { const C = far(g, t, { dz: 2, light: 0.5 * (t < 0.15 ? flicker(t, 1, 0.9, 7, 30) : 1) }); aibek(g, W * 0.56, H * 1.12, 2.0, { t, facing: 1, phone: 'up', shake: 1 }); });
R('P28d', (g, t) => { g.fillStyle = '#0e1626'; g.fillRect(0, 0, W, H); push(g, 1.1 + t * 0.05); const r = rng(7); for (let i = 0; i < 600; i++) { g.fillStyle = alpha('#cfd8e8', 0.06 + r() * 0.1); g.fillRect(r() * W, r() * H, 2, 2); } tumar(g, W * 0.52, H * 0.58, 1.5, { t }); g.save(); g.fillStyle = radGrad(g, W * 0.52, H * 0.55, 150, 800, ['rgba(0,0,0,0)', 'rgba(0,0,0,.85)']); g.fillRect(0, 0, W, H); g.restore(); });
R('P28e', (g, t) => { g.fillStyle = '#0e1626'; g.fillRect(0, 0, W, H); const beat = (t % 0.9) / 0.9; push(g, 1.6 + 0.02 * Math.exp(-beat * 8), W * 0.52, H * 0.58); const r = rng(7); for (let i = 0; i < 600; i++) { g.fillStyle = alpha('#cfd8e8', 0.06 + r() * 0.1); g.fillRect(r() * W, r() * H, 2, 2); } tumar(g, W * 0.52, H * 0.58, 1.5, { t }); g.save(); g.fillStyle = radGrad(g, W * 0.52, H * 0.55, 150, 700, ['rgba(0,0,0,0)', `rgba(0,0,0,${0.85 + 0.1 * Math.exp(-beat * 6)})`]); g.fillRect(0, 0, W, H); g.restore(); });
R('P28f', (g, t) => { // the ghost's point of view: its back in the foreground, Aibek tiny and alone at the far end
  const C = corridorProj({ dz: 0 }); corridor(g, t, { dz: 0 }, { door14: D14.s27, light: 0.35, endWindow: false }); const p = C.pr(0, 0, 24); aibek(g, p[0], p[1], p[2] / 420, { t, facing: -1, phone: 'up', shake: 1 }); glow(g, p[0], p[1] - 40, 120, '#bcd4ff', 0.3);
  ghostToon(g, W * 0.3, H * 1.55, 1.9, { t, feet: false }); });

// ---------- SCENE 29 ----------
const darkDoor = (g, t, o = {}) => { g.fillStyle = '#0c1220'; g.fillRect(0, 0, W, H); push(g, o.z ?? 1, W / 2, H / 2); g.fillStyle = '#121a2e'; g.fillRect(-W, -H, W * 3, H * 3);
  g.fillStyle = '#000'; g.fillRect(W * 0.36, H * 0.08, W * 0.28, H * 0.92); g.fillStyle = '#4a3020'; g.beginPath(); g.moveTo(W * 0.36, H * 0.08); g.lineTo(W * 0.27, H * 0.02); g.lineTo(W * 0.27, H * 1.05); g.lineTo(W * 0.36, H); g.fill(); g.strokeStyle = '#2a1a0c'; g.lineWidth = 18; g.strokeRect(W * 0.36, H * 0.08, W * 0.28, H * 0.92);
  glow(g, W / 2, H * 0.5, 300, '#6F9690', 0.12 + 0.08 * Math.sin(t * 3)); if (o.voice) { const a = o.voice; for (let k = 0; k < 4; k++) { const ph = (t * 1.3 + k / 4) % 1; g.strokeStyle = alpha('#9fd0a8', 0.25 * a * (1 - ph)); g.lineWidth = 3; g.beginPath(); g.ellipse(W / 2, H * 0.5, 30 + ph * 140, 50 + ph * 260, 0, 0, 7); g.stroke(); } } };
R('P29a', (g, t) => { darkDoor(g, t, { z: 1 + t * 0.04, voice: 1 }); });
R('P29b', (g, t) => { g.fillStyle = '#05070c'; g.fillRect(0, 0, W, H); const [x, y] = hh(t, 4, 5); g.translate(x, y); push(g, 1.15); aibekEyesECU(g, W / 2, H / 2, 1.2, { t, pupil: 0.65, tear: 1, look: [0.1, 0], lightCol: '#bcd4ff' }); });
R('P29c', (g, t) => { black(g); g.translate(imp(t, 0, 12, 7), 0); chalkText(g, 'ҮШІНШІ РЕТ', W / 2, H / 2, { size: 170, p: ease.out(prog(t, 0, 0.45)), seed: 3, col: '#f4e8e0' }); glow(g, W / 2, H / 2, 500, '#FF3D2A', 0.12); });
R('P29d', (g, t) => { darkDoor(g, t, { z: 1.2 + t * 0.03, voice: 0.6 });
  // a braid shadow on the threshold — but nothing casts it
  g.save(); g.globalAlpha = 0.6; g.fillStyle = '#05070c'; g.beginPath(); g.ellipse(W * 0.5, H * 0.96, 60, 18, 0, 0, 7); g.fill(); for (let k = 0; k < 6; k++) { g.beginPath(); g.ellipse(W * 0.5 + Math.sin(k + t) * 4, H * 0.92 - k * 28, 14, 16, 0, 0, 7); g.fill(); } g.restore(); });
R('P29e', (g, t) => { g.fillStyle = linGrad(g, 0, 0, W, 0, ['#2a1208', '#140805']); g.fillRect(0, 0, W, H); push(g, 1.2 + t * 0.03); grandmaFace(g, W * 0.52, H * 0.56, 1.1, { t, look: [0, 0] }); g.save(); g.globalCompositeOperation = 'saturation'; g.fillStyle = 'rgba(128,128,128,.6)'; g.fillRect(0, 0, W, H); g.restore(); film(g, t, { a: 0.3 }); });
R('P29f', (g, t) => { stone(g, t, { seed: 6, lightX: W * 0.55 }); groundDots(g, H * 0.8); const k = ease.inOut(prog(t, 0.1, 2.2)); glyphMan(g, lerp(W * 0.18, W * 0.62, k), H * 0.8, 1.15, { pose: k > 0 && k < 1 ? 'run' : 'stand', phase: t * 3 }); glyphMan(g, W * 0.72, H * 0.8, 1.15, { pose: 'listen', facing: -1 }); });
R('P29g', (g, t) => { darkDoor(g, t, { z: 1.35 }); });
R('P29h', (g, t) => { darkDoor(g, t, { z: 1.35 + t * 0.08, voice: 0.3 }); });
R('P29i', (g, t) => { const C = far(g, t, { dz: 19, x: -200, real: 1 }); const k = ease.in(prog(t, 0, 1.1)); aibek(g, W * lerp(0.4, 0.55, k), H * 1.2, 2.3 + k * 0.4, { t, facing: 1, walk: t * 2, phone: 'down' }); });
