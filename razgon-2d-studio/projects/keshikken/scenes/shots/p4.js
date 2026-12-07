// PART 4–5 + END — scenes 30–40 (371.9–524.1)
import { E, registerShot, shake } from '/engine/core.js';
import { P, INK, frame, flicker, motes, snowfall, breath, fogBand, beam, spotDark, chalkText, film, tallies,
  clamp, lerp, ease, prog, rng, alpha, mix, shade, glow, circle, linGrad, radGrad } from '../lib/look.js';
import { cemetery, kulpytas, corridor, DOOR14_Z, aerialSchool } from '../lib/sets.js';
import { village, register, inkBloom, doorCrack } from '../lib/sets2.js';
import { aibek, dana, ghost, ghostToon, grandma, boss, aibekEyesECU, lipsECU, beadsHandsECU, grandmaFace } from '../lib/cast.js';
import { schoolFront, classroom, boilerRoom, studio, paperBg, graveSection, pit } from '../lib/sets3.js';
import { tallyOverlay } from './p3.js';
const W = E.W, H = E.H;
const push = (g, k, cx = W / 2, cy = H / 2) => { g.translate(cx, cy); g.scale(k, k); g.translate(-cx, -cy); };
const hh = (t, a = 5, f = 1.6, s = 3) => shake(t, a, f, s);
const imp = (t, at, amp = 12, dec = 9) => (t < at ? 0 : amp * Math.exp(-(t - at) * dec) * Math.sin((t - at) * 70));
const R = (id, fn, o = {}) => registerShot(id, { draw(g, t, info) { fn(g, t, info); frame(g, t, o.orn); if (info.globalT < 409.4) tallyOverlay(g, info.globalT); } });
const black = (g) => { g.fillStyle = '#000'; g.fillRect(-W, -H, W * 3, H * 3); };
const sepia = (fn) => (g, t, info) => { fn(g, t, info); film(g, t, { seed: 5 }); };
const grey = (g) => { g.save(); g.globalCompositeOperation = 'saturation'; g.fillStyle = 'rgba(128,128,128,.75)'; g.fillRect(0, 0, W, H); g.restore(); };

// ---------- SCENE 30 ----------
R('P30a', (g, t) => { g.fillStyle = '#05070c'; g.fillRect(0, 0, W, H); const [x, y] = hh(t, 10, 6); g.translate(x, y); push(g, 1.2); lipsECU(g, W / 2, H / 2, 1.3, { t, open: 0.95, breathA: 0.7 }); });
R('P30b', (g, t) => { const k = ease.in(prog(t, 0, 1.7)); const C = corridor(g, t, { dz: 19 + k * 2, x: -220 }, { door14: 1, door14Real: 1, light: 0.4 }); const [x] = hh(t, 12, 4);
  aibek(g, W * 0.5 + x, H * 1.2, 2.4 + k * 0.8, { t, facing: 1, walk: t * 3, phone: 'down', shake: 1 }); beam(g, W * 0.56 + x, H * 0.62, Math.sin(t * 9) * 0.5, { a: 0.25 }); });
R('P30c', (g, t) => { // [ТЫНЫШТЫҚ 3с] frozen on the threshold, only grain and breath
  const C = corridor(g, 0, { dz: 21, x: -300 }, { door14: 1, door14Real: 1, light: 0.35 }); push(g, 1 + t * 0.03, W * 0.55, H * 0.5); aibek(g, W * 0.55, H * 1.2, 3.2, { t: 0, facing: 1, phone: 'down' }); breath(g, t, W * 0.6, H * 0.3, { a: 0.3, size: 1.6, period: 3 }); });

// ---------- SCENE 31 ----------
R('P31a', (g, t) => { g.fillStyle = '#0c1220'; g.fillRect(0, 0, W, H); const k = ease.inOut(prog(t, 0, 2.2)); push(g, 1 + t * 0.03);
  const dx0 = W * 0.34, dx1 = W * 0.66; g.fillStyle = mix('#000000', '#6a8aa0', k * 0.7); g.fillRect(dx0, H * 0.06, dx1 - dx0, H * 0.94); glow(g, W / 2, H * 0.5, 400 * k, '#cfe0ff', 0.35 * k);
  g.fillStyle = '#4a3020'; g.beginPath(); g.moveTo(dx0, H * 0.06); g.lineTo(lerp(dx1, dx0 - W * 0.08, k), H * 0.06 - 30 * k); g.lineTo(lerp(dx1, dx0 - W * 0.08, k), H + 30 * k); g.lineTo(dx0, H); g.fill(); g.strokeStyle = '#2a1a0c'; g.lineWidth = 18; g.strokeRect(dx0, H * 0.06, dx1 - dx0, H * 0.94); });
R('P31b', (g, t) => { push(g, 1.1 - t * 0.03); classroom(g, t, { pal: P.moon, light: 1.2, kids: 15, empty: 7, kidsA: 0.0 }); g.fillStyle = alpha('#cfe0ff', 0.06); g.fillRect(0, 0, W, H); });
R('P31c', (g, t) => { push(g, 1.05 + t * 0.02); classroom(g, t, { pal: P.moon, light: 1.2, kids: 15, empty: 7, kidsA: ease.out(prog(t, 0, 0.8)) }); });
R('P31d', (g, t) => { g.fillStyle = '#0a1020'; g.fillRect(0, 0, W, H); const k = t / 3.8; g.translate(-k * 900, 0);
  // tracking along the row: oversized old uniforms, empty sleeves, collars
  const wy = H * 0.04; for (let i = 0; i < 4; i++) { const x = 200 + i * 700; g.fillStyle = linGrad(g, 0, wy, 0, H * 0.4, ['#1D3B3E', '#05090C']); g.fillRect(x, wy, 460, H * 0.36); g.strokeStyle = INK; g.lineWidth = 16; g.strokeRect(x, wy, 460, H * 0.36); glow(g, x + 230, H * 0.3, 400, '#cfe0ff', 0.14); }
  for (let i = 0; i < 5; i++) { const x = 300 + i * 560; ghostToon(g, x, H * 1.12, 1.05, { t: t + i * 1.3, feet: false }); g.fillStyle = '#1a140e'; g.fillRect(x - 240, H * 0.84, 480, 40); } });
R('P31e', (g, t) => { push(g, 1.9 + t * 0.06, W * 0.5 + W * 0.2 * 0.8 * 0 + (W * 0.5 + (2 - 2) * W * 0.2 * 0.8) * 0, H * 0.72); classroom(g, t, { pal: P.moon, light: 1.2, kids: 15, empty: 7 }); });

// ---------- SCENE 32: roll call ----------
R('P32a', (g, t) => { const s = imp(t, 1.0, 6, 6); g.translate(s, 0); push(g, 1.08); classroom(g, t, { pal: P.moon, light: 1.1, kids: 15, empty: 7, heads: ease.inOut(prog(t, 0.9, 1.25)) }); });
R('P32b', (g, t) => { g.fillStyle = '#05070c'; g.fillRect(0, 0, W, H); push(g, 1 + t * 0.03); g.fillStyle = '#1a120a'; g.fillRect(-W, H * 0.62, W * 3, H);
  // teacher's desk in the dark; the register lies open by itself, a pen lifts
  g.save(); g.translate(W * 0.5, H * 0.6); g.scale(1, 0.4); g.fillStyle = P.paper.bg; g.fillRect(-380, -300, 760, 300); g.strokeStyle = P.paper.ink; g.lineWidth = 3; for (let i = 0; i < 12; i++) { g.beginPath(); g.moveTo(-360, -280 + i * 24); g.lineTo(360, -280 + i * 24); g.stroke(); } g.restore();
  const k = ease.inOut(prog(t, 0.6, 2)); g.save(); g.translate(W * 0.6, H * 0.56 - k * 60); g.rotate(-0.8); g.fillStyle = INK; g.fillRect(-6, -150, 12, 150); g.restore(); glow(g, W * 0.5, H * 0.5, 500, '#cfe0ff', 0.12); });
function nodShadows(g, t, which) { g.fillStyle = '#3a4a6a'; g.fillRect(0, 0, W, H); g.fillStyle = '#0a1020'; g.fillRect(-W, H * 0.8, W * 3, H);
  // children's shadows on the moonlit wall, each nods in turn
  for (let i = 0; i < 5; i++) { const x = W * (0.12 + i * 0.19), nod = i === which ? Math.sin(clamp(t / 0.5) * Math.PI) * 0.35 : 0; g.save(); g.globalAlpha = 0.9; ghost(g, x, H * 0.82, 0.62, { t, tilt: nod, rim: '#05070c', glowA: 0 }); g.restore(); }
  glow(g, W * 0.5, H * 0.1, 900, '#cfe0ff', 0.08); }
R('P32c', (g, t) => { nodShadows(g, t, 1); });
R('P32d', (g, t) => { push(g, 1.1, W * 0.6, H * 0.6); nodShadows(g, t, 2); });
R('P32e', (g, t) => { push(g, 1.2, W * 0.75, H * 0.6); nodShadows(g, t, 3); });
R('P32f', (g, t) => { const k = ease.inOut(prog(t, 0, 2.2)); push(g, lerp(1.6, 2.4, k), W * 0.3, H * 0.76); register(g, t, { inkP: 1, wet: 0.6, highlightRow: 8 });
  const x = lerp(W * 0.7, W * 0.42, ease.out(prog(t, 0.2, 1.6))); g.save(); g.translate(x, H * 0.7); g.rotate(-0.7); g.fillStyle = INK; g.fillRect(-6, -200, 12, 200); g.restore(); });
R('P32g', (g, t) => { g.fillStyle = '#05070c'; g.fillRect(0, 0, W, H); const [x, y] = hh(t, 3, 8); g.translate(x, y); push(g, 1.25 + t * 0.03); lipsECU(g, W / 2, H / 2, 1.3, { t, open: 0.04 + 0.04 * Math.abs(Math.sin(t * 13)), breathA: 0.3 }); });
R('P32h', (g, t) => { push(g, 2.0, W * 0.5, H * 0.72); classroom(g, t, { pal: P.moon, light: 1.2, kids: 15, empty: 7 });
  // the bench of the empty desk slides out by itself
  const k = ease.inOut(prog(t, 0.5, 1.5)); g.fillStyle = INK; g.fillRect(W * 0.5 - 50, H * 0.775 + k * 40, 100, 14); });
R('P32i', (g, t) => { g.fillStyle = '#05070c'; g.fillRect(0, 0, W, H); push(g, 1.25); lipsECU(g, W / 2, H * 0.55, 1.2, { t, open: Math.abs(Math.sin(clamp(t / 1.4) * Math.PI * 2)) * 0.45, breathA: 0.4 });
  chalkText(g, 'МҰНДАМЫН', W / 2, H * 0.2, { size: 130, p: ease.out(prog(t, 0.1, 1.2)), seed: 8 }); });
R('P32j', (g, t) => { if (t < 0.12) { g.fillStyle = '#4a3020'; g.fillRect(0, 0, W, H); g.translate(imp(t, 0, 30, 10), 0); } else black(g); });

// ---------- SCENE 33: morning ----------
R('P33a', (g, t) => { push(g, 1.04 + t * 0.02); boilerRoom(g, t); grey(g);
  // Dana curled asleep on the floor; frost in her hair; two cleaners in the doorway
  g.save(); g.translate(W * 0.52, H * 0.86); g.fillStyle = INK; g.beginPath(); g.ellipse(0, 0, 200, 60, 0, 0, 7); g.fill(); g.beginPath(); g.arc(-190, -40, 52, 0, 7); g.fill(); g.strokeStyle = alpha('#f0f4f8', 0.7); g.lineWidth = 4; g.beginPath(); g.arc(-190, -40, 54, Math.PI * 1.0, Math.PI * 1.6); g.stroke(); g.fillStyle = '#a3161b'; g.fillRect(-120, -20, 16, 16); g.restore();
  for (let i = 0; i < 2; i++) { const s = 1.1; g.fillStyle = INK; g.fillRect(W * (0.82 + i * 0.07), H * 0.4, 70 * s, 300 * s); circle(g, W * (0.82 + i * 0.07) + 35, H * 0.37, 36, INK); } });
R('P33b', (g, t) => { boilerRoom(g, t); grey(g); push(g, 1.5 + t * 0.03, W * 0.5, H * 0.6); dana(g, W * 0.5, H * 1.05, 1.6, { t, facing: 1, arm: 'down', rim: '#e0e8f0', rimDir: [0.6, -0.8] }); breath(g, t, W * 0.54, H * 0.5, { a: 0.3, size: 1.2, col: '#ffffff' }); });

// ---------- SCENE 34: first lesson ----------
const dayClass = (g, t, o = {}) => { classroom(g, t, { day: true, light: 1, kids: 0 }); };
function students(g, t, turn = 0) { const r = rng(4); for (let i = 0; i < 9; i++) { const x = W * (0.18 + (i % 5) * 0.16), y = H * (0.82 + Math.floor(i / 5) * 0.12), s = 0.9 + Math.floor(i / 5) * 0.2; if (i === 2) continue; aibek(g, x, y, s * 0.55, { t: t + i, facing: turn > 0.5 ? (x < W * 0.5 ? 1 : -1) : 1, phone: 'none', rim: '#e0e8f0', eyes: false }); } }
R('P34a', (g, t) => { push(g, 1.05); dayClass(g, t); students(g, t); aibek(g, W * 0.5, H * 0.66, 0.5, { t, facing: 1, phone: 'none', rim: '#e0e8f0', eyes: false }); grey(g); });
R('P34b', (g, t) => { dayClass(g, t); push(g, 2.2 + t * 0.03, W * 0.5, H * 0.62); aibek(g, W * 0.5, H * 0.66, 0.5, { t: 0, facing: 1, phone: 'none', rim: '#e0e8f0', eyes: false }); grey(g); });
R('P34c', (g, t) => { g.fillStyle = '#3a3e44'; g.fillRect(0, 0, W, H); push(g, 1.2); lipsECU(g, W / 2, H / 2, 1.2, { t, open: 0, lightCol: '#e0e8f0' }); grey(g); });
R('P34d', (g, t) => { push(g, 1.05); dayClass(g, t); students(g, t); boss(g, W * 0.85, H * 1.12, 1.4, { facing: -1, rim: '#e0e8f0' }); g.fillStyle = P.paper.bg; g.fillRect(W * 0.76, H * 0.52, 120, 90); grey(g); });
R('P34e', (g, t) => { push(g, 1.08); dayClass(g, t); students(g, t, ease.out(prog(t, 0.6, 0.9))); grey(g); });
R('P34f', (g, t) => { g.fillStyle = '#4a5058'; g.fillRect(0, 0, W, H); push(g, 1 + t * 0.03, W * 0.5, H * 0.6);
  // Aibek's back at the turned desk; on the wall his shadow is small — a 7-year-old in an oversized uniform
  g.fillStyle = '#5a6470'; g.fillRect(-W, -H, W * 3, H * 0.75 + H); g.save(); g.globalAlpha = 0.55; ghost(g, W * 0.62, H * 0.72, 0.75, { t, rim: '#3a4048', glowA: 0 }); g.restore();
  aibek(g, W * 0.38, H * 1.12, 1.9, { t: 0, facing: 1, phone: 'none', rim: '#e0e8f0', eyes: false }); grey(g); });

// ---------- SCENE 35: grandma at the 14th door ----------
R('P35a', (g, t) => { const C = corridor(g, t, { dz: 20.6 + t * 0.15, x: -380 }, { door14: 1, light: 0.55, pal: P.moon }); const p = C.pr(1.25, 0, DOOR14_Z + 0.2); grandma(g, p[0], p[1], p[2] / 280, { t, facing: 1, rim: '#ffc078', rimDir: [-0.8, -0.4] }); glow(g, p[0], p[1] - p[2] * 1.2, p[2] * 1.5, '#ffb060', 0.18); });
R('P35b', (g, t) => { g.fillStyle = '#0e1220'; g.fillRect(0, 0, W, H); glow(g, W * 0.2, H * 0.4, 700, '#ffb060', 0.18); push(g, 1.2 + t * 0.03); grandmaFace(g, W * 0.52, H * 0.56, 1.1, { t, look: [0.4, 0], blink: 0, lightCol: '#ffc078' }); });
R('P35c', (g, t) => { push(g, 1.1); doorCrack(g, t, { p: 1, light: 1.2, beamX: W * 0.5 }); beadsHandsECU(g, W / 2, H * 0.62, 0.9, { t, squeeze: 0.5 + 0.5 * Math.sin(t * 20) * 0.2, warm: true, slide: 0 }); });
R('P35d', sepia((g, t) => { village(g, t, { pal: P.sepia, lightsOut: 0.2, schoolX: -999 }); snowfall(g, t, { n: 400, wind: 300, speed: 140, col: '#fff0d0' }); push(g, 1 + t * 0.02); }));
R('P35e', sepia((g, t) => { g.fillStyle = '#3a2a1a'; g.fillRect(0, 0, W, H); glow(g, W * 0.3, H * 0.3, 600, '#ffd090', 0.2); push(g, 1 + t * 0.03, W * 0.55, H * 0.45);
  // a school uniform far too big, hanging on a nail by the window — the dream
  g.fillStyle = '#1a120a'; g.fillRect(W * 0.7, H * 0.1, W * 0.2, H * 0.4); g.strokeStyle = INK; g.lineWidth = 14; g.strokeRect(W * 0.7, H * 0.1, W * 0.2, H * 0.4); circle(g, W * 0.5, H * 0.12, 8, INK);
  ghostToon(g, W * 0.5, H * 1.0, 1.25, { t: t * 0.3, feet: false, a: 1 }); g.fillStyle = '#3a2a1a'; g.beginPath(); g.ellipse(W * 0.5, H * 0.19, 70, 70, 0, 0, 7); g.fill(); }));
R('P35f', sepia((g, t) => { g.fillStyle = '#1a120a'; g.fillRect(0, 0, W, H); const L = t < 0.35 ? flicker(t, 1, 0.5, 3, 20) * (1 - t / 0.35) : 0; glow(g, W / 2, H / 2, 300, '#ffd090', 0.6 * L); g.fillStyle = alpha('#ffe1a0', L); g.beginPath(); g.ellipse(W / 2, H / 2, 20, 46, 0, 0, 7); g.fill(); }));
R('P35g', sepia((g, t) => { g.fillStyle = linGrad(g, 0, 0, 0, H, ['#8a6a44', '#c9a878']); g.fillRect(0, 0, W, H); g.translate(-t * 30, 0); g.fillStyle = '#2a1e12'; g.fillRect(-W, H * 0.7, W * 3, H);
  for (let i = 0; i < 13; i++) { const x = 120 + i * 150, y = H * 0.82 + (i % 2) * 30; g.fillStyle = '#4a3420'; g.beginPath(); g.ellipse(x, y, 60, 22, 0, Math.PI, 0); g.fill(); kulpytas(g, x - 40, y - 4, 50, i % 4, INK); }
  snowfall(g, t, { n: 90, col: '#fff0d0' }); }));
R('P35h', sepia((g, t) => { const k = ease.inOut(prog(t, 0.5, 3.6)); push(g, 1.1); graveSection(g, t, { n: 13, slab: 1, school: k }); }));

// ---------- SCENE 36 ----------
R('P36a', (g, t) => { g.fillStyle = linGrad(g, 0, 0, 0, H, ['#0c1416', '#05090c']); g.fillRect(0, 0, W, H); push(g, 1.05 + t * 0.02);
  const wx = W * 0.27, wy = H * 0.08, ww = W * 0.46, wh = H * 0.62; g.save(); g.beginPath(); g.rect(wx, wy, ww, wh); g.clip(); g.translate(wx, wy); g.scale(ww / W, wh / H); cemetery(g, t, { pal: P.green, y: H * 0.7 }); g.restore(); g.strokeStyle = INK; g.lineWidth = 30; g.strokeRect(wx, wy, ww, wh);
  glow(g, W / 2, H * 0.45, 700, '#6F9690', 0.16); ghostToon(g, W / 2, H * 0.98, 1.45, { t }); });
R('P36b', (g, t) => { g.fillStyle = linGrad(g, 0, 0, 0, H, ['#0c1416', '#05090c']); g.fillRect(0, 0, W, H); push(g, 1.0 + t * 0.02);
  const wx = W * 0.15, wy = H * 0.08, ww = W * 0.7, wh = H * 0.55; g.save(); g.beginPath(); g.rect(wx, wy, ww, wh); g.clip(); g.translate(wx, wy); g.scale(ww / W, wh / H); cemetery(g, t, { pal: P.green, y: H * 0.7 }); g.restore(); g.strokeStyle = INK; g.lineWidth = 30; g.strokeRect(wx, wy, ww, wh);
  // two classmates side by side at the window: the ghost and Aibek, now in the same oversized uniform
  ghostToon(g, W * 0.4, H * 1.02, 1.05, { t }); ghostToon(g, W * 0.62, H * 1.02, 1.12, { t: t + 2, rim: '#a9c4f0' }); g.fillStyle = '#1a140e'; g.fillRect(W * 0.2, H * 0.86, W * 0.6, 40); });
R('P36c', (g, t) => { push(g, 1.8, W * 0.4, H * 0.8); register(g, t, { inkP: 1, wet: 0.3, newLine: ease.out(prog(t, 0.2, 1.6)) }); });
R('P36d', (g, t) => { push(g, 2.3, W * 0.4, H * 0.82); register(g, t, { inkP: 1, wet: 0.3, newLine: 1 }); const r = rng(9); for (let i = 0; i < 8; i++) inkBloom(g, W * 0.3 + i * 40, H * 0.84, ease.out(prog(t, i * 0.25, i * 0.25 + 1.2)) * 0.3, { maxR: 40, seed: i + 2 }); });
R('P36e', (g, t) => { black(g); const sc = 1 + 0.15 * Math.exp(-t * 6); g.save(); g.translate(W / 2, H / 2); g.scale(sc, sc); chalkText(g, 'ӘЗІРГЕ', 0, 0, { size: 230, p: ease.out(prog(t, 0, 0.7)), seed: 15 }); g.restore(); glow(g, W / 2, H / 2, 400, '#FF3D2A', 0.1 * prog(t, 0.6, 2)); });
R('P36f', (g, t) => { push(g, 2.3 + t * 0.05, W * 0.4, H * 0.82); register(g, t, { inkP: 1, wet: 0.3, newLine: 1 }); for (let i = 0; i < 8; i++) inkBloom(g, W * 0.3 + i * 40, H * 0.84, 0.3 + 0.05 * t, { maxR: 40, seed: i + 2 });
  const k = ease.in(prog(t, 0.3, 2.1)); g.save(); g.fillStyle = radGrad(g, W / 2, H / 2, lerp(900, 0, k), lerp(1100, 20, k), ['rgba(0,0,0,0)', '#000']); g.fillRect(0, 0, W, H); g.restore(); });

// ---------- SCENE 37–40: the narrator ----------
R('P37a', (g, t) => { const k = ease.inOut(prog(t, 0, 3.2)); g.save(); g.translate(W / 2, H / 2); g.scale(lerp(1.1, 0.25, k), lerp(1.1, 0.25, k)); g.translate(-W / 2, -H / 2); aerialSchool(g, t, null, { pal: P.green, lit: 0.6 }); g.restore(); g.fillStyle = alpha('#000', k); g.fillRect(0, 0, W, H); snowfall(g, t, { n: 120 }); }, { orn: P.fire.orn });
R('P37b', (g, t) => { const b = Math.abs(Math.sin(t * 3)) * 8 * Math.exp(-t * 0.5); g.translate(0, -b); studio(g, t, { lamp: 1 }); }, { orn: P.fire.orn });
R('P37c', (g, t) => { push(g, 1.3, W * 0.68, H * 0.6); studio(g, t, { lamp: 1, cards: prog(t, 0, 2.2) * 3.2 }); }, { orn: P.fire.orn });
R('P37d', (g, t) => { push(g, 1.04 - t * 0.01); studio(g, t, { lamp: 1, cards: 3 }); }, { orn: P.fire.orn });
R('P38a', (g, t) => { push(g, 1.08 + t * 0.02, W * 0.5, H * 0.55); studio(g, t, { lamp: 1, cards: 3 }); }, { orn: P.fire.orn });
R('P38b', (g, t) => { push(g, 1.1 + t * 0.02, W * 0.45, H * 0.5); const L = t > 1.6 && t < 2.6 ? flicker(t, 1, 0.8, 5, 14) : 1; studio(g, t, { lamp: L, cards: 3, chalk: ease.out(prog(t, 1.8, 4)) * 0.8 }); }, { orn: P.fire.orn });
R('P38c', (g, t) => { push(g, 1.25 + t * 0.03, W * 0.44, H * 0.55); studio(g, t, { lamp: flicker(t, 1, 0.15, 2, 6), cards: 3, chalk: 0.8 }); }, { orn: P.fire.orn });
R('P38d', (g, t) => { push(g, 1.12, W * 0.4, H * 0.45); studio(g, t, { lamp: flicker(t, 0.9, 0.3, 3, 8), cards: 3, chalk: 0.9, tallies: ease.out(prog(t, 0.2, 2.2)) }); }, { orn: P.fire.orn });
R('P38e', (g, t) => { const L = t < 2.5 ? flicker(t, 0.9, 0.4, 4, 10) : 0; studio(g, t, { lamp: L, cards: 3, chalk: 0.9, tallies: 1, kidShadows: prog(t, 0.2, 2.4) * 13 }); }, { orn: P.fire.orn });
R('P39a', (g, t) => { black(g); }, { orn: P.fire.orn });
R('P39b', (g, t) => { black(g); const C = corridor(g, t, { dz: 10 + t * 0.2 }, { door14: 1, light: 0.25 }); const z = 14 + t * 2.5, p = C.pr(0.2, 0, z); ghost(g, p[0], p[1], p[2] * 0.006, { t, a: clamp(1 - t / 4.5) }); g.fillStyle = alpha('#000', 0.4); g.fillRect(0, 0, W, H); });
R('P39c', (g, t) => { black(g); });
R('P40a', (g, t) => { black(g); const p = ease.out(prog(t, 0.2, 1.4)); g.save(); g.globalAlpha = p; g.font = '900 220px "Heavy"'; g.fillStyle = '#ECEAE2'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = '#FF3D2A'; g.shadowBlur = 30 * (0.6 + 0.4 * Math.sin(t * 2)); g.fillText('ҮРЕЙ', W / 2, H * 0.42); g.restore();
  // faint: the empty register line
  g.strokeStyle = alpha('#ECEAE2', 0.22 * p); g.lineWidth = 2; g.beginPath(); g.moveTo(W * 0.3, H * 0.62); g.lineTo(W * 0.7, H * 0.62); g.stroke(); g.strokeStyle = alpha('#A3161B', 0.35 * p); g.strokeRect(W * 0.66, H * 0.58, 40, 40); motes(g, t, { n: 20, a: 0.15 }); }, { orn: P.blood.orn });
R('P40b', (g, t) => { black(g); g.font = '900 120px "Heavy"'; g.fillStyle = alpha('#ECEAE2', 0.18); g.textAlign = 'center'; g.fillText('ҮРЕЙ', W / 2, H * 0.2);
  chalkText(g, 'Сенің мектебіңнің жанында', W / 2, H * 0.44, { size: 80, p: ease.out(prog(t, 0, 1.2)), seed: 31 }); chalkText(g, 'зират болды ма?', W / 2, H * 0.58, { size: 80, p: ease.out(prog(t, 0.8, 1.9)), seed: 32 });
  g.strokeStyle = alpha('#ECEAE2', 0.2); g.lineWidth = 2; g.beginPath(); g.moveTo(W * 0.3, H * 0.75); g.lineTo(W * 0.7, H * 0.75); g.stroke(); }, { orn: P.blood.orn });
R('P40c', (g, t) => { black(g); g.font = '900 120px "Heavy"'; g.fillStyle = alpha('#ECEAE2', 0.18); g.textAlign = 'center'; g.fillText('ҮРЕЙ', W / 2, H * 0.2);
  chalkText(g, 'Түнде атыңды естіп көрдің бе?', W / 2, H * 0.5, { size: 80, p: ease.out(prog(t, 0, 1.4)), seed: 33 }); g.strokeStyle = alpha('#ECEAE2', 0.2); g.lineWidth = 2; g.beginPath(); g.moveTo(W * 0.3, H * 0.75); g.lineTo(W * 0.7, H * 0.75); g.stroke(); }, { orn: P.blood.orn });
R('P40d', (g, t) => { black(g); const fade = 1 - prog(t, 4.2, 6.2);
  g.save(); g.globalAlpha = fade; g.font = '900 220px "Heavy"'; g.fillStyle = '#ECEAE2'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = '#FF3D2A'; g.shadowBlur = 24; g.fillText('ҮРЕЙ', W / 2, H * 0.36); g.restore();
  g.save(); g.globalAlpha = fade; g.strokeStyle = alpha('#ECEAE2', 0.3); g.lineWidth = 2; g.beginPath(); g.moveTo(W * 0.3, H * 0.62); g.lineTo(W * 0.62, H * 0.62); g.stroke();
  // ONE chalk tally — "only once"
  tallies(g, 0, ease.out(prog(t, 0.3, 0.9)), { x: W * 0.68, y: H * 0.54, h: 90 }); g.restore(); }, { orn: P.blood.orn });
