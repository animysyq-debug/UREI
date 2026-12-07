// lib/look.js — ҮРЕЙ «Кешіккен оқушы»: palettes, frame (ornament bars), film/chalk FX, light helpers.
import { E, clamp, lerp, ease, prog, rng, noise, alpha, mix, shade, glow, circle, linGrad, radGrad } from '/engine/core.js';

export const INK = '#0A0405';
// palettes (from the channel style PDF, tuned for the story)
export const P = {
  moon:  { sky: ['#05080F', '#0f1a33', '#1A2846', '#3d5a85'], rim: '#a9c4f0', glow: '#cfe0ff', key: '#F2F6FB', wall: '#121b2e', wall2: '#0b1220', floor: '#0a0f1b', orn: '#5B78A4' },
  green: { sky: ['#05090C', '#0c1f22', '#1D3B3E', '#4f7d6a'], rim: '#9fd0a8', glow: '#bfe8c0', key: '#d8f5d0', wall: '#102020', wall2: '#0a1515', floor: '#081010', orn: '#4f8a6a' },
  fire:  { sky: ['#140305', '#4A0D0C', '#B8361A', '#F39A3E'], rim: '#ffc078', glow: '#FFE1A0', key: '#FFE1A0', wall: '#2a0d08', wall2: '#1a0805', floor: '#140504', orn: '#d0783a' },
  sepia: { sky: ['#1a120a', '#4a3520', '#8a6a44', '#c9a878'], rim: '#f0d9a8', glow: '#ffe8c0', key: '#fff0d0', wall: '#3a2a1a', wall2: '#2a1e12', floor: '#20160c', orn: '#a88a5a' },
  blood: { sky: ['#050102', '#1a0405', '#4a0a0c', '#8a1a1a'], rim: '#ff7a5a', glow: '#ff3d2a', key: '#ff9a7a', wall: '#1a0606', wall2: '#100303', floor: '#0a0202', orn: '#a3161b' },
  paper: { bg: '#EBE0C6', ink: '#1D1712', red: '#A3161B' },
  chalk: '#ECEAE2', ghostEye: '#FF3D2A',
};

// ---- ornament: қошқар мүйіз (ram's horn) running border, like the channel's bottom bar ----
export function horn(g, x, y, s, col, w = 2.2) {
  g.save(); g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round';
  g.beginPath(); g.moveTo(x, y + 8 * s); g.lineTo(x, y - 2 * s);
  g.bezierCurveTo(x, y - 10 * s, x - 12 * s, y - 10 * s, x - 12 * s, y - 2 * s);
  g.bezierCurveTo(x - 12 * s, y + 4 * s, x - 5 * s, y + 4 * s, x - 5 * s, y - 1 * s); g.stroke();
  g.beginPath(); g.moveTo(x, y - 2 * s); g.bezierCurveTo(x, y - 10 * s, x + 12 * s, y - 10 * s, x + 12 * s, y - 2 * s);
  g.bezierCurveTo(x + 12 * s, y + 4 * s, x + 5 * s, y + 4 * s, x + 5 * s, y - 1 * s); g.stroke(); g.restore();
}
// cinematic frame: black bars + ornament strip at the bottom (and a hairline at the top). Draw LAST, outside the camera.
export function frame(g, t, col = P.moon.orn, o = {}) {
  const bar = o.bar ?? 70, a = o.a ?? 0.85, scroll = o.scroll ?? 6;
  g.save(); g.fillStyle = '#000'; g.fillRect(-10, -10, E.W + 20, bar + 10); g.fillRect(-10, E.H - bar, E.W + 20, bar + 10);
  g.globalAlpha = a; g.fillStyle = col; g.fillRect(0, E.H - bar, E.W, 2); g.fillRect(0, bar - 2, E.W, 2);
  const step = 46, off = (t * scroll) % step;
  for (let x = -step + off; x < E.W + step; x += step) horn(g, x, E.H - bar / 2 + 2, 1.15, col, 2.4);
  g.restore();
}
export const BAR = 70;

// light flicker 0..1 (deterministic). base = level, amt = depth, seed
export function flicker(t, base = 1, amt = 0.35, seed = 1, rate = 7) {
  const n = noise(t * rate, seed) * 0.5 + 0.5, spike = noise(t * rate * 3.7, seed + 7) > 0.72 ? 0.45 : 0;
  return clamp(base - amt * n * 0.6 - spike * amt);
}
// sky gradient across the whole canvas (extended for camera moves)
export function skyFill(g, cols, y0 = -E.H, y1 = E.H * 2) { g.fillStyle = linGrad(g, 0, y0 * 0 + 0, 0, E.H, cols); g.fillRect(-E.W, y0, E.W * 3, y1 - y0); }

// silhouette with rim light: fill path in rim colour offset toward the light, then ink on top
// every moveTo starts a separately-filled primitive (so overlapping parts never cancel into holes)
function fillPrims(g, pathFn) {
  const mt = g.moveTo; let open = false;
  g.moveTo = function (x, y) { if (open) { g.fill(); } g.beginPath(); open = true; mt.call(g, x, y); };
  g.beginPath(); open = true; try { pathFn(g); } finally { g.fill(); g.moveTo = mt; }
}
export function rimShape(g, pathFn, rimCol, dir = [0, -1], w = 4, inkCol = INK) {
  const L = Math.hypot(dir[0], dir[1]) || 1, dx = dir[0] / L, dy = dir[1] / L;
  g.save(); g.shadowColor = alpha(rimCol, 0.5); g.shadowBlur = 4; g.translate(dx * w, dy * w); g.fillStyle = rimCol; fillPrims(g, pathFn); g.restore();
  g.save(); g.translate(-dx * 1.2, -dy * 1.2); g.fillStyle = inkCol; fillPrims(g, pathFn); g.restore();
}

// ---- atmosphere ----
export function motes(g, t, o = {}) {           // dust in a light beam / room
  const { n = 70, seed = 3, col = '#ffffff', a = 0.5, area = [0, 0, E.W, E.H], size = 2.2, speed = 14 } = o; const r = rng(seed);
  g.save(); g.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) { const x0 = area[0] + r() * area[2], y0 = area[1] + r() * area[3], ph = r() * 10, s = 0.4 + r();
    const x = x0 + Math.sin(t * 0.3 * s + ph) * 30 + t * speed * (r() - 0.5), y = y0 + Math.cos(t * 0.23 * s + ph) * 22 - t * speed * 0.3 * s;
    const yy = area[1] + ((y - area[1]) % area[3] + area[3]) % area[3], tw = 0.5 + 0.5 * Math.sin(t * 2 * s + ph);
    g.fillStyle = alpha(col, a * tw); g.beginPath(); g.arc(x, yy, size * s, 0, 7); g.fill(); }
  g.restore();
}
export function snowfall(g, t, o = {}) {
  const { n = 160, seed = 9, col = '#e8f0ff', a = 0.8, wind = 40, speed = 70, size = 2.6 } = o; const r = rng(seed);
  g.save(); for (let i = 0; i < n; i++) { const s = 0.4 + r(), x0 = r() * (E.W + 400) - 200, y0 = r() * E.H, ph = r() * 9;
    const y = ((y0 + t * speed * s) % (E.H + 40)) - 20, x = ((x0 + t * wind * s + Math.sin(t * 1.3 * s + ph) * 18) % (E.W + 400) + E.W + 400) % (E.W + 400) - 200;
    g.fillStyle = alpha(col, a * (0.35 + 0.65 * s)); g.beginPath(); g.arc(x, y, size * s, 0, 7); g.fill(); } g.restore();
}
export function breath(g, t, x, y, o = {}) {      // puffs of breath vapour from a mouth
  const { period = 2.4, dir = 1, col = '#dfe8ff', a = 0.35, size = 1 } = o;
  for (let k = 0; k < 2; k++) { const ph = ((t + k * period * 0.5) % period) / period; if (ph > 0.7) continue; const q = ph / 0.7;
    g.save(); g.globalAlpha = a * Math.sin(q * Math.PI); g.fillStyle = radGrad(g, x + dir * q * 90 * size, y - q * 30 * size, 0, (14 + q * 60) * size, [alpha(col, 0.7), alpha(col, 0)]);
    g.beginPath(); g.arc(x + dir * q * 90 * size, y - q * 30 * size, (14 + q * 60) * size, 0, 7); g.fill(); g.restore(); }
}
export function fogBand(g, y, h, col, a = 0.3, t = 0, sp = 10) {
  g.save(); for (let k = 0; k < 3; k++) { const yy = y + Math.sin(t * 0.2 + k) * 10 + k * h * 0.25;
    g.fillStyle = linGrad(g, 0, yy, 0, yy + h, [alpha(col, 0), alpha(col, a * (0.6 + 0.2 * k)), alpha(col, 0)]); g.fillRect(-E.W, yy, E.W * 3, h); } g.restore();
}
export function vignette(g, a = 0.6, r0 = 0.3) { g.save(); g.fillStyle = radGrad(g, E.W / 2, E.H / 2, E.H * r0, E.W * 0.72, ['rgba(0,0,0,0)', `rgba(0,0,0,${a})`]); g.fillRect(-E.W, -E.H, E.W * 3, E.H * 3); g.restore(); }

// flashlight: a soft cone from (x,y) toward angle; returns nothing. Use 'lighter' for the beam and a hot spot
export function beam(g, x, y, ang, o = {}) {
  const { len = 1500, spread = 0.22, col = '#fff4dc', a = 0.22, flick = 1 } = o;
  g.save(); g.globalCompositeOperation = 'lighter'; g.translate(x, y); g.rotate(ang);
  const gr = g.createLinearGradient(0, 0, len, 0); gr.addColorStop(0, alpha(col, a * flick)); gr.addColorStop(0.6, alpha(col, a * 0.35 * flick)); gr.addColorStop(1, alpha(col, 0));
  g.fillStyle = gr; g.beginPath(); g.moveTo(0, 0); g.lineTo(len, -len * spread); g.lineTo(len, len * spread); g.closePath(); g.fill();
  g.restore(); glow(g, x, y, 40, col, 0.7 * flick);
}
// darkness everywhere except a circle (flashlight spot / lantern ring)
export function spotDark(g, x, y, r, a = 0.92, soft = 0.55) {
  g.save(); g.fillStyle = radGrad(g, x, y, r * soft, r, ['rgba(0,0,0,0)', `rgba(0,0,0,${a})`]); g.fillRect(-E.W, -E.H, E.W * 3, E.H * 3); g.restore();
}

// ---- 1976 film: sepia wash, gate weave, scratches, dust, flicker (draw over the shot) ----
export function film(g, t, o = {}) {
  const { a = 1, seed = 1 } = o, f = Math.floor(t * 24), r = rng(seed * 1000 + f);
  g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = alpha('#c9a26b', 0.55 * a); g.fillRect(-E.W, -E.H, E.W * 3, E.H * 3); g.restore();
  g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = alpha('#3a2410', 0.25 * a); g.fillRect(-E.W, -E.H, E.W * 3, E.H * 3); g.restore();
  // flicker
  g.save(); g.fillStyle = `rgba(0,0,0,${(0.06 + 0.08 * r()) * a})`; g.fillRect(-E.W, -E.H, E.W * 3, E.H * 3); g.restore();
  // scratches
  g.save(); g.strokeStyle = alpha('#f8ecd0', 0.45 * a); for (let i = 0; i < 3; i++) if (r() < 0.6) { const x = r() * E.W; g.lineWidth = 0.8 + r() * 1.5; g.beginPath(); g.moveTo(x, 0); g.lineTo(x + (r() - 0.5) * 30, E.H); g.stroke(); }
  // dust specks + hairs
  g.fillStyle = alpha('#1a1008', 0.7 * a); for (let i = 0; i < 14; i++) { g.beginPath(); g.arc(r() * E.W, r() * E.H, 0.8 + r() * 3, 0, 7); g.fill(); }
  g.strokeStyle = alpha('#1a1008', 0.6 * a); g.lineWidth = 1.4; if (r() < 0.25) { const x = r() * E.W, y = r() * E.H; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + 30, y - 20, x + 10, y + 40, x + 50, y + 30); g.stroke(); }
  g.restore();
}
export const weave = (t) => ({ x: Math.round(noise(t * 24 * 0.37, 4) * 3), y: Math.round(noise(t * 24 * 0.41, 8) * 4) });   // gate weave offset (px)

// ---- chalk: text written stroke by stroke with dust, slightly jittered edges ----
export function chalkText(g, str, x, y, o = {}) {
  const { size = 90, p = 1, col = P.chalk, align = 'center', weight = 700, font = 'Chalk', a = 1, glowA = 0.25, seed = 3, rot = 0 } = o;
  if (p <= 0) return;
  g.save(); g.translate(x, y); g.rotate(rot); g.font = `${weight} ${size}px "${font}"`; g.textAlign = align; g.textBaseline = 'middle';
  const w = g.measureText(str).width, x0 = align === 'center' ? -w / 2 : align === 'right' ? -w : 0;
  g.save(); g.beginPath(); g.rect(x0 - 10, -size, (w + 20) * clamp(p), size * 2); g.clip();
  g.globalAlpha = a; g.shadowColor = alpha(col, glowA); g.shadowBlur = 12; g.fillStyle = col; g.fillText(str, 0, 0);
  // chalk grain: knock out little specks
  g.globalCompositeOperation = 'destination-out'; const r = rng(seed); g.shadowBlur = 0; g.fillStyle = 'rgba(0,0,0,.55)';
  for (let i = 0; i < w * size / 140; i++) { g.fillRect(x0 + r() * w, -size * 0.6 + r() * size * 1.2, 1.5 + r() * 2.5, 1 + r() * 1.5); }
  g.restore();
  // chalk tip + dust at the writing point
  if (p < 1) { const px = x0 + w * p; g.globalAlpha = a; g.fillStyle = alpha(col, 0.8); const r2 = rng(Math.floor(p * 200)); for (let i = 0; i < 8; i++) { g.beginPath(); g.arc(px + (r2() - 0.5) * 16, (r2() - 0.2) * size * 0.8, 1 + r2() * 2, 0, 7); g.fill(); } }
  g.restore();
  return w;
}
// a single chalk stroke (tally line) drawn from a to b with progress p
export function chalkStroke(g, a, b, p, o = {}) {
  const { w = 9, col = P.chalk, seed = 2 } = o; if (p <= 0) return; const r = rng(seed); const n = 24, q = clamp(p);
  g.save(); g.lineCap = 'round'; g.strokeStyle = col; g.shadowColor = alpha(col, 0.4); g.shadowBlur = 10;
  for (let pass = 0; pass < 2; pass++) { g.lineWidth = w * (pass ? 0.55 : 1); g.globalAlpha = pass ? 0.9 : 0.75; g.beginPath();
    for (let i = 0; i <= n * q; i++) { const k = i / n, x = lerp(a[0], b[0], k) + (r() - 0.5) * 2.4, y = lerp(a[1], b[1], k) + (r() - 0.5) * 2.4; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
  g.restore();
}
// MOTIF: the three chalk tallies at the frame's right edge. n = how many are fully drawn; pNext = progress of the next one
export function tallies(g, n, pNext = 0, o = {}) {
  const { x = E.W - 190, y = 150, h = 150, gap = 44, col = P.chalk, a = 1 } = o;
  g.save(); g.globalAlpha = a;
  for (let i = 0; i < 3; i++) { const p = i < n ? 1 : i === n ? pNext : 0; const xx = x + i * gap; chalkStroke(g, [xx + 4, y], [xx - 6, y + h], p, { seed: 11 + i, col, w: 10 }); }
  g.restore();
}
// MOTIF: «02:47» — pulsing like a heartbeat
export function time247(g, t, x, y, o = {}) {
  const { size = 150, col = P.chalk, a = 1, beat = 1.05, font = 'Chalk', p = 1 } = o;
  const ph = (t % beat) / beat, pulse = Math.exp(-ph * 9) + 0.6 * Math.exp(-Math.max(0, ph - 0.18) * 11) * (ph > 0.18 ? 1 : 0);
  const sc = 1 + 0.06 * pulse, jx = Math.sin(t * 61) * 2 * pulse;
  g.save(); g.translate(x + jx, y); g.scale(sc, sc);
  glow(g, 0, 0, size * 1.6, '#ff3d2a', 0.18 * a * (0.5 + pulse));
  chalkText(g, '02:47', 0, 0, { size, col, a, p, font, glowA: 0.5, seed: 247 });
  g.restore();
}
export { clamp, lerp, ease, prog, rng, noise, alpha, mix, shade, glow, circle, linGrad, radGrad };
