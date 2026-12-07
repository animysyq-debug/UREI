"""ҮРЕЙ horror sound library — every sound synthesised (no melodies, no music).
Usage: from urei import make; x = make('bell', dur=3, seed=1)   -> stereo float32 @ 48k
       python audio/urei.py --demo DIR   (renders every sound to DIR for auditioning)
"""
import os, sys, argparse
import numpy as np
from scipy import signal
sys.path.insert(0, os.path.dirname(__file__))
from dsp import SR, secs, t_axis, noise, lp, hp, bp, sweep_filter, env_adsr, expdec, sine, stereo, as_stereo, reverb, fade, normalize, write_wav, db

LIB = {}
def snd(fn): LIB[fn.__name__] = fn; return fn
def R(seed): return np.random.default_rng(seed)
def env_lin(n, pts):  # pts [(t_sec, v), ...]
    t = t_axis(n); xs = [p[0] for p in pts]; ys = [p[1] for p in pts]; return np.interp(t, xs, ys).astype(np.float32)
def reso(x, f, q=20):  # resonant peak
    b, a = signal.iirpeak(min(f, SR / 2 - 100), q, fs=SR); return signal.lfilter(b, a, x).astype(np.float32)
def sat(x, k=2.0): return (np.tanh(x * k) / np.tanh(k)).astype(np.float32)
def chirp(f0, f1, n, curve='exp'):
    t = t_axis(n); T = max(t[-1], 1e-6)
    f = f0 * (f1 / f0) ** (t / T) if curve == 'exp' else f0 + (f1 - f0) * t / T
    return np.sin(2 * np.pi * np.cumsum(f) / SR).astype(np.float32)
def room(x, size=1.2, wet=0.25, damp=5000, seed=7): return reverb(as_stereo(x), size=size, wet=wet, seed=seed, damp=damp)

# ---------------- bells / metal ----------------
@snd
def bell(dur=3.0, seed=1, cut=True, **_):
    """old electric school bell: a hammer at ~22 Hz on an iron gong. cut=True stops abruptly."""
    n = secs(dur); t = t_axis(n); r = R(seed)
    partials = [(812, 1.0), (1385, 0.7), (2210, 0.5), (2980, 0.35), (3870, 0.25), (5120, 0.15)]
    tone = sum(a * np.sin(2 * np.pi * f * (1 + 0.002 * r.standard_normal()) * t) for f, a in partials)
    rate = 21 + 2 * np.sin(2 * np.pi * 0.7 * t); ph = np.cumsum(rate) / SR; strike = np.exp(-(ph % 1.0) * 9)
    clack = bp(noise(n, seed), 2500, 7000) * (strike ** 6) * 0.6
    x = tone * (0.35 + 0.65 * strike) * 0.22 + clack
    x *= env_lin(n, [(0, 0), (0.03, 1), (dur - (0.02 if cut else 0.6), 1), (dur, 0)])
    x = sat(x, 1.6) * 0.8
    y = room(x, size=2.6, wet=0.42, damp=6000)
    if cut: y[secs(dur - 0.02):] *= 0.0; y = np.concatenate([y, room(np.zeros(secs(1.5)) , 0.1, 0)]) if False else y
    return y
@snd
def bell_once(dur=4.0, seed=2, **_):
    """a single distant strike of the bell + long ring (ending)."""
    n = secs(dur); t = t_axis(n)
    x = sum(a * np.sin(2 * np.pi * f * t) * np.exp(-t / d) for f, a, d in [(812, 1, 2.2), (1385, 0.6, 1.4), (2210, 0.4, 0.9), (2980, 0.3, 0.6), (406, 0.4, 2.8)])
    x += bp(noise(n, seed), 2000, 6000) * np.exp(-t / 0.02) * 0.8
    return room(x * 0.3, size=3.5, wet=0.5)
@snd
def metal_scrape(dur=2.0, seed=3, **_):
    n = secs(dur); r = R(seed); x = noise(n, seed) * 0.4
    y = sum(reso(x, f, 60) * a for f, a in [(640, 1), (1170, 0.7), (2350, 0.5), (3900, 0.3)])
    return room(y * env_lin(n, [(0, 0), (0.2, 1), (dur - 0.3, 0.8), (dur, 0)]) * 0.5, 1.5, 0.3)

# ---------------- low end: drones, subs, booms ----------------
@snd
def drone(dur=20.0, seed=4, base=41.0, dark=0.6, **_):
    """atonal low drone: beating detuned sines + filtered noise + slow movement. No melody."""
    n = secs(dur); t = t_axis(n); r = R(seed)
    x = np.zeros(n, np.float32)
    for k, (m, a) in enumerate([(1, 1), (1.007, 0.8), (1.498, 0.25), (2.013, 0.18), (0.5, 0.5)]):
        lfo = 1 + 0.003 * np.sin(2 * np.pi * (0.05 + 0.03 * k) * t + r.random() * 6)
        x += a * np.sin(2 * np.pi * np.cumsum(base * m * lfo) / SR)
    nz = lp(noise(n, seed + 1, 'brown'), 220) * 0.9 + bp(noise(n, seed + 2, 'pink'), 300, 1200) * 0.08 * (1 - dark)
    x = x * 0.25 + nz * (0.6 + 0.4 * np.sin(2 * np.pi * 0.07 * t))
    x *= env_lin(n, [(0, 0), (2.0, 1), (dur - 2, 1), (dur, 0)])
    return stereo(x * 0.5, width=0.6, seed=seed)
@snd
def sub_boom(dur=4.0, seed=5, **_):
    n = secs(dur); t = t_axis(n)
    x = chirp(90, 28, n) * np.exp(-t / 1.1) * 0.9 + lp(noise(n, seed, 'brown'), 120) * np.exp(-t / 0.5) * 0.7
    x += bp(noise(n, seed), 80, 900) * np.exp(-t / 0.08) * 0.5
    return room(sat(x, 2.0), size=3.0, wet=0.35, damp=2500)
@snd
def hit(dur=2.5, seed=6, **_):
    """cinematic horror hit: sub + metallic smash + noise tail"""
    n = secs(dur); t = t_axis(n)
    x = chirp(70, 32, n) * np.exp(-t / 0.7) + hp(noise(n, seed), 1500) * np.exp(-t / 0.12) * 0.5
    x += sum(reso(noise(n, seed + 3), f, 30) * np.exp(-t / 0.6) * 0.25 for f in [523, 811, 1490, 2977])
    return room(sat(x, 2.5) * 0.8, size=3.5, wet=0.4)
@snd
def thud(dur=1.2, seed=7, **_):
    """muffled heartbeat-like thump for montage cuts (күңгір соққы)"""
    n = secs(dur); t = t_axis(n)
    x = sine(55, n) * np.exp(-t / 0.18) + lp(noise(n, seed, 'brown'), 150) * np.exp(-t / 0.08)
    return room(sat(x, 1.5) * 0.9, size=1.5, wet=0.25, damp=1500)
@snd
def heartbeat(dur=1.0, seed=8, **_):
    n = secs(dur); x = np.zeros(n, np.float32)
    for at, a in [(0.0, 1.0), (0.26, 0.7)]:
        i = secs(at); m = n - i; tt = t_axis(m); x[i:] += (sine(48, m) * np.exp(-tt / 0.09) + lp(noise(m, seed, 'brown'), 90) * np.exp(-tt / 0.05)) * a
    return as_stereo(lp(x, 180) * 1.2)
@snd
def riser(dur=3.0, seed=9, **_):
    """tension riser: noise + detuned tones sweeping up, swelling, cut at the end"""
    n = secs(dur); t = t_axis(n); k = (t / dur) ** 2
    nz = sweep_filter(noise(n, seed), 300, 7000, q=2.5) * (0.15 + k)
    tones = sum(chirp(f, f * 2.2, n) for f in [180, 183, 271]) * k * 0.12
    x = (nz * 0.5 + tones) * env_lin(n, [(0, 0), (dur - 0.03, 1), (dur, 0)])
    return stereo(x, width=0.7, seed=seed)
@snd
def reverse_swell(dur=2.0, seed=10, **_):
    """reversed cymbal/noise swell that sucks into the cut"""
    n = secs(dur); t = t_axis(n); x = hp(noise(n, seed), 800) * np.exp(-t / 0.5); x += sum(reso(noise(n, seed + 1), f, 40) * np.exp(-t / 0.7) * 0.3 for f in [640, 1250, 2500])
    x = room(x * 0.6, 2.5, 0.4); return x[::-1].copy()
@snd
def reverse_whisper(dur=2.0, seed=11, **_):
    """unintelligible whisper played backwards (formant-filtered breath)"""
    n = secs(dur); r = R(seed); x = noise(n, seed)
    y = np.zeros(n, np.float32); seg = secs(0.18)
    for i in range(0, n - seg, seg):
        f1, f2 = r.uniform(400, 900), r.uniform(1200, 2600); e = np.hanning(seg).astype(np.float32) * r.uniform(0.3, 1.0)
        y[i:i + seg] += (reso(x[i:i + seg], f1, 6) + reso(x[i:i + seg], f2, 8) * 0.6 + hp(x[i:i + seg], 4000) * 0.3) * e
    y = room(y * 0.35, 2.2, 0.45); return y[::-1].copy()
@snd
def ring_high(dur=3.0, seed=12, **_):
    """tinnitus-like high ring for scare moments"""
    n = secs(dur); t = t_axis(n); x = (sine(7400, n) * 0.5 + sine(7425, n) * 0.4) * env_lin(n, [(0, 0), (0.4, 1), (dur - 1, 0.7), (dur, 0)])
    return stereo(x * 0.08, width=0.3)
@snd
def stinger(dur=3.0, seed=13, **_):
    """atonal string-like cluster stab (no melody: dense semitone cluster)"""
    n = secs(dur); t = t_axis(n); r = R(seed); x = np.zeros(n, np.float32)
    for f in [220, 233, 247, 262, 277, 330, 349]:
        saw = signal.sawtooth(2 * np.pi * f * (1 + 0.004 * np.sin(2 * np.pi * 5.5 * t + r.random() * 6)) * t).astype(np.float32); x += lp(saw, 2500) * 0.08
    x *= env_lin(n, [(0, 0), (0.02, 1), (0.3, 0.6), (dur, 0)])
    return room(x, 2.8, 0.45)

# ---------------- transitions / UI-ish ----------------
@snd
def whoosh(dur=0.8, seed=14, **_):
    n = secs(dur); x = sweep_filter(noise(n, seed), 400, 3500, q=1.5) * env_adsr(n, 0.55, 0.45, 0, 0.0, 2)
    return stereo(x * 0.8, width=0.6, seed=seed)
@snd
def swish(dur=0.35, seed=15, **_):
    n = secs(dur); x = sweep_filter(noise(n, seed), 2000, 6000, q=2) * env_adsr(n, 0.3, 0.7, 0, 0, 3); return as_stereo(x * 0.6)
@snd
def glitch(dur=0.5, seed=16, **_):
    n = secs(dur); r = R(seed); x = np.zeros(n, np.float32); i = 0
    while i < n:
        L = int(r.uniform(0.01, 0.06) * SR); kind = r.integers(0, 3)
        if kind == 0: x[i:i + L] = signal.square(2 * np.pi * r.uniform(80, 1800) * t_axis(min(L, n - i))).astype(np.float32) * 0.3
        elif kind == 1: x[i:i + L] = noise(min(L, n - i), int(r.integers(1e6))) * 0.5
        i += L
    return as_stereo(np.round(x * 6) / 6)
@snd
def paper(dur=0.6, seed=17, **_):
    n = secs(dur); r = R(seed); x = hp(noise(n, seed), 1800); g = np.zeros(n, np.float32)
    for _ in range(int(dur * 40)): i = int(r.uniform(0, n - 600)); g[i:i + 600] += np.hanning(600) * r.uniform(0.2, 1)
    return as_stereo(x * g * 0.5)
@snd
def page_turn(dur=0.9, seed=18, **_):
    n = secs(dur); x = bp(noise(n, seed), 900, 7000) * env_lin(n, [(0, 0), (0.15, 0.4), (0.45, 1), (0.6, 0.2), (dur, 0)]); return room(x * 0.6, 0.6, 0.15)
@snd
def ink_drop(dur=1.2, seed=19, **_):
    """wet blob: falling pitched bloop + low smear"""
    n = secs(dur); t = t_axis(n); x = chirp(900, 160, secs(0.12)); x = np.concatenate([x * np.hanning(len(x)) * 0.6, np.zeros(n - len(x), np.float32)])
    x += lp(noise(n, seed, 'brown'), 300) * np.exp(-t / 0.25) * 0.5
    return room(x, 1.2, 0.3)
@snd
def chalk(dur=1.2, seed=20, strokes=4, **_):
    """chalk writing on a board: gritty strokes with occasional squeak"""
    n = secs(dur); r = R(seed); x = np.zeros(n, np.float32)
    for k in range(strokes):
        a = int(r.uniform(0, n * 0.8)); L = int(r.uniform(0.1, 0.3) * SR); L = min(L, n - a)
        grit = bp(noise(L, seed + k), 1500, 6000) * (0.5 + 0.5 * (noise(L, seed + k + 9) > 0.6))
        e = np.hanning(L).astype(np.float32) ** 0.5; x[a:a + L] += grit * e * 0.5
        if r.random() < 0.35: f = r.uniform(1800, 2600); x[a:a + L] += sine(f, L) * e * 0.12 * (1 + 0.3 * np.sin(2 * np.pi * 37 * t_axis(L)))
    return room(x, 1.0, 0.2)
@snd
def chalk_line(dur=0.35, seed=21, **_):
    n = secs(dur); grit = bp(noise(n, seed), 1200, 5000) * env_lin(n, [(0, 0), (0.03, 1), (dur - 0.05, 0.8), (dur, 0)]); tap = np.zeros(n, np.float32); tap[:secs(0.02)] = hp(noise(secs(0.02), seed + 1), 2000) * 1.2
    return room(grit * 0.6 + tap, 1.0, 0.25)
@snd
def scratch_desk(dur=1.0, seed=22, **_):
    n = secs(dur); r = R(seed); x = noise(n, seed); y = reso(x, 2300, 15) * 0.5 + reso(x, 3700, 20) * 0.3
    y *= env_lin(n, [(0, 0), (0.05, 1), (dur * 0.5, 0.4), (dur * 0.6, 1), (dur, 0)]); return room(y * 0.5, 0.8, 0.2)

# ---------------- doors / wood ----------------
@snd
def creak(dur=1.5, seed=23, pitch=1.0, **_):
    """wooden creak: stick-slip friction pulses through wood resonances"""
    n = secs(dur); t = t_axis(n); r = R(seed)
    rate = (40 + 60 * np.abs(np.sin(np.pi * t / dur * 1.3)) + 15 * np.sin(2 * np.pi * 3 * t)) * pitch
    ph = np.cumsum(rate) / SR; pulses = (np.diff(np.floor(ph), prepend=0) > 0).astype(np.float32) * (0.6 + 0.4 * r.random(n))
    y = sum(reso(pulses, f * pitch, 12) * a for f, a in [(310, 1), (720, 0.6), (1480, 0.35), (2600, 0.2)])
    y *= env_lin(n, [(0, 0), (0.1, 1), (dur - 0.2, 0.8), (dur, 0)]); return room(y * 0.4, 1.4, 0.3)
@snd
def door_slam(dur=2.5, seed=24, **_):
    n = secs(dur); t = t_axis(n); x = lp(noise(n, seed, 'brown'), 400) * np.exp(-t / 0.12) * 1.5 + sine(70, n) * np.exp(-t / 0.2) + bp(noise(n, seed + 1), 800, 3000) * np.exp(-t / 0.03)
    x += reso(noise(n, seed + 2), 180, 8) * np.exp(-t / 0.3) * 0.4
    return room(sat(x, 2) * 0.8, 2.8, 0.4)
@snd
def desk_creak(dur=0.8, seed=25, **_): return creak(dur, seed, pitch=1.6)
@snd
def chairs13(dur=1.4, seed=26, **_):
    """thirteen chairs creaking at once"""
    x = None
    for k in range(13):
        c = creak(dur, seed + k * 7, pitch=0.8 + 0.06 * k); x = c if x is None else x + c * 0.8
    return x * 0.35

# ---------------- footsteps / body ----------------
@snd
def step_sneaker(dur=0.35, seed=27, **_):
    n = secs(dur); t = t_axis(n); x = lp(noise(n, seed, 'pink'), 1800) * np.exp(-t / 0.03) + bp(noise(n, seed + 1), 1500, 4000) * np.exp(-t / 0.01) * 0.3
    r = R(seed)
    if r.random() < 0.5: x += sine(r.uniform(2200, 3200), n) * np.exp(-t / 0.04) * 0.08   # rubber squeak
    return room(x * 0.7, 1.6, 0.35)
@snd
def step_barefoot(dur=0.3, seed=28, **_):
    n = secs(dur); t = t_axis(n); x = lp(noise(n, seed, 'pink'), 900) * np.exp(-t / 0.035) * 0.8 + bp(noise(n, seed + 3), 300, 1200) * np.exp(-t / 0.06) * 0.3
    return room(x * 0.55, 1.8, 0.45)
@snd
def breath(dur=2.4, seed=29, fast=False, **_):
    """ragged breathing: in/out cycles of filtered noise"""
    n = secs(dur); r = R(seed); x = noise(n, seed); y = np.zeros(n, np.float32); per = 0.7 if fast else 1.2; i = 0
    while i < n:
        L = int(per * SR * r.uniform(0.85, 1.15)); L = min(L, n - i); e = np.sin(np.linspace(0, np.pi, L)) ** 2
        f = 1100 if (i // max(1, L)) % 2 == 0 else 750; y[i:i + L] += (bp(x[i:i + L], f * 0.6, f * 2.5) * e * r.uniform(0.6, 1)); i += L
    return room(y * 0.5, 0.6, 0.15)
@snd
def gasp(dur=0.8, seed=30, **_):
    n = secs(dur); x = bp(noise(n, seed), 900, 3500) * env_lin(n, [(0, 0), (0.05, 1), (0.3, 0.7), (0.6, 0)]); return room(x * 0.8, 0.8, 0.2)
@snd
def cloth(dur=0.6, seed=31, **_):
    n = secs(dur); r = R(seed); x = bp(noise(n, seed), 500, 3000); g = np.zeros(n, np.float32)
    for _ in range(12): i = int(r.uniform(0, n - 3000)); g[i:i + 3000] += np.hanning(3000) * r.uniform(0.3, 1)
    return as_stereo(x * g * 0.4)

# ---------------- light / electricity / devices ----------------
@snd
def flash_click(dur=0.3, seed=32, **_):
    n = secs(dur); t = t_axis(n); x = hp(noise(n, seed), 2500) * np.exp(-t / 0.004) + bp(noise(n, seed + 1), 800, 2500) * np.exp(-t / 0.015) * 0.5; return as_stereo(x * 0.8)
@snd
def buzz(dur=2.0, seed=33, **_):
    """fluorescent/flashlight buzz with crackle"""
    n = secs(dur); t = t_axis(n); r = R(seed); x = signal.sawtooth(2 * np.pi * 100 * t).astype(np.float32) * 0.15; x = bp(x, 100, 3000)
    cr = (r.random(n) < 0.0015).astype(np.float32); x += hp(lp(cr, 6000), 800) * 0.8
    return as_stereo(x * env_lin(n, [(0, 0), (0.05, 1), (dur - 0.1, 1), (dur, 0)]) * 0.5)
@snd
def sputter(dur=1.2, seed=34, **_):
    """flashlight dying: buzz chopped on/off"""
    n = secs(dur); r = R(seed); b = buzz(dur, seed)[:, 0]; gate = np.ones(n, np.float32); i = 0
    while i < n: L = int(r.uniform(0.02, 0.15) * SR); gate[i:i + L] = r.random() < 0.55; i += L
    return as_stereo(b * lp(gate, 200) * 1.5)
@snd
def radio(dur=3.0, seed=35, **_):
    n = secs(dur); t = t_axis(n); x = bp(noise(n, seed), 500, 4000) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.8 * t)) * 0.4
    x += np.sin(2 * np.pi * np.cumsum(900 + 400 * np.sin(2 * np.pi * 0.3 * t)) / SR).astype(np.float32) * 0.05
    return as_stereo(x * env_lin(n, [(0, 1), (dur - 0.05, 1), (dur, 0)]))
@snd
def phone_rec(dur=0.3, seed=36, **_):
    n = secs(dur); t = t_axis(n); x = sine(1760, n) * env_lin(n, [(0, 0), (0.01, 1), (0.08, 1), (0.1, 0), (dur, 0)]) * 0.15; return as_stereo(x)
@snd
def tick(dur=0.15, seed=37, **_):
    n = secs(dur); t = t_axis(n); x = hp(noise(n, seed), 3000) * np.exp(-t / 0.003) + reso(noise(n, seed + 1), 3200, 30) * np.exp(-t / 0.01) * 0.3; return room(x * 0.6, 1.0, 0.2)
@snd
def clockwork(dur=4.0, seed=38, rate=1.0, **_):
    n = secs(dur); x = np.zeros((n, 2), np.float32)
    for k in range(int(dur * rate)): i = secs(k / rate); s = tick(0.15, seed + k); x[i:i + len(s)] += s[:n - i]
    return x

# ---------------- weather / world ----------------
@snd
def wind(dur=10.0, seed=39, gust=0.6, **_):
    n = secs(dur); t = t_axis(n); r = R(seed)
    lfo = 0.5 + 0.5 * np.sin(2 * np.pi * 0.11 * t + 1) * np.sin(2 * np.pi * 0.047 * t + 2)
    x = sweep_filter(noise(n, seed, 'pink'), 250, 900, q=1.8) * (0.3 + gust * lfo)
    whistle_ = bp(noise(n, seed + 5), 900, 1300) * (lfo ** 3) * 0.3
    return stereo((x + whistle_) * env_lin(n, [(0, 0), (1.5, 1), (dur - 1.5, 1), (dur, 0)]) * 0.6, width=0.8, seed=seed)
@snd
def glass_rattle(dur=1.5, seed=40, **_):
    n = secs(dur); r = R(seed); x = np.zeros(n, np.float32)
    for k in range(int(dur * 30)): i = int(r.uniform(0, n - 2000)); x[i:i + 2000] += reso(noise(2000, seed + k), r.uniform(2500, 4500), 40) * np.hanning(2000) * r.uniform(0.1, 0.5)
    return room(x * 0.5, 1.2, 0.2)
@snd
def dog_bark(dur=0.6, seed=41, pitch=1.0, dist=0.6, **_):
    n = secs(dur); t = t_axis(n); r = R(seed); L = secs(0.22)
    f = (420 * pitch) * (1 + 0.5 * np.exp(-t_axis(L) / 0.03)); src = signal.sawtooth(2 * np.pi * np.cumsum(f) / SR).astype(np.float32) + noise(L, seed) * 0.6
    y = reso(src, 900 * pitch, 5) + reso(src, 1800 * pitch, 6) * 0.6 + reso(src, 3000, 8) * 0.3
    y *= np.exp(-t_axis(L) / 0.07) * env_lin(L, [(0, 0), (0.01, 1), (0.22, 1)])
    x = np.zeros(n, np.float32); x[:L] = y; x = lp(x, 4000 - dist * 2500)
    return room(sat(x, 2) * 0.5, 2.5 + dist * 2, 0.35 + dist * 0.3)
@snd
def dogs(dur=6.0, seed=42, stop=None, **_):
    """a village of dogs barking (stop=sec: all fall silent at once)"""
    n = secs(dur); r = R(seed); x = np.zeros((n, 2), np.float32); stop = stop or dur
    for d in range(4):
        pitch = r.uniform(0.75, 1.3); dist = r.uniform(0.3, 0.95); pan = r.uniform(-0.8, 0.8); t0 = r.uniform(0, 0.6)
        while t0 < stop - 0.1:
            b = dog_bark(0.6, int(r.integers(1e6)), pitch * r.uniform(0.95, 1.05), dist); i = secs(t0)
            m = min(len(b), n - i, secs(stop) - i)
            if m > 0: x[i:i + m, 0] += b[:m, 0] * (1 - pan) * 0.7; x[i:i + m, 1] += b[:m, 1] * (1 + pan) * 0.7
            t0 += r.uniform(0.35, 1.2) if r.random() < 0.7 else r.uniform(1.5, 2.5)
    return x
@snd
def dog_howl(dur=4.0, seed=43, **_):
    n = secs(dur); t = t_axis(n); f = 520 + 160 * np.sin(np.pi * t / dur) - 120 * (t / dur) ** 2 + 6 * np.sin(2 * np.pi * 5 * t)
    src = signal.sawtooth(2 * np.pi * np.cumsum(f) / SR, 0.3).astype(np.float32) * 0.6 + noise(n, seed) * 0.15
    y = reso(src, 800, 4) + reso(src, 1400, 6) * 0.5 + lp(src, 600) * 0.3
    y *= env_lin(n, [(0, 0), (0.4, 1), (dur - 0.8, 0.8), (dur, 0)])
    return room(lp(y, 2500) * 0.25, 4.0, 0.6)
@snd
def crow(dur=0.6, seed=44, **_):
    n = secs(dur); r = R(seed); x = np.zeros(n, np.float32); i = 0
    for k in range(int(r.integers(1, 3))):
        L = secs(r.uniform(0.18, 0.28)); tt = t_axis(L); f = 600 * (1 - 0.25 * tt / tt[-1])
        src = signal.sawtooth(2 * np.pi * np.cumsum(f) / SR).astype(np.float32) + noise(L, seed + k) * 1.2
        y = reso(src, 1300, 4) + reso(src, 2100, 5) * 0.7; y *= np.sin(np.linspace(0, np.pi, L)) ** 0.5
        if i + L <= n: x[i:i + L] += y
        i += L + secs(0.08)
    return room(sat(x, 3) * 0.25, 3.0, 0.4)
@snd
def snow_step(dur=0.4, seed=45, **_):
    n = secs(dur); r = R(seed); x = np.zeros(n, np.float32)
    for k in range(25): i = int(r.uniform(0, n * 0.5)); L = 300; x[i:i + L] += hp(noise(L, seed + k), 1500) * np.hanning(L) * r.uniform(0.2, 1)
    return room(lp(x, 6000) * 0.5, 0.8, 0.15)
@snd
def concrete_pour(dur=6.0, seed=46, **_):
    n = secs(dur); t = t_axis(n); x = lp(noise(n, seed, 'brown'), 600) * 0.8 + bp(noise(n, seed + 1), 300, 1500) * 0.3 * (0.6 + 0.4 * np.sin(2 * np.pi * 1.7 * t))
    return stereo(x * env_lin(n, [(0, 0), (0.5, 1), (dur - 0.05, 1), (dur, 0)]) * 0.6, width=0.5)
@snd
def shovel(dur=0.6, seed=47, wood=False, **_):
    n = secs(dur); t = t_axis(n); x = bp(noise(n, seed), 600, 4000) * np.exp(-t / 0.05) + lp(noise(n, seed + 1, 'brown'), 500) * np.exp(-t / 0.15) * 0.6
    if wood: x += reso(noise(n, seed + 2), 420, 20) * np.exp(-t / 0.08) * 0.6
    else: x += reso(noise(n, seed + 3), 2700, 40) * np.exp(-t / 0.12) * 0.15
    return room(x * 0.7, 1.4, 0.25)
@snd
def samovar(dur=6.0, seed=48, **_):
    n = secs(dur); r = R(seed); x = lp(noise(n, seed, 'brown'), 400) * 0.3
    for k in range(int(dur * 25)): i = int(r.uniform(0, n - 1500)); x[i:i + 1500] += chirp(r.uniform(300, 900), r.uniform(900, 1600), 1500) * np.hanning(1500) * r.uniform(0.02, 0.1)
    return room(x * 0.5, 0.8, 0.2)
@snd
def beads(dur=1.0, seed=49, n_clicks=3, **_):
    n = secs(dur); r = R(seed); x = np.zeros(n, np.float32)
    for k in range(n_clicks):
        i = int((k / max(1, n_clicks)) * n * 0.8 + r.uniform(0, 0.05) * SR); L = 1200
        if i + L < n: x[i:i + L] += (reso(noise(L, seed + k), r.uniform(2800, 3600), 25) + hp(noise(L, seed + k + 9), 4000) * 0.3) * np.exp(-t_axis(L) / 0.004)
    return room(x * 0.6, 0.6, 0.15)
@snd
def drip(dur=0.8, seed=50, **_):
    n = secs(dur); t = t_axis(n); x = chirp(1800, 900, n) * np.exp(-t / 0.03) * 0.5; return room(x, 2.0, 0.45)
@snd
def child_laugh(dur=1.5, seed=51, pitch=1.0, **_):
    """synthetic child giggle (placeholder until real recordings are available)"""
    n = secs(dur); r = R(seed); x = np.zeros(n, np.float32); i = 0
    while i < n - secs(0.15):
        L = secs(r.uniform(0.08, 0.13)); tt = t_axis(L); f0 = r.uniform(380, 480) * pitch * (1 + 0.15 * np.sin(np.pi * tt / tt[-1]))
        src = signal.sawtooth(2 * np.pi * np.cumsum(f0) / SR, 0.5).astype(np.float32) + noise(L, int(r.integers(1e6))) * 0.5
        y = reso(src, 1000 * pitch, 6) + reso(src, 2600 * pitch, 8) * 0.6 + reso(src, 3800, 10) * 0.3; y *= np.sin(np.linspace(0, np.pi, L))
        x[i:i + L] += y * r.uniform(0.5, 1); i += L + secs(r.uniform(0.03, 0.09))
    x *= env_lin(n, [(0, 1), (dur * 0.7, 0.8), (dur, 0)])
    return room(x * 0.2, 2.0, 0.4)
@snd
def tape_stop(dur=0.7, seed=52, **_):
    n = secs(dur); t = t_axis(n); x = chirp(220, 20, n) * np.exp(-t / 0.4) * 0.4 + lp(noise(n, seed, 'brown'), 200) * np.exp(-t / 0.3) * 0.3; return as_stereo(x)
@snd
def room_tone(dur=10.0, seed=53, **_):
    n = secs(dur); x = lp(noise(n, seed, 'pink'), 1200) * 0.08 + sine(50, n) * 0.01; return stereo(x * env_lin(n, [(0, 0), (1, 1), (dur - 1, 1), (dur, 0)]), width=0.5, seed=seed)

def make(name, **kw):
    fn = LIB[name]; x = fn(**kw); x = as_stereo(np.asarray(x, np.float32)); return np.nan_to_num(x)

if __name__ == '__main__':
    ap = argparse.ArgumentParser(); ap.add_argument('--demo'); ap.add_argument('--list', action='store_true'); a = ap.parse_args()
    if a.list: print(' '.join(sorted(LIB)))
    if a.demo:
        os.makedirs(a.demo, exist_ok=True)
        for k in LIB: x = make(k); write_wav(os.path.join(a.demo, k + '.wav'), normalize(x, -3)); print('ok', k, round(len(x) / SR, 2))
