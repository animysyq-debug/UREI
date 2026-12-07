// lib/sets2.js — petroglyph mode, village, register (journal), door-crack insert, profile head, house interior.
import { E } from '/engine/core.js';
import { INK, P, alpha, glow, circle, linGrad, radGrad, rng, noise, clamp, lerp, ease, motes, fogBand, chalkText, shade, mix, rimShape } from './look.js';
import { kulpytas } from './sets.js';

// ================= MODE 2: petroglyphs on dark stone (Tamgaly) =================
export const OCHRE = '#E8AD6A', RED_OCHRE = '#C4472C';
export function stone(g, t, o = {}) {
  const { seed = 3, lightX = E.W * 0.5 } = o;
  g.fillStyle = linGrad(g, 0, 0, 0, E.H, ['#3b2618', '#4a3020', '#2e1d12']); g.fillRect(-E.W, -E.H, E.W * 3, E.H * 3);
  const r = rng(seed); for (let i = 0; i < 160; i++) { g.fillStyle = alpha(r() < 0.5 ? '#5a3c28' : '#24160c', 0.12 + r() * 0.1); g.beginPath(); g.ellipse(r() * E.W * 1.4 - E.W * 0.2, r() * E.H * 1.4 - E.H * 0.2, 20 + r() * 140, 10 + r() * 70, r() * 3, 0, 7); g.fill(); }
  g.strokeStyle = alpha('#170d06', 0.8); g.lineWidth = 2.5; for (let k = 0; k < 4; k++) { let x = r() * E.W, y = -20; g.beginPath(); g.moveTo(x, y); while (y < E.H + 20) { x += (r() - 0.5) * 60; y += 30 + r() * 50; g.lineTo(x, y); } g.stroke(); }
  g.fillStyle = radGrad(g, lightX, E.H * 0.45, 50, E.W * 0.7, [alpha('#ffb070', 0.12 + 0.03 * Math.sin(t * 3)), 'rgba(0,0,0,0)']); g.fillRect(-E.W, -E.H, E.W * 3, E.H * 3);
  g.fillStyle = radGrad(g, E.W / 2, E.H / 2, E.H * 0.3, E.W * 0.75, ['rgba(0,0,0,0)', 'rgba(0,0,0,.65)']); g.fillRect(-E.W, -E.H, E.W * 3, E.H * 3);
}
// pecked line: a line made of small irregular dots/dashes (petroglyph look); p = drawn progress
export function peck(g, pts, o = {}) {
  const { col = OCHRE, w = 7, p = 1, seed = 1, dotted = false } = o; if (p <= 0) return;
  let L = 0; const segs = []; for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); segs.push(l); L += l; }
  const r = rng(seed), step = dotted ? w * 2.4 : w * 0.55, lim = L * clamp(p); let d = 0, si = 0, acc = 0;
  g.save(); g.fillStyle = col; g.shadowColor = alpha(col, 0.4); g.shadowBlur = 6;
  while (d <= lim && si < segs.length) {
    while (si < segs.length && d > acc + segs[si]) { acc += segs[si]; si++; } if (si >= segs.length) break;
    const k = (d - acc) / segs[si], a = pts[si], b = pts[si + 1], x = lerp(a[0], b[0], k) + (r() - 0.5) * w * 0.35, y = lerp(a[1], b[1], k) + (r() - 0.5) * w * 0.35;
    g.beginPath(); g.ellipse(x, y, (w / 2) * (0.75 + r() * 0.5), (w / 2) * (0.7 + r() * 0.4), r() * 3, 0, 7); g.fill(); d += step;
  }
  g.restore();
}
// petroglyph person (stick figure, arms in a pose). pose: 'stand'|'call'|'run'(+phase)|'listen'
export function glyphMan(g, x, y, s, o = {}) {
  const { col = OCHRE, p = 1, pose = 'stand', phase = 0, seed = 5, facing = 1 } = o; const S = (dx, dy) => [x + dx * s * facing, y + dy * s];
  const legSw = pose === 'run' ? Math.sin(phase * Math.PI * 2) * 30 : 14, armA = pose === 'call' ? -40 : pose === 'run' ? Math.sin(phase * Math.PI * 2 + 3) * 30 : 30;
  peck(g, [S(0, -130), S(0, -60)], { col, p, seed, w: 8 }); peck(g, [S(0, -60), S(-legSw, 0)], { col, p, seed: seed + 1, w: 8 }); peck(g, [S(0, -60), S(legSw, 0)], { col, p, seed: seed + 2, w: 8 });
  peck(g, [S(-45, -110 - (pose === 'call' ? 30 : 0)), S(0, -118), S(45, -110 + (pose === 'call' ? -30 : 0) + (pose === 'run' ? armA : 0))], { col, p, seed: seed + 3, w: 8 });
  if (p > 0.3) { g.save(); g.strokeStyle = col; g.lineWidth = 7; g.globalAlpha = clamp((p - 0.3) * 3); g.beginPath(); g.arc(S(0, -150)[0], S(0, -150)[1], 18 * s, 0, 7); g.stroke(); g.restore(); }
}
// red ochre spirit: tall bell-shaped figure with long hanging lines (like the PDF B2/B3 spirit), glowing eyes
export function glyphSpirit(g, x, y, s, o = {}) {
  const { p = 1, t = 0, eyes = 1, col = RED_OCHRE } = o; const S = (dx, dy) => [x + dx * s, y + dy * s];
  for (let k = -3; k <= 3; k++) peck(g, [S(k * 4, -190), S(k * 16 + Math.sin(t * 0.8 + k) * 3, 0)], { col, p, seed: 30 + k, w: 6 });
  if (p > 0.2) { g.save(); g.strokeStyle = col; g.lineWidth = 7; g.globalAlpha = clamp((p - 0.2) * 3); g.beginPath(); g.arc(S(0, -215)[0], S(0, -215)[1], 28 * s, 0, 7); g.stroke(); g.restore(); }
  if (eyes > 0) for (const dx of [-10, 10]) { glow(g, S(dx, -218)[0], S(dx, -218)[1], 26 * s, P.ghostEye, 0.6 * eyes); circle(g, S(dx, -218)[0], S(dx, -218)[1], 5 * s, alpha('#ff5a3a', eyes)); }
}
// call wave: a dotted arc travelling from (x0,y0) to (x1,y1)
export function callArc(g, x0, y0, x1, y1, p, o = {}) { const { col = RED_OCHRE, lift = 120, seed = 9 } = o; const pts = []; for (let i = 0; i <= 24; i++) { const k = i / 24; pts.push([lerp(x0, x1, k), lerp(y0, y1, k) - Math.sin(k * Math.PI) * lift]); } peck(g, pts, { col, p, seed, w: 6, dotted: true }); }
export function groundDots(g, y, p = 1, x0 = 160, x1 = E.W - 160) { const pts = [[x0, y], [x1, y]]; peck(g, pts, { col: alpha(OCHRE, 0.8), p, w: 6, dotted: true, seed: 77 }); }

// ================= the village at night (lights going out) =================
export function village(g, t, o = {}) {
  const { pal = P.moon, lightsOut = 0, seed = 12, y = E.H * 0.74, schoolX = E.W * 0.78, smoke = 1 } = o;
  g.fillStyle = linGrad(g, 0, -E.H, 0, y, pal.sky); g.fillRect(-E.W, -E.H, E.W * 3, y + E.H);
  const r0 = rng(55); for (let i = 0; i < 140; i++) { g.fillStyle = alpha('#ffffff', 0.2 + 0.5 * r0()); g.fillRect(r0() * E.W * 1.4 - E.W * 0.2, r0() * y * 0.8, 1.6, 1.6); }
  glow(g, E.W * 0.2, E.H * 0.2, 260, pal.glow, 0.22); circle(g, E.W * 0.2, E.H * 0.2, 48, '#e8eefb');
  g.fillStyle = shade(pal.sky[1], -0.4); g.beginPath(); g.moveTo(-E.W, y); for (let x = -E.W; x < E.W * 2; x += 50) g.lineTo(x, y - 60 - 40 * Math.sin(x * 0.002 + 1)); g.lineTo(E.W * 2, y + 30); g.closePath(); g.fill();
  // snow ground
  g.fillStyle = linGrad(g, 0, y, 0, E.H, ['#1a2238', '#0a0e18']); g.fillRect(-E.W, y, E.W * 3, E.H);
  const r = rng(seed); const houses = [];
  for (let i = 0; i < 9; i++) houses.push({ x: -100 + i * 230 + r() * 60, w: 150 + r() * 60, h: 90 + r() * 30, d: 0.8 + r() * 0.3, out: r() });
  // the school silhouette (two storeys) on the far right, cemetery stones beside it
  for (let k = 0; k < 18; k++) kulpytas(g, schoolX - 340 + k * 40 + (k % 3) * 9, y + 6, 26 + (k % 4) * 8, k % 4, INK);
  g.fillStyle = INK; g.fillRect(schoolX - 170, y - 150, 340, 156); g.fillRect(schoolX - 190, y - 160, 380, 12);
  for (let c = 0; c < 8; c++) for (let rr = 0; rr < 2; rr++) { g.fillStyle = '#05070c'; g.fillRect(schoolX - 150 + c * 40, y - 132 + rr * 62, 22, 34); }
  for (const h of houses) {
    const hy = y + 10 * h.d, sc = h.d; g.fillStyle = INK; g.fillRect(h.x, hy - h.h * sc, h.w * sc, h.h * sc);
    g.beginPath(); g.moveTo(h.x - 10, hy - h.h * sc); g.lineTo(h.x + h.w * sc / 2, hy - h.h * sc - 40 * sc); g.lineTo(h.x + h.w * sc + 10, hy - h.h * sc); g.fill();
    g.fillStyle = alpha('#e8eefb', 0.55); g.beginPath(); g.moveTo(h.x - 6, hy - h.h * sc - 2); g.lineTo(h.x + h.w * sc / 2, hy - h.h * sc - 38 * sc); g.lineTo(h.x + h.w * sc + 6, hy - h.h * sc - 2); g.lineTo(h.x + h.w * sc / 2, hy - h.h * sc - 30 * sc); g.closePath(); g.fill();
    const on = lightsOut < h.out + 0.02 ? 1 : 0, f = on ? 1 : 0;   // windows go dark in a random order as lightsOut rises 0->1
    for (let w = 0; w < 2; w++) { const wx = h.x + (25 + w * 70) * sc, wy = hy - h.h * sc * 0.65; g.fillStyle = f ? '#f0a850' : '#06070b'; g.fillRect(wx, wy, 30 * sc, 28 * sc); if (f) glow(g, wx + 15 * sc, wy + 14 * sc, 60 * sc, '#ffb060', 0.35); }
    if (smoke && on) { for (let k = 0; k < 5; k++) { const ph = (t * 0.25 + k * 0.2 + h.out) % 1; g.fillStyle = alpha('#9aa8c8', 0.12 * (1 - ph)); g.beginPath(); g.arc(h.x + h.w * sc * 0.75 + ph * 40, hy - h.h * sc - 50 - ph * 160, 12 + ph * 30, 0, 7); g.fill(); } }
  }
}

// ================= the class register (journal), engraving / paper look =================
export function register(g, t, o = {}) {
  const { inkP = 0, rows = 9, lastName = 'Нұрланұлы Айбек', wet = 0, highlightRow = -1, emptyCell = true, newLine = 0, warm = false } = o;
  g.fillStyle = warm ? '#1a0c06' : '#05070c'; g.fillRect(-E.W, -E.H, E.W * 3, E.H * 3);
  const x0 = 220, y0 = 120, w = 1480, h = 860;
  g.save(); g.shadowColor = 'rgba(0,0,0,.7)'; g.shadowBlur = 40; g.fillStyle = P.paper.bg; g.fillRect(x0, y0, w, h); g.restore();
  const r = rng(4); for (let i = 0; i < 40; i++) { g.fillStyle = alpha('#8a6a3a', 0.05 + r() * 0.08); g.beginPath(); g.ellipse(x0 + r() * w, y0 + r() * h, 20 + r() * 90, 10 + r() * 50, r() * 3, 0, 7); g.fill(); }
  g.strokeStyle = P.paper.ink; g.lineWidth = 3; g.strokeRect(x0 + 20, y0 + 20, w - 40, h - 40); g.lineWidth = 1; g.strokeRect(x0 + 30, y0 + 30, w - 60, h - 60);
  g.fillStyle = P.paper.ink; g.font = '700 40px "Engrave"'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('СЫНЫП ЖУРНАЛЫ  ·  1976–1977 ОҚУ ЖЫЛЫ', x0 + 70, y0 + 80);
  const names = ['Әбдіғалиев Ерлан', 'Бекова Сәуле', 'Дәулетов Нұрлан', 'Жақсыбаев Асқар', 'Ибраева Гүлжан', 'Қасымов Мұрат', 'Омарова Айгүл', 'Сейітов Бақыт', 'Тұрсынов Ғалым', 'Шәкенова Мәдина'];
  const colX = x0 + 520, colW = 52, rowH = 64, top = y0 + 150;
  g.lineWidth = 1.2; for (let c = 0; c <= 17; c++) { g.beginPath(); g.moveTo(colX + c * colW, top - 30); g.lineTo(colX + c * colW, top + rows * rowH + 10); g.stroke(); }
  for (let i = 0; i < rows; i++) {
    const yy = top + i * rowH + rowH / 2, last = i === rows - 1;
    g.beginPath(); g.moveTo(x0 + 60, yy + rowH / 2); g.lineTo(colX + 17 * colW, yy + rowH / 2); g.stroke();
    if (!last) { g.fillStyle = alpha(P.paper.ink, 0.6); g.font = 'italic 400 30px "Engrave"'; g.fillText(`${i + 1}. ${names[i % names.length]}`, x0 + 70, yy); }
    for (let c = 0; c < 17; c++) { if (last && c === 16 && emptyCell) continue; if (r() < (last ? 1 : 0.3)) { g.fillStyle = last ? P.paper.red : alpha(P.paper.ink, 0.7); g.font = 'italic 400 28px "Engrave"'; g.textAlign = 'center'; g.fillText('ж', colX + c * colW + colW / 2, yy); g.textAlign = 'left'; } }
    if (last) {   // the fresh name in wet ink (written progressively), with ink bleeding
      g.save(); g.beginPath(); g.rect(x0 + 60, yy - 30, 440 * clamp(inkP), 60); g.clip(); g.fillStyle = '#0b0a1a'; g.font = 'italic 700 34px "Engrave"'; g.fillText(`${rows}. ${lastName}`, x0 + 70, yy); g.restore();
      if (wet > 0) { g.save(); g.globalAlpha = wet; for (let k = 0; k < 8; k++) { const bx = x0 + 120 + k * 46, by = yy + 10; g.fillStyle = radGrad(g, bx, by, 0, 22 + 18 * wet, [alpha('#0b0a1a', 0.5), alpha('#0b0a1a', 0)]); g.beginPath(); g.arc(bx, by, 22 + 18 * wet, 0, 7); g.fill(); } g.restore(); }
      if (emptyCell) { const cx = colX + 16 * colW; g.strokeStyle = P.paper.red; g.lineWidth = 3; g.strokeRect(cx + 4, yy - rowH / 2 + 4, colW - 8, rowH - 8); g.lineWidth = 1.2; g.strokeStyle = P.paper.ink; }
    }
  }
  if (newLine > 0) {   // a new empty line slowly appears; ink starts bleeding into it
    const yy = top + rows * rowH + rowH / 2; g.globalAlpha = clamp(newLine * 2); g.beginPath(); g.moveTo(x0 + 60, yy + rowH / 2); g.lineTo(colX + 17 * colW, yy + rowH / 2); g.stroke();
    g.fillStyle = P.paper.ink; g.font = 'italic 400 30px "Engrave"'; g.fillText(`${rows + 1}.`, x0 + 70, yy); g.globalAlpha = 1;
    if (newLine > 0.5) { const q = (newLine - 0.5) * 2, rr = rng(91); for (let k = 0; k < 30 * q; k++) { const bx = x0 + 130 + rr() * 330 * q, by = yy + (rr() - 0.5) * 20; g.fillStyle = alpha('#0b0a1a', 0.25 + rr() * 0.4); g.beginPath(); g.ellipse(bx, by, 3 + rr() * 10, 2 + rr() * 5, rr() * 3, 0, 7); g.fill(); } }
  }
  if (highlightRow >= 0) { g.fillStyle = alpha(P.paper.red, 0.12); g.fillRect(x0 + 50, top + highlightRow * rowH, w - 100, rowH); }
  return { x0, y0, w, h, top, rowH, colX, colW };
}
// ink spreading from a point (montage + transitions): blobby organic growth
export function inkBloom(g, x, y, p, o = {}) {
  const { col = '#07060c', seed = 5, maxR = 900, lobes = 14 } = o; if (p <= 0) return; const r = rng(seed), R0 = maxR * ease.out(clamp(p));
  g.save(); g.fillStyle = col; g.beginPath();
  const n = 64, amps = Array.from({ length: lobes }, () => 0.15 + r() * 0.35), ph = Array.from({ length: lobes }, () => r() * 6);
  for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI * 2; let k = 1; for (let l = 0; l < 4; l++) k += amps[l] * 0.4 * Math.sin(a * (l + 3) + ph[l] + p * 2); const rr = R0 * k; i ? g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr) : g.moveTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
  g.closePath(); g.fill();
  for (let i = 0; i < 18; i++) { const a = r() * 7, d = R0 * (1.05 + r() * 0.35), s = R0 * (0.04 + r() * 0.08); g.beginPath(); g.arc(x + Math.cos(a) * d, y + Math.sin(a) * d, s, 0, 7); g.fill(); }
  g.restore();
}

// ================= the 14th door: crack insert (painted wall, cracks propagate) =================
export function doorCrack(g, t, o = {}) {
  const { p = 1, pal = P.moon, light = 1, beamX = E.W * 0.5 } = o;
  g.fillStyle = linGrad(g, 0, 0, E.W, 0, ['#2c3a3c', '#1a2426']); g.fillRect(-E.W, -E.H, E.W * 3, E.H * 3);
  g.fillStyle = radGrad(g, beamX, E.H * 0.5, 60, 760, [alpha('#d8dcc8', 0.55 * light), alpha('#8a9a90', 0.18 * light), 'rgba(0,0,0,0)']); g.fillRect(-E.W, -E.H, E.W * 3, E.H * 3);
  const r = rng(2); for (let i = 0; i < 30; i++) { g.fillStyle = alpha(shade(pal.wall, 0.18), 0.2); g.fillRect(r() * E.W, r() * E.H, 60 + r() * 200, 2); }
  const x0 = E.W * 0.32, x1 = E.W * 0.68, y0 = E.H * 0.06, y1 = E.H * 1.1;
  const pts = [[x0, y1], [x0, y0], [x1, y0], [x1, y1]]; const rr = rng(14);
  g.save(); g.strokeStyle = '#05060a'; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); let total = 0;
  for (let k = 0; k < 3; k++) { const a = pts[k], b = pts[k + 1]; for (let s = 0; s <= 30; s++) { const u = s / 30, q = (k + u) / 3; if (q > p) break; const x = lerp(a[0], b[0], u) + (rr() - 0.5) * 9, y = lerp(a[1], b[1], u) + (rr() - 0.5) * 9; total ? g.lineTo(x, y) : g.moveTo(x, y); total++; } }
  g.stroke(); g.strokeStyle = alpha(pal.rim, 0.35 * light); g.lineWidth = 1.5; g.stroke();
  // branch cracks
  for (let i = 0; i < 14; i++) { const k = rr(); if (k > p) continue; const side = Math.floor(k * 3), a = pts[side], b = pts[side + 1], u = (k * 3) % 1, bx = lerp(a[0], b[0], u), by = lerp(a[1], b[1], u); g.strokeStyle = '#05060a'; g.lineWidth = 2; g.beginPath(); g.moveTo(bx, by); let x = bx, y = by; for (let s = 0; s < 4; s++) { x += (rr() - 0.5) * 60; y += (rr() - 0.5) * 60; g.lineTo(x, y); } g.stroke(); }
  // flakes falling
  for (let i = 0; i < 12; i++) { const ph = (t * 0.3 + i * 0.13) % 1; if (ph > p) continue; g.fillStyle = alpha(shade(pal.wall, 0.3), 0.8); g.fillRect(x0 + rr() * (x1 - x0), y0 + 100 + ph * 900, 5, 3); }
  g.restore();
}

// ================= big profile head silhouette (PDF A3 composition) =================
export function profileHead(g, x, y, s, o = {}) {
  const { rim = P.moon.rim, rimDir = [1, -0.3], hood = true, eye = true, mouthOpen = 0, t = 0 } = o;
  g.save(); g.translate(x, y); g.scale(s, s);
  const path = (g) => {
    g.moveTo(-200, 400); g.lineTo(-210, 120); g.quadraticCurveTo(-240, -180, -40, -250); g.quadraticCurveTo(120, -280, 150, -130);   // back of hood -> crown
    g.quadraticCurveTo(160, -80, 175, -40); g.lineTo(185, -10); g.quadraticCurveTo(205, 10, 182, 22);   // brow, nose
    g.lineTo(178, 40); g.quadraticCurveTo(188, 48 + mouthOpen * 10, 178, 58 + mouthOpen * 18); g.quadraticCurveTo(180, 80, 160, 100);  // lips + chin
    g.quadraticCurveTo(120, 150, 60, 170); g.lineTo(60, 400); g.closePath();
  };
  rimShape(g, path, rim, rimDir, 6);
  if (hood) { g.strokeStyle = alpha(rim, 0.25); g.lineWidth = 3; g.beginPath(); g.moveTo(-120, 330); g.quadraticCurveTo(-160, 0, -20, -200); g.stroke(); }
  if (eye) { g.save(); g.shadowColor = '#fff'; g.shadowBlur = 10; g.fillStyle = '#f4f1ea'; g.beginPath(); g.ellipse(132, -44, 11, 5, 0, 0, 7); g.fill(); g.restore(); }
  g.restore();
}

// ================= grandma's house interior (warm, the only warm place) =================
export function houseInterior(g, t, o = {}) {
  const { lamp = 1, windowX = E.W * 0.78 } = o; const pal = P.fire;
  g.fillStyle = linGrad(g, 0, 0, E.W, 0, ['#4a1a0c', '#2a0d08', '#120403']); g.fillRect(-E.W, -E.H, E.W * 3, E.H * 3);
  // carpet on the wall (ornament, dark red), low table, lamp glow
  g.save(); g.globalAlpha = 0.55; g.fillStyle = '#5a1410'; g.fillRect(180, 160, 760, 480); g.strokeStyle = '#d0783a'; g.lineWidth = 4; g.strokeRect(200, 180, 720, 440);
  for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) { const cx = 260 + i * 120, cy = 240 + j * 110; g.beginPath(); g.moveTo(cx, cy - 30); g.lineTo(cx + 30, cy); g.lineTo(cx, cy + 30); g.lineTo(cx - 30, cy); g.closePath(); g.stroke(); } g.restore();
  // dark window with the school roof barely visible
  g.fillStyle = '#05070c'; g.fillRect(windowX - 140, 180, 280, 360); g.fillStyle = linGrad(g, 0, 180, 0, 540, ['#0a1020', '#18243a']); g.fillRect(windowX - 130, 190, 260, 340);
  g.fillStyle = INK; g.fillRect(windowX - 100, 470, 200, 60); g.fillRect(windowX - 110, 462, 220, 10);
  g.strokeStyle = '#1a0a06'; g.lineWidth = 12; g.strokeRect(windowX - 136, 184, 272, 352); g.beginPath(); g.moveTo(windowX, 184); g.lineTo(windowX, 536); g.moveTo(windowX - 136, 340); g.lineTo(windowX + 136, 340); g.stroke();
  g.fillStyle = linGrad(g, 0, E.H * 0.72, 0, E.H, ['#1a0805', '#0a0302']); g.fillRect(-E.W, E.H * 0.72, E.W * 3, E.H);
  const lx = E.W * 0.47, ly = E.H * 0.42; glow(g, lx, ly, 900, '#ff9a40', 0.28 * lamp); glow(g, lx, ly, 200, '#FFE1A0', 0.5 * lamp);
  motes(g, t, { n: 50, col: '#ffd090', a: 0.35 * lamp, seed: 6 });
  return { lx, ly };
}
