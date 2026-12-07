// lib/cast.js — characters. Wide/medium = shadow-theatre silhouettes with rim light (style PDF, mode 1).
// Close-ups = flat vector "toon" with thick dark outline and grey skin (reference thumbnails).
// All coordinates: (x, y) = feet on the ground, s = scale (1 ≈ 380 px tall adult).
import { INK, P, rimShape, alpha, glow, circle, clamp, lerp, noise, radGrad, linGrad } from './look.js';

const EYE = '#f4f1ea';
function eyeDot(g, x, y, r = 3.2, col = EYE) { g.save(); g.shadowColor = col; g.shadowBlur = 8; circle(g, x, y, r, col); g.restore(); }

// generic limb as a tapered capsule path
function limb(g, a, b, w0, w1) {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
  g.moveTo(a[0] + nx * w0, a[1] + ny * w0); g.lineTo(b[0] + nx * w1, b[1] + ny * w1);
  g.arc(b[0], b[1], w1, Math.atan2(ny, nx), Math.atan2(ny, nx) + Math.PI, false);
  g.lineTo(a[0] - nx * w0, a[1] - ny * w0); g.arc(a[0], a[1], w0, Math.atan2(-ny, -nx), Math.atan2(-ny, -nx) + Math.PI, false); g.closePath();
}
const R = (a, ang, len) => [a[0] + Math.cos(ang) * len, a[1] + Math.sin(ang) * len];

// ---------- AIBEK: black hoodie, hood up, torn sneakers, phone with flashlight ----------
// o: facing (1 right, -1 left), walk (phase or null), phone ('up'|'down'|'none'), look, rim, rimDir, t, scared, hoodDown
export function aibek(g, x, y, s, o = {}) {
  const { facing = 1, walk = null, phone = 'up', rim = P.moon.rim, rimDir = [-0.6, -0.8], t = 0, eyes = true, shake = 0, crouch = 0 } = o;
  g.save(); g.translate(x, y); g.scale(s * facing, s);
  const br = Math.sin(t * 2.2) * 1.5, tr = shake ? noise(t * 30, 3) * shake : 0;
  const hip = [0, -170 + crouch * 30], neck = [4 + tr, -300 + br + crouch * 40], head = [10 + tr, -335 + br + crouch * 40];
  let lf = [-22, 0], rf = [22, 0];
  if (walk != null) { const w = Math.sin(walk * Math.PI * 2); lf = [w * 38, -Math.max(0, -Math.cos(walk * Math.PI * 2)) * 14]; rf = [-w * 38, -Math.max(0, Math.cos(walk * Math.PI * 2)) * 14]; }
  const knL = [lerp(hip[0], lf[0], 0.5) + 10, -88 + crouch * 10], knR = [lerp(hip[0], rf[0], 0.5) + 10, -88 + crouch * 10];
  const sh = [6 + tr, -285 + br + crouch * 40];
  const hand = phone === 'up' ? [80, -300 + crouch * 40 + br] : phone === 'down' ? [40, -170] : phone === 'mouth' ? [40, -320] : [16, -170];
  const elbow = phone === 'up' ? [50, -235 + crouch * 40] : [24, -215];
  const path = (g) => {
    limb(g, hip, knL, 17, 15); limb(g, knL, lf, 15, 12); limb(g, hip, knR, 17, 15); limb(g, knR, rf, 15, 12);
    // shoes
    g.moveTo(lf[0] - 14, lf[1] + 4); g.ellipse(lf[0] + 8, lf[1] - 2, 26, 12, 0, 0, Math.PI * 2);
    g.moveTo(rf[0] - 14, rf[1] + 4); g.ellipse(rf[0] + 8, rf[1] - 2, 26, 12, 0, 0, Math.PI * 2);
    // hoodie torso (baggy)
    g.moveTo(hip[0] - 34, hip[1] + 18); g.quadraticCurveTo(-44, -240, neck[0] - 30, neck[1] + 10); g.lineTo(neck[0] + 32, neck[1] + 8);
    g.quadraticCurveTo(46, -230, hip[0] + 36, hip[1] + 18); g.closePath();
    // arm
    limb(g, sh, elbow, 15, 13); limb(g, elbow, hand, 13, 11);
    // hooded head
    g.moveTo(head[0] + 40, head[1]); g.ellipse(head[0], head[1], 38, 44, 0, 0, Math.PI * 2);
    g.moveTo(head[0] - 30, head[1] - 30); g.quadraticCurveTo(head[0] - 52, head[1] + 10, neck[0] - 26, neck[1] + 20); g.lineTo(neck[0], neck[1]); g.closePath();
    if (phone !== 'none') { g.rect(hand[0] - 6, hand[1] - 22, 14, 30); }
  };
  rimShape(g, path, rim, [rimDir[0] * facing, rimDir[1]], 4.5);
  // hood opening shadow + eye
  if (eyes) eyeDot(g, head[0] + 24, head[1] - 2, 3.4);
  // torn sneaker soles (signature white soles)
  g.fillStyle = alpha('#d8d4cc', 0.75); g.fillRect(lf[0] - 16, lf[1] + 6, 46, 4); g.fillRect(rf[0] - 16, rf[1] + 6, 46, 4);
  g.restore();
  // the phone light (world coords) — returned for beams
  const hx = x + hand[0] * s * facing, hy = y + (hand[1] - 8) * s;
  return { hand: [hx, hy], head: [x + head[0] * s * facing, y + head[1] * s] };
}

// ---------- DANA: long braid, тұмар amulet (red), padded jacket ----------
export function dana(g, x, y, s, o = {}) {
  const { facing = 1, rim = P.moon.rim, rimDir = [-0.6, -0.8], t = 0, walk = null, eyes = true, arm = 'down', tumar = true, shake = 0 } = o;
  g.save(); g.translate(x, y); g.scale(s * facing, s);
  const br = Math.sin(t * 2.0 + 1) * 1.4, tr = shake ? noise(t * 30, 9) * shake : 0;
  const hip = [0, -160], neck = [2 + tr, -282 + br], head = [6 + tr, -318 + br];
  let lf = [-18, 0], rf = [18, 0];
  if (walk != null) { const w = Math.sin(walk * Math.PI * 2); lf = [w * 34, -Math.max(0, -Math.cos(walk * Math.PI * 2)) * 12]; rf = [-w * 34, -Math.max(0, Math.cos(walk * Math.PI * 2)) * 12]; }
  const sh = [4 + tr, -268 + br], hand = arm === 'reach' ? [96, -262] : arm === 'mouth' ? [60, -318] : arm === 'grab' ? [70, -220] : [10, -160], elbow = arm === 'down' ? [18, -210] : [44, -236];
  const path = (g) => {
    limb(g, hip, [lf[0] * 0.6, -80], 15, 13); limb(g, [lf[0] * 0.6, -80], lf, 13, 11); limb(g, hip, [rf[0] * 0.6, -80], 15, 13); limb(g, [rf[0] * 0.6, -80], rf, 13, 11);
    g.moveTo(lf[0] - 10, lf[1]); g.ellipse(lf[0] + 6, lf[1] - 4, 20, 10, 0, 0, Math.PI * 2); g.moveTo(rf[0] - 10, rf[1]); g.ellipse(rf[0] + 6, rf[1] - 4, 20, 10, 0, 0, Math.PI * 2);
    // padded jacket down to the hips
    g.moveTo(-40, -130); g.quadraticCurveTo(-42, -230, neck[0] - 24, neck[1] + 8); g.lineTo(neck[0] + 24, neck[1] + 8); g.quadraticCurveTo(42, -230, 40, -130); g.closePath();
    limb(g, sh, elbow, 13, 11); limb(g, elbow, hand, 11, 9);
    g.moveTo(head[0] + 33, head[1]); g.ellipse(head[0], head[1], 33, 37, 0, 0, Math.PI * 2);
    // braid down the back, swinging
    const sw = Math.sin(t * 1.7) * 6;
    for (let k = 0; k < 6; k++) { const bx = head[0] - 30 - k * 3 + sw * k / 6, by = head[1] + 16 + k * 22; g.moveTo(bx + 12, by); g.ellipse(bx, by, 12 - k, 13, 0.3, 0, Math.PI * 2); }
  };
  rimShape(g, path, rim, [rimDir[0] * facing, rimDir[1]], 4);
  if (eyes) eyeDot(g, head[0] + 20, head[1] - 4, 3);
  if (tumar) { const tx = neck[0] + 14, ty = neck[1] + 26; glow(g, tx, ty, 26, P.paper.red, 0.35); g.fillStyle = '#c4201e'; g.beginPath(); g.moveTo(tx, ty - 10); g.lineTo(tx + 9, ty + 7); g.lineTo(tx - 9, ty + 7); g.closePath(); g.fill(); }
  g.restore();
}

// ---------- THE LATE PUPIL (ghost): tiny, oversized old brown uniform, ALWAYS back to camera, never a face ----------
// o: sway, rim (sickly green), a (alpha), tilt (head tilt toward window), eyesless
export function ghost(g, x, y, s, o = {}) {
  const { t = 0, rim = P.green.rim, a = 1, tilt = 0, glowA = 0.25, rimDir = [0, -1] } = o;
  g.save(); g.globalAlpha *= a; g.translate(x, y); g.scale(s, s);
  const sw = Math.sin(t * 0.9) * 0.012, hb = Math.sin(t * 1.3) * 1.2;
  g.rotate(sw);
  glow(g, 0, -120, 170, rim, glowA * 0.5);
  const path = (g) => {
    // tiny bare legs (barefoot)
    limb(g, [-10, -70], [-12, 0], 7, 6); limb(g, [10, -70], [12, 0], 7, 6);
    // jacket far too big: shoulders slump past the body, hem at the knees, sleeves swallow the hands
    g.moveTo(-58, -64); g.quadraticCurveTo(-70, -170, -50, -205); g.quadraticCurveTo(0, -222 + hb, 50, -205); g.quadraticCurveTo(70, -170, 58, -64);
    g.quadraticCurveTo(0, -52, -58, -64); g.closePath();
    // sleeves hanging empty
    limb(g, [-50, -195], [-62, -86], 16, 18); limb(g, [50, -195], [62, -86], 16, 18);
    // small head, cropped hair (back of the head)
    g.moveTo(26 + tilt * 6, -232 + hb); g.ellipse(tilt * 6, -236 + hb, 26, 29, tilt * 0.2, 0, Math.PI * 2);
    // ears
    g.moveTo(-26, -236); g.ellipse(-27 + tilt * 6, -234 + hb, 6, 9, 0, 0, Math.PI * 2); g.moveTo(32, -236); g.ellipse(27 + tilt * 6, -234 + hb, 6, 9, 0, 0, Math.PI * 2);
  };
  rimShape(g, path, rim, rimDir, 3.5, '#120a07');
  // faint brown of the old uniform (only where the rim catches it) + white collar edge
  g.save(); g.globalCompositeOperation = 'source-atop'; g.restore();
  g.strokeStyle = alpha('#e8e0d0', 0.55); g.lineWidth = 3; g.beginPath(); g.moveTo(-20 + tilt * 4, -207 + hb); g.quadraticCurveTo(tilt * 5, -198 + hb, 20 + tilt * 4, -207 + hb); g.stroke();
  g.restore();
}

// ---------- GRANDMA ZEYNEP: white кимешек, prayer beads (тәспі) ----------
export function grandma(g, x, y, s, o = {}) {
  const { facing = 1, rim = P.fire.rim, rimDir = [0.8, -0.5], t = 0, eyes = true, sit = false, beads = true, beadT = t } = o;
  g.save(); g.translate(x, y); g.scale(s * facing, s);
  const br = Math.sin(t * 1.6) * 1.2, top = sit ? 90 : 0;
  const path = (g) => {
    // long dress / chapan to the floor
    g.moveTo(-70, 0); g.quadraticCurveTo(-60, -170 + top, -36, -250 + top + br); g.lineTo(36, -250 + top + br); g.quadraticCurveTo(64, -170 + top, 74, 0); g.closePath();
    // кимешек: rounded hood shape with a wide bib
    g.moveTo(-46, -250 + top + br); g.quadraticCurveTo(-58, -330 + top, 0, -352 + top + br); g.quadraticCurveTo(58, -330 + top, 46, -250 + top + br);
    g.quadraticCurveTo(0, -205 + top, -46, -250 + top + br); g.closePath();
    limb(g, [26, -230 + top], [56, -170 + top], 13, 11); limb(g, [56, -170 + top], [70, -200 + top], 11, 10);
  };
  rimShape(g, path, rim, [rimDir[0] * facing, rimDir[1]], 4);
  // the кимешек is WHITE — catch it softly so she reads instantly
  g.save(); g.globalAlpha = 0.85; g.fillStyle = '#d9d2c4';
  g.beginPath(); g.moveTo(-42, -252 + top + br); g.quadraticCurveTo(-54, -326 + top, 0, -346 + top + br); g.quadraticCurveTo(54, -326 + top, 42, -252 + top + br); g.quadraticCurveTo(0, -212 + top, -42, -252 + top + br); g.fill();
  // face oval cut-out (dark) with red ornament edge, like the reference
  g.fillStyle = '#4a3c36'; g.beginPath(); g.ellipse(14, -292 + top + br, 21, 27, 0, 0, Math.PI * 2); g.fill(); g.fillStyle = alpha(rim, 0.35); g.beginPath(); g.ellipse(22, -292 + top + br, 12, 24, 0, 0, Math.PI * 2); g.fill();
  g.strokeStyle = '#a3161b'; g.lineWidth = 3; g.stroke(); g.restore();
  if (eyes) { circle(g, 12, -297 + top + br, 2.2, '#120a08'); circle(g, 24, -297 + top + br, 2.2, '#120a08'); g.strokeStyle = '#120a08'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(10, -280 + top + br); g.lineTo(24, -280 + top + br); g.stroke(); }
  if (beads) { const bx = 70, by = -196 + top; g.strokeStyle = alpha('#e8d8b0', 0.8); g.lineWidth = 1.2;
    for (let k = 0; k < 9; k++) { const ang = Math.PI * 0.5 + (k - 4) * 0.16 + Math.sin(beadT * 2) * 0.05, rr = 34; circle(g, bx + Math.cos(ang) * rr * 0.5, by + Math.sin(ang) * rr, 3.2, '#c8b490'); } }
  g.restore();
}

// ---------- SÄKEN ATA: watchman, quilted coat, fur hat ----------
export function saken(g, x, y, s, o = {}) {
  const { facing = 1, rim = P.moon.rim, rimDir = [-0.7, -0.6], t = 0, eyes = true, arm = 'down' } = o;
  g.save(); g.translate(x, y); g.scale(s * facing, s);
  const br = Math.sin(t * 1.5) * 1.3, hand = arm === 'write' ? [86, -270 + Math.sin(t * 5) * 10] : [20, -150];
  const path = (g) => {
    limb(g, [-16, -150], [-18, 0], 17, 14); limb(g, [16, -150], [18, 0], 17, 14);
    g.moveTo(-26, -4); g.ellipse(-16, -4, 24, 11, 0, 0, Math.PI * 2); g.moveTo(10, -4); g.ellipse(24, -4, 24, 11, 0, 0, Math.PI * 2);
    // quilted coat to the knees, stooped
    g.moveTo(-54, -90); g.quadraticCurveTo(-62, -230, -16, -292 + br); g.lineTo(34, -290 + br); g.quadraticCurveTo(64, -220, 56, -90); g.closePath();
    limb(g, [24, -270], [60, -210], 16, 13); limb(g, [60, -210], hand, 13, 11);
    g.moveTo(40, -318); g.ellipse(14, -318 + br, 30, 32, 0, 0, Math.PI * 2);
    // fur hat with flaps
    g.moveTo(-26, -330 + br); g.quadraticCurveTo(14, -380 + br, 54, -330 + br); g.lineTo(52, -300 + br); g.lineTo(-24, -300 + br); g.closePath();
  };
  rimShape(g, path, rim, [rimDir[0] * facing, rimDir[1]], 4);
  if (eyes) eyeDot(g, 34, -318 + br, 2.8);
  g.restore();
}

// ---------- 1976 figures: district boss (hat, suit), workers (shovels), elders (tall бөрік, staff) ----------
export function boss(g, x, y, s, o = {}) {
  const { facing = 1, rim = P.sepia.rim, rimDir = [-0.7, -0.6], point = 0 } = o;
  g.save(); g.translate(x, y); g.scale(s * facing, s);
  const hand = [lerp(30, 120, point), lerp(-150, -268, point)];
  rimShape(g, (g) => {
    limb(g, [-16, -160], [-18, 0], 15, 13); limb(g, [16, -160], [18, 0], 15, 13);
    g.moveTo(-46, -150); g.lineTo(-40, -290); g.lineTo(42, -290); g.lineTo(46, -150); g.closePath();
    limb(g, [30, -280], [52, -220], 13, 11); limb(g, [52, -220], hand, 11, 10);
    g.moveTo(34, -318); g.ellipse(6, -320, 28, 31, 0, 0, Math.PI * 2);
    g.rect(-30, -352, 72, 10); g.rect(-16, -378, 44, 28);
  }, rim, [rimDir[0] * facing, rimDir[1]], 4);
  eyeDot(g, 24, -320, 2.6);
  g.restore();
}
export function worker(g, x, y, s, o = {}) {
  const { facing = 1, rim = P.sepia.rim, rimDir = [-0.7, -0.6], dig = 0 } = o;   // dig 0..1 cycle phase
  g.save(); g.translate(x, y); g.scale(s * facing, s);
  const bend = Math.sin(dig * Math.PI * 2) * 0.5 + 0.5, hx = 40 + bend * 30, hy = -200 + bend * 70;
  rimShape(g, (g) => {
    limb(g, [-14, -150], [-30, 0], 15, 13); limb(g, [14, -150], [26, 0], 15, 13);
    g.moveTo(-40, -150); g.lineTo(-30 + bend * 20, -280 + bend * 40); g.lineTo(40 + bend * 24, -276 + bend * 40); g.lineTo(40, -150); g.closePath();
    limb(g, [20 + bend * 20, -262 + bend * 40], [hx, hy], 13, 11);
    g.moveTo(40 + bend * 30, -304 + bend * 44); g.ellipse(14 + bend * 26, -304 + bend * 44, 26, 28, 0, 0, Math.PI * 2);
    // shovel
    g.moveTo(hx - 3, hy); g.lineTo(hx + 50 + bend * 20, hy + 150); g.lineTo(hx + 56 + bend * 20, hy + 147); g.lineTo(hx + 3, hy - 3); g.closePath();
    g.moveTo(hx + 40 + bend * 20, hy + 145); g.lineTo(hx + 70 + bend * 20, hy + 140); g.lineTo(hx + 72 + bend * 20, hy + 182); g.lineTo(hx + 50 + bend * 20, hy + 186); g.closePath();
  }, rim, [rimDir[0] * facing, rimDir[1]], 3.5);
  g.restore();
}
export function elder(g, x, y, s, o = {}) {
  const { facing = 1, rim = P.sepia.rim, rimDir = [0.7, -0.6], raise = 0 } = o;
  g.save(); g.translate(x, y); g.scale(s * facing, s);
  rimShape(g, (g) => {
    g.moveTo(-50, 0); g.quadraticCurveTo(-46, -200, -26, -290); g.lineTo(30, -290); g.quadraticCurveTo(50, -200, 54, 0); g.closePath();   // long chapan
    g.moveTo(30, -318); g.ellipse(4, -318, 26, 30, 0, 0, Math.PI * 2);
    g.moveTo(-26, -334); g.quadraticCurveTo(4, -400, 32, -334); g.closePath();   // tall бөрік
    g.moveTo(-6, -296); g.quadraticCurveTo(10, -250, 4, -240); g.lineTo(-6, -250); g.closePath();   // beard
    limb(g, [24, -270], [64, -210 - raise * 60], 12, 10); g.rect(60, -230 - raise * 70, 6, 240 + raise * 70);   // staff
  }, rim, [rimDir[0] * facing, rimDir[1]], 3.5);
  eyeDot(g, 18, -320, 2.4);
  g.restore();
}

// ---------- TOON close-ups (reference-thumbnail style: flat vector, thick outline, grey skin) ----------
const OUT = '#14100e';
function ol(g, w = 6) { g.lineWidth = w; g.strokeStyle = OUT; g.lineJoin = 'round'; g.lineCap = 'round'; g.stroke(); }
// Aibek's eyes, extreme close-up inside the hood. pupil 0..1 (dilate), look [-1..1], lightCol = cold rim
export function aibekEyesECU(g, cx, cy, sc, o = {}) {
  const { pupil = 0.3, look = [0, 0], t = 0, lightCol = '#a9c4f0', blink = 0, tear = 0, warm = false } = o;
  g.save(); g.translate(cx, cy); g.scale(sc, sc);
  // hood edges + skin band
  const skin = warm ? '#9b8f86' : '#8f969e', skinD = warm ? '#5e5048' : '#4f5660';
  g.fillStyle = linGrad(g, 0, -260, 0, 260, [skinD, skin, skinD]); g.fillRect(-1100, -260, 2200, 520);
  g.fillStyle = radGrad(g, -300, -100, 50, 900, [alpha(lightCol, 0.28), 'rgba(0,0,0,0)']); g.fillRect(-1100, -260, 2200, 520);
  // brows (tense)
  for (const sx of [-1, 1]) { g.save(); g.scale(sx, 1); g.beginPath(); g.moveTo(130, -150); g.quadraticCurveTo(260, -205, 420, -150); g.lineTo(420, -128); g.quadraticCurveTo(260, -175, 130, -125); g.closePath(); g.fillStyle = '#1a1412'; g.fill(); g.restore(); }
  for (const sx of [-1, 1]) {
    g.save(); g.translate(sx * 270, 0);
    const h = 95 * (1 - blink);
    g.beginPath(); g.moveTo(-150, 0); g.quadraticCurveTo(0, -h * 1.25, 150, 0); g.quadraticCurveTo(0, h * 1.0, -150, 0); g.closePath();
    g.fillStyle = '#e9e6dc'; g.fill(); g.save(); g.clip();
    // red veins
    g.strokeStyle = alpha('#b0302a', 0.5); g.lineWidth = 2; for (let k = 0; k < 5; k++) { g.beginPath(); g.moveTo(-150 + k * 8, (k - 2) * 12); g.quadraticCurveTo(-110, (k - 2) * 16 + 8, -80 + k * 6, (k - 2) * 10); g.stroke(); }
    const ix = look[0] * 50, iy = look[1] * 20;
    circle(g, ix, iy, 66, '#3a2a20'); circle(g, ix, iy, 58, '#4a3628'); circle(g, ix, iy, 20 + pupil * 32, '#050304');
    circle(g, ix + 22, iy - 22, 12, alpha('#ffffff', 0.9)); circle(g, ix - 18, iy + 18, 5, alpha(lightCol, 0.8));
    g.restore();
    g.beginPath(); g.moveTo(-150, 0); g.quadraticCurveTo(0, -h * 1.25, 150, 0); ol(g, 10); g.beginPath(); g.moveTo(-150, 0); g.quadraticCurveTo(0, h * 1.0, 150, 0); ol(g, 5);
    // bags under eyes
    g.strokeStyle = alpha(OUT, 0.35); g.lineWidth = 4; g.beginPath(); g.moveTo(-110, 80); g.quadraticCurveTo(0, 130, 110, 80); g.stroke();
    if (tear > 0) { g.fillStyle = alpha('#cfe4ff', 0.8); g.beginPath(); g.ellipse(sx * 40, 90 + tear * 140, 10, 16, 0, 0, Math.PI * 2); g.fill(); }
    g.restore();
  }
  // hood frame
  g.fillStyle = '#07080c'; g.beginPath(); g.moveTo(-1100, -300); g.lineTo(1100, -300); g.lineTo(1100, -250); g.quadraticCurveTo(0, -330, -1100, -250); g.closePath(); g.fill();
  g.restore();
}
// lips parting (montage). open 0..1
export function lipsECU(g, cx, cy, sc, o = {}) {
  const { open = 0, t = 0, lightCol = '#a9c4f0', skin = '#8f969e', breathA = 0 } = o;
  g.save(); g.translate(cx, cy); g.scale(sc, sc);
  g.fillStyle = linGrad(g, 0, -400, 0, 400, ['#3c4148', skin, '#3c4148']); g.fillRect(-1200, -600, 2400, 1200);
  g.fillStyle = radGrad(g, -200, -200, 40, 900, [alpha(lightCol, 0.25), 'rgba(0,0,0,0)']); g.fillRect(-1200, -600, 2400, 1200);
  const oy = open * 70;
  g.beginPath(); g.moveTo(-300, 0); g.bezierCurveTo(-150, -70, -60, -40, 0, -30); g.bezierCurveTo(60, -40, 150, -70, 300, 0);
  g.bezierCurveTo(150, 10 + oy * 0.3, -150, 10 + oy * 0.3, -300, 0); g.fillStyle = '#6e5a5c'; g.fill(); ol(g, 8);
  if (open > 0.02) { g.beginPath(); g.moveTo(-240, 8); g.bezierCurveTo(-100, 6 + oy * 0.4, 100, 6 + oy * 0.4, 240, 8); g.bezierCurveTo(100, 14 + oy, -100, 14 + oy, -240, 8); g.fillStyle = '#060304'; g.fill();
    g.fillStyle = '#d8d2c4'; g.fillRect(-90, 9, 180, Math.min(16, oy * 0.3)); }
  g.beginPath(); g.moveTo(-300, 0); g.bezierCurveTo(-150, 70 + oy, 150, 70 + oy, 300, 0); g.bezierCurveTo(150, 20 + oy, -150, 20 + oy, -300, 0); g.fillStyle = '#7d6668'; g.fill(); ol(g, 8);
  // dry cracks
  g.strokeStyle = alpha(OUT, 0.4); g.lineWidth = 2.5; for (let k = -3; k <= 3; k++) { g.beginPath(); g.moveTo(k * 50, 30 + oy); g.lineTo(k * 50 + 6, 50 + oy); g.stroke(); }
  g.restore();
}
// grandma's hands squeezing prayer beads (montage + later)
export function beadsHandsECU(g, cx, cy, sc, o = {}) {
  const { t = 0, squeeze = 0, warm = true, slide = 0 } = o;
  g.save(); g.translate(cx, cy); g.scale(sc, sc);
  const skin = warm ? '#a8968a' : '#8e9098', skinD = warm ? '#6b5a50' : '#545864';
  // string of beads arcing between the hands
  const n = 17; g.strokeStyle = '#2a1e14'; g.lineWidth = 3;
  const pts = []; for (let i = 0; i < n; i++) { const k = i / (n - 1), x = lerp(-330, 330, k), y = 120 + Math.sin(k * Math.PI) * 150 - squeeze * 30 * Math.sin(k * Math.PI); pts.push([x + Math.sin(t * 1.5 + i) * 2, y]); }
  g.beginPath(); pts.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.stroke();
  pts.forEach((p, i) => { const sh = ((i + slide) % n) / n; g.beginPath(); g.arc(p[0], p[1], 24, 0, 7); g.fillStyle = radGrad(g, p[0] - 8, p[1] - 8, 2, 26, ['#e8c890', '#8a5a2a', '#3a2010']); g.fill(); g.lineWidth = 3; g.strokeStyle = OUT; g.stroke(); });
  for (const sx of [-1, 1]) {
    g.save(); g.scale(sx, 1); g.translate(-squeeze * 12, 0);
    g.beginPath(); g.moveTo(-700, 260); g.quadraticCurveTo(-520, 200, -400, 120); g.quadraticCurveTo(-340, 40, -300, 70); g.quadraticCurveTo(-250, 110, -280, 170);
    g.quadraticCurveTo(-330, 250, -440, 330); g.lineTo(-700, 420); g.closePath(); g.fillStyle = linGrad(g, -700, 0, -280, 0, [skinD, skin]); g.fill(); ol(g, 8);
    // knuckles / wrinkles
    for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(-390 + k * 22, 120 + k * 26); g.quadraticCurveTo(-370 + k * 22, 130 + k * 26, -350 + k * 22, 118 + k * 26); g.lineWidth = 3; g.strokeStyle = alpha(OUT, 0.5); g.stroke(); }
    // sleeve: white кимешек cloth edge with red ornament border
    g.beginPath(); g.moveTo(-760, 220); g.lineTo(-560, 250); g.lineTo(-600, 460); g.lineTo(-800, 460); g.closePath(); g.fillStyle = '#2a1a14'; g.fill(); ol(g, 7);
    g.restore();
  }
  g.restore();
}
// Dana's hand slams over Aibek's mouth (lower face toon)
export function handOverMouth(g, cx, cy, sc, o = {}) {
  const { slam = 1, t = 0 } = o;
  g.save(); g.translate(cx, cy); g.scale(sc, sc);
  g.fillStyle = linGrad(g, 0, -500, 0, 500, ['#2b3038', '#8f969e', '#3a3f46']); g.fillRect(-1200, -700, 2400, 1400);
  // jaw line + hood
  g.fillStyle = '#07080c'; g.beginPath(); g.moveTo(-1200, -700); g.lineTo(-520, -700); g.quadraticCurveTo(-560, 200, -260, 520); g.lineTo(-1200, 700); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(1200, -700); g.lineTo(520, -700); g.quadraticCurveTo(560, 200, 260, 520); g.lineTo(1200, 700); g.closePath(); g.fill();
  lipsECU(g, 0, 60, 0.6, { open: 0.6 * (1 - slam) });
  if (slam > 0) {
    const off = (1 - slam) * 900;
    g.save(); g.translate(off, 0);
    g.beginPath(); g.moveTo(1200, 120); g.lineTo(320, 0); g.quadraticCurveTo(-60, -30, -280, 10); for (let k = 0; k < 4; k++) { const y = 10 + k * 46; g.quadraticCurveTo(-330, y + 20, -290, y + 40); g.lineTo(-120, y + 44); }
    g.quadraticCurveTo(200, 230, 1200, 320); g.closePath(); g.fillStyle = linGrad(g, -300, 0, 600, 0, ['#9aa0a8', '#6b7078']); g.fill(); ol(g, 9);
    g.strokeStyle = alpha(OUT, 0.5); g.lineWidth = 4; for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(-160, 50 + k * 46); g.lineTo(140, 60 + k * 44); g.stroke(); }
    g.restore();
  }
  g.restore();
}
// grandma's face (toon), stern; lit by the lamp from the left
export function grandmaFace(g, cx, cy, sc, o = {}) {
  const { t = 0, look = [0.3, 0], blink = 0, lightCol = '#ffc078', smile = 0 } = o;
  g.save(); g.translate(cx, cy); g.scale(sc, sc);
  // кимешек (white cloth) with red ornament band around the face
  g.beginPath(); g.ellipse(0, 40, 430, 520, 0, 0, Math.PI * 2); g.fillStyle = '#d8d0c2'; g.fill(); ol(g, 9);
  g.strokeStyle = alpha('#9a9080', 0.6); g.lineWidth = 4; for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(0, -340 + k * 22, 300 - k * 10, 60, 0, Math.PI * 1.05, Math.PI * 1.95); g.stroke(); }
  g.beginPath(); g.ellipse(0, 70, 250, 320, 0, 0, Math.PI * 2); g.fillStyle = '#a3161b'; g.fill(); ol(g, 7);
  for (let k = 0; k < 14; k++) { const a = (k / 14) * Math.PI * 2; g.save(); g.translate(Math.cos(a) * 236, 70 + Math.sin(a) * 304); g.rotate(a + Math.PI / 4); g.strokeStyle = '#f0d9a8'; g.lineWidth = 3; g.strokeRect(-8, -8, 16, 16); g.restore(); }
  g.beginPath(); g.ellipse(0, 70, 214, 284, 0, 0, Math.PI * 2); g.fillStyle = linGrad(g, -214, 0, 214, 0, ['#b7a493', '#8e7c70', '#5e5048']); g.fill(); ol(g, 6);
  g.fillStyle = radGrad(g, -160, 20, 10, 330, [alpha(lightCol, 0.35), 'rgba(0,0,0,0)']); g.beginPath(); g.ellipse(0, 70, 214, 284, 0, 0, Math.PI * 2); g.fill();
  // wrinkles
  g.strokeStyle = alpha(OUT, 0.45); g.lineWidth = 3;
  for (const sx of [-1, 1]) { for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(sx * 150, 10 + k * 14); g.lineTo(sx * 185, 0 + k * 18); g.stroke(); }
    g.beginPath(); g.moveTo(sx * 60, 170); g.quadraticCurveTo(sx * 110, 230, sx * 90, 290); g.stroke(); }
  for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(-90, -110 + k * 16); g.quadraticCurveTo(0, -122 + k * 16, 90, -110 + k * 16); g.stroke(); }
  // eyes (heavy lids), stern
  for (const sx of [-1, 1]) {
    g.save(); g.translate(sx * 85, -20);
    const h = 30 * (1 - blink);
    g.beginPath(); g.moveTo(-50, 0); g.quadraticCurveTo(0, -h, 50, 0); g.quadraticCurveTo(0, h * 0.7, -50, 0); g.fillStyle = '#e4dccc'; g.fill(); g.save(); g.clip();
    circle(g, look[0] * 16, look[1] * 6 + 2, 20, '#2a1c14'); circle(g, look[0] * 16, look[1] * 6 + 2, 9, '#050304'); circle(g, look[0] * 16 + 7, look[1] * 6 - 5, 4, '#fff'); g.restore();
    g.beginPath(); g.moveTo(-55, 2); g.quadraticCurveTo(0, -h - 12, 55, 0); ol(g, 7);
    g.beginPath(); g.moveTo(-60, -40); g.quadraticCurveTo(0, sx > 0 ? -62 : -62, 60, -44); ol(g, 10);   // brows
    g.restore();
  }
  // nose + mouth (thin, unsmiling)
  g.beginPath(); g.moveTo(-6, 0); g.quadraticCurveTo(-30, 90, -26, 110); g.quadraticCurveTo(0, 124, 28, 108); ol(g, 5);
  g.beginPath(); g.moveTo(-70, 200 - smile * 10); g.quadraticCurveTo(0, 190 + smile * 20, 70, 200 - smile * 10); ol(g, 7);
  g.restore();
}

// ---------- GHOST, toon back view (reference-thumbnail creature style). Never a face. ----------
// (x,y) = feet. s: 1 ≈ 560 px tall. o: sway t, sleeveSwing, headTilt, rim (window light), dirt
export function ghostToon(g, x, y, s, o = {}) {
  const { t = 0, tilt = 0, rim = '#9fd0a8', feet = true, a = 1 } = o;
  g.save(); g.globalAlpha *= a; g.translate(x, y); g.scale(s, s);
  const sw = Math.sin(t * 0.8) * 4, hb = Math.sin(t * 1.1) * 1.5, OUTL = '#14100e';
  const stroke = (w = 7) => { g.lineWidth = w; g.strokeStyle = OUTL; g.lineJoin = 'round'; g.lineCap = 'round'; g.stroke(); };
  // shadow on the floor
  g.fillStyle = 'rgba(0,0,0,.45)'; g.beginPath(); g.ellipse(0, 4, 120, 16, 0, 0, 7); g.fill();
  // bare thin legs + grey feet
  if (feet) for (const sx of [-1, 1]) { g.beginPath(); g.moveTo(sx * 18 - 9, -150); g.lineTo(sx * 20 - 8, -6); g.quadraticCurveTo(sx * 20, 6, sx * 20 + 14, -4); g.lineTo(sx * 18 + 9, -150); g.closePath(); g.fillStyle = '#7d8288'; g.fill(); stroke(5);
    g.strokeStyle = 'rgba(20,16,14,.4)'; g.lineWidth = 2; g.beginPath(); g.moveTo(sx * 20 - 4, -60); g.lineTo(sx * 20 + 2, -40); g.stroke(); }
  // jacket: far too big, hem below the knees, shoulders slumped
  g.beginPath(); g.moveTo(-118, -120); g.quadraticCurveTo(-138, -300, -98, -392 + hb); g.quadraticCurveTo(0, -420 + hb, 98, -392 + hb); g.quadraticCurveTo(138, -300, 118, -120); g.quadraticCurveTo(0, -100, -118, -120); g.closePath();
  g.fillStyle = linGrad(g, -120, 0, 120, 0, ['#2e1d12', '#4a3020', '#3a2616']); g.fill(); stroke(8);
  // back seam, belt, worn patches
  g.strokeStyle = 'rgba(20,16,14,.55)'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, -398 + hb); g.lineTo(0, -108); g.stroke(); g.beginPath(); g.moveTo(-112, -210); g.quadraticCurveTo(0, -200, 112, -210); g.stroke();
  g.fillStyle = 'rgba(0,0,0,.25)'; g.beginPath(); g.ellipse(-50, -260, 22, 30, 0.3, 0, 7); g.fill();
  // rim light on the window side
  g.save(); g.globalCompositeOperation = 'source-atop'; g.restore();
  g.strokeStyle = alpha(rim, 0.65); g.lineWidth = 4; g.beginPath(); g.moveTo(-100, -388 + hb); g.quadraticCurveTo(-136, -300, -116, -124); g.stroke();
  // sleeves hanging empty, swaying, far longer than arms
  for (const sx of [-1, 1]) { const sw2 = Math.sin(t * 0.9 + sx) * 5; g.beginPath(); g.moveTo(sx * 92, -380); g.quadraticCurveTo(sx * 150, -260, sx * 140 + sw2, -110); g.lineTo(sx * 104 + sw2, -104); g.quadraticCurveTo(sx * 112, -250, sx * 70, -360); g.closePath(); g.fillStyle = '#3a2616'; g.fill(); stroke(7);
    g.beginPath(); g.ellipse(sx * 122 + sw2, -107, 19, 6, 0, 0, 7); g.fillStyle = '#0a0605'; g.fill(); stroke(4); }
  // white collar
  g.beginPath(); g.moveTo(-46, -404 + hb); g.quadraticCurveTo(0, -386 + hb, 46, -404 + hb); g.lineTo(40, -392 + hb); g.quadraticCurveTo(0, -376 + hb, -40, -392 + hb); g.closePath(); g.fillStyle = '#d8d2c4'; g.fill(); stroke(4);
  // neck + small head from behind: short dark cropped hair, grey ears
  g.save(); g.translate(0, -404 + hb); g.rotate(tilt);
  g.beginPath(); g.rect(-20, -30, 40, 34); g.fillStyle = '#80868c'; g.fill(); stroke(5);
  for (const sx of [-1, 1]) { g.beginPath(); g.ellipse(sx * 50, -72, 11, 17, sx * 0.2, 0, 7); g.fillStyle = '#7d8288'; g.fill(); stroke(5); }
  g.beginPath(); g.ellipse(0, -80, 50, 56, 0, 0, 7); g.fillStyle = '#16110f'; g.fill(); stroke(6);
  g.strokeStyle = 'rgba(80,80,80,.35)'; g.lineWidth = 2; for (let k = -3; k <= 3; k++) { g.beginPath(); g.moveTo(k * 12, -132); g.quadraticCurveTo(k * 14, -90, k * 10, -36); g.stroke(); }
  g.strokeStyle = alpha(rim, 0.6); g.lineWidth = 3; g.beginPath(); g.arc(0, -80, 50, Math.PI * 0.95, Math.PI * 1.45); g.stroke();
  g.restore();
  g.restore();
}
