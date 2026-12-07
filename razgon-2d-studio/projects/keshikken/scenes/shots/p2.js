// PART 2 · БӘС — scenes 15–19 (178.9–256.6)
import { E, registerShot, shake } from '/engine/core.js';
import { P, INK, frame, flicker, motes, snowfall, breath, fogBand, beam, spotDark, chalkText, film, weave, tallies,
  clamp, lerp, ease, prog, rng, alpha, mix, shade, glow, circle, linGrad, radGrad } from '../lib/look.js';
import { cemetery, kulpytas, corridor } from '../lib/sets.js';
import { houseInterior, glyphMan, OCHRE } from '../lib/sets2.js';
import { aibek, dana, saken, grandma, ghost, aibekEyesECU, beadsHandsECU, grandmaFace } from '../lib/cast.js';
import { schoolFront, watchDesk, wallClock } from '../lib/sets3.js';
const W = E.W, H = E.H;
const push = (g, k, cx = W / 2, cy = H / 2) => { g.translate(cx, cy); g.scale(k, k); g.translate(-cx, -cy); };
const hh = (t, a = 5, f = 1.6, s = 3) => shake(t, a, f, s);
const imp = (t, at, amp = 12, dec = 9) => (t < at ? 0 : amp * Math.exp(-(t - at) * dec) * Math.sin((t - at) * 70));
const R = (id, fn) => registerShot(id, { draw: fn });
const SUN = '#ffb070';
// 2004 memory look: cold, desaturated, slight weave
const mem = (fn) => (g, t, info) => { fn(g, t, info); g.save(); g.globalCompositeOperation = 'saturation'; g.fillStyle = 'rgba(128,128,128,.7)'; g.fillRect(0, 0, W, H); g.restore(); film(g, t, { a: 0.25, seed: 9 }); frame(g, t); };

// ---------- SCENE 15: schoolyard, cold sunset ----------
function yard(g, t, o = {}) { const { cam = 0 } = o; g.save(); g.translate(-cam, 0); push(g, 1.15, W * 0.5, H * 0.9); schoolFront(g, t, { sunset: 1, fence: true, stones: true }); g.restore(); }
function teens(g, t, x, s, laugh = 0) { const b = (i) => Math.abs(Math.sin(t * 9 + i)) * 8 * laugh;
  aibek(g, x - 300 * s, H * 1.0 - b(1), 1.2 * s, { t, facing: 1, phone: 'up', rim: SUN, rimDir: [0.8, -0.4] }); aibek(g, x + 280 * s, H * 1.0 - b(2), 1.25 * s, { t: t + 2, facing: -1, phone: 'down', rim: SUN, rimDir: [0.8, -0.4] }); aibek(g, x - 520 * s, H * 1.0 - b(3), 1.1 * s, { t: t + 4, facing: 1, phone: 'none', rim: SUN, rimDir: [0.8, -0.4] }); }
R('P15a', (g, t) => { yard(g, t, { cam: t * 30 }); teens(g, t, W * 0.5, 1, 1); aibek(g, W * 0.5, H * 1.02, 1.35, { t, facing: 1, phone: 'none', rim: SUN, rimDir: [0.8, -0.4] });
  for (let i = 0; i < 3; i++) { const k = clamp((t - 0.6 - i * 0.2) / 1.2), x = W * 0.2 + k * 400, y = H * 0.3 - k * 200; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(x - 20, y); g.quadraticCurveTo(x, y - 8 + Math.sin(t * 20) * 8, x + 20, y); g.stroke(); } frame(g, t, P.fire.orn); });
R('P15b', (g, t) => { g.fillStyle = linGrad(g, 0, 0, 0, H, ['#2a1820', '#100608']); g.fillRect(0, 0, W, H); g.translate(...hh(t, 3));
  // friend's phone: view counter ticking up
  g.save(); g.translate(W * 0.5, H * 0.55); g.rotate(-0.06); g.fillStyle = '#121418'; g.strokeStyle = '#14100e'; g.lineWidth = 9; g.beginPath(); g.roundRect(-230, -330, 460, 660, 40); g.fill(); g.stroke();
  g.fillStyle = linGrad(g, 0, -310, 0, 310, ['#3a2a40', '#141020']); g.beginPath(); g.roundRect(-210, -310, 420, 620, 26); g.fill();
  const n = Math.floor(lerp(0, 100000, ease.in(prog(t, 0.1, 2.0)))); g.font = '900 86px "Heavy"'; g.fillStyle = '#fff'; g.textAlign = 'center'; g.fillText(n.toLocaleString('ru-RU'), 0, 10); g.font = '800 34px "Heavy"'; g.fillStyle = '#ff5a4a'; g.fillText('▶  ҚАРАЛЫМ', 0, 80);
  g.restore(); glow(g, W * 0.5, H * 0.5, 500, '#a080ff', 0.15); frame(g, t, P.fire.orn); });
R('P15c', (g, t) => { yard(g, t, { cam: 120 + t * 10 }); push(g, 1.6, W * 0.5, H * 0.7); aibek(g, W * 0.5, H * 1.05, 1.5, { t, facing: 1, phone: 'none', rim: SUN, rimDir: [0.8, -0.4] }); frame(g, t, P.fire.orn); });
R('P15d', (g, t) => { yard(g, t, { cam: 200 + t * 20 }); teens(g, t, W * 0.5, 1.1, 1); aibek(g, W * 0.5, H * 1.02 - Math.abs(Math.sin(t * 10)) * 10, 1.45, { t, facing: -1, phone: 'none', rim: SUN, rimDir: [0.8, -0.4] });
  // the crow on the cemetery stone behind the fence lifts off
  const k = clamp((t - 1.0) / 0.9), cx = W * 0.12 + k * 260, cy = H * 0.66 - k * 300, fl = k ? Math.sin(t * 25) * 16 : 0; g.fillStyle = INK; g.beginPath(); g.ellipse(cx, cy, 26, 16, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(cx - 20, cy - fl); g.lineTo(cx - 60, cy - 16 - fl * 2); g.lineTo(cx, cy - 4); g.moveTo(cx + 20, cy - fl); g.lineTo(cx + 60, cy - 16 - fl * 2); g.lineTo(cx, cy - 4); g.fill(); frame(g, t, P.fire.orn); });

// ---------- SCENE 16 ----------
R('P16a', (g, t) => { yard(g, t, { cam: 260 }); push(g, 1.4, W * 0.5, H * 0.8); const k = ease.out(prog(t, 0, 0.4));
  dana(g, W * 0.36 + k * 40, H * 1.02, 1.5, { t, facing: 1, arm: 'grab', rim: SUN, rimDir: [0.8, -0.4] }); aibek(g, W * 0.6, H * 1.02, 1.55, { t, facing: -1, phone: 'none', rim: SUN, rimDir: [0.8, -0.4] }); frame(g, t, P.fire.orn); });
R('P16b', (g, t) => { g.fillStyle = linGrad(g, 0, 0, 0, H, ['#3a2030', '#120608']); g.fillRect(0, 0, W, H); glow(g, W * 0.8, H * 0.7, 700, '#ff9a50', 0.3); push(g, 1.05 + t * 0.03);
  dana(g, W * 0.5, H * 1.28, 2.6, { t, facing: 1, arm: 'down', rim: SUN, rimDir: [0.9, -0.3] }); breath(g, t, W * 0.56, H * 0.36, { a: 0.25, size: 1.4, col: '#ffe0d0' }); frame(g, t, P.fire.orn); });
R('P16c', mem((g, t) => { const C = corridor(g, t, { dz: 6 - t * 0.6 }, { door14: 0.22, light: 0.6 }); watchDeskSmall(g, C, t); }));
function watchDeskSmall(g, C, t) { const p = C.pr(-1.2, 0, 6); g.save(); g.translate(p[0], p[1]); const s = p[2] / 130; g.scale(s, s); g.fillStyle = INK; g.fillRect(-120, -100, 240, 12); g.fillRect(-110, -88, 10, 88); g.fillRect(100, -88, 10, 88); glow(g, -60, -120, 80, '#ffd090', 0.5); g.restore(); saken(g, p[0] + 30 * p[2] / 130, p[1], 0.5 * p[2] / 130, { t, facing: 1, rim: '#ffd090' }); }
R('P16d', mem((g, t) => { push(g, 1 + t * 0.02); watchDesk(g, t); saken(g, W * 0.3, H * 1.02, 1.5, { t, facing: 1, rim: '#ffd090', rimDir: [-0.6, -0.6] }); wallClock(g, W * 0.12, H * 0.16, 60, { h: 2, m: 40 + t * 2, s: t * 60 }); }));
R('P16e', mem((g, t) => { const C = corridor(g, t, { dz: 2 }, { door14: 0.22, light: 1.0, pal: P.moon }); g.fillStyle = alpha('#c8d0d8', 0.18); g.fillRect(0, 0, W, H);
  // Saken sitting on the floor against the wall — found at dawn
  const p = C.pr(1.5, 0, 9); saken(g, p[0], p[1], p[2] / 400, { t, facing: -1, rim: '#e0e8f0' }); motes(g, t, { n: 30, col: '#ffffff', a: 0.3 }); }));
R('P16f', mem((g, t) => { g.fillStyle = '#20242a'; g.fillRect(0, 0, W, H); push(g, 1 + t * 0.04);
  aibekEyesECU(g, W / 2, H / 2, 1.2, { t, pupil: 0.22, look: [0, 0.1], blink: t < 0.5 ? 1 - t * 2 : 0, lightCol: '#e0e8f0' }); }));
R('P16g', mem((g, t) => { const C = corridor(g, t, { dz: 4 + t * 0.3, x: 60 }, { door14: 0.22, light: 0.8 }); const z = 9 - t * 0.6, p = C.pr(0.4, 0, z); saken(g, p[0], p[1], p[2] / 300, { t, facing: 1, walk: t * 0.8, rim: '#e0e8f0' });
  chalkText(g, 'ҮН ҚАТПА', W * 0.24, H * 0.36, { size: 60, a: 0.6, rot: -0.05, seed: 3 }); chalkText(g, 'ҮН ҚАТПА', W * 0.74, H * 0.3, { size: 46, a: 0.5, rot: 0.03, seed: 5 }); }));
R('P16h', (g, t) => { g.fillStyle = '#121a26'; g.fillRect(0, 0, W, H); g.translate(...hh(t, 2));
  // wall covered with the same two words, more and more of them
  const r = rng(5); for (let i = 0; i < 16; i++) { const x = r() * W, y = H * 0.12 + r() * H * 0.76, s = 40 + r() * 60; const p = ease.out(prog(t, i * 0.18, i * 0.18 + 0.5)); chalkText(g, 'ҮН ҚАТПА', x, y, { size: s, p, rot: (r() - 0.5) * 0.2, a: 0.75, seed: i }); }
  saken(g, W * 0.86, H * 1.05, 1.6, { t, facing: -1, arm: 'write', rim: '#cfe0ff' }); frame(g, t); });
R('P16i', (g, t) => { g.fillStyle = '#0e1420'; g.fillRect(0, 0, W, H); const s = imp(t, 0.05, 16, 7); g.translate(s, 0); const sc = 1 + 0.2 * Math.exp(-t * 9);
  g.save(); g.translate(W / 2, H / 2); g.scale(sc, sc); glow(g, 0, 0, 480, '#FF3D2A', 0.15); chalkText(g, 'ҮН ҚАТПА', 0, 0, { size: 220, seed: 42, glowA: 0.5 }); g.restore(); frame(g, t); });

// ---------- SCENE 17 ----------
R('P17a', mem((g, t) => { const C = corridor(g, t, { dz: 3 + t * 0.4 }, { door14: 0.22, light: 0.4 }); const p = C.pr(0.2, 0, 30); ghost(g, p[0], p[1], p[2] * 0.0046, { t });
  saken(g, W * 0.3, H * 1.1, 1.6, { t, facing: 1, rim: '#cfe0ff' }); beam(g, W * 0.36, H * 0.5, -0.02, { a: 0.18 }); }));
R('P17b', (g, t) => { g.fillStyle = '#121a26'; g.fillRect(0, 0, W, H); push(g, 1.2, W * 0.5, H * 0.45); const x0 = W * 0.42;
  for (let i = 0; i < 2; i++) { const p = ease.inOut(prog(t, i * 0.8, i * 0.8 + 0.6)); g.strokeStyle = P.chalk; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0 + i * 70, H * 0.25); g.lineTo(x0 + i * 70 - 8, H * 0.25 + 320 * p); g.stroke(); }
  // trembling old hand with chalk
  const hx = x0 + (t < 0.8 ? 0 : 70) + Math.sin(t * 40) * 4, hy = H * 0.25 + 320 * ((t % 0.8) / 0.8); g.fillStyle = '#8b9299'; g.strokeStyle = '#14100e'; g.lineWidth = 8; g.beginPath(); g.ellipse(hx + 70, hy + 30, 80, 50, 0.4, 0, 7); g.fill(); g.stroke(); g.fillStyle = P.chalk; g.fillRect(hx - 8, hy - 8, 30, 14); frame(g, t); });
R('P17c', (g, t) => { g.fillStyle = '#121a26'; g.fillRect(0, 0, W, H); push(g, 1.2, W * 0.5, H * 0.45); const x0 = W * 0.42;
  for (let i = 0; i < 2; i++) { g.strokeStyle = P.chalk; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0 + i * 70, H * 0.25); g.lineTo(x0 + i * 70 - 8, H * 0.25 + 320); g.stroke(); }
  const p = 0.18 * ease.out(prog(t, 0, 0.5)); g.beginPath(); g.moveTo(x0 + 140, H * 0.25); g.lineTo(x0 + 139, H * 0.25 + 320 * p); g.stroke();
  const hx = x0 + 140 + Math.sin(t * 60) * 6, hy = H * 0.25 + 320 * p; g.fillStyle = '#8b9299'; g.strokeStyle = '#14100e'; g.lineWidth = 8; g.beginPath(); g.ellipse(hx + 70, hy + 30, 80, 50, 0.4, 0, 7); g.fill(); g.stroke(); frame(g, t); });
R('P17d', (g, t) => { g.fillStyle = '#0e141e'; g.fillRect(0, 0, W, H); push(g, 1.2 + t * 0.03, W * 0.5, H * 0.45); const x0 = W * 0.42;
  for (let i = 0; i < 2; i++) { g.strokeStyle = P.chalk; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0 + i * 70, H * 0.25); g.lineTo(x0 + i * 70 - 8, H * 0.25 + 320); g.stroke(); }
  g.beginPath(); g.moveTo(x0 + 140, H * 0.25); g.lineTo(x0 + 139, H * 0.25 + 58); g.stroke();
  // the chalk piece lies broken on the floor
  g.save(); g.translate(x0 + 160, H * 0.86); g.rotate(0.4); g.fillStyle = P.chalk; g.fillRect(-20, -6, 22, 12); g.rotate(-0.9); g.fillRect(8, -6, 16, 12); g.restore(); motes(g, t, { n: 20, col: '#ffffff', a: 0.25 }); frame(g, t); });

// ---------- SCENE 18: grandma's house (warm amber only here) ----------
const house = (g, t, k = 1) => { houseInterior(g, t, { lamp: flicker(t, 1, 0.1, 4, 4) * k }); };
R('P18a', (g, t) => { g.save(); push(g, 1.03 + t * 0.02); house(g, t); grandma(g, 760, H * 0.95, 1.5, { t, sit: true, facing: 1 }); aibek(g, 1260, H * 0.95, 1.4, { t, facing: -1, phone: 'down', rim: P.fire.rim, rimDir: [-1, -0.3] });
  for (let k = 0; k < 5; k++) { const ph = (t * 0.5 + k * 0.2) % 1; g.fillStyle = alpha('#ffe8d0', 0.14 * (1 - ph)); g.beginPath(); g.arc(1000 + ph * 20, H * 0.62 - ph * 200, 14 + ph * 30, 0, 7); g.fill(); }
  g.restore(); frame(g, t, P.fire.orn); });
const face = (o) => (g, t) => { g.fillStyle = linGrad(g, 0, 0, W, 0, ['#2a1208', '#140805']); g.fillRect(0, 0, W, H); glow(g, W * 0.2, H * 0.4, 700, '#ffb060', 0.25 * flicker(t, 1, 0.12, 6, 4)); push(g, (o.z0 || 1) + t * (o.dz || 0.03), W * (o.cx || 0.5), H * 0.5);
  grandmaFace(g, W * (o.x || 0.52), H * 0.56, o.s || 1.1, { t, look: o.look ? o.look(t) : [0.2, 0], blink: (t % 2.6) > 2.45 ? 1 : 0, smile: 0 }); frame(g, t, P.fire.orn); };
R('P18b', face({ look: (t) => [0.25, 0], dz: 0.02 }));
R('P18c', (g, t) => { g.fillStyle = '#140805'; g.fillRect(0, 0, W, H); push(g, 1 + t * 0.02);
  // teacup; the steam draws the "human" petroglyph running to the listener
  g.fillStyle = '#e8d8c0'; g.strokeStyle = '#14100e'; g.lineWidth = 8; g.beginPath(); g.moveTo(W * 0.38, H * 0.74); g.quadraticCurveTo(W * 0.5, H * 0.98, W * 0.62, H * 0.74); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#5a2a10'; g.beginPath(); g.ellipse(W * 0.5, H * 0.74, W * 0.12, 22, 0, 0, 7); g.fill(); g.stroke(); glow(g, W * 0.5, H * 0.5, 600, '#ffb060', 0.18);
  for (let k = 0; k < 6; k++) { const ph = (t * 0.35 + k / 6) % 1; g.fillStyle = alpha('#ffe8d0', 0.12 * (1 - ph)); g.beginPath(); g.arc(W * 0.5 + Math.sin(ph * 6 + k) * 40, H * 0.7 - ph * 500, 20 + ph * 60, 0, 7); g.fill(); }
  const k = ease.inOut(prog(t, 0.3, 3.2)); g.save(); g.globalAlpha = 0.85; glyphMan(g, lerp(W * 0.36, W * 0.56, k), H * 0.42, 0.9, { pose: k > 0 && k < 1 ? 'run' : 'stand', phase: t * 3, col: '#ffe8d0' }); glyphMan(g, W * 0.64, H * 0.42, 0.9, { pose: 'listen', facing: -1, col: '#ffe8d0' }); g.restore(); frame(g, t, P.fire.orn); });
R('P18d', (g, t) => { g.fillStyle = '#140805'; g.fillRect(0, 0, W, H); push(g, 1 + t * 0.04, W * 0.5, H * 0.45);
  // dark window: school roof far off; one window with a tiny pale figure
  const x0 = W * 0.25, y0 = H * 0.12, w = W * 0.5, h = H * 0.7; g.save(); g.beginPath(); g.rect(x0, y0, w, h); g.clip(); g.fillStyle = linGrad(g, 0, y0, 0, y0 + h, ['#05080f', '#1a2846']); g.fillRect(x0, y0, w, h);
  g.fillStyle = INK; g.fillRect(x0 + w * 0.3, y0 + h * 0.62, w * 0.5, h * 0.2); g.fillStyle = alpha('#9fe0b0', 0.6 * flicker(t, 0.7, 0.4, 2, 3)); g.fillRect(x0 + w * 0.66, y0 + h * 0.66, 14, 18); glow(g, x0 + w * 0.66 + 7, y0 + h * 0.66 + 9, 40, '#9fe0b0', 0.4);
  g.fillStyle = '#0a0d14'; g.fillRect(x0, y0 + h * 0.82, w, h); snowfall(g, t, { n: 80, size: 2 }); g.restore();
  g.strokeStyle = '#2a120a'; g.lineWidth = 34; g.strokeRect(x0, y0, w, h); g.lineWidth = 16; g.beginPath(); g.moveTo(x0 + w / 2, y0); g.lineTo(x0 + w / 2, y0 + h); g.stroke(); glow(g, x0, y0 + h, 300, '#ffb060', 0.15); frame(g, t, P.fire.orn); });
R('P18e', face({ z0: 1.25, dz: 0.04, look: (t) => [0, 0], cx: 0.52 }));
R('P18f', (g, t) => { g.fillStyle = '#1a0a05'; g.fillRect(0, 0, W, H); push(g, 1.05 + t * 0.02); beadsHandsECU(g, W / 2, H / 2, 1.15, { t, squeeze: 0.3, slide: t * 1.2 }); frame(g, t, P.fire.orn); });
R('P18g', (g, t) => { g.save(); push(g, 1.6, W * 0.66, H * 0.6); house(g, t); aibek(g, 1260, H * 0.95 - Math.abs(Math.sin(t * 9)) * 6, 1.4, { t, facing: -1, phone: 'down', rim: P.fire.rim, rimDir: [-1, -0.3] }); glow(g, 1215, H * 0.52, 140, '#bcd4ff', 0.3); g.restore(); frame(g, t, P.fire.orn); });
R('P18h', (g, t) => { g.save(); push(g, 1.08 - t * 0.02); house(g, t, t > 1.0 && t < 1.2 ? 0.3 : 1); grandma(g, 760, H * 0.95, 1.5, { t, sit: true, facing: 1 }); aibek(g, 1260, H * 0.95, 1.4, { t, facing: -1, phone: 'down', rim: P.fire.rim, rimDir: [-1, -0.3] }); g.restore(); frame(g, t, P.fire.orn); });

// ---------- SCENE 19 ----------
R('P19a', (g, t) => { g.fillStyle = '#1a0c06'; g.fillRect(0, 0, W, H); push(g, 1 + t * 0.03); aibekEyesECU(g, W / 2, H / 2, 1.15, { t, pupil: 0.3, warm: true, blink: 0.45 + 0.1 * Math.sin(t * 12), lightCol: '#ffc078' }); frame(g, t, P.fire.orn); });
R('P19b', face({ z0: 1.15, dz: 0.02, look: (t) => [lerp(0, 0.5, ease.inOut(prog(t, 0.3, 1.2))), -0.05], cx: 0.5 }));
R('P19c', (g, t) => { g.fillStyle = '#05080f'; g.fillRect(0, 0, W, H); push(g, 1.2 + t * 0.05, W * 0.5, H * 0.6); schoolFront(g, t, { lit: 11, fence: true, stones: true }); snowfall(g, t, { n: 100 });
  g.strokeStyle = '#2a120a'; g.lineWidth = 60; g.strokeRect(-20, -20, W + 40, H + 40); frame(g, t, P.fire.orn); });
R('P19d', (g, t) => { g.fillStyle = '#1a0c06'; g.fillRect(0, 0, W, H); glow(g, W * 0.3, H * 0.3, 700, '#ffb060', 0.18 * flicker(t, 1, 0.1, 3, 4)); push(g, 1.9 + t * 0.06, W * 0.55, H * 0.64);
  // shelf with an old photo frame lying face-down, beads beside it
  g.fillStyle = '#2a140a'; g.fillRect(-W, H * 0.66, W * 3, 40); g.fillStyle = '#0e0604'; g.fillRect(-W, H * 0.7, W * 3, H);
  g.save(); g.translate(W * 0.48, H * 0.64); g.fillStyle = '#3a2010'; g.strokeStyle = '#14100e'; g.lineWidth = 7; g.beginPath(); g.moveTo(-220, 0); g.lineTo(220, 0); g.lineTo(200, -26); g.lineTo(-200, -26); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#d8c8a8'; g.fillRect(-160, -10, 22, 8); g.restore();
  for (let i = 0; i < 22; i++) circle(g, W * 0.68 + Math.cos(i * 0.3) * 90, H * 0.64 - 6 + Math.sin(i * 0.3) * 10, 9, '#b87a40'); frame(g, t, P.fire.orn); });
R('P19e', (g, t) => { g.fillStyle = '#1a0a05'; g.fillRect(0, 0, W, H); push(g, 1.1 + t * 0.03); beadsHandsECU(g, W / 2, H / 2, 1.15, { t, squeeze: 1, slide: ease.out(prog(t, 0, 1.0)) }); g.fillStyle = alpha('#000', 0.4 * prog(t, 0.8, 2.6)); g.fillRect(0, 0, W, H); frame(g, t, P.fire.orn); });
R('P19f', (g, t) => { g.fillStyle = '#0a0302'; g.fillRect(0, 0, W, H); const L = t < 1.0 ? flicker(t, 1, 0.6, 9, 12) * (1 - t) : 0;
  // lamp chimney ECU: the flame gutters out
  glow(g, W / 2, H * 0.5, 500, '#ffb060', 0.5 * L); g.fillStyle = alpha('#ffe1a0', L); g.beginPath(); g.ellipse(W / 2, H * 0.52, 26 * (0.5 + L), 60 * (0.5 + L), 0, 0, 7); g.fill();
  g.strokeStyle = alpha('#ffd090', 0.3); g.lineWidth = 6; g.beginPath(); g.moveTo(W / 2 - 120, H * 0.8); g.quadraticCurveTo(W / 2 - 160, H * 0.45, W / 2 - 70, H * 0.2); g.moveTo(W / 2 + 120, H * 0.8); g.quadraticCurveTo(W / 2 + 160, H * 0.45, W / 2 + 70, H * 0.2); g.stroke();
  if (t > 1.0) { for (let k = 0; k < 3; k++) { const ph = (t - 1 + k * 0.3) % 1.2; g.fillStyle = alpha('#808080', 0.15 * (1 - ph)); g.beginPath(); g.arc(W / 2 + Math.sin(ph * 4) * 20, H * 0.45 - ph * 300, 20 + ph * 40, 0, 7); g.fill(); } } frame(g, t, P.fire.orn); });
