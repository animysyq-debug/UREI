"""Cinema subtitles: align the exact script text (timeline/words.json) to Whisper word times
(timeline/whisper_full.json), cut into readable cues, write story/subtitles.srt + story/subtitles.ass.
Look: black letterbox bars (top 108, bottom 132 px), bone-coloured serif in the bottom bar,
voices "from the wall" (child / spirit) in dim red-ochre italics.   python3 story/subs.py"""
import json, os, re, difflib
H = os.path.dirname(os.path.abspath(__file__)); P = os.path.dirname(H)
script = json.load(open(os.path.join(P, 'timeline', 'words.json')))['words']
wh = json.load(open(os.path.join(P, 'timeline', 'whisper_full.json')))
snd = json.load(open(os.path.join(H, 'sound.json')))
TOP, BOT = 108, 132

def norm(s): return re.sub(r'[^0-9a-zа-яёәғқңөұүһі]', '', s.lower())
# ---- character-level alignment script ↔ whisper
A, ai = [], []
for i, w in enumerate(script):
    for ch in norm(w['word']): A.append(ch); ai.append(i)
B, bi = [], []
for j, w in enumerate(wh):
    for ch in norm(w[2]): B.append(ch); bi.append(j)
sm = difflib.SequenceMatcher(None, ''.join(A), ''.join(B), autojunk=False)
hits = {}
for blk in sm.get_matching_blocks():
    for k in range(blk.size): hits.setdefault(ai[blk.a + k], []).append(bi[blk.b + k])
times = [None] * len(script)
for i, js in hits.items():
    if len(js) >= max(2, len(norm(script[i]['word'])) * 0.4):
        times[i] = [wh[min(js)][0], wh[max(js)][1]]
# fill gaps: interpolate between anchors; fall back to the old script timing
n_anch = sum(t is not None for t in times)
i = 0
while i < len(times):
    if times[i] is not None: i += 1; continue
    j = i
    while j < len(times) and times[j] is None: j += 1
    t0 = times[i - 1][1] if i > 0 else script[i]['start']
    t1 = times[j][0] if j < len(times) else script[j - 1]['end']
    if t1 - t0 < 0.05 or t1 - t0 > 12:              # unreliable gap: use the old aligned times
        for k in range(i, j): times[k] = [script[k]['start'], script[k]['end']]
    else:
        L = [max(1, len(norm(script[k]['word']))) for k in range(i, j)]; tot = sum(L); c = t0
        for k, l in zip(range(i, j), L): d = (t1 - t0) * l / tot; times[k] = [c, c + d]; c += d
    i = j
print(f'anchored {n_anch}/{len(script)} words')

# ---- cues
cues, cur = [], []
def flush():
    if cur: cues.append(list(cur)); cur.clear()
for k, w in enumerate(script):
    if cur and times[k][0] - times[cur[-1]][1] > 0.75: flush()
    text = ' '.join(script[x]['word'] for x in cur + [k])
    if cur and len(text) > 58: flush()
    cur.append(k)
    wd = w['word']
    if re.search(r'[.!?…]$', wd) and not wd.endswith('..') or wd.endswith('?..'): flush()
    elif re.search(r'\.\.\.$', wd): flush()
    elif re.search(r'[,:—;]$', wd) and len(' '.join(script[x]['word'] for x in cur)) > 34: flush()
flush()

WALL = [(v['start'], v['end']) for v in snd['voiceFx']] + [(30.3, 37.5), (504.6, 507.6)]
def style(t0, t1): return 'W' if any(min(t1, b) - max(t0, a) > 0.5 * (t1 - t0) for a, b in WALL) else 'N'
out = []
for n, c in enumerate(cues):
    t0 = times[c[0]][0] - 0.08; t1 = times[c[-1]][1] + 0.45
    nxt = times[cues[n + 1][0]][0] - 0.12 if n + 1 < len(cues) else 524.0
    t1 = min(max(t1, t0 + 0.8), nxt)
    out.append((round(t0, 2), round(t1, 2), ' '.join(script[k]['word'] for k in c), style(t0, t1)))
for a, b in zip(out, out[1:]): assert a[1] <= b[0] + 1e-6, (a, b)

def ts(t, sep=','):
    h, m, s = int(t // 3600), int(t % 3600 // 60), t % 60
    return f'{h:02d}:{m:02d}:{int(s):02d}{sep}{int(round((s % 1) * 1000)):03d}' if sep == ',' else f'{h}:{m:02d}:{s:05.2f}'
with open(os.path.join(H, 'subtitles.srt'), 'w') as f:
    for n, (a, b, t, s) in enumerate(out, 1): f.write(f'{n}\n{ts(a)} --> {ts(b)}\n{t}\n\n')
ass = f"""[Script Info]
ScriptType: v4.00+
PlayResX: 1920
PlayResY: 1080
WrapStyle: 0
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: N,Liberation Serif,44,&H1AC6E0EB,&H000000FF,&H00000000,&H00000000,0,0,0,0,100,100,1.5,0,1,0,0,2,180,180,{BOT // 2 - 22 + 6},1
Style: W,Liberation Serif,44,&H103D52D6,&H000000FF,&H00000000,&H00000000,0,1,0,0,100,100,2.5,0,1,0,0,2,180,180,{BOT // 2 - 22 + 6},1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
for a, b, t, s in out:
    fx = r'{\fad(180,260)}' if s == 'N' else r'{\fad(420,520)\blur0.6}'
    ass += f'Dialogue: 0,{ts(a, ".")},{ts(b, ".")},{s},,0,0,0,,{fx}{t}\n'
open(os.path.join(H, 'subtitles.ass'), 'w').write(ass)
print('cues', len(out), 'wall', sum(o[3] == 'W' for o in out), 'longest', max(len(o[2]) for o in out))
