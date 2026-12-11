"""3 YouTube Shorts (1080x1920) from the hook moments + an end card "full video on the channel".
Layout: blurred, darkened copy of the shot fills the frame; the 16:9 shot sits in the middle;
title on top (last line red), subtitles under the picture (wall voices in red italics), 3 s end card.
Source: build/video_silent_v2.mp4 (no bars/subs) + build/mix.wav.   python3 story/shorts.py [1 2 3]"""
import os, re, sys, subprocess
H = os.path.dirname(os.path.abspath(__file__)); P = os.path.dirname(H)
VID = os.path.join(P, 'build', 'video_silent_v2.mp4'); MIX = os.path.join(P, 'build', 'mix.wav')
BOOM = os.path.join(P, 'build', 'endcard_boom.wav'); OUT = os.path.join(P, 'out', 'shorts'); os.makedirs(OUT, exist_ok=True)
END = 3.0                      # end card seconds
FG_H = 608; FG_Y = (1920 - FG_H) // 2 - 80          # 16:9 picture: y 576..1184

SHORTS = [
    dict(n=1, t0=0.0,   t1=56.6,  title=['ОНЫ ЕСТІСЕҢ', 'ЖАУАП БЕРМЕ!']),
    dict(n=2, t0=313.0, t1=361.0, title=['ОЛ СЕНІ', 'ҮШ РЕТ ШАҚЫРАДЫ']),
    dict(n=3, t0=371.9, t1=407.5, title=['ӨЛІЛЕР', 'СЫНЫБЫ']),
]

def parse_ass(path):
    out = []
    for line in open(path):
        m = re.match(r'Dialogue: 0,(\d+):(\d+):([\d.]+),(\d+):(\d+):([\d.]+),(\w),,0,0,0,,(?:\{[^}]*\})?(.*)', line)
        if m:
            a = int(m[1]) * 3600 + int(m[2]) * 60 + float(m[3]); b = int(m[4]) * 3600 + int(m[5]) * 60 + float(m[6])
            out.append((a, b, m[7], m[8].strip()))
    return out

def ts(t): return f'{int(t // 3600)}:{int(t % 3600 // 60):02d}:{t % 60:05.2f}'

def make_ass(s, cues, path):
    D = s['t1'] - s['t0']; tot = D + END
    head = f"""[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
WrapStyle: 2
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: T1,Inter ExtraBold,92,&H00FFFFFF,&H000000FF,&H00000000,&H64000000,1,0,0,0,100,100,1,0,1,5,3,8,60,60,0,1
Style: T2,Inter ExtraBold,88,&H002A3DFF,&H000000FF,&H00000000,&H64000000,1,0,0,0,100,100,1,0,1,5,3,8,60,60,0,1
Style: N,Liberation Serif,58,&H00C6E0EB,&H000000FF,&H00000000,&H96000000,0,0,0,0,100,100,1,0,1,3,2,8,90,90,0,1
Style: W,Liberation Serif,60,&H004A5AE6,&H000000FF,&H00000000,&H96000000,0,1,0,0,100,100,2,0,1,3,2,8,90,90,0,1
Style: E1,Inter ExtraBold,96,&H00FFFFFF,&H000000FF,&H00000000,&H00000000,1,0,0,0,100,100,2,0,1,0,0,5,60,60,0,1
Style: E2,Inter ExtraBold,92,&H002A3DFF,&H000000FF,&H00000000,&H00000000,1,0,0,0,100,100,2,0,1,0,0,5,60,60,0,1
Style: E3,Liberation Serif,60,&H00C6E0EB,&H000000FF,&H00000000,&H00000000,0,1,0,0,100,100,1,0,1,0,0,5,60,60,0,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
    ev = []
    # title: two lines above the picture, punch in at the start
    ev.append(f'Dialogue: 1,{ts(0)},{ts(D)},T1,,0,0,0,,{{\\pos(540,250)\\fad(0,200)\\t(0,180,\\fscx100\\fscy100)\\fscx120\\fscy120}}{s["title"][0]}')
    ev.append(f'Dialogue: 1,{ts(0.15)},{ts(D)},T2,,0,0,0,,{{\\pos(540,365)\\fad(0,200)\\t(0,200,\\fscx100\\fscy100)\\fscx130\\fscy130}}{s["title"][1]}')
    # subtitles under the picture
    for a, b, st, text in cues:
        if b <= s['t0'] or a >= s['t1']: continue
        a2, b2 = max(a, s['t0']) - s['t0'], min(b, s['t1']) - s['t0']
        if b2 - a2 < 0.25: continue
        ev.append(f'Dialogue: 0,{ts(a2)},{ts(b2)},{st},,0,0,0,,{{\\pos(540,{FG_Y + FG_H + 70})\\fad(120,160)}}{text}')
    # end card: full video on the channel
    e0 = D + 0.1
    ev.append(f'Dialogue: 2,{ts(e0)},{ts(tot)},E1,,0,0,0,,{{\\pos(540,780)\\fad(250,0)}}ТОЛЫҚ НҰСҚАСЫ')
    ev.append(f'Dialogue: 2,{ts(e0 + 0.25)},{ts(tot)},E2,,0,0,0,,{{\\pos(540,930)\\fad(250,0)}}ҮРЕЙ АРНАСЫНДА')
    ev.append(f'Dialogue: 2,{ts(e0 + 0.6)},{ts(tot)},E3,,0,0,0,,{{\\pos(540,1090)\\fad(300,0)}}«КЕШІККЕН ОҚУШЫ» · 8:44')
    ev.append(f'Dialogue: 2,{ts(e0 + 0.9)},{ts(tot)},E3,,0,0,0,,{{\\pos(540,1230)\\fad(300,0)\\c&H00C6E0EB&}}▶ YouTube · ҮРЕЙ')
    open(path, 'w').write(head + '\n'.join(ev) + '\n')

def render(s, cues):
    D = s['t1'] - s['t0']; ass = os.path.join(P, 'build', f'short{s["n"]}.ass'); make_ass(s, cues, ass)
    out = os.path.join(OUT, f'KESHIKKEN_SHORT_{s["n"]}.mp4')
    vf = (f'[0:v]split[a][b];'
          f'[a]scale=-2:1920,crop=1080:1920,boxblur=28:2,eq=brightness=-0.22:saturation=0.75[bg];'
          f'[b]scale=1080:{FG_H}[fg];'
          f'[bg][fg]overlay=0:{FG_Y},fade=t=out:st={D - 0.35:.2f}:d=0.35,'
          f'tpad=stop_duration={END}:stop_mode=add:color=black,'
          f'drawbox=x=0:y={FG_Y - 2}:w=iw:h=2:color=0xC4472C@0.0:t=fill,'
          f'ass={ass}[v];'
          f'[1:a]afade=t=in:d=0.05,afade=t=out:st={D - 0.6:.2f}:d=0.6,apad=pad_dur={END}[m];'
          f'[2:a]adelay={int(D * 1000)}|{int(D * 1000)},volume=0.9[bm];'
          f'[m][bm]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.89[aout]')
    cmd = ['ffmpeg', '-y', '-v', 'error', '-ss', str(s['t0']), '-t', str(D), '-i', VID,
           '-ss', str(s['t0']), '-t', str(D), '-i', MIX, '-i', BOOM,
           '-filter_complex', vf, '-map', '[v]', '-map', '[aout]',
           '-c:v', 'libx264', '-preset', 'slow', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', '30',
           '-c:a', 'aac', '-b:a', '256k', '-ar', '48000', '-movflags', '+faststart', out]
    subprocess.run(cmd, check=True); print('wrote', out, f'{D + END:.1f}s')

if __name__ == '__main__':
    cues = parse_ass(os.path.join(H, 'subtitles.ass'))
    pick = [int(a) for a in sys.argv[1:]] or [1, 2, 3]
    for s in SHORTS:
        if s['n'] in pick: render(s, cues)
