// lib/sets3.js — sets for scenes 9–40: school front, classroom (back-window view), blackboard + clock,
// 1976 pit / blueprint / grave section / rising walls, watchman desk, carved desk, studio, boiler room, dogs.
import { E } from '/engine/core.js';
import { P, INK, flicker, motes, snowfall, fogBand, chalkText, clamp, lerp, ease, prog, rng, noise, alpha, mix, shade, glow, circle, linGrad, radGrad } from './look.js';
import { cemetery, kulpytas } from './sets.js';
import { ghost, ghostToon } from './cast.js';
const W = E.W, H = E.H;

// ---------- school seen from the street (ground level) ----------
export function schoolFront(g, t, o = {}) {
  const { pal = P.moon, lit = -1, sky = true, fence = true, sunset = 0, stones = true } = o;
  if (sky) { g.fillStyle = linGrad(g, 0, 0, 0, H, sunset ? ['#0a0c18', '#3a2a40', '#b8562a', '#f0a050'] : ['#05080f', pal.sky[2], pal.sky[3]]); g.fillRect(-W, -H, W * 3, H * 3);
    if (!sunset) { glow(g, W * 0.85, H * 0.12, 380, '#F2F6FB', 0.22); circle(g, W * 0.85, H * 0.12, 46, '#e8eef8'); } else glow(g, W * 0.75, H * 0.72, 700, '#ff9a50', 0.35); }
  const x0 = W * 0.16, y0 = H * 0.26, w = W * 0.68, h = H * 0.5;
  g.fillStyle = '#0d1420'; g.fillRect(x0, y0, w, h); g.fillStyle = sunset ? '#e8c0a0' : '#e8eef8'; g.beginPath(); g.moveTo(x0 - 20, y0 + 6); g.lineTo(x0 + w + 20, y0 + 6); g.lineTo(x0 + w, y0 - 18); g.lineTo(x0, y0 - 18); g.fill();
  g.fillStyle = alpha(sunset ? '#ffb070' : pal.rim, 0.4); g.fillRect(x0 + w - 8, y0, 8, h);
  for (let rw = 0; rw < 2; rw++) for (let c = 0; c < 13; c++) { const wx = x0 + 30 + c * (w - 60) / 13, wy = y0 + 40 + rw * h * 0.45; const L = c === lit && rw === 0 ? 0.25 + 0.6 * flicker(t, 0.6, 0.6, 3, 8) : 0;
    g.fillStyle = L ? alpha('#cfe8c8', L) : sunset ? '#2a1a20' : '#04070c'; g.fillRect(wx, wy, 52, 90); g.strokeStyle = alpha('#9fb6e8', 0.25); g.lineWidth = 2; g.strokeRect(wx, wy, 52, 90); if (L) glow(g, wx + 26, wy + 45, 90, '#9fe0b0', L * 0.4); }
  g.fillStyle = '#04070c'; g.fillRect(W / 2 - 50, y0 + h - 150, 100, 150);
  g.fillStyle = INK; g.fillRect(-W, H * 0.8, W * 3, H); g.fillStyle = alpha(sunset ? '#f0c8a0' : '#dfe8f8', 0.5); g.fillRect(-W, H * 0.8, W * 3, 6);
  if (fence) { g.strokeStyle = INK; g.lineWidth = 8; for (let k = -2; k < 24; k++) { g.beginPath(); g.moveTo(k * 100, H * 0.84); g.lineTo(k * 100, H * 0.62); g.stroke(); } g.lineWidth = 6; g.beginPath(); g.moveTo(-200, H * 0.66); g.lineTo(W + 400, H * 0.66); g.moveTo(-200, H * 0.76); g.lineTo(W + 400, H * 0.76); g.stroke(); }
  if (stones) for (let k = 0; k < 10; k++) kulpytas(g, 60 + k * 70 + (k % 3) * 10, H * 0.8, 60 + (k % 4) * 18, k % 4, INK);
}

// ---------- classroom seen from the blackboard toward the back windows (cemetery outside) ----------
// o: turned 0..1 (desks rotated to face the window), kids (0..13 seated figures, backs to us), empty (index of empty desk),
//    pal, light, day, beamX (flashlight spot), heads (0..1 heads turning), aibekSeat (bool: Aibek in uniform at a desk)
export function classroom(g, t, o = {}) {
  const { pal = P.moon, light = 1, day = false, kids = 0, empty = 7, beamX = null, heads = 0, aibekAt = -1, kidsA = 1, sepiaDesks = false } = o;
  g.fillStyle = day ? '#5a6470' : pal.wall2; g.fillRect(-W, -H, W * 3, H * 3);
  // back wall + three tall windows
  const wy0 = H * 0.08, wy1 = H * 0.56; g.fillStyle = day ? '#6a7480' : pal.wall; g.fillRect(-W, -H, W * 3, wy1 + H);
  for (let i = 0; i < 3; i++) { const x = W * (0.12 + i * 0.29), w = W * 0.2; g.save(); g.beginPath(); g.rect(x, wy0, w, wy1 - wy0); g.clip(); g.translate(x, wy0); g.scale(w / W, (wy1 - wy0) / H);
    cemetery(g, t, { pal: day ? P.moon : P.green, y: H * 0.72, seed: 5 + i, n: 10, moonX: i === 1 ? W * 0.5 : -999, skyA: 1 }); g.restore();
    g.strokeStyle = INK; g.lineWidth = 18; g.strokeRect(x, wy0, w, wy1 - wy0); g.lineWidth = 10; g.beginPath(); g.moveTo(x + w / 2, wy0); g.lineTo(x + w / 2, wy1); g.moveTo(x, wy0 + (wy1 - wy0) * 0.35); g.lineTo(x + w, wy0 + (wy1 - wy0) * 0.35); g.stroke();
    glow(g, x + w / 2, wy1 + 120, 420, day ? '#ffffff' : pal.glow, (day ? 0.15 : 0.16) * light); }
  // floor
  g.fillStyle = linGrad(g, 0, wy1, 0, H, [day ? '#3a3e44' : shade(pal.floor, 0.1), day ? '#22252a' : '#04060a']); g.fillRect(-W, wy1, W * 3, H);
  // moon patches from windows on the floor
  if (!day) for (let i = 0; i < 3; i++) { g.fillStyle = alpha(pal.glow, 0.08 * light); g.beginPath(); const x = W * (0.12 + i * 0.29); g.moveTo(x, wy1); g.lineTo(x + W * 0.2, wy1); g.lineTo(x + W * 0.32, H); g.lineTo(x - W * 0.08, H); g.fill(); }
  // desks: 3 rows × 5 columns, perspective toward the window wall
  let idx = 0; const rows = [[H * 0.66, 0.62], [H * 0.77, 0.8], [H * 0.92, 1.05]];
  for (let r = 0; r < 3; r++) { const [y, s] = rows[r]; for (let c = 0; c < 5; c++) { const x = W * 0.5 + (c - 2) * W * 0.2 * s, id = idx++;
    const dw = 150 * s, dh = 60 * s;
    // desk top (seen from behind when turned)
    g.fillStyle = sepiaDesks ? '#4a3420' : day ? '#4a3a2c' : '#1a140e'; g.fillRect(x - dw / 2, y - dh * 1.6, dw, dh * 0.5); g.fillStyle = sepiaDesks ? '#2a1c10' : day ? '#2e241a' : '#0c0906'; g.fillRect(x - dw / 2, y - dh * 1.1, dw, dh * 1.1);
    g.strokeStyle = alpha(day ? '#ffffff' : pal.rim, 0.25 * light); g.lineWidth = 2; g.beginPath(); g.moveTo(x - dw / 2, y - dh * 1.6); g.lineTo(x + dw / 2, y - dh * 1.6); g.stroke();
    // bench
    g.fillStyle = INK; g.fillRect(x - dw / 2, y - dh * 0.25, dw, dh * 0.25); g.fillRect(x - dw / 2 + 6, y, 8 * s, dh * 0.5); g.fillRect(x + dw / 2 - 14 * s, y, 8 * s, dh * 0.5);
    // seated child (back view) — never a face
    if (id < kids && id !== empty) { const tilt = heads * (id % 2 ? 0.25 : -0.25) * Math.min(1, heads * 1.5); g.save(); g.globalAlpha *= kidsA; ghost(g, x, y + dh * 0.1, 0.5 * s, { t: t + id, tilt, a: 1, glowA: 0.25 }); g.restore(); }
    if (id === aibekAt) { aibekUniformBack(g, x, y + dh * 0.1, 0.36 * s, t); }
    if (id === empty && kids > 0) glow(g, x, y - dh, 120 * s, pal.glow, 0.18 * light);
  } }
  if (beamX != null) { g.save(); g.fillStyle = radGrad(g, beamX, H * 0.6, 60, 520, ['rgba(0,0,0,0)', 'rgba(0,0,0,.85)']); g.fillRect(-W, -H, W * 3, H * 3); g.restore(); glow(g, beamX, H * 0.6, 300, '#fff2d8', 0.12); }
  if (!day) motes(g, t, { n: 50, col: pal.glow, a: 0.25 });
}
// Aibek seated in the oversized uniform (back view, after scene 32)
export function aibekUniformBack(g, x, y, s, t) { ghost(g, x, y, s * 1.08, { t, rim: P.moon.rim, glowA: 0.05 }); }

// ---------- blackboard + wall clock ----------
export function wallClock(g, x, y, r, o = {}) {
  const { h = 2, m = 47, s = 0, glowA = 0 } = o;
  if (glowA) glow(g, x, y, r * 2.2, '#FF3D2A', glowA);
  circle(g, x, y, r + 10, INK); circle(g, x, y, r, '#d8d4c8'); g.strokeStyle = INK; g.lineWidth = 4;
  for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; g.beginPath(); g.moveTo(x + Math.cos(a) * r * 0.8, y + Math.sin(a) * r * 0.8); g.lineTo(x + Math.cos(a) * r * 0.92, y + Math.sin(a) * r * 0.92); g.stroke(); }
  const hand = (ang, len, w, col = INK) => { g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.sin(ang) * len, y - Math.cos(ang) * len); g.stroke(); };
  hand((h % 12 + m / 60) / 12 * 6.283, r * 0.5, 9); hand(m / 60 * 6.283, r * 0.78, 6); hand(s / 60 * 6.283, r * 0.85, 2, '#a3161b'); circle(g, x, y, 8, INK);
  g.fillStyle = 'rgba(255,255,255,.12)'; g.beginPath(); g.ellipse(x - r * 0.3, y - r * 0.4, r * 0.4, r * 0.2, -0.6, 0, 7); g.fill();
}
export function blackboard(g, t, o = {}) {
  const { text = '', p = 1, pal = P.moon, light = 0.7, clock = null, beamX = null, childish = true, ledgeChalk = 0 } = o;
  g.fillStyle = pal.wall; g.fillRect(-W, -H, W * 3, H * 3);
  const x0 = W * 0.1, y0 = H * 0.3, w = W * 0.8, h = H * 0.5;
  g.fillStyle = '#0e1612'; g.fillRect(x0, y0, w, h); g.strokeStyle = '#2a1c10'; g.lineWidth = 22; g.strokeRect(x0, y0, w, h);
  const r = rng(12); g.save(); g.globalAlpha = 0.06; for (let i = 0; i < 26; i++) { g.strokeStyle = '#fff'; g.lineWidth = 40 + r() * 60; g.beginPath(); const x = x0 + r() * w, y = y0 + r() * h; g.moveTo(x, y); g.quadraticCurveTo(x + 80, y - 30, x + 200, y + 10); g.stroke(); } g.restore();
  g.fillStyle = '#1a120a'; g.fillRect(x0, y0 + h + 8, w, 18);
  if (ledgeChalk >= 0) { const cx = x0 + w * 0.3 + ledgeChalk * 160; g.save(); g.translate(cx, y0 + h + 4); g.rotate(ledgeChalk * 6); g.fillStyle = P.chalk; g.fillRect(-18, -6, 36, 12); g.restore(); }
  if (text) chalkText(g, text, W / 2, y0 + h * 0.5, { size: 120, p, rot: childish ? -0.04 : 0, seed: 21, weight: 400 });
  if (clock) wallClock(g, W / 2, H * 0.14, 90, clock);
  if (beamX != null) { g.save(); g.fillStyle = radGrad(g, beamX, H * 0.55, 80, 620, ['rgba(0,0,0,0)', `rgba(0,0,0,${0.9 - 0.3 * light})`]); g.fillRect(-W, -H, W * 3, H * 3); g.restore(); glow(g, beamX, H * 0.55, 360, '#fff2d8', 0.12); }
}

// ---------- 1976: dig pit cross-section (frozen soil, rotten board, a tiny bone half in earth) ----------
export function pit(g, t, o = {}) {
  const { board = 1, bone = 0, concrete = 0, snow = 1, hit = 0 } = o;
  g.fillStyle = linGrad(g, 0, 0, 0, H, ['#c9a878', '#8a6a44']); g.fillRect(-W, -H, W * 3, H * 0.3 + H);
  g.fillStyle = '#3a2a1a'; g.fillRect(-W, H * 0.28, W * 3, H);
  const r = rng(8); for (let i = 0; i < 120; i++) { g.fillStyle = alpha(r() < 0.5 ? '#20160c' : '#5a4428', 0.5); g.beginPath(); g.ellipse(r() * W, H * 0.3 + r() * H * 0.7, 6 + r() * 26, 4 + r() * 12, r() * 3, 0, 7); g.fill(); }
  // frost crust
  g.fillStyle = alpha('#f0ead8', 0.6); g.fillRect(-W, H * 0.28, W * 3, 10);
  // the board
  if (board) { g.save(); g.translate(W * 0.5 + hit * Math.sin(t * 80) * 4, H * 0.62); g.rotate(-0.08); g.fillStyle = '#2a1a0c'; g.fillRect(-300, -28, 600, 56); g.strokeStyle = '#140c06'; g.lineWidth = 4; for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(-290, k * 9); g.quadraticCurveTo(0, k * 9 + 6, 290, k * 9 - 4); g.stroke(); }
    g.fillStyle = '#5a3a1a'; g.beginPath(); g.ellipse(120, -10, 40, 12, 0.2, 0, 7); g.fill(); g.restore(); }
  if (bone) { g.save(); g.globalAlpha = bone; g.translate(W * 0.43, H * 0.73); g.rotate(0.3); g.fillStyle = '#d8ccb0'; g.beginPath(); g.roundRect(-50, -7, 100, 14, 7); g.fill(); circle(g, -52, -6, 10, '#d8ccb0'); circle(g, -52, 6, 10, '#d8ccb0');
    g.restore(); g.fillStyle = '#3a2a1a'; g.beginPath(); g.ellipse(W * 0.46, H * 0.74, 60, 22, 0.2, 0, 7); g.fill(); }   // earth half-covers it
  if (concrete > 0) { const y = lerp(H * 0.2, H * 1.0, 1 - concrete); g.fillStyle = linGrad(g, 0, y, 0, H, ['#8c8c88', '#5a5a58']); g.beginPath(); g.moveTo(-W, H); g.lineTo(-W, y); for (let x = -W; x < W * 2; x += 40) g.lineTo(x, y + Math.sin(x * 0.01 + t * 2) * 12); g.lineTo(W * 2, H); g.fill();
    g.strokeStyle = alpha('#b0b0aa', 0.5); g.lineWidth = 3; g.beginPath(); for (let x = -W; x < W * 2; x += 40) g.lineTo(x, y + Math.sin(x * 0.01 + t * 2) * 12); g.stroke(); }
  if (snow) snowfall(g, t, { n: 90, col: '#fff8e8', a: 0.6 });
}

// ---------- engraving paper ----------
export function paperBg(g, t, o = {}) {
  const { seed = 4 } = o; g.fillStyle = P.paper.bg; g.fillRect(-W, -H, W * 3, H * 3);
  const r = rng(seed); for (let i = 0; i < 50; i++) { g.fillStyle = alpha('#8a6a3a', 0.04 + r() * 0.07); g.beginPath(); g.ellipse(r() * W, r() * H, 30 + r() * 140, 14 + r() * 60, r() * 3, 0, 7); g.fill(); }
  g.save(); g.strokeStyle = alpha(P.paper.ink, 0.06); g.lineWidth = 1; for (let y = 0; y < H; y += 7) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y + 3); g.stroke(); } g.restore();
}
const ink = (g, w = 3, a = 1) => { g.strokeStyle = alpha(P.paper.ink, a); g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; };
function drawLineP(g, pts, p) { const n = pts.length - 1, k = clamp(p) * n; g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i <= Math.floor(k); i++) g.lineTo(pts[i][0], pts[i][1]); const f = k - Math.floor(k); if (f > 0 && Math.floor(k) < n) { const a = pts[Math.floor(k)], b = pts[Math.floor(k) + 1]; g.lineTo(lerp(a[0], b[0], f), lerp(a[1], b[1], f)); } g.stroke(); }
// blueprint of the school: corridor with rooms; doors numbered; optional 14th door line in red ink
export function blueprint(g, t, o = {}) {
  const { p = 1, nums = 13, roomsLit = 0, door14 = 0, circle14 = 0, title = 'ҚАРАЖАР ОРТА МЕКТЕБІ · ЖОБА · 1976' } = o;
  paperBg(g, t); const x0 = 180, x1 = W - 180, yC0 = H * 0.5, yC1 = H * 0.62, rw = (x1 - x0) / 13;
  ink(g, 4); drawLineP(g, [[x0, H * 0.22], [x1, H * 0.22], [x1, H * 0.8], [x0, H * 0.8], [x0, H * 0.22]], p);
  ink(g, 3); drawLineP(g, [[x0, yC0], [x1, yC0]], p); drawLineP(g, [[x0, yC1], [x1, yC1]], p);
  for (let i = 0; i < 13; i++) { const x = x0 + i * rw; if (p > (i + 1) / 14) { ink(g, 2); g.beginPath(); g.moveTo(x, H * 0.22); g.lineTo(x, yC0); g.stroke();
      if (roomsLit > i / 13) { g.fillStyle = alpha(P.paper.red, 0.12); g.fillRect(x + 4, H * 0.22 + 4, rw - 8, yC0 - H * 0.22 - 8); }
      // door arc
      ink(g, 2); g.beginPath(); g.moveTo(x + rw * 0.35, yC0); g.lineTo(x + rw * 0.35, yC0 - 40); g.arc(x + rw * 0.35, yC0, 40, -Math.PI / 2, 0); g.stroke();
      if (i < nums) { g.fillStyle = P.paper.ink; g.font = '700 30px "Engrave"'; g.textAlign = 'center'; g.fillText(String(i + 1), x + rw / 2, H * 0.32); } } }
  if (door14 > 0) { const x = x0 + 11.75 * rw; g.save(); g.globalAlpha = door14; g.strokeStyle = P.paper.red; g.lineWidth = 4; g.setLineDash([10, 8]); g.beginPath(); g.moveTo(x, yC0); g.lineTo(x, yC0 - 46); g.arc(x, yC0, 46, -Math.PI / 2, 0); g.stroke(); g.setLineDash([]);
    g.fillStyle = P.paper.red; g.font = 'italic 700 34px "Engrave"'; g.textAlign = 'center'; g.fillText('14?', x + 10, yC0 + 50); g.restore(); }
  if (circle14 > 0) { const x = x0 + 11.75 * rw; g.strokeStyle = P.paper.red; g.lineWidth = 5; g.beginPath(); g.ellipse(x, yC0 - 10, 110 * circle14, 80 * circle14, -0.2, 0, 7); g.stroke(); }
  g.fillStyle = P.paper.ink; g.font = 'italic 400 34px "Engrave"'; g.textAlign = 'left'; g.fillText(title, x0, H * 0.175);
}
// cross-section: thirteen small graves under the foundation slab (engraving)
export function graveSection(g, t, o = {}) {
  const { n = 13, slab = 1, school = 0 } = o; paperBg(g, t, { seed: 9 });
  const y = H * 0.42; ink(g, 3); g.beginPath(); g.moveTo(80, y); g.lineTo(W - 80, y); g.stroke();
  for (let k = 0; k < 60; k++) { const x = 100 + k * 29; ink(g, 1, 0.5); g.beginPath(); g.moveTo(x, y + 10); g.lineTo(x - 18, y + 28); g.stroke(); }   // hatching
  for (let i = 0; i < 13; i++) { if (i >= n) break; const x = 200 + i * 118, yy = H * 0.68 + (i % 2) * 26;
    ink(g, 3); g.beginPath(); g.roundRect(x - 40, yy - 20, 80, 40, 6); g.stroke(); ink(g, 1, 0.6); for (let k = 0; k < 6; k++) { g.beginPath(); g.moveTo(x - 36 + k * 13, yy - 18); g.lineTo(x - 30 + k * 13, yy + 18); g.stroke(); } }
  if (slab > 0) { g.fillStyle = alpha('#6a6a66', 0.85); g.fillRect(120, y - 70 * slab, W - 240, 70 * slab); ink(g, 3); g.strokeRect(120, y - 70 * slab, W - 240, 70 * slab); }
  if (school > 0) { g.save(); g.globalAlpha = school; ink(g, 3); g.strokeRect(420, y - 70 - 260 * school, W - 840, 260 * school); for (let c = 0; c < 10; c++) g.strokeRect(470 + c * 102, y - 70 - 220 * school, 50, 70 * school); g.restore(); }
}
// sepia: walls rising brick by brick
export function wallsRise(g, t, o = {}) {
  const { h = 1 } = o; cemetery(g, t, { pal: P.sepia, y: H * 0.78, n: 14, stars: false, moonX: -999 });
  const x0 = W * 0.2, w = W * 0.6, top = H * 0.78 - H * 0.5 * h; g.fillStyle = '#3a2a1a'; g.fillRect(x0, top, w, H * 0.78 - top);
  g.strokeStyle = alpha('#1a1008', 0.6); g.lineWidth = 2; for (let y = H * 0.78; y > top; y -= 18) { g.beginPath(); g.moveTo(x0, y); g.lineTo(x0 + w, y); g.stroke(); const off = ((H * 0.78 - y) / 18) % 2 ? 20 : 0; for (let x = x0 + off; x < x0 + w; x += 40) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y - 18); g.stroke(); } }
  for (let c = 0; c < 13; c++) { const wx = x0 + 30 + c * (w - 60) / 13; for (const wy of [H * 0.66, H * 0.42]) if (wy > top + 10) { g.fillStyle = '#140c06'; g.fillRect(wx, wy - 70, 36, 70); } }
  // scaffold + crane silhouette
  g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(W * 0.86, H * 0.78); g.lineTo(W * 0.86, H * 0.08); g.lineTo(W * 0.5, H * 0.08); g.moveTo(W * 0.86, H * 0.12); g.lineTo(W * 0.92, H * 0.08); g.stroke();
  g.beginPath(); const cy = H * 0.08 + 40 + Math.sin(t * 1.5) * 10; g.moveTo(W * 0.6, H * 0.08); g.lineTo(W * 0.6, cy); g.stroke(); g.fillStyle = INK; g.fillRect(W * 0.6 - 30, cy, 60, 24);
}

// ---------- 2004: watchman's desk by the entrance ----------
export function watchDesk(g, t, o = {}) {
  const { day = false, radioOn = 1, kettle = 1 } = o; const pal = day ? P.moon : P.moon;
  g.fillStyle = day ? '#3a4250' : '#080c14'; g.fillRect(-W, -H, W * 3, H * 3);
  // dark corridor mouth behind
  g.fillStyle = '#02040a'; g.beginPath(); g.moveTo(W * 0.55, H * 0.15); g.lineTo(W * 0.85, H * 0.15); g.lineTo(W * 0.78, H * 0.62); g.lineTo(W * 0.6, H * 0.62); g.fill();
  g.fillStyle = alpha('#cfe0ff', 0.05); g.fillRect(W * 0.66, H * 0.3, W * 0.06, H * 0.3);
  // desk lamp glow
  glow(g, W * 0.3, H * 0.52, 500, '#ffd090', day ? 0.05 : 0.3);
  g.fillStyle = '#1a1208'; g.fillRect(W * 0.1, H * 0.62, W * 0.42, H * 0.06); g.fillStyle = INK; g.fillRect(W * 0.12, H * 0.68, 30, H * 0.3); g.fillRect(W * 0.48, H * 0.68, 30, H * 0.3);
  // radio
  g.fillStyle = '#2a1e14'; g.fillRect(W * 0.38, H * 0.52, 150, 100); g.fillStyle = radioOn ? alpha('#ffb860', 0.8 * flicker(t, 1, 0.2, 3)) : '#140c06'; g.fillRect(W * 0.38 + 16, H * 0.52 + 16, 80, 26); circle(g, W * 0.38 + 120, H * 0.52 + 60, 16, INK);
  // kettle + steam
  g.fillStyle = INK; g.beginPath(); g.ellipse(W * 0.16, H * 0.59, 50, 40, 0, 0, 7); g.fill(); g.fillRect(W * 0.16 + 40, H * 0.56, 40, 10);
  if (kettle) for (let k = 0; k < 4; k++) { const ph = (t * 0.4 + k * 0.25) % 1; g.fillStyle = alpha('#e8e0d0', 0.18 * (1 - ph)); g.beginPath(); g.arc(W * 0.16 + 70 + ph * 30, H * 0.55 - ph * 160, 14 + ph * 30, 0, 7); g.fill(); }
  // desk lamp
  g.fillStyle = INK; g.beginPath(); g.moveTo(W * 0.26, H * 0.48); g.lineTo(W * 0.34, H * 0.48); g.lineTo(W * 0.31, H * 0.42); g.lineTo(W * 0.29, H * 0.42); g.fill(); g.fillRect(W * 0.295, H * 0.48, 8, H * 0.14);
}

// ---------- carved desk top (rules scratched into wood) ----------
export function deskCarve(g, t, o = {}) {
  const { text = '', p = 1, seed = 3, size = 110, light = 1 } = o;
  g.fillStyle = linGrad(g, 0, 0, 0, H, ['#3a2614', '#24160a']); g.fillRect(-W, -H, W * 3, H * 3);
  const r = rng(seed); g.strokeStyle = alpha('#1a0e06', 0.5); for (let i = 0; i < 70; i++) { g.lineWidth = 1 + r() * 3; const y = r() * H; g.beginPath(); g.moveTo(-50, y); g.bezierCurveTo(W * 0.3, y + (r() - 0.5) * 40, W * 0.7, y + (r() - 0.5) * 40, W + 50, y + (r() - 0.5) * 30); g.stroke(); }
  for (let i = 0; i < 14; i++) { g.strokeStyle = alpha('#c8a070', 0.12); g.lineWidth = 2; const x = r() * W, y = r() * H; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 120, y + (r() - 0.5) * 40); g.stroke(); }  // old scratches
  if (text) { g.save(); g.shadowColor = 'rgba(0,0,0,.8)'; g.shadowOffsetY = 3; g.shadowBlur = 2; chalkText(g, text, W / 2, H * 0.5, { size, p, col: '#d8b080', font: 'Chalk', glowA: 0, seed: seed + 4, weight: 700, rot: -0.02 }); g.restore(); }
  g.save(); g.fillStyle = radGrad(g, W * 0.5, H * 0.5, H * 0.2, W * 0.7, ['rgba(0,0,0,0)', `rgba(0,0,0,${0.85 - 0.25 * light})`]); g.fillRect(-W, -H, W * 3, H * 3); g.restore();
}

// ---------- narrator's studio: one desk lamp, empty chair ----------
export function studio(g, t, o = {}) {
  const { lamp = 1, chalk = 0, kidShadows = 0, tallies = 0, cards = 0 } = o;
  g.fillStyle = '#060404'; g.fillRect(-W, -H, W * 3, H * 3);
  const lx = W * 0.66, ly = H * 0.42;
  g.fillStyle = radGrad(g, lx, ly + 80, 30, 900, [alpha('#ffcf80', 0.42 * lamp), alpha('#7a3a10', 0.14 * lamp), 'rgba(0,0,0,0)']); g.fillRect(-W, -H, W * 3, H * 3);
  // wall chalk behind the chair
  if (chalk > 0) chalkText(g, 'ҮН ҚАТПА', W * 0.4, H * 0.3, { size: 110, a: chalk * (0.5 + 0.5 * lamp), glowA: 0.2, seed: 61, rot: -0.03 });
  if (tallies > 0) for (let i = 0; i < 3; i++) { const p = clamp(tallies * 3 - i); if (p <= 0) continue; g.strokeStyle = alpha(P.chalk, 0.55 * p); g.lineWidth = 8; g.beginPath(); g.moveTo(W * 0.18 + i * 40, H * 0.2); g.lineTo(W * 0.17 + i * 40, H * 0.2 + 140 * p); g.stroke(); }
  // children's shadows on the wall (backs, small, oversized jackets)
  for (let i = 0; i < kidShadows; i++) { const x = W * (0.3 + (i % 7) * 0.09) + (i > 6 ? 45 : 0), y = H * 0.74 - (i > 6 ? 50 : 0); g.save(); g.globalAlpha = 0.85 * clamp(kidShadows - i); ghost(g, x, y, 0.34, { t: t + i, rim: '#1a0e06', glowA: 0 }); g.restore(); }
  // floor
  g.fillStyle = '#0c0806'; g.fillRect(-W, H * 0.78, W * 3, H);
  // desk
  g.fillStyle = '#1e1208'; g.fillRect(W * 0.5, H * 0.6, W * 0.4, 26); g.fillStyle = INK; g.fillRect(W * 0.52, H * 0.62, 26, H * 0.18); g.fillRect(W * 0.86, H * 0.62, 26, H * 0.18);
  // lamp
  g.fillStyle = INK; g.fillRect(lx - 60, H * 0.585, 120, 14); g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.moveTo(lx, H * 0.585); g.lineTo(lx - 40, H * 0.47); g.lineTo(lx, ly); g.stroke();
  g.fillStyle = '#2a1a0c'; g.beginPath(); g.moveTo(lx - 70, ly + 40); g.lineTo(lx + 70, ly + 40); g.lineTo(lx + 30, ly - 30); g.lineTo(lx - 30, ly - 30); g.fill();
  if (lamp > 0.05) { glow(g, lx, ly + 50, 160, '#ffe1a0', 0.8 * lamp); circle(g, lx, ly + 42, 22, alpha('#fff4d0', lamp)); }
  // the empty chair (in front of the desk, turned to camera)
  const cx = W * 0.44, cy = H * 0.78; g.fillStyle = INK; g.fillRect(cx - 90, cy - 330, 18, 330); g.fillRect(cx + 72, cy - 330, 18, 330); g.fillRect(cx - 90, cy - 330, 180, 26); g.fillRect(cx - 90, cy - 250, 180, 14);
  g.fillRect(cx - 110, cy - 150, 220, 26); g.fillRect(cx - 106, cy - 124, 16, 124); g.fillRect(cx + 90, cy - 124, 16, 124);
  g.strokeStyle = alpha('#ffc078', 0.5 * lamp); g.lineWidth = 3; g.beginPath(); g.moveTo(cx + 90, cy - 330); g.lineTo(cx + 90, cy - 150); g.lineTo(cx + 110, cy - 150); g.stroke();
  // pinned drawings on the desk (cards: 0..3)
  for (let i = 0; i < 3; i++) { const p = clamp(cards - i); if (p <= 0) continue; const x = W * 0.56 + i * 120, y = H * 0.6 - 10 - (1 - ease.out(p)) * 60; g.save(); g.translate(x, y); g.rotate(-0.1 + i * 0.1);
    g.fillStyle = P.paper.bg; g.fillRect(-46, -60, 92, 60); ink(g, 2); if (i === 0) { g.beginPath(); g.moveTo(-30, -10); g.lineTo(-30, -40); g.lineTo(-20, -48); g.lineTo(-10, -40); g.lineTo(-10, -10); g.stroke(); g.strokeRect(5, -35, 20, 25); }
    else if (i === 1) { g.strokeRect(-34, -45, 68, 35); for (let k = 0; k < 4; k++) g.strokeRect(-28 + k * 16, -38, 8, 10); } else { g.strokeRect(-14, -52, 28, 44); circle(g, 8, -30, 3, P.paper.ink); g.fillStyle = P.paper.red; g.font = '700 18px "Heavy"'; g.fillText('14', -10, -56); } g.restore(); }
}

// ---------- boiler room at dawn ----------
export function boilerRoom(g, t, o = {}) {
  const { dawn = 1 } = o;
  g.fillStyle = mix('#0a0c10', '#4a5058', dawn * 0.6); g.fillRect(-W, -H, W * 3, H * 3);
  // small high window with grey morning light
  g.fillStyle = mix('#1a2030', '#c8d0d8', dawn); g.fillRect(W * 0.62, H * 0.1, W * 0.2, H * 0.18); g.strokeStyle = INK; g.lineWidth = 14; g.strokeRect(W * 0.62, H * 0.1, W * 0.2, H * 0.18);
  g.fillStyle = alpha('#e0e8f0', 0.1 * dawn); g.beginPath(); g.moveTo(W * 0.62, H * 0.28); g.lineTo(W * 0.82, H * 0.28); g.lineTo(W * 0.7, H); g.lineTo(W * 0.3, H); g.fill();
  // boiler + pipes
  g.fillStyle = '#14161a'; g.beginPath(); g.roundRect(W * 0.06, H * 0.25, W * 0.28, H * 0.55, 40); g.fill(); circle(g, W * 0.2, H * 0.5, 50, '#0a0a0c'); glow(g, W * 0.2, H * 0.5, 60, '#ff7a3a', 0.15);
  g.strokeStyle = '#1a1c20'; g.lineWidth = 34; g.beginPath(); g.moveTo(W * 0.2, H * 0.25); g.lineTo(W * 0.2, H * 0.05); g.lineTo(W * 1.1, H * 0.05); g.stroke(); g.beginPath(); g.moveTo(W * 0.34, H * 0.7); g.lineTo(W * 1.1, H * 0.7); g.stroke();
  g.fillStyle = '#08090c'; g.fillRect(-W, H * 0.82, W * 3, H);
  motes(g, t, { n: 40, col: '#e0e8f0', a: 0.25 * dawn });
}

// ---------- dog silhouette (side view) ----------
export function dog(g, x, y, s, o = {}) {
  const { bark = 0, head = 0, facing = 1 } = o; g.save(); g.translate(x, y); g.scale(s * facing, s); g.fillStyle = INK;
  g.beginPath(); g.ellipse(0, -60, 70, 28, 0, 0, 7); g.fill(); for (const lx of [-50, -30, 40, 58]) g.fillRect(lx - 6, -45, 12, 45);
  g.beginPath(); g.moveTo(-62, -70); g.quadraticCurveTo(-100, -110 - 10 * Math.sin(bark * 30), -96, -80); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();   // tail
  g.save(); g.translate(64, -78); g.rotate(-0.4 * head - (bark ? 0.25 * Math.abs(Math.sin(bark * 22)) : 0)); g.beginPath(); g.ellipse(18, -10, 30, 22, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(34, -6); g.lineTo(66, 0 + (bark ? 8 * Math.abs(Math.sin(bark * 22)) : 0)); g.lineTo(36, 10); g.fill();
  g.beginPath(); g.moveTo(8, -26); g.lineTo(16, -50); g.lineTo(26, -28); g.fill(); g.restore(); g.restore();
}

// ---------- тұмар on the floor (torn cord) ----------
export function tumar(g, x, y, s, o = {}) {
  const { t = 0 } = o; g.save(); g.translate(x, y); g.scale(s, s);
  g.strokeStyle = '#2a1810'; g.lineWidth = 5; g.beginPath(); g.moveTo(-10, -60); g.bezierCurveTo(-120, -140, -220, -40, -260, -90); g.stroke(); g.beginPath(); g.moveTo(10, -60); g.bezierCurveTo(90, -150, 140, -60, 200, -120); g.stroke();
  for (const ex of [-260, 200]) { g.strokeStyle = '#2a1810'; g.lineWidth = 2; for (let k = -1; k <= 1; k++) { g.beginPath(); g.moveTo(ex, ex < 0 ? -90 : -120); g.lineTo(ex + k * 10 + (ex < 0 ? -14 : 14), (ex < 0 ? -90 : -120) + 12); g.stroke(); } }
  g.fillStyle = '#a3161b'; g.strokeStyle = '#14100e'; g.lineWidth = 7; g.beginPath(); g.moveTo(0, 60); g.lineTo(-70, -50); g.lineTo(70, -50); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = '#e8c070'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, 30); g.lineTo(-40, -36); g.lineTo(40, -36); g.closePath(); g.stroke();
  g.restore();
}
