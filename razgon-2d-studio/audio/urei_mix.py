"""ҮРЕЙ mixer: voice + beds + SFX cues from projects/<p>/story/sound.json -> build/mix.wav (+ mux).
sound.json = { "voiceFx": [{"start","end","fx":"wall"}],
               "beds":    [{"start","end","name","gain","kw":{}}],
               "silence": [{"start","end","depth":-24}],          # [ТЫНЫШТЫҚ]: beds & sfx pulled down
               "cues":    [{"t","name","gain","kw":{},"pan":0}] }
python audio/urei_mix.py --project projects/keshikken [--from 0 --to 82] [--video build/preview.mp4 --out out/x.mp4]
"""
import os, sys, json, argparse, subprocess, hashlib
import numpy as np
from scipy import signal
sys.path.insert(0, os.path.dirname(__file__))
from dsp import SR, secs, lp, hp, bp, reverb, as_stereo, write_wav, db
from urei import make

def load_audio(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2).copy()

CACHE = os.path.join(os.path.dirname(__file__), '.cache'); os.makedirs(CACHE, exist_ok=True)
def cached(name, kw):
    key = hashlib.md5((name + json.dumps(kw, sort_keys=True)).encode()).hexdigest()[:16]; p = os.path.join(CACHE, f'{name}_{key}.npy')
    if os.path.exists(p): return np.load(p)
    x = make(name, **kw); np.save(p, x); return x

def place(dst, src, at, gain=1.0, pan=0.0):
    i = int(round(at * SR)); s = src
    if i < 0: s = s[-i:]; i = 0
    m = min(len(s), len(dst) - i)
    if m <= 0: return
    if pan: s = s.copy(); s[:, 0] *= min(1, 1 - pan); s[:, 1] *= min(1, 1 + pan)
    dst[i:i + m] += s[:m] * gain

def wall_voice(x):
    """child voice 'from inside the wall': band-limited, dense short reverb, no echo tail"""
    y = bp(x, 260, 3400, order=2) * 1.1
    wet = reverb(y, size=0.9, wet=0.5, seed=3, damp=2200)
    return (y * 0.65 + wet * 0.8).astype(np.float32)

def env_follow(x, att=0.01, rel=0.25):
    a = np.abs(x).max(axis=1); b, aa = signal.butter(1, 12 / (SR / 2)); e = signal.filtfilt(b, aa, a)
    return np.clip(e, 0, None).astype(np.float32)

def limiter(x, ceiling_db=-1.2, look=0.005):
    c = db(ceiling_db); up = signal.resample_poly(x, 4, 1, axis=0); pk = np.abs(up).max(axis=1).reshape(-1, 4).max(axis=1)[:len(x)]
    gain = np.minimum(1.0, c / np.maximum(pk, 1e-9)); w = int(look * SR)
    gain = -np.convolve(-gain, np.ones(1), 'same'); g2 = np.copy(gain)
    # look-ahead min filter + release smoothing
    from scipy.ndimage import minimum_filter1d
    g2 = minimum_filter1d(gain, size=2 * w + 1); b, a = signal.butter(1, 30 / (SR / 2)); g2 = np.minimum(g2, signal.filtfilt(b, a, g2))
    return (x * g2[:, None]).astype(np.float32)

def main():
    ap = argparse.ArgumentParser(); ap.add_argument('--project', required=True); ap.add_argument('--from', dest='t0', type=float, default=0); ap.add_argument('--to', dest='t1', type=float)
    ap.add_argument('--video'); ap.add_argument('--out'); ap.add_argument('--lufs', type=float, default=-14.0); a = ap.parse_args()
    P = a.project; cfg = json.load(open(os.path.join(P, 'config.json'))); S = json.load(open(os.path.join(P, 'story', 'sound.json')))
    voice = load_audio(os.path.join(P, cfg['voiceover']))
    dur = (a.t1 or (len(voice) / SR + 1.5)); n = secs(dur)
    V = np.zeros((n, 2), np.float32); m = min(n, len(voice)); V[:m] = voice[:m]
    for mu in S.get('mute', []):          # spoken stage directions baked into the TTS: fade out, silence, fade in
        i0, i1 = secs(mu['start']), min(n, secs(mu['end'])); f = secs(0.03)
        if i1 - i0 > 2 * f:
            V[i0:i0 + f] *= np.linspace(1, 0, f)[:, None]; V[i0 + f:i1 - f] = 0; V[i1 - f:i1] *= np.linspace(0, 1, f)[:, None]
    for fx in S.get('voiceFx', []):
        i0, i1 = secs(fx['start']), min(n, secs(fx['end']))
        if i1 > i0:
            seg = V[i0:i1].copy(); w = wall_voice(seg); tail = min(n - i0, len(w)); V[i0:i0 + tail] = w[:tail]
    B = np.zeros((n, 2), np.float32); X = np.zeros((n, 2), np.float32); cnt = 0
    for b in S.get('beds', []):
        if b['start'] >= dur: continue
        L = min(b['end'], dur) - b['start'];
        if L <= 0.2: continue
        kw = dict(b.get('kw', {})); kw['dur'] = round(L + 0.01, 2); x = cached(b['name'], kw); place(B, x, b['start'], db(b.get('gain', -20)))
    for c in S.get('cues', []):
        if c['t'] < a.t0 - 5 or c['t'] >= dur: continue
        x = cached(c['name'], c.get('kw', {})); place(X, x, c['t'], db(c.get('gain', -10)), c.get('pan', 0)); cnt += 1
    # silence windows: beds + sfx pulled down with soft edges
    sil = np.ones(n, np.float32)
    for s in S.get('silence', []):
        i0, i1 = secs(s['start']), min(n, secs(s['end'])); d = db(s.get('depth', -26)); r = secs(0.25)
        if i1 <= i0: continue
        sil[i0:i1] = np.minimum(sil[i0:i1], d)
        sil[max(0, i0 - r):i0] = np.minimum(sil[max(0, i0 - r):i0], np.linspace(1, d, len(sil[max(0, i0 - r):i0])))
    B *= sil[:, None]   # beds drop in silences; cues placed inside a silence are deliberate (heartbeat, breath)
    # ducking under the voice (beds −9 dB, sfx −4 dB)
    e = env_follow(V); e = e / (e.max() + 1e-9); k = np.clip(e * 6, 0, 1)
    B *= (1 - k * (1 - db(-9)))[:, None]; X *= (1 - k * (1 - db(-4)))[:, None]
    mix = V * db(0) + B + X
    mix = mix[secs(a.t0):]
    # loudness
    try:
        import pyloudnorm as pyln; meter = pyln.Meter(SR); L = meter.integrated_loudness(mix); mix = mix * db(a.lufs - L)
    except Exception as ex: print('loudness meter missing:', ex)
    mix = limiter(mix, -1.2)
    try:
        L2 = meter.integrated_loudness(mix); tp = 20 * np.log10(np.abs(signal.resample_poly(mix, 4, 1, axis=0)).max() + 1e-12)
        print(f'integrated {L2:.1f} LUFS, true peak {tp:.2f} dBTP, cues placed {cnt}')
    except Exception: pass
    out_wav = os.path.join(P, 'build', 'mix.wav'); write_wav(out_wav, mix)
    if a.video:
        out = a.out or os.path.join(P, 'out', 'preview.mp4'); os.makedirs(os.path.dirname(out), exist_ok=True)
        subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', a.video, '-i', out_wav, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-shortest', '-movflags', '+faststart', out], check=True); print('wrote', out)

if __name__ == '__main__': main()
