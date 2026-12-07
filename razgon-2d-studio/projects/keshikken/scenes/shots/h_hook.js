// ХУК 0:00–1:19.7 — 45 shots (see story/TIMING_MAP_SHOTLIST.md)
import { E, registerShot, shake, noise } from '/engine/core.js';
import { P, INK, frame, flicker, motes, snowfall, breath, fogBand, vignette, beam, spotDark, chalkText, time247,
  clamp, lerp, ease, prog, rng, alpha, mix, shade, glow, circle, linGrad, radGrad } from '../lib/look.js';
import { cemetery, kulpytas, corridor, DOOR14_Z, DOOR_Z, bellWall, aerialSchool, slate } from '../lib/sets.js';
import { stone, glyphMan, glyphSpirit, callArc, groundDots, village, register, inkBloom, doorCrack, profileHead, houseInterior, peck, OCHRE, RED_OCHRE } from '../lib/sets2.js';
import { aibek, dana, ghost, grandma, aibekEyesECU, lipsECU, beadsHandsECU, grandmaFace, ghostToon } from '../lib/cast.js';

const W = E.W, H = E.H;
const hh = (t, a = 6, f = 1.6, s = 3) => shake(t, a, f, s);              // handheld
const push = (g, k, cx = W / 2, cy = H / 2) => { g.translate(cx, cy); g.scale(k, k); g.translate(-cx, -cy); };
const imp = (t, at, amp = 14, dec = 9) => (t < at ? 0 : amp * Math.exp(-(t - at) * dec) * Math.sin((t - at) * 70));
function black(g) { g.fillStyle = '#000'; g.fillRect(-W, -H, W * 3, H * 3); }
function phoneUI(g, t, o = {}) {      // REC overlay of Aibek's phone
  const { tc = 2 * 3600 + 47 * 60 + 13, a = 1 } = o; g.save(); g.globalAlpha = a;
  g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 3; const m = 70, L = 60;
  for (const [x, y, sx, sy] of [[m, m, 1, 1], [W - m, m, -1, 1], [m, H - m, 1, -1], [W - m, H - m, -1, -1]]) { g.beginPath(); g.moveTo(x, y + sy * L); g.lineTo(x, y); g.lineTo(x + sx * L, y); g.stroke(); }
  if ((t * 1.6) % 1 < 0.6) circle(g, 120, 118, 11, '#ff2a1a');
  const s = Math.floor(tc + t), hhh = String(Math.floor(s / 3600)).padStart(2, '0'), mm = String(Math.floor(s / 60) % 60).padStart(2, '0'), ss = String(s % 60).padStart(2, '0');
  g.font = '700 34px "Heavy"'; g.fillStyle = '#fff'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('REC  ' + hhh + ':' + mm + ':' + ss, 145, 120);
  g.textAlign = 'right'; g.fillText('▮▮▯  12%', W - 110, 120); g.restore();
}
function pixelate(g, k) {             // digital zoom blocks: read back the canvas, shrink, blow up
  const c = g.canvas, w = Math.max(8, Math.round(c.width / k)), h = Math.max(6, Math.round(c.height / k));
  const o = new OffscreenCanvas(w, h), og = o.getContext('2d'); og.drawImage(c, 0, 0, w, h);
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.imageSmoothingEnabled = false; g.drawImage(o, 0, 0, c.width, c.height); g.restore();
}
function scanNoise(g, t, a = 0.12) { const r = rng(Math.floor(t * 30)); g.save(); for (let i = 0; i < 14; i++) { g.fillStyle = alpha('#ffffff', a * r()); g.fillRect(0, r() * H, W, 1 + r() * 3); } g.restore(); }
// corridor with lamps that can go out; lamps are glows on the ceiling at given z
function lamps(g, C, t, outAt = [], gT = 0) {
  for (let i = 0; i < 6; i++) { const z = 3 + i * 5.2, p = C.pr(0, 3.25, z); const off = outAt[i] != null && gT >= outAt[i];
    const fl = off ? (gT - outAt[i] < 0.12 ? 0.8 * (0.5 + 0.5 * noise(gT * 60, i)) : 0) : flicker(t, 0.85, 0.25, i + 2, 5);
    g.fillStyle = INK; g.fillRect(p[0] - p[2] * 0.25, p[1] - 3, p[2] * 0.5, 6); if (fl > 0) glow(g, p[0], p[1] + 6, p[2] * 0.9, '#cfe0ff', 0.35 * fl); }
}

// ---------------- SCENE 1 ----------------
registerShot('H01', { draw(g, t) { black(g); motes(g, t + 3, { n: 3, a: 0.5, col: '#9fb6e8', area: [W * 0.4, H * 0.3, W * 0.2, H * 0.4] }); } });
registerShot('H02', { draw(g, t) {
  const [sx, sy] = [Math.sin(t * 150) * 3, Math.cos(t * 133) * 2]; g.translate(sx, sy); push(g, 1.5 + t * 0.06, W * 0.55, H * 0.5);
  bellWall(g, t, { ring: 1 }); frame(g, t); } });
registerShot('H03', { draw(g, t) {
  push(g, 1 + t * 0.05); bellWall(g, t + 2, { ring: 0.8 });
  // the cut wires' shadows swinging across the wall
  g.save(); g.globalAlpha = 0.45; g.strokeStyle = '#000'; g.lineWidth = 14; for (let k = 0; k < 2; k++) { const sw = Math.sin(t * 1.7 + k) * 60; g.beginPath(); g.moveTo(W * 0.2 + k * 90, -20); g.quadraticCurveTo(W * 0.24 + k * 90 + sw, H * 0.4, W * 0.18 + k * 80 + sw * 1.6, H * 0.62); g.stroke(); } g.restore();
  g.fillStyle = alpha('#000', 0.35 * (1 - flicker(t, 1, 0.4, 7, 3))); g.fillRect(0, 0, W, H); frame(g, t); } });
registerShot('H04', { draw(g, t) {
  slate(g, t); const [x, y] = hh(t, 3); g.translate(x, y);
  time247(g, t, W / 2, H / 2, { size: 260, p: ease.out(prog(t, 0, 0.6)), beat: 0.9 }); motes(g, t, { n: 30, a: 0.25, col: '#ffffff' }); frame(g, t); } });
registerShot('H05', { draw(g, t) {
  push(g, 1.75, W * 0.62, H * 0.42); bellWall(g, t, { ring: 0 });            // hammer frozen
  const r = rng(5); g.fillStyle = alpha('#d8d0c0', 0.75); for (let i = 0; i < 60; i++) { const x = W * 0.3 + r() * W * 0.5, y = (r() * H + t * (80 + r() * 90)) % H; g.fillRect(x, y, 2, 2 + r() * 2); }
  time247(g, t, W - 260, H - 190, { size: 90, a: clamp(1 - t * 0.9), beat: 0.9 }); frame(g, t); } });
registerShot('H06', { draw(g, t) {
  const C = corridor(g, t, { dz: t * 0.7, x: Math.sin(t * 0.5) * 10 }, { door14: 0.1, light: 0.7 }); lamps(g, C, t);
  const r = rng(9); g.fillStyle = alpha('#cfd8e8', 0.6); for (let i = 0; i < 5; i++) { const z = 30 - i * 5 - t * 3, d = (t - i * 0.25); if (d < 0) continue; const p = C.pr((r() - 0.5) * 2, 3.2 - d * 2.5, Math.max(2, z)); for (let k = 0; k < 10; k++) g.fillRect(p[0] + (r() - 0.5) * p[2] * 0.6, p[1] + r() * p[2] * 0.6, 2, 3); }
  frame(g, t); } });
registerShot('H07', { draw(g, t) {
  g.save(); g.translate(-t * 25, 0); cemetery(g, t, { pal: P.moon, y: H * 0.66, n: 16 }); g.restore();
  // school silhouette with one window flickering
  g.fillStyle = INK; g.fillRect(W * 0.52 - t * 40, H * 0.38, 620, H * 0.3); for (let c = 0; c < 9; c++) for (let rw = 0; rw < 2; rw++) { const on = c === 6 && rw === 0 ? flicker(t, 0.6, 0.6, 3, 9) : 0.05; g.fillStyle = alpha('#b8e0c8', on); g.fillRect(W * 0.52 - t * 40 + 30 + c * 64, H * 0.42 + rw * 80, 30, 46); }
  g.save(); g.translate(-t * 120, 0); kulpytas(g, 360, H + 40, 520, 2); kulpytas(g, 1560, H + 80, 380, 0); g.restore();
  snowfall(g, t, { n: 140, wind: 60 }); frame(g, t); } });
registerShot('H08', { draw(g, t) {
  g.fillStyle = linGrad(g, 0, 0, 0, H, ['#05080f', '#1a2846', '#5B78A4']); g.fillRect(-W, -H, W * 3, H * 3); glow(g, W * 0.85, H * 0.12, 380, '#F2F6FB', 0.25); circle(g, W * 0.85, H * 0.12, 46, '#e8eef8');
  g.save(); push(g, 1.02 + t * 0.03, W / 2, H); g.translate(-t * 12, 0);
  const x0 = W * 0.16, y0 = H * 0.26, w = W * 0.68, h = H * 0.5;
  g.fillStyle = '#0d1420'; g.fillRect(x0, y0, w, h); g.fillStyle = '#e8eef8'; g.beginPath(); g.moveTo(x0 - 20, y0 + 6); g.lineTo(x0 + w + 20, y0 + 6); g.lineTo(x0 + w, y0 - 18); g.lineTo(x0, y0 - 18); g.fill();
  g.fillStyle = alpha(P.moon.rim, 0.4); g.fillRect(x0 + w - 8, y0, 8, h);
  for (let rw = 0; rw < 2; rw++) for (let c = 0; c < 13; c++) { const wx = x0 + 30 + c * (w - 60) / 13, wy = y0 + 40 + rw * h * 0.45; const lit = c === 11 && rw === 0 ? 0.25 + 0.6 * flicker(t, 0.6, 0.6, 3, 8) : 0;
    g.fillStyle = lit ? alpha('#cfe8c8', lit) : '#04070c'; g.fillRect(wx, wy, 52, 90); g.strokeStyle = alpha('#9fb6e8', 0.25); g.lineWidth = 2; g.strokeRect(wx, wy, 52, 90); if (lit) glow(g, wx + 26, wy + 45, 90, '#9fe0b0', lit * 0.4); }
  g.fillStyle = '#04070c'; g.fillRect(W / 2 - 50, y0 + h - 150, 100, 150); g.restore();
  g.fillStyle = INK; g.fillRect(-W, H * 0.8, W * 3, H); g.fillStyle = alpha('#dfe8f8', 0.5); g.fillRect(-W, H * 0.8, W * 3, 6);
  g.save(); g.translate(-t * 70, 0); g.strokeStyle = INK; g.lineWidth = 8; for (let k = -2; k < 24; k++) { g.beginPath(); g.moveTo(k * 100, H * 0.84); g.lineTo(k * 100, H * 0.62); g.stroke(); } g.lineWidth = 6; g.beginPath(); g.moveTo(-200, H * 0.66); g.lineTo(W + 400, H * 0.66); g.moveTo(-200, H * 0.76); g.lineTo(W + 400, H * 0.76); g.stroke(); g.restore();
  g.save(); g.translate(-t * 160, 0); kulpytas(g, 240, H + 60, 560, 3); kulpytas(g, 1700, H + 40, 420, 1); g.restore();
  for (let i = 0; i < 7; i++) { const k = clamp((t - 0.1 - i * 0.07) / 1.6), x = W * (0.25 + i * 0.09) + k * 260, y = H * 0.24 - k * 300 - (i % 3) * 20, fl = Math.sin(t * 22 + i) * 12;
    g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(x - 20, y - fl); g.quadraticCurveTo(x - 7, y - 5, x, y); g.quadraticCurveTo(x + 7, y - 5, x + 20, y - fl); g.stroke(); }
  snowfall(g, t, { n: 130, wind: 70 }); frame(g, t); } });
registerShot('H09', { draw(g, t) {
  push(g, 1 + t * 0.04);
  g.fillStyle = linGrad(g, 0, 0, 0, H, ['#1a2838', '#0e1622']); g.fillRect(0, 0, W, H);                     // outer wall
  const x0 = W * 0.33, y0 = H * 0.16, w = W * 0.34, h = H * 0.66; g.fillStyle = '#03050a'; g.fillRect(x0, y0, w, h);
  const cx = x0 + w * 0.5 + Math.sin(t * 1.1) * 30;                                                          // curtain moving inside
  g.fillStyle = alpha('#1d3b3e', 0.9); g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(cx, y0 + h * 0.5, x0 + 40 + Math.sin(t * 1.4) * 20, y0 + h); g.lineTo(x0, y0 + h); g.fill();
  // frost on glass
  const r = rng(4); g.strokeStyle = alpha('#d8ecff', 0.35); g.lineWidth = 1.5; for (let i = 0; i < 70; i++) { const ex = r() < 0.5 ? x0 + r() * 90 : x0 + w - r() * 90, ey = y0 + r() * h; g.beginPath(); g.moveTo(ex, ey); g.lineTo(ex + (r() - 0.5) * 60, ey + (r() - 0.5) * 60); g.stroke(); }
  g.strokeStyle = INK; g.lineWidth = 22; g.strokeRect(x0, y0, w, h); g.beginPath(); g.moveTo(x0 + w / 2, y0); g.lineTo(x0 + w / 2, y0 + h); g.moveTo(x0, y0 + h * 0.4); g.lineTo(x0 + w, y0 + h * 0.4); g.stroke();
  glow(g, W * 0.8, H * 0.1, 500, P.moon.glow, 0.15); snowfall(g, t, { n: 120, wind: 80 }); frame(g, t); } });

// ---------------- SCENE 2 ----------------
registerShot('H10', { draw(g, t) {
  const C = corridor(g, t, { dz: t * 0.9 }, { door14: 0.15, light: flicker(t, 0.95, 0.12, 2) }); lamps(g, C, t);
  motes(g, t, { n: 50, a: 0.3, col: '#cfe0ff' }); frame(g, t); } });
registerShot('H11', { draw(g, t) {
  const k = ease.inOut(prog(t, 0, 1.4)); g.translate(0, lerp(-700, 0, k)); g.translate(...hh(t, 3));
  bellWall(g, t, { ring: 0 }); g.fillStyle = linGrad(g, 0, H, 0, H + 700, [shade(P.moon.wall2 || '#1a2846', -0.3), '#05080f']); g.fillRect(-W, H, W * 3, 800);
  frame(g, t); } });
registerShot('H12', { draw(g, t) {
  g.fillStyle = linGrad(g, 0, 0, W, H, ['#2a3446', '#0b0f18']); g.fillRect(0, 0, W, H);
  push(g, 1 + t * 0.03);
  for (const [x0, ph, len] of [[W * 0.42, 0, 560], [W * 0.56, 1.7, 470]]) { const sw = Math.sin(t * 1.2 + ph) * 26;
    g.strokeStyle = '#0a0706'; g.lineWidth = 26; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0, -40); g.quadraticCurveTo(x0 + sw * 0.4, len * 0.5, x0 + sw, len); g.stroke();
    g.strokeStyle = alpha(P.moon.rim, 0.5); g.lineWidth = 4; g.beginPath(); g.moveTo(x0 - 11, -40); g.quadraticCurveTo(x0 - 11 + sw * 0.4, len * 0.5, x0 - 11 + sw, len); g.stroke();
    // frayed copper strands
    const ex = x0 + sw, ey = len; g.strokeStyle = '#c07a3a'; g.lineWidth = 4; for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(ex, ey); g.lineTo(ex + k * 9 + Math.sin(t * 3 + k) * 2, ey + 30 + Math.abs(k) * 6); g.stroke(); }
    glow(g, ex, ey + 20, 40, '#ff9a4a', 0.12); }
  motes(g, t, { n: 40, a: 0.35, col: '#cfe0ff' }); frame(g, t); } });

// ---------------- SCENE 3 ----------------
function povCorridor(g, t, o = {}) {
  const { ang = 0, zoom = 1, ghostA = 0, door14 = 0.15, lampsOut = [], gT = 0, beamA = 1 } = o;
  const [x, y] = hh(t, 14, 2.4, 5); g.save(); g.translate(x, y); g.rotate(Math.sin(t * 1.9) * 0.02); push(g, zoom);
  const C = corridor(g, t, { x: ang * 300, dz: 0 }, { door14, light: 0.75 }); lamps(g, C, t, lampsOut, gT);
  if (ghostA > 0) { const p = C.pr(0.2, 0, 31); ghost(g, p[0], p[1], p[2] * 0.0046, { t, a: ghostA }); }
  g.restore();
  // flashlight cone + dark around
  const bx = W / 2 + x * 2 + ang * 600, by = H * 0.55 + y; spotDark(g, bx, by, 520, 0.78 * beamA, 0.45); g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = radGrad(g, bx, by, 0, 480, [alpha('#fff2d8', 0.16 * beamA), 'rgba(0,0,0,0)']); g.fillRect(0, 0, W, H); g.restore();
  return C;
}
registerShot('H13', { draw(g, t) { povCorridor(g, t, { ang: Math.sin(t * 2.2) * 0.4 }); breath(g, t, W * 0.5, H * 0.92, { a: 0.4, size: 2.2, dir: 0.2 }); scanNoise(g, t); phoneUI(g, t); } });
registerShot('H14', { draw(g, t) {
  const [x, y] = hh(t, 5); g.translate(x, y);
  const C = corridor(g, t, { dz: 0 }, { door14: 0.15, light: 0.5 }); lamps(g, C, t);
  beam(g, W * 0.6, H * 0.52, -0.05 + Math.sin(t * 2) * 0.06, { a: 0.3, len: 1300 });
  dana(g, W * 0.3, H * 1.25, 2.4, { t, facing: 1, arm: 'grab' });
  aibek(g, W * 0.56, H * 1.3, 2.6, { t, facing: 1, phone: 'up', shake: 1 });
  breath(g, t, W * 0.6, H * 0.36, { a: 0.3, size: 1.4 }); frame(g, t); } });
registerShot('H15', { draw(g, t) {
  const [x, y] = hh(t, 6, 5); g.translate(x, y); g.fillStyle = '#05070c'; g.fillRect(-W, -H, W * 3, H * 3);
  // hand + phone ECU (toon outline, grey skin), screen glow lights the fingers
  g.save(); g.translate(W * 0.5 + Math.sin(t * 31) * 4, H * 0.62); g.rotate(-0.12 + Math.sin(t * 27) * 0.015);
  glow(g, 0, -120, 520, '#bcd4ff', 0.25);
  g.fillStyle = '#121418'; g.strokeStyle = '#14100e'; g.lineWidth = 9; g.beginPath(); g.roundRect(-190, -380, 380, 700, 40); g.fill(); g.stroke();
  g.fillStyle = linGrad(g, 0, -360, 0, 300, ['#3a4a66', '#141c2a']); g.beginPath(); g.roundRect(-170, -360, 340, 660, 26); g.fill();
  g.globalAlpha = 0.9; g.font = '700 30px "Heavy"'; g.fillStyle = '#fff'; g.textAlign = 'center'; g.fillText('● REC', 0, -300); g.globalAlpha = 1;
  for (const [fx, fy, fw] of [[-230, -40, 120], [-235, 60, 116], [-228, 160, 110], [215, -150, 90]]) { g.fillStyle = '#8b9299'; g.beginPath(); g.ellipse(fx, fy, fw * 0.55, 42, 0, 0, 7); g.fill(); g.stroke(); g.strokeStyle = alpha('#bcd4ff', 0.6); g.lineWidth = 4; g.beginPath(); g.ellipse(fx, fy - 8, fw * 0.4, 26, 0, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); g.strokeStyle = '#14100e'; g.lineWidth = 9; }
  g.restore(); breath(g, t, W * 0.2, H * 0.3, { a: 0.35, size: 2, dir: 1 }); frame(g, t); } });

// ---------------- SCENE 4 ----------------
registerShot('H16', { draw(g, t, info) { const k = ease.inOut(prog(t, 0, 1.6));
  povCorridor(g, t, { ang: lerp(-0.5, 0, k), zoom: 1 + 0.25 * prog(t, 1.4, 2.4), ghostA: clamp((t - 1.2) * 2) });
  scanNoise(g, t); phoneUI(g, info.globalT - 18.6); } });
registerShot('H17', { draw(g, t, info) {
  povCorridor(g, t, { zoom: 3.4 + t * 0.4, ghostA: 1, beamA: 0.6 }); pixelate(g, 6 + Math.round(4 * Math.abs(Math.sin(t * 3))));
  scanNoise(g, t, 0.22); phoneUI(g, info.globalT - 18.6); g.font = '700 40px "Heavy"'; g.fillStyle = '#fff'; g.textAlign = 'right'; g.fillText('8.0×', W - 110, H - 110); } });
registerShot('H18', { draw(g, t) {
  // ghost medium from behind, window to the cemetery ahead of it
  push(g, 1.05 + t * 0.025, W / 2, H * 0.55);
  g.fillStyle = linGrad(g, 0, 0, 0, H, ['#0c1416', '#05090c']); g.fillRect(-W, -H, W * 3, H * 3);
  const wx = W * 0.27, wy = H * 0.08, ww = W * 0.46, wh = H * 0.62; g.save(); g.beginPath(); g.rect(wx, wy, ww, wh); g.clip(); g.translate(wx, wy); g.scale(ww / W, wh / H); cemetery(g, t, { pal: P.green, y: H * 0.7 }); g.restore();
  g.strokeStyle = INK; g.lineWidth = 30; g.strokeRect(wx, wy, ww, wh); g.beginPath(); g.moveTo(wx + ww / 2, wy); g.lineTo(wx + ww / 2, wy + wh); g.stroke();
  g.fillStyle = linGrad(g, 0, wy + wh, 0, H, ['#16282a', '#05090c']); g.fillRect(-W, wy + wh + 14, W * 3, H);   // floor with window light
  glow(g, W / 2, H * 0.45, 700, '#6F9690', 0.18);
  ghostToon(g, W / 2, H * 0.98, 1.45, { t, tilt: Math.sin(t * 0.6) * 0.03 });
  fogBand(g, H * 0.75, 200, '#6F9690', 0.12, t); motes(g, t, { n: 40, col: '#bfe0d0', a: 0.3 }); frame(g, t, P.green.orn); } });

// ---------------- SCENE 5 ----------------
registerShot('H19', { draw(g, t) { g.fillStyle = '#05070c'; g.fillRect(0, 0, W, H); const [x, y] = hh(t, 3, 3);
  g.translate(x, y); push(g, 1 + 0.03 * ease.out(prog(t, 0, 0.3)));
  aibekEyesECU(g, W / 2, H / 2, 1.25, { t, pupil: lerp(0.3, 0.62, ease.out(prog(t, 0.1, 0.9))), look: [0.15, 0] }); frame(g, t); } });
registerShot('H20', { draw(g, t) {
  const C = corridor(g, t, { dz: 16 + t * 0.4 }, { door14: 0.2, light: 0.55, pal: P.moon }); lamps(g, C, t);
  const p = C.pr(0.2, 0, 24); glow(g, p[0], p[1] - p[2] * 0.9, p[2] * 2.2, '#6F9690', 0.25);
  ghost(g, p[0], p[1], p[2] * 0.0046, { t, tilt: 0.12 * ease.inOut(prog(t, 0.2, 0.8)) }); fogBand(g, H * 0.6, 200, '#6F9690', 0.1, t); frame(g, t); } });
registerShot('H21', { draw(g, t) {   // flashlight lens ECU: the filament stutters
  const [x, y] = hh(t, 5, 4); g.translate(x, y); g.fillStyle = '#04060a'; g.fillRect(-W, -H, W * 3, H * 3);
  const f = flicker(t, 1, 0.7, 11, 14) * (t > 0.35 && t < 0.45 ? 0.1 : 1), cx = W / 2, cy = H / 2;
  g.fillStyle = '#16181c'; g.strokeStyle = '#14100e'; g.lineWidth = 12; g.beginPath(); g.arc(cx, cy, 330, 0, 7); g.fill(); g.stroke();
  for (let k = 0; k < 24; k++) { const a = k / 24 * 6.283; g.strokeStyle = alpha('#c8d0d8', 0.25); g.lineWidth = 4; g.beginPath(); g.moveTo(cx + Math.cos(a) * 120, cy + Math.sin(a) * 120); g.lineTo(cx + Math.cos(a) * 300, cy + Math.sin(a) * 300); g.stroke(); }
  glow(g, cx, cy, 520, '#fff2d8', 0.55 * f); circle(g, cx, cy, 110, alpha('#fff6e0', 0.35 + 0.6 * f));
  g.strokeStyle = alpha('#ffb860', 0.9 * f + 0.1); g.lineWidth = 6; g.beginPath(); for (let i = 0; i <= 12; i++) { const xx = cx - 60 + i * 10, yy = cy + (i % 2 ? -14 : 14); i ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke();
  frame(g, t); } });
registerShot('H22', { draw(g, t, info) {
  // vertigo: dolly in while widening — corridor stretches toward the ghost, lamps die far → near
  const k = ease.inOut(prog(t, 0, 2.4)); const C = corridor(g, t, { dz: 6 + k * 12 }, { door14: 0.2, light: lerp(0.6, 0.3, k) });
  lamps(g, C, t, [33.5, 32.9, 32.3, 34.1, 32.6, 33.2].reverse(), info.globalT);
  const p = C.pr(0.2, 0, 26); ghost(g, p[0], p[1], p[2] * 0.0046, { t }); glow(g, p[0], p[1] - p[2] * 0.9, p[2] * 2.6, '#6F9690', 0.55);
  g.save(); g.globalCompositeOperation = 'source-over'; g.fillStyle = radGrad(g, W / 2, H / 2, H * 0.3, W * (0.8 - k * 0.25), ['rgba(0,0,0,0)', 'rgba(0,0,0,.9)']); g.fillRect(0, 0, W, H); g.restore(); frame(g, t); } });
registerShot('H23', { draw(g, t) {   // [ТЫНЫШТЫҚ] — the far end is EMPTY now
  povCorridor(g, t * 0.4, { ang: 0.0, zoom: 1.35, ghostA: 0, beamA: 1 }); motes(g, t, { n: 25, a: 0.3, col: '#cfe0ff', area: [W * 0.35, H * 0.3, W * 0.3, H * 0.5] }); frame(g, t); } });

// ---------------- SCENE 6 (petroglyphs + chalk rule) ----------------
function stoneCam(g, t, x0, x1, dur, k0 = 1, k1 = 1.08) { const k = ease.inOut(prog(t, 0, dur)); g.translate(lerp(x0, x1, k), 0); push(g, lerp(k0, k1, k)); }
registerShot('H24', { draw(g, t) { g.save(); stoneCam(g, t, 0, -140, 1.8); stone(g, t, { lightX: W * 0.4 + t * 80 });
  const r = rng(2); for (let i = 0; i < 40; i++) { const x = 200 + r() * (W - 200), y = H * 0.2 + r() * H * 0.6; if (r() < prog(t, 0, 1.6)) circle(g, x, y, 5 + r() * 4, alpha(OCHRE, 0.75)); }
  glyphMan(g, W * 0.62, H * 0.75, 1.1, { pose: 'stand', p: ease.out(prog(t, 0.2, 1.4)) }); g.restore(); frame(g, t, '#a87a4a'); } });
registerShot('H25', { draw(g, t) { g.save(); stoneCam(g, t, 60, -80, 2, 1.04, 1.12); stone(g, t, { seed: 8, lightX: W * 0.6 });
  circle(g, W * 0.75, H * 0.25, 70, alpha(OCHRE, 0.0)); peck(g, Array.from({ length: 25 }, (_, i) => [W * 0.75 + Math.cos(i / 24 * 6.283) * 70, H * 0.25 + Math.sin(i / 24 * 6.283) * 70]), { p: ease.out(prog(t, 0, 0.8)), dotted: true });
  for (let k = 0; k < 3; k++) { const x = W * (0.2 + k * 0.14), y = H * 0.72; peck(g, [[x - 70, y], [x - 50, y - 70], [x, y - 110], [x + 50, y - 70], [x + 70, y], [x - 70, y]], { p: ease.out(prog(t, 0.2 + k * 0.3, 1.2 + k * 0.3)), seed: k + 3 }); }
  glyphMan(g, W * 0.7, H * 0.78, 1.0, { pose: 'listen', p: ease.out(prog(t, 0.8, 1.8)) }); groundDots(g, H * 0.8, ease.out(prog(t, 0, 2))); g.restore(); frame(g, t, '#a87a4a'); } });
registerShot('H26', { draw(g, t) { slate(g, t); const [x, y] = hh(t, 2); g.translate(x, y);
  chalkText(g, 'ТҮНДЕ АТЫҢДЫ АТАСА —', W / 2, H * 0.42, { size: 110, p: ease.inOut(prog(t, 0.05, 1.9)) }); motes(g, t, { n: 20, a: 0.2 }); frame(g, t); } });
registerShot('H27', { draw(g, t) { slate(g, t); const s = imp(t, 0, 18, 7); g.translate(s, s * 0.6);
  chalkText(g, 'ТҮНДЕ АТЫҢДЫ АТАСА —', W / 2, H * 0.36, { size: 90, a: 0.55 });
  const sc = 1 + 0.25 * Math.exp(-t * 10); g.save(); g.translate(W / 2, H * 0.6); g.scale(sc, sc); glow(g, 0, 0, 520, '#FF3D2A', 0.22 * (0.6 + 0.4 * Math.exp(-t * 3)));
  chalkText(g, 'ҮН ҚАТПА', 0, 0, { size: 230, col: '#f4efe6', glowA: 0.6, seed: 42 }); g.restore();
  const r = rng(6); g.fillStyle = alpha('#ffffff', 0.5 * Math.exp(-t * 2)); for (let i = 0; i < 90; i++) { const a = r() * 6.28, d = (200 + r() * 600) * ease.out(clamp(t * 1.5)); g.fillRect(W / 2 + Math.cos(a) * d, H * 0.6 + Math.sin(a) * d * 0.4, 3, 3); }
  frame(g, t); } });
function lawPanel(g, t, o = {}) {   // shared petroglyph panel for the "law"
  const { arcs = 0, arcP = 0, manTurn = false, run = 0, eyes = 0.4, cam = [0, 1], tremble = 0 } = o;
  g.save(); g.translate(cam[0], 0); push(g, cam[1]); stone(g, t, { seed: 5, lightX: W * 0.45 }); groundDots(g, H * 0.8);
  glyphSpirit(g, W * 0.2, H * 0.8, 1.25, { t, eyes });
  const mx = lerp(W * 0.72, W * 0.4, ease.inOut(run)); const tr = tremble ? Math.sin(t * 40) * 2 * tremble : 0;
  glyphMan(g, mx + tr, H * 0.8, 1.15, { pose: run > 0 && run < 1 ? 'run' : 'listen', phase: t * 2, facing: manTurn ? 1 : -1 });
  for (let i = 0; i < arcs; i++) callArc(g, W * 0.24, H * 0.5, W * 0.68, H * 0.56 - i * 30, i < arcs - 1 ? 1 : arcP, { lift: 140 + i * 50, seed: 9 + i });
  g.restore(); frame(g, t, '#a87a4a');
}
registerShot('H28', { draw(g, t) { lawPanel(g, t, { arcs: 1, arcP: ease.out(prog(t, 0.1, 0.9)), cam: [-20 * t, 1.02] }); } });
registerShot('H29', { draw(g, t) { lawPanel(g, t, { arcs: 2, arcP: ease.out(prog(t, 0.1, 0.9)), manTurn: t > 0.9, cam: [-30 - 20 * t, 1.05] }); } });
registerShot('H30', { draw(g, t) { g.save(); push(g, 2.4, W * 0.72, H * 0.7); lawPanel(g, t, { arcs: 2, arcP: 1, manTurn: true, tremble: 1 }); g.restore(); } });
registerShot('H31', { draw(g, t) {   // human calls -> runs to the listener (warm)
  g.save(); stone(g, t, { seed: 6, lightX: W * 0.55 }); groundDots(g, H * 0.8);
  const k = ease.inOut(prog(t, 0.2, 2.4)); glyphMan(g, lerp(W * 0.18, W * 0.62, k), H * 0.8, 1.15, { pose: k > 0 && k < 1 ? 'run' : 'stand', phase: t * 3 });
  glyphMan(g, W * 0.72, H * 0.8, 1.15, { pose: 'listen', facing: -1 }); glow(g, W * 0.6, H * 0.6, 500, '#F39A3E', 0.12 * k); g.restore(); frame(g, t, '#a87a4a'); } });
registerShot('H32', { draw(g, t) { g.save(); const k = ease.inOut(prog(t, 0, 2.9)); push(g, lerp(1.2, 1.7, k), W * 0.2, H * 0.6);
  lawPanel(g, t, { arcs: 0, eyes: lerp(0.4, 1, ease.out(prog(t, 0.6, 1.6))) }); g.restore();
  glow(g, W * 0.2 * 1, H * 0.45, 200 * (0.5 + 0.5 * Math.sin(t * 6)), '#FF3D2A', 0.12 * prog(t, 0.6, 1.6)); } });
registerShot('H33', { draw(g, t) { black(g); const a = flicker(t, 1, 0.3, 3, 6);
  for (const dx of [-70, 70]) { glow(g, W / 2 + dx, H * 0.46, 90, '#FF3D2A', 0.55 * a); circle(g, W / 2 + dx, H * 0.46, 14, alpha('#FF6A50', a)); } } });
registerShot('H34', { draw(g, t) { const hits = [0, 0.4, 0.8], n = hits.filter(h => t >= h).length; const s = hits.reduce((a, h) => a + imp(t, h, 14, 10), 0); g.translate(s, 0);
  lawPanel(g, t, { arcs: n, arcP: ease.out(clamp((t - hits[n - 1]) / 0.25)), eyes: 1, cam: [0, 1.03] });
  if (t > 1.1) { g.fillStyle = '#000'; g.fillRect(-W, -H, W * 3, H * 3); } } });

// ---------------- SCENE 7 ----------------
registerShot('H35', { draw(g, t) { g.save(); push(g, 1.05 + t * 0.02); houseInterior(g, t, { lamp: flicker(t, 1, 0.12, 4, 4) });
  grandma(g, 760, H * 0.95, 1.5, { t, sit: true, facing: 1 }); aibek(g, 1260, H * 0.95, 1.4, { t, facing: -1, phone: 'down', rim: P.fire.rim, rimDir: [-1, -0.3] });
  glow(g, 1210, H * 0.52, 120, '#bcd4ff', 0.25); g.restore(); frame(g, t, P.fire.orn); } });
registerShot('H36', { draw(g, t) { g.fillStyle = linGrad(g, 0, 0, W, 0, ['#2a1208', '#140805']); g.fillRect(0, 0, W, H); glow(g, W * 0.2, H * 0.4, 700, '#ffb060', 0.25 * flicker(t, 1, 0.12, 6, 4));
  push(g, 1 + t * 0.03); grandmaFace(g, W * 0.52, H * 0.56, 1.1, { t, look: [0.2 + 0.1 * Math.sin(t), 0], blink: t > 1.3 && t < 1.45 ? 1 : 0 }); frame(g, t, P.fire.orn); } });
// cold four-hit montage
registerShot('H37', { draw(g, t) { g.fillStyle = '#05070c'; g.fillRect(0, 0, W, H); g.translate(imp(t, 0, 10), 0); push(g, 1 + t * 0.05);
  lipsECU(g, W / 2, H / 2, 1.2, { t, open: ease.out(prog(t, 0.2, 1.2)) * 0.5, breathA: 0.4 }); frame(g, t); } });
registerShot('H38', { draw(g, t) { g.translate(imp(t, 0, 10), 0); doorCrack(g, t, { p: 1, light: 1.3, beamX: W * (0.35 + t * 0.2) }); frame(g, t); } });
registerShot('H39', { draw(g, t) { g.translate(imp(t, 0, 10), 0); push(g, 1.6, W * 0.5, H * 0.75); register(g, t, { inkP: ease.out(prog(t, 0, 1.0)), wet: 0.8 }); frame(g, t, '#8a6a40'); } });
registerShot('H40', { draw(g, t) { g.fillStyle = '#1a0a05'; g.fillRect(0, 0, W, H); g.translate(imp(t, 0, 10), 0); push(g, 1.05 + t * 0.05);
  beadsHandsECU(g, W / 2, H / 2, 1.15, { t, squeeze: ease.out(prog(t, 0.1, 0.6)), slide: t * 2 }); frame(g, t, P.fire.orn); } });
registerShot('H41', { draw(g, t) {   // [ҮЗІЛІС 2с] — a single ink drop falls in slow motion onto the empty cell
  g.save(); push(g, 2.3, W * 0.78, H * 0.78); register(g, t, { inkP: 1, wet: 0.5, highlightRow: 8 }); g.restore();
  const k = prog(t, 0, 1.2), x = W * 0.895, y = lerp(-60, H * 0.665, ease.in(k));
  if (k < 1) { g.fillStyle = '#07060c'; g.beginPath(); g.ellipse(x, y, 16, 22 + 8 * k, 0, 0, 7); g.fill(); glow(g, x - 5, y - 8, 10, '#ffffff', 0.3); }
  else inkBloom(g, x, H * 0.665, ease.out(prog(t, 1.2, 2)), { maxR: 110 });
  frame(g, t, '#8a6a40'); } });
registerShot('H42', { draw(g, t) {
  const C = corridor(g, t, { dz: 12 + t * 0.6, x: -260 }, { door14: 0.3, light: 0.35 }); const p = C.pr(0.3, 0, 31); ghost(g, p[0], p[1], p[2] * 0.0046, { t });
  push(g, 1 + t * 0.03, W * 0.3, H * 0.5); profileHead(g, 600, 600, 1.35, { t, mouthOpen: 0.3 + 0.2 * Math.sin(t * 2) });
  breath(g, t, 900, 560, { a: 0.4, size: 2, dir: 1 }); frame(g, t); } });
registerShot('H43', { draw(g, t) { g.save(); g.translate(-t * 22, 0); village(g, t, { lightsOut: ease.inOut(prog(t, 0.6, 3.2)) }); g.restore(); snowfall(g, t, { n: 120 }); frame(g, t); } });

// ---------------- SCENE 8 ----------------
registerShot('H44', { draw(g, t) { g.save(); g.translate(-t * 30, 0); cemetery(g, t, { pal: P.green, y: H * 0.7, n: 22, seed: 9 }); g.restore();
  g.save(); g.translate(-t * 90, 0); kulpytas(g, W * 0.62, H + 60, 640, 1); g.restore();
  // crow on the stone, takes off at 1.2
  const k = clamp((t - 1.2) / 0.8), cx = W * 0.62 - t * 90 + k * 300, cy = H * 0.3 - k * 260, fl = k > 0 ? Math.sin(t * 25) * 18 : 0;
  g.fillStyle = INK; g.beginPath(); g.ellipse(cx, cy, 34, 22, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(cx - 30, cy - fl); g.lineTo(cx - 80, cy - 20 - fl * 2); g.lineTo(cx, cy - 6); g.moveTo(cx + 30, cy - fl); g.lineTo(cx + 80, cy - 20 - fl * 2); g.lineTo(cx, cy - 6); g.fill();
  snowfall(g, t, { n: 170, wind: 50 }); frame(g, t, P.green.orn); } });
registerShot('H45', { draw(g, t, info) {
  const k = ease.out(prog(t, 0, 4.7)); g.save(); g.translate(W / 2, H / 2); g.rotate(lerp(0.12, 0, k)); g.scale(lerp(0.85, 1.12, k), lerp(0.85, 1.12, k)); g.translate(-W / 2, -H / 2);
  aerialSchool(g, t, null, { pal: P.green, lit: 0.6 * flicker(t, 1, 0.3, 5, 3) }); g.restore(); snowfall(g, t, { n: 200, wind: 30 });
  const tp = info.globalT - 77.6; if (tp > 0) { const s = imp(tp, 0, 8, 8); g.save(); g.translate(s, 0); g.fillStyle = alpha('#000', 0.45 * clamp(tp * 3)); g.fillRect(0, H * 0.36, W, H * 0.28);
    chalkText(g, 'КЕШІККЕН ОҚУШЫ', W / 2, H / 2, { size: 150, p: ease.out(clamp(tp / 0.5)), seed: 7, glowA: 0.45 }); g.restore(); }
  frame(g, t, P.green.orn); } });
