// PART 1 · ІРГЕТАС — scenes 9–14 (79.74–178.9)
import { E, registerShot, shake } from '/engine/core.js';
import { P, INK, frame, flicker, motes, snowfall, breath, fogBand, beam, spotDark, chalkText, film, weave, time247,
  clamp, lerp, ease, prog, rng, alpha, mix, shade, glow, circle, linGrad, radGrad } from '../lib/look.js';
import { cemetery, kulpytas, corridor, bellWall } from '../lib/sets.js';
import { village, register, doorCrack, profileHead } from '../lib/sets2.js';
import { aibek, saken, boss, worker, elder } from '../lib/cast.js';
import { schoolFront, pit, blueprint, graveSection, wallsRise, watchDesk, deskCarve, paperBg, classroom } from '../lib/sets3.js';
const W = E.W, H = E.H;
const push = (g, k, cx = W / 2, cy = H / 2) => { g.translate(cx, cy); g.scale(k, k); g.translate(-cx, -cy); };
const hh = (t, a = 5, f = 1.6, s = 3) => shake(t, a, f, s);
const imp = (t, at, amp = 12, dec = 9) => (t < at ? 0 : amp * Math.exp(-(t - at) * dec) * Math.sin((t - at) * 70));
// 1976: sepia film. Wrap a draw with gate weave + film grade
const old = (fn) => (g, t, info) => { const w = weave(t); g.save(); g.translate(w.x, w.y); fn(g, t, info); g.restore(); film(g, t, { seed: (info.shot.id.charCodeAt(4) || 1) }); frame(g, t, P.sepia.orn); };
const R = (id, fn) => registerShot(id, { draw: fn });
const sepiaSky = (g) => { g.fillStyle = linGrad(g, 0, 0, 0, H, P.sepia.sky.slice().reverse().reverse()); g.fillRect(-W, -H, W * 3, H * 3); };

// ---------- SCENE 9 ----------
R('P09a', old((g, t) => { push(g, 1.15 - t * 0.04); cemetery(g, t, { pal: P.sepia, y: H * 0.7, n: 18, stars: false, moonX: -999 }); village(g, t, { pal: P.sepia, y: H * 0.74, schoolX: -999, smoke: 1 });
  const p = ease.out(prog(t, 0.3, 1.4)); g.fillStyle = alpha('#000', 0.35 * p); g.fillRect(0, H * 0.38, W, H * 0.22); chalkText(g, 'ҚАРАЖАР · 1976', W / 2, H * 0.49, { size: 120, p, font: 'Engrave', col: '#f0e0c0', glowA: 0.1, seed: 76 }); }));
R('P09b', old((g, t) => { g.translate(-t * 30, 0); cemetery(g, t, { pal: P.sepia, y: H * 0.72, n: 24, seed: 11, stars: false, moonX: -999 });
  for (let i = 0; i < 5; i++) { const k = clamp((t - 0.3 - i * 0.1) / 1.5), x = W * (0.4 + i * 0.07) + k * 300, y = H * 0.55 - k * 380, fl = Math.sin(t * 22 + i) * 12; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(x - 20, y - fl); g.quadraticCurveTo(x - 7, y - 5, x, y); g.quadraticCurveTo(x + 7, y - 5, x + 20, y - fl); g.stroke(); }
  fogBand(g, H * 0.6, 200, '#f0d9a8', 0.12, t); }));
R('P09c', (g, t) => { push(g, 1.08 - t * 0.03); blueprint(g, t, { p: ease.inOut(prog(t, 0, 2.2)), nums: 0 }); film(g, t, { a: 0.5 }); frame(g, t, P.sepia.orn); });
R('P09d', old((g, t) => { cemetery(g, t, { pal: P.sepia, y: H * 0.7, n: 12, seed: 3, stars: false, moonX: -999 });
  // survey stakes being hammered beside the graves
  for (let i = 0; i < 4; i++) { const x = W * (0.3 + i * 0.12), d = clamp((t - i * 0.35) * 3), y = H * 0.78; g.fillStyle = INK; g.fillRect(x - 5, y - 90 + d * 30, 10, 90); g.fillStyle = '#a3161b'; g.fillRect(x - 5, y - 90 + d * 30, 10, 14); }
  worker(g, W * 0.75, H * 0.95, 1.3, { facing: -1, dig: (t * 1.2) % 1 }); }));
R('P09e', old((g, t) => { sepiaSky(g); g.fillStyle = '#2a1e12'; g.fillRect(-W, H * 0.78, W * 3, H);
  // Volga-ish car silhouette
  g.fillStyle = INK; g.beginPath(); g.roundRect(W * 0.62, H * 0.62, 460, 110, 30); g.fill(); g.beginPath(); g.roundRect(W * 0.67, H * 0.54, 260, 90, 40); g.fill(); circle(g, W * 0.67, H * 0.74, 40, INK); circle(g, W * 0.84, H * 0.74, 40, INK);
  push(g, 1 + t * 0.03); boss(g, W * 0.42, H * 0.98, 1.6, { point: ease.out(prog(t, 0.5, 1.2)) }); }));
R('P09f', (g, t) => { push(g, 1.6 + t * 0.06, W * 0.72, H * 0.45); blueprint(g, t, { p: 1, nums: 13, circle14: 0 });
  // red pencil circles the cemetery edge, written note
  const p = ease.inOut(prog(t, 0.2, 1.6)); g.strokeStyle = '#a3161b'; g.lineWidth = 7; g.beginPath(); g.ellipse(W * 0.8, H * 0.36, 260, 120, -0.1, -1.5, -1.5 + p * 6.3); g.stroke();
  g.fillStyle = '#a3161b'; g.font = 'italic 700 42px "Engrave"'; if (p > 0.9) g.fillText('ОСЫНДА', W * 0.74, H * 0.2); film(g, t, { a: 0.5 }); frame(g, t, P.sepia.orn); });
R('P09g', old((g, t) => { sepiaSky(g); cemetery(g, t, { pal: P.sepia, y: H * 0.74, n: 16, seed: 21, stars: false, moonX: -999 });
  for (let i = 0; i < 3; i++) elder(g, W * (0.3 + i * 0.16), H * 0.98, 1.35 - i * 0.06, { raise: i === 1 ? 0.5 + 0.5 * Math.sin(t * 3) : ease.out(prog(t, 0.2 * i, 0.6 + 0.2 * i)) * 0.6 });
  snowfall(g, t, { n: 80, col: '#fff0d0', wind: 120 }); }));
R('P09h', old((g, t) => { sepiaSky(g); g.translate(-t * 40, 0); g.fillStyle = '#2a1e12'; g.fillRect(-W, H * 0.7, W * 3, H);
  // tiny graves: the children's corner — small mounds and small stones
  for (let i = 0; i < 13; i++) { const x = 120 + i * 150, y = H * 0.82 + (i % 2) * 30; g.fillStyle = '#1a120a'; g.beginPath(); g.ellipse(x, y, 60, 22, 0, Math.PI, 0); g.fill(); kulpytas(g, x - 40, y - 4, 50, i % 4, INK); }
  push(g, 1, W / 2, H); snowfall(g, t, { n: 70, col: '#fff0d0' }); }));
R('P09i', old((g, t) => { sepiaSky(g); g.fillStyle = '#2a1e12'; g.fillRect(-W, H * 0.8, W * 3, H); boss(g, W * 0.3, H * 1.0, 1.7, { facing: -1, point: 0 });
  worker(g, W * 0.7, H * 0.98, 1.5, { facing: -1, dig: ease.inOut(prog(t, 0.6, 1.6)) }); }));

// ---------- SCENE 10 ----------
R('P10a', old((g, t) => { sepiaSky(g); g.fillStyle = '#2a1e12'; g.fillRect(-W, H * 0.74, W * 3, H); for (let i = 0; i < 3; i++) worker(g, W * (0.25 + i * 0.25), H * 0.96, 1.4, { facing: i % 2 ? -1 : 1, dig: (t * 0.9 + i * 0.33) % 1 }); snowfall(g, t, { n: 60, col: '#fff0d0' }); }));
R('P10b', old((g, t) => { const hitT = 1.3; g.translate(imp(t, hitT, 10), 0); push(g, 1.3, W * 0.5, H * 0.6); pit(g, t, { board: 1, hit: t > hitT && t < hitT + 0.2 ? 1 : 0 });
  // shovel blade comes down onto the board
  const k = ease.in(prog(t, 0.4, hitT)), y = lerp(-200, H * 0.55, k); g.fillStyle = '#5a5a58'; g.beginPath(); g.moveTo(W * 0.56 - 70, y - 120); g.lineTo(W * 0.56 + 70, y - 120); g.lineTo(W * 0.56 + 60, y); g.lineTo(W * 0.56 - 60, y); g.fill(); g.fillStyle = '#2a1a0c'; g.fillRect(W * 0.56 - 12, y - 520, 24, 400); }));
R('P10c', old((g, t) => { sepiaSky(g); g.fillStyle = '#2a1e12'; g.fillRect(-W, H * 0.7, W * 3, H); push(g, 1 + t * 0.04, W * 0.4, H * 0.8); worker(g, W * 0.38, H * 1.02, 1.9, { facing: 1, dig: 0 }); boss(g, W * 0.82, H * 0.86, 0.9, { facing: -1 }); }));
R('P10d', old((g, t) => { push(g, 1.1 + t * 0.05, W * 0.45, H * 0.7); pit(g, t, { board: 1, bone: ease.out(prog(t, 0.3, 1.5)) }); }));
R('P10e', old((g, t) => { sepiaSky(g); push(g, 1.3 + t * 0.02, W * 0.5, H * 0.5); boss(g, W * 0.5, H * 1.25, 2.6, { facing: -1 }); breath(g, t, W * 0.42, H * 0.3, { a: 0.35, size: 1.6, dir: -1, col: '#fff0d0' }); }));
R('P10f', old((g, t) => { push(g, 1.5 + t * 0.03, W * 0.5, H * 0.62); pit(g, t, { board: 1, bone: 0.6 }); g.fillStyle = alpha('#000', 0.4); g.fillRect(-W, -H, W * 3, H * 3); }));

// ---------- SCENE 11 ----------
R('P11a', old((g, t) => { push(g, 1.15, W * 0.5, H * 0.65); pit(g, t * 0.4, { board: 1, bone: 0.6, concrete: ease.inOut(prog(t, 0.1, 2.3)), snow: 0 }); }));
R('P11b', old((g, t) => { sepiaSky(g); g.fillStyle = '#2a1e12'; g.fillRect(-W, H * 0.8, W * 3, H); for (let i = 0; i < 3; i++) elder(g, W * (0.62 + i * 0.1), H * 0.98, 1.1, { facing: -1, raise: 0 });
  // a closed book on a stool, snow settling on it
  g.fillStyle = INK; g.fillRect(W * 0.22, H * 0.72, 220, 16); g.fillRect(W * 0.23, H * 0.73, 14, 160); g.fillRect(W * 0.33, H * 0.73, 14, 160); g.fillStyle = '#2a1a10'; g.fillRect(W * 0.235, H * 0.69, 160, 30); g.fillStyle = alpha('#fff0d0', 0.6 * prog(t, 0, 1.6)); g.fillRect(W * 0.235, H * 0.685, 160, 6);
  snowfall(g, t, { n: 90, col: '#fff0d0' }); }));
R('P11c', old((g, t) => { sepiaSky(g); g.fillStyle = '#c9b48c'; g.fillRect(-W, H * 0.6, W * 3, H); g.translate(0, -t * 20);
  for (let k = 0; k < 2; k++) { g.strokeStyle = alpha('#2a1e12', 0.6); g.lineWidth = 26; g.beginPath(); g.moveTo(W * (0.42 + k * 0.08), H * 1.2); g.quadraticCurveTo(W * 0.5, H * 0.8, W * (0.6 + k * 0.02), H * 0.6); g.stroke(); }   // truck tracks, no footsteps
  cemetery(g, t, { pal: P.sepia, y: H * 0.6, n: 10, stars: false, moonX: -999, skyA: 0 }); snowfall(g, t, { n: 120, col: '#fff0d0', wind: 90 }); }));
R('P11d', (g, t) => { push(g, 1.05 - t * 0.01); graveSection(g, t, { n: Math.floor(prog(t, 0.2, 3.0) * 13 + 0.999), slab: ease.out(prog(t, 3.0, 3.8)) });
  if (t > 2.6) chalkText(g, '13', W * 0.88, H * 0.88, { size: 120, col: P.paper.red, font: 'Engrave', glowA: 0, p: ease.out(prog(t, 2.6, 3.0)) }); film(g, t, { a: 0.4 }); frame(g, t, P.sepia.orn); });
R('P11e', old((g, t) => { wallsRise(g, t, { h: ease.inOut(prog(t, 0, 3.0)) }); snowfall(g, t, { n: 60, col: '#fff0d0' }); }));
R('P11f', (g, t) => { blueprint(g, t, { p: 1, nums: 13, roomsLit: prog(t, 0.2, 3.0) }); film(g, t, { a: 0.4 }); frame(g, t, P.sepia.orn); });
R('P11g', (g, t) => { const j = t > 1.2 ? Math.sin(t * 50) * 3 : 0; g.translate(j, 0); push(g, 1 + 0.5 * ease.inOut(prog(t, 0.6, 3)), W * 0.78, H * 0.48); blueprint(g, t, { p: 1, nums: 13, roomsLit: 1, door14: ease.out(prog(t, 0.6, 2.2)) }); film(g, t, { a: 0.4 }); frame(g, t, P.sepia.orn); });

// ---------- SCENE 12 ----------
R('P12a', (g, t) => { g.translate(-t * 40, 0); blueprint(g, t, { p: 1, nums: Math.floor(prog(t, 0, 3.4) * 13 + 0.999), door14: 0 }); film(g, t, { a: 0.35 }); frame(g, t, P.sepia.orn); });
R('P12b', old((g, t) => { const C = corridor(g, t, { dz: 4 + t * 1.6 }, { pal: P.sepia, door14: 0, door14Real: 1, light: 1 });
  const n = Math.floor(prog(t, 0.5, 4.5) * 14); for (let i = 0; i < n && i < 14; i++) {} chalkText(g, String(Math.max(1, n)), W - 220, H - 200, { size: 140, font: 'Engrave', col: n >= 14 ? '#c03020' : '#f0e0c0', glowA: 0.1, seed: n }); }));
R('P12c', old((g, t) => { doorCrack(g, t, { p: 0, pal: P.sepia, light: 1.3, beamX: W * 0.5 });
  // fresh plaster sliding over the door outline
  const k = ease.inOut(prog(t, 0, 2.6)); g.fillStyle = '#b8a07a'; g.fillRect(W * 0.3, H * 0.1, W * 0.4 * k, H * 0.8); g.fillStyle = INK; g.save(); g.translate(W * 0.3 + W * 0.4 * k, H * 0.5); g.rotate(-0.2); g.fillRect(-10, -60, 140, 26); g.fillRect(100, -40, 20, 90); g.restore(); }));
R('P12d', (g, t) => { push(g, 1.1 + t * 0.03); doorCrack(g, t, { p: ease.out(prog(t, 0, 2.4)) * 0.6, light: 1.2, beamX: W * (0.4 + t * 0.06) });
  const r = rng(Math.floor(t * 8)); g.fillStyle = alpha('#cfd8e8', 0.6); for (let i = 0; i < 6; i++) g.fillRect(W * 0.4 + r() * W * 0.2, (H * 0.2 + r() * H * 0.6 + t * 120) % H, 6, 4); frame(g, t); });
R('P12e', (g, t) => { const C = corridor(g, t, { dz: 10 + t * 0.6, x: -100 + t * 20 }, { door14: 0.35, light: 0.8 }); motes(g, t, { n: 40, col: '#cfe0ff', a: 0.3 }); frame(g, t); });

// ---------- SCENE 13 ----------
R('P13a', (g, t) => { push(g, 1.05 + t * 0.02); classroom(g, t, { pal: P.moon, light: 0.7 }); frame(g, t); });
R('P13b', (g, t) => { g.translate(-t * 30, 0); deskCarve(g, t, { text: 'ЕРЕЖЕ', p: ease.inOut(prog(t, 0.1, 1.6)), seed: 2, size: 150 }); frame(g, t); });
R('P13c', (g, t) => { push(g, 1.05 + t * 0.03); deskCarve(g, t, { text: 'ТЕРЕЗЕГЕ ҚАРАМА', p: ease.inOut(prog(t, 0.05, 1.9)), seed: 5, size: 120 }); frame(g, t); });
R('P13d', (g, t) => { g.translate(t * 25, 0); deskCarve(g, t, { text: '12 БЕН 13-ТІҢ АРАСЫНДА ТОҚТАМА', p: ease.inOut(prog(t, 0.05, 3.4)), seed: 8, size: 84 }); frame(g, t); });
R('P13e', (g, t) => { const C = corridor(g, t, { dz: 9 + t * 0.4, x: -260 }, { door14: 0.35, light: 0.55, unqatpa: 1 });
  chalkText(g, 'ҮН ҚАТПА', W * 0.68, H * 0.42, { size: 130 + 20 * Math.exp(-Math.max(0, t - 2.4) * 6) * (t > 2.4 ? 1 : 0), p: ease.out(prog(t, 2.2, 2.9)), rot: -0.04, seed: 33 }); frame(g, t); });

// ---------- SCENE 14 ----------
R('P14a', (g, t) => { push(g, 1.04 + t * 0.01); schoolFront(g, t, { lit: -1 }); snowfall(g, t, { n: 100 });
  const yr = Math.round(lerp(1977, 2026, ease.inOut(prog(t, 0.2, 3.8)))); g.fillStyle = alpha('#000', 0.5); g.fillRect(W * 0.38, H * 0.70, W * 0.24, 110); chalkText(g, String(yr), W / 2, H * 0.75, { size: 90, seed: yr }); frame(g, t); });
R('P14b', (g, t) => { push(g, 1 + t * 0.02); watchDesk(g, t); saken(g, W * 0.3, H * 1.02, 1.5, { t, facing: 1, rim: '#ffd090', rimDir: [-0.6, -0.6] });
  chalkText(g, '2004', W - 220, 210, { size: 80, font: 'Engrave', glowA: 0.1, seed: 4 }); frame(g, t); });
R('P14c', (g, t) => { g.fillStyle = '#0a0806'; g.fillRect(0, 0, W, H); push(g, 1 + t * 0.05);
  g.fillStyle = '#2a1e14'; g.beginPath(); g.roundRect(W * 0.2, H * 0.25, W * 0.6, H * 0.5, 30); g.fill(); const on = t < 0.8 ? flicker(t, 1, 0.5, 3, 20) : 0;
  g.fillStyle = on ? alpha('#ffb860', 0.85 * on) : '#140c06'; g.fillRect(W * 0.26, H * 0.32, W * 0.34, H * 0.14); g.strokeStyle = INK; g.lineWidth = 3; for (let k = 0; k < 12; k++) { g.beginPath(); g.moveTo(W * 0.27 + k * 50, H * 0.33); g.lineTo(W * 0.27 + k * 50, H * 0.36 + (k % 2) * 16); g.stroke(); }
  g.fillStyle = '#a3161b'; g.fillRect(W * 0.27 + (t * 220) % (W * 0.3), H * 0.32, 5, H * 0.14); circle(g, W * 0.7, H * 0.5, 70, INK); glow(g, W * 0.43, H * 0.39, 300, '#ffb860', 0.2 * on); frame(g, t); });
R('P14d', (g, t) => { g.fillStyle = '#05070c'; g.fillRect(0, 0, W, H); g.translate(imp(t, 0, 14), 0); push(g, 1.1 - t * 0.03);
  aibek(g, W * 0.5, H * 1.35, 3.2, { t, facing: 1, phone: 'up', rim: '#bcd4ff', rimDir: [0.2, -1] }); glow(g, W * 0.56, H * 0.42, 300, '#bcd4ff', 0.2); frame(g, t); });
R('P14e', (g, t) => { const C = corridor(g, t, { dz: 2 + t * 0.4 }, { door14: 0.2, light: 0.5 }); aibek(g, W * 0.48, H * 1.08, 1.4, { t, facing: 1, phone: 'up', walk: null }); beam(g, W * 0.52, H * 0.5, 0, { a: 0.2 }); frame(g, t); });
