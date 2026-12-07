// lib/sets.js — locations. Corridor is a true one-point-perspective box (metres -> screen).
import { E } from '/engine/core.js';
import { INK, P, alpha, glow, circle, linGrad, radGrad, rng, noise, clamp, lerp, motes, fogBand, chalkText, mix, shade } from './look.js';

// ---------------- the cemetery (seen through windows, aerial, exteriors) ----------------
// Kazakh құлпытас (tall stones with crescent tops), small кесене domes, crooked old stones
export function kulpytas(g, x, y, h, kind = 0, col = INK) {
  g.fillStyle = col; g.beginPath();
  const w = h * 0.32;
  if (kind === 0) { g.moveTo(x - w / 2, y); g.lineTo(x - w / 2, y - h * 0.8); g.quadraticCurveTo(x, y - h * 1.02, x + w / 2, y - h * 0.8); g.lineTo(x + w / 2, y); }
  else if (kind === 1) { g.moveTo(x - w * 0.4, y); g.lineTo(x - w * 0.35, y - h * 0.7); g.lineTo(x, y - h * 0.82); g.lineTo(x + w * 0.35, y - h * 0.7); g.lineTo(x + w * 0.4, y); }
  else if (kind === 2) { g.moveTo(x - w, y); g.lineTo(x - w, y - h * 0.45); g.quadraticCurveTo(x, y - h * 0.95, x + w, y - h * 0.45); g.lineTo(x + w, y); }   // кесене dome
  else { g.moveTo(x - w * 0.3, y); g.lineTo(x - w * 0.25 + h * 0.08, y - h * 0.6); g.lineTo(x + w * 0.35 + h * 0.08, y - h * 0.6); g.lineTo(x + w * 0.3, y); }   // leaning stone
  g.closePath(); g.fill();
  if (kind === 0 || kind === 2) {   // crescent on top
    const cy = kind === 2 ? y - h * 1.02 : y - h * 1.08, r = h * 0.07; g.beginPath(); g.arc(x, cy, r, 0, 7); g.fill(); g.save(); g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.arc(x + r * 0.45, cy - r * 0.2, r * 0.85, 0, 7); g.fill(); g.restore();
    g.fillRect(x - 1.5, cy + r * 0.6, 3, h * 0.07);
  }
}
export function cemetery(g, t, o = {}) {
  const { y = E.H * 0.72, pal = P.green, seed = 5, n = 26, x0 = -200, x1 = E.W + 200, scale = 1, moonX = E.W * 0.7, moonY = E.H * 0.25, moonR = 60, stars = true, skyA = 1 } = o;
  g.save(); g.globalAlpha *= skyA;
  g.fillStyle = linGrad(g, 0, 0, 0, y + 40, pal.sky); g.fillRect(-E.W, -E.H, E.W * 3, y + E.H + 40); g.restore();
  if (stars) { const r = rng(77); g.save(); for (let i = 0; i < 120; i++) { const sx = r() * E.W * 1.4 - E.W * 0.2, sy = r() * y * 0.8, tw = 0.5 + 0.5 * Math.sin(t * (1 + r() * 2) + i); g.fillStyle = alpha('#ffffff', 0.25 + 0.5 * tw * r()); g.fillRect(sx, sy, 1.6, 1.6); } g.restore(); }
  glow(g, moonX, moonY, moonR * 5, pal.glow, 0.25); circle(g, moonX, moonY, moonR, mix(pal.key, '#ffffff', 0.4));
  // distant hills
  g.fillStyle = shade(pal.sky[1], -0.35); g.beginPath(); g.moveTo(-E.W, y + 10); for (let x = -E.W; x <= E.W * 2; x += 40) g.lineTo(x, y - 30 - 26 * Math.sin(x * 0.003 + seed) - 14 * Math.sin(x * 0.011)); g.lineTo(E.W * 2, y + 50); g.closePath(); g.fill();
  fogBand(g, y - 70, 120, pal.glow, 0.16, t);
  const r = rng(seed);
  for (let i = 0; i < n; i++) { const k = r(), x = lerp(x0, x1, (i + r() * 0.6) / n), d = 0.55 + r() * 0.6, h = (70 + r() * 80) * d * scale; kulpytas(g, x, y + d * 34 * scale, h, Math.floor(r() * 4), shade(INK, 0.02 * (1 - d))); }
  g.fillStyle = INK; g.fillRect(-E.W, y + 30 * scale, E.W * 3, E.H);
  fogBand(g, y - 10, 90, pal.glow, 0.12, t + 3);
}

// ---------------- CORRIDOR (one-point perspective) ----------------
// cam: {x, y, z} — z>1 = dolly in. Returns a projector so shots can place things in the corridor.
export function corridorProj(cam = {}) {
  const VPx = E.W / 2 - (cam.x || 0), VPy = E.H * 0.47 - (cam.y || 0), F = 760, zOff = (cam.dz || 0);
  const pr = (X, Y, z) => { const zz = Math.max(0.15, z - zOff); return [VPx + (X * F) / zz, VPy - ((Y - 1.55) * F) / zz, F / zz]; };
  return { pr, VPx, VPy, F, zOff };
}
const HW = 1.7, HH = 3.3, LEN = 34;   // half width, ceiling height, length (m)
export const DOOR_Z = (i) => 3.2 + (i - 1) * 2.15;     // door i (1..13) on the right wall; the 14th trace sits between 12 and 13
export const DOOR14_Z = (DOOR_Z(12) + DOOR_Z(13)) / 2;

function quad(g, pts, fill) { g.fillStyle = fill; g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]); g.closePath(); g.fill(); }

// o: pal, t, light (0..1 global light level), outsideFn(g, clipRect) draws the view in windows,
//    door14 (0..1 visibility of the painted-over trace), door14Open (0..1 real door through phone), unqatpa (0..1 chalk on wall), flick
export function corridor(g, t, cam = {}, o = {}) {
  const { pal = P.moon, light = 1, door14 = 0.15, door14Real = 0, unqatpa = 0, endWindow = true, ghostAt = null } = o;
  const C = corridorProj(cam), pr = C.pr;
  // base: everything dark
  g.fillStyle = '#04060b'; g.fillRect(-E.W, -E.H, E.W * 3, E.H * 3);
  const zf = LEN;
  const A = pr(-HW, 0, 0.3), B = pr(HW, 0, 0.3), Cc = pr(HW, HH, 0.3), D = pr(-HW, HH, 0.3);
  const a = pr(-HW, 0, zf), b = pr(HW, 0, zf), c = pr(HW, HH, zf), d = pr(-HW, HH, zf);
  // walls with depth gradient (darker far)
  const wallL = linGrad(g, A[0], 0, a[0], 0, [shade(pal.wall, 0.05 * light), shade(pal.wall2, -0.4)]);
  quad(g, [A, a, d, D], wallL);
  quad(g, [B, b, c, Cc], linGrad(g, B[0], 0, b[0], 0, [shade(pal.wall, -0.1), shade(pal.wall2, -0.5)]));
  quad(g, [D, d, c, Cc], linGrad(g, 0, D[1], 0, d[1], ['#020306', shade(pal.wall2, -0.6)]));
  quad(g, [A, a, b, B], linGrad(g, 0, A[1], 0, a[1], [shade(pal.floor, 0.08), '#020305']));
  // wainscot: darker lower band (old Soviet school paint) on both walls
  const wy = 1.15;
  quad(g, [pr(-HW, 0, 0.3), pr(-HW, 0, zf), pr(-HW, wy, zf), pr(-HW, wy, 0.3)], alpha(shade(pal.wall2, -0.3), 0.85));
  quad(g, [pr(HW, 0, 0.3), pr(HW, 0, zf), pr(HW, wy, zf), pr(HW, wy, 0.3)], alpha(shade(pal.wall2, -0.3), 0.85));
  g.strokeStyle = alpha(pal.rim, 0.12 * light); g.lineWidth = 2; for (const X of [-HW, HW]) { const p0 = pr(X, wy, 0.3), p1 = pr(X, wy, zf); g.beginPath(); g.moveTo(p0[0], p0[1]); g.lineTo(p1[0], p1[1]); g.stroke(); }
  // floor boards
  g.strokeStyle = alpha('#000', 0.35); g.lineWidth = 1.5; for (let k = -4; k <= 4; k++) { const X = (k / 4) * HW, p0 = pr(X, 0, 0.3), p1 = pr(X, 0, zf); g.beginPath(); g.moveTo(p0[0], p0[1]); g.lineTo(p1[0], p1[1]); g.stroke(); }
  // far wall + end window (the ghost stands in front of it, facing it)
  quad(g, [a, b, c, d], shade(pal.wall2, -0.45));
  if (endWindow) { const w0 = pr(-0.7, 0.9, zf), w1 = pr(0.7, 2.6, zf); const wx = w0[0], wy0 = w1[1], ww = w1[0] - w0[0], wh = w0[1] - w1[1];
    g.save(); g.beginPath(); g.rect(wx, wy0, ww, wh); g.clip(); g.fillStyle = linGrad(g, 0, wy0, 0, wy0 + wh, [pal.sky[2], pal.sky[3]]); g.fillRect(wx, wy0, ww, wh);
    glow(g, wx + ww * 0.7, wy0 + wh * 0.3, ww * 0.8, pal.glow, 0.5 * light); g.fillStyle = INK; for (let k = 0; k < 5; k++) { const kx = wx + ww * (0.1 + k * 0.2), kh = wh * (0.18 + 0.1 * Math.sin(k * 3)); g.fillRect(kx - 3, wy0 + wh - kh, 7, kh); g.fillRect(kx - 9, wy0 + wh - kh * 0.7, 19, 4); }
    g.restore(); g.strokeStyle = '#05070c'; g.lineWidth = Math.max(2, ww * 0.06); g.strokeRect(wx, wy0, ww, wh); g.beginPath(); g.moveTo(wx + ww / 2, wy0); g.lineTo(wx + ww / 2, wy0 + wh); g.moveTo(wx, wy0 + wh * 0.45); g.lineTo(wx + ww, wy0 + wh * 0.45); g.stroke();
    glow(g, wx + ww / 2, wy0 + wh / 2, ww * 1.6, pal.glow, 0.18 * light); }
  // LEFT wall windows onto the cemetery (+ moonlight patches on the floor)
  for (let i = 0; i < 12; i++) {
    const z0 = 2.2 + i * 2.6, z1 = z0 + 1.3; if (z0 - (C.zOff || 0) < 0.3) continue;
    const q = [pr(-HW, 1.0, z0), pr(-HW, 1.0, z1), pr(-HW, 2.8, z1), pr(-HW, 2.8, z0)];
    g.save(); g.beginPath(); q.forEach((p, k) => (k ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.closePath(); g.clip();
    if (o.outside) o.outside(g, t, i); else { g.fillStyle = linGrad(g, 0, q[2][1], 0, q[0][1], [pal.sky[2], pal.sky[3]]); g.fillRect(-E.W, -E.H, E.W * 3, E.H * 3); }
    // frost on the glass
    g.fillStyle = linGrad(g, 0, q[2][1], 0, q[0][1], [alpha('#dfeaff', 0.0), alpha('#dfeaff', 0.18)]); g.fillRect(-E.W, -E.H, E.W * 3, E.H * 3);
    g.restore();
    // mullions + frame
    g.strokeStyle = '#05070c'; g.lineWidth = Math.max(2, 60 / (z0 - (C.zOff || 0) + 0.5)); g.beginPath(); q.forEach((p, k) => (k ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.closePath(); g.stroke();
    const m0 = pr(-HW, 1.0, (z0 + z1) / 2), m1 = pr(-HW, 2.8, (z0 + z1) / 2), h0 = pr(-HW, 2.1, z0), h1 = pr(-HW, 2.1, z1); g.beginPath(); g.moveTo(m0[0], m0[1]); g.lineTo(m1[0], m1[1]); g.moveTo(h0[0], h0[1]); g.lineTo(h1[0], h1[1]); g.stroke();
    // moonlight patch on the floor (cast toward the right)
    const f = [pr(-HW, 0, z0 + 0.4), pr(-HW, 0, z1 + 0.4), pr(-0.1, 0, z1 + 1.1), pr(-0.1, 0, z0 + 1.1)];
    g.save(); g.globalCompositeOperation = 'lighter'; quad(g, f, alpha(pal.glow, 0.07 * light)); g.restore();
    // window light on the right wall
    g.save(); g.globalCompositeOperation = 'lighter'; quad(g, [pr(HW, 0.4, z0 + 1.6), pr(HW, 0.4, z1 + 1.8), pr(HW, 2.0, z1 + 1.4), pr(HW, 2.0, z0 + 1.3)], alpha(pal.glow, 0.035 * light)); g.restore();
  }
  // RIGHT wall doors 1..13 (+ the 14th painted-over trace between 12 and 13)
  for (let i = 1; i <= 13; i++) {
    const z0 = DOOR_Z(i), z1 = z0 + 0.95; if (z0 - (C.zOff || 0) < 0.3) continue;
    const q = [pr(HW, 0, z0), pr(HW, 0, z1), pr(HW, 2.15, z1), pr(HW, 2.15, z0)];
    quad(g, q, linGrad(g, q[0][0], 0, q[1][0], 0, [shade('#2a1f1a', -0.2), '#100b09']));
    g.strokeStyle = alpha(pal.rim, 0.15 * light); g.lineWidth = Math.max(1, 40 / z0); g.beginPath(); q.forEach((p, k) => (k ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.closePath(); g.stroke();
    // number plate
    const np = pr(HW, 2.45, z0 + 0.48); if (np[2] > 18) { g.save(); g.translate(np[0], np[1]); g.scale(-0.35 * np[2] / 60 * 0 + Math.max(0.2, np[2] / 260), np[2] / 260); g.fillStyle = alpha('#d8d0c0', 0.55 * light); g.font = '700 70px "Engrave"'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(i), 0, 0); g.restore(); }
    const hd = pr(HW, 1.0, z0 + 0.82); circle(g, hd[0], hd[1], Math.max(1, hd[2] * 0.03), alpha('#c8c0a8', 0.4 * light));
  }
  // the 14th door: cracks in the paint in the shape of a door (always a little more visible)
  if (door14 > 0 || door14Real > 0) {
    const z0 = DOOR14_Z - 0.48, z1 = z0 + 0.95, q = [pr(HW, 0, z0), pr(HW, 0, z1), pr(HW, 2.15, z1), pr(HW, 2.15, z0)];
    if (door14Real > 0) {   // only through the phone: a real old door, ajar, black inside
      g.save(); g.globalAlpha = door14Real; quad(g, q, '#000'); const open = 0.35;
      const hinge = [pr(HW, 0, z0), pr(HW, 2.15, z0)], edge0 = pr(HW - open * 0.95, 0, z0 + 0.95 * (1 - open * 0.6)), edge1 = pr(HW - open * 0.95, 2.15, z0 + 0.95 * (1 - open * 0.6));
      quad(g, [hinge[0], edge0, edge1, hinge[1]], '#2a1c14'); g.strokeStyle = alpha(pal.rim, 0.5); g.lineWidth = 2; g.beginPath(); g.moveTo(edge0[0], edge0[1]); g.lineTo(edge1[0], edge1[1]); g.stroke(); g.restore();
    }
    if (door14 > 0) {
      const r = rng(14); g.save(); g.strokeStyle = alpha('#0a0606', 0.9 * door14); g.lineWidth = Math.max(1.2, q[0][2] / 160 * 3);
      g.beginPath(); for (let k = 0; k < 4; k++) { const p0 = q[k], p1 = q[(k + 1) % 4]; for (let s = 0; s <= 12; s++) { const u = s / 12, x = lerp(p0[0], p1[0], u) + (r() - 0.5) * 6, y = lerp(p0[1], p1[1], u) + (r() - 0.5) * 6; s || k ? g.lineTo(x, y) : g.moveTo(x, y); } } g.stroke();
      g.strokeStyle = alpha(pal.rim, 0.25 * door14); g.lineWidth = 1; g.stroke();
      // flaking paint chips
      g.fillStyle = alpha(shade(pal.wall, 0.2), 0.7 * door14); for (let k = 0; k < 24; k++) { const u = r(), v = r(); const p = pr(HW, v * 2.2, lerp(z0, z1, u)); g.fillRect(p[0], p[1], 3 + r() * 4, 2 + r() * 3); }
      g.restore();
    }
  }
  // «ҮН ҚАТПА» in chalk on the left wainscot
  if (unqatpa > 0) { const p = pr(-HW, 0.65, 5.5); g.save(); g.translate(p[0], p[1]); g.transform(1, -0.38, 0, 1, 0, 0); chalkText(g, 'ҮН ҚАТПА', 0, 0, { size: 70 * p[2] / 140, a: 0.7 * unqatpa, glowA: 0.2, seed: 21 }); g.restore(); }
  // ceiling lamps (dead), radiators
  for (let i = 0; i < 9; i++) { const z = 3 + i * 3.6; if (z - (C.zOff || 0) < 0.4) continue; const p = pr(0, HH - 0.05, z); g.fillStyle = '#0a0c12'; g.beginPath(); g.ellipse(p[0], p[1], p[2] * 0.25, p[2] * 0.05, 0, 0, 7); g.fill(); }
  return C;
}

// ---------------- the old electric school bell (ECU) ----------------
export function bellWall(g, t, o = {}) {
  const { ring = 0, pal = P.moon, wires = 'cut', dustA = 1 } = o;   // ring 0..1 intensity
  // peeling plaster wall
  g.fillStyle = linGrad(g, 0, 0, E.W, E.H, [shade(pal.wall, 0.1), shade(pal.wall2, -0.3)]); g.fillRect(-E.W, -E.H, E.W * 3, E.H * 3);
  const r = rng(31); for (let i = 0; i < 26; i++) { const x = r() * E.W * 1.2 - 100, y = r() * E.H, w = 40 + r() * 160, h = 20 + r() * 90; g.fillStyle = alpha(shade(pal.wall, 0.25), 0.35); g.beginPath(); g.ellipse(x, y, w, h, r() * 3, 0, 7); g.fill(); g.strokeStyle = alpha('#000', 0.35); g.lineWidth = 2; g.stroke(); }
  g.fillStyle = radGrad(g, E.W * 0.25, E.H * 0.2, 40, E.W * 0.8, [alpha(pal.glow, 0.25), 'rgba(0,0,0,0)']); g.fillRect(-E.W, -E.H, E.W * 3, E.H * 3);
  const cx = E.W * 0.52, cy = E.H * 0.48, R = 250, vib = ring ? Math.sin(t * 190) * 3 * ring : 0;
  // wires
  g.strokeStyle = '#120c0a'; g.lineWidth = 9; g.lineCap = 'round';
  if (wires === 'cut') { g.beginPath(); g.moveTo(cx + 260, cy - 150); g.quadraticCurveTo(cx + 420, cy - 220, cx + 470, cy - 120 + Math.sin(t * 2) * 6); g.stroke(); g.beginPath(); g.moveTo(cx + 260, cy - 120); g.quadraticCurveTo(cx + 380, cy - 60, cx + 400, cy + 40 + Math.sin(t * 2.4) * 6); g.stroke();
    for (const [x, y] of [[cx + 470, cy - 120], [cx + 400, cy + 40]]) { g.strokeStyle = '#b87a40'; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 10, y + 12); g.moveTo(x, y); g.lineTo(x - 6, y + 14); g.stroke(); } }
  // mounting plate
  g.fillStyle = '#1a1512'; g.fillRect(cx + 150, cy - 190, 140, 120); g.strokeStyle = '#000'; g.lineWidth = 4; g.strokeRect(cx + 150, cy - 190, 140, 120);
  // gong dome
  g.save(); g.translate(vib, vib * 0.4);
  g.fillStyle = radGrad(g, cx - 70, cy - 80, 10, R * 1.1, ['#6a6a70', '#2a2a30', '#0b0b0e']); g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill();
  g.strokeStyle = alpha(pal.rim, 0.8); g.lineWidth = 6; g.beginPath(); g.arc(cx, cy, R - 3, Math.PI * 1.05, Math.PI * 1.6); g.stroke();
  g.strokeStyle = '#000'; g.lineWidth = 10; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.stroke();
  circle(g, cx, cy, 30, '#0a0a0c'); // rust
  for (let i = 0; i < 14; i++) { g.fillStyle = alpha('#6a3a1a', 0.5); g.beginPath(); g.ellipse(cx + Math.cos(i * 2.3) * R * 0.7, cy + Math.sin(i * 1.7) * R * 0.7, 18 + (i % 4) * 6, 8, i, 0, 7); g.fill(); }
  glow(g, cx - 90, cy - 100, 90, '#ffffff', 0.18 + 0.2 * ring);
  g.restore();
  // hammer arm
  const ham = ring ? Math.sin(t * 95) * 0.22 * ring : 0; g.save(); g.translate(cx + 200, cy - 130); g.rotate(0.62 + ham); g.fillStyle = '#0d0b0a'; g.fillRect(-6, 0, 12, 230); circle(g, 0, 238, 26, '#141210'); g.restore();
  // dust trembling off the bell
  if (ring > 0) { const rr = rng(Math.floor(t * 24)); g.fillStyle = alpha('#d8d0c0', 0.7 * dustA); for (let i = 0; i < 26 * ring; i++) { const x = cx - R + rr() * R * 2, y = cy + R - 40 + rr() * 300; g.fillRect(x, y, 2 + rr() * 2, 2 + rr() * 2); } }
  motes(g, t, { n: 40, col: pal.glow, a: 0.35, seed: 4 });
}

// ---------------- aerial: two-storey Soviet school; the cemetery wraps around it like a hand ----------------
export function aerialSchool(g, t, cam, o = {}) {
  const { pal = P.green, snow = 1, lit = 0 } = o;
  g.fillStyle = linGrad(g, 0, -E.H, 0, E.H * 2, ['#0a1418', '#1a2c30', '#2a3e3e']); g.fillRect(-E.W, -E.H, E.W * 3, E.H * 3);
  // snowy steppe texture
  const r = rng(8); for (let i = 0; i < 400; i++) { g.fillStyle = alpha('#dfe8e8', 0.04 + r() * 0.05); g.beginPath(); g.ellipse(r() * E.W * 1.6 - E.W * 0.3, r() * E.H * 1.6 - E.H * 0.3, 30 + r() * 120, 8 + r() * 20, -0.3, 0, 7); g.fill(); }
  const cx = E.W * 0.5, cy = E.H * 0.52;
  // the cemetery: rows of tiny stones curving around the school like fingers of a hand
  for (let f = 0; f < 5; f++) { const ang0 = -2.6 + f * 0.55; for (let k = 0; k < 28; k++) { const u = k / 27, ang = ang0 + Math.sin(u * 2) * 0.15, rad = 260 + u * 380 + f * 8, x = cx + Math.cos(ang) * rad * 1.35, y = cy + Math.sin(ang) * rad * 0.8 + 120;
    g.fillStyle = INK; g.fillRect(x - 4, y - 10, 8, 14); g.fillStyle = alpha(pal.rim, 0.3); g.fillRect(x - 4, y - 10, 8, 2); } }
  // palm: a dense mound behind
  for (let k = 0; k < 140; k++) { const a = r() * Math.PI, rr = 330 + r() * 160, x = cx + Math.cos(a + Math.PI) * rr * 1.3, y = cy - Math.sin(a) * rr * 0.55 - 40; g.fillStyle = INK; g.fillRect(x - 3, y - 8, 6, 11); }
  // fence
  g.strokeStyle = alpha('#0a0a0a', 0.8); g.lineWidth = 3; g.strokeRect(cx - 330, cy - 180, 660, 380);
  // school block (3/4 top view): roof + front wall with two rows of windows
  const w = 520, d = 170, h = 120, x0 = cx - w / 2, y0 = cy - 60;
  g.fillStyle = '#0d1214'; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + w, y0); g.lineTo(x0 + w + 40, y0 - d); g.lineTo(x0 + 40, y0 - d); g.closePath(); g.fill();   // roof
  g.fillStyle = alpha('#e8f0f0', 0.85 * snow); g.beginPath(); g.moveTo(x0 + 6, y0 - 4); g.lineTo(x0 + w - 6, y0 - 4); g.lineTo(x0 + w + 32, y0 - d + 6); g.lineTo(x0 + 44, y0 - d + 6); g.closePath(); g.fill();
  g.fillStyle = '#121a1c'; g.fillRect(x0, y0, w, h);
  for (let row = 0; row < 2; row++) for (let c = 0; c < 13; c++) { const wx = x0 + 18 + c * 38.5, wy = y0 + 16 + row * 54; const isLit = lit > 0 && c === 11 && row === 0; g.fillStyle = isLit ? alpha('#cfe8c8', lit) : '#05080a'; g.fillRect(wx, wy, 22, 30); }
  g.fillStyle = '#05080a'; g.fillRect(cx - 24, y0 + h - 44, 48, 44);
  glow(g, cx, cy, 700, pal.glow, 0.08);
}

// ---------------- black slate (chalk rule screen) ----------------
export function slate(g, t, o = {}) {
  const { a = 1 } = o; g.fillStyle = '#050505'; g.fillRect(-E.W, -E.H, E.W * 3, E.H * 3);
  g.save(); g.globalAlpha = 0.05 * a; const r = rng(3); for (let i = 0; i < 30; i++) { g.strokeStyle = '#ffffff'; g.lineWidth = 30 + r() * 60; g.beginPath(); const x = r() * E.W, y = r() * E.H; g.moveTo(x, y); g.quadraticCurveTo(x + 200, y - 40, x + 400, y + 10); g.stroke(); } g.restore();
}
