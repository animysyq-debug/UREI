"""sound.json -> SFX_LIST.md (timecodes, names, gains)."""
import json, os
from collections import Counter
H = os.path.dirname(os.path.abspath(__file__)); S = json.load(open(os.path.join(H, 'sound.json')))
sh = json.load(open(os.path.join(H, 'shots.json'))); sh = sh['shots'] if isinstance(sh, dict) else sh
KZ = {'hit':'соққы (impact)','sub_boom':'төмен бум','thud':'тұйық соққы','tick':'тық','swish':'сусыл','whoosh':'вуш','cloth':'мата сыбдыры','paper':'қағаз',
 'page_turn':'бет аудару','chalk':'бор жазу','chalk_line':'бор сызық (белгі)','creak':'есік/еден сықыры','desk_creak':'парта сықыры','door_slam':'есік тарс жабылуы',
 'chairs13':'13 орындық бір мезетте','step_sneaker':'кроссовка қадамы','step_barefoot':'жалаң аяқ қадам','snow_step':'қардағы қадам','breath':'тыныс','gasp':'тынысы тарылу',
 'heartbeat':'жүрек соғысы','flash_click':'жарқыл/фото шырт','phone_rec':'телефон жазу','glitch':'глитч','buzz':'шам гуілі','sputter':'жалын/шам сөнуі',
 'radio':'алыс радио','clockwork':'сағат механизмі','wind':'жел','drone':'дрон','room_tone':'бөлме тонусы','samovar':'самаурын','beads':'тасбих моншақтары',
 'drip':'тамшы','glass_rattle':'шыны дірілі','crow':'қарға','dogs':'ауыл иттері (274.6-да бірден тынады)','dog_howl':'ит ұлуы','shovel':'күрек','concrete_pour':'бетон құю',
 'metal_scrape':'металл қырылы / сылақ','scratch_desk':'қалам/парта тырнау','ink_drop':'сия тамшысы','reverse_swell':'кері ісіну','reverse_whisper':'кері сыбыр',
 'riser':'көтерілу (riser)','ring_high':'жоғары шыңыл','tape_stop':'таспа тоқтауы','child_laugh':'балалар күлкісі','bell':'қоңырау','gasp_':''}
def tc(t): return f'{int(t//60):02d}:{t%60:05.2f}'
def shot_at(t):
    cur = sh[0]
    for s in sh:
        if s['start'] <= t + 0.35: cur = s
    return cur
L = ['# «КЕШІККЕН ОҚУШЫ» — SFX тізімі', '', 'Музыка жоқ. Тек дрон, жел, бөлме тонусы және фоли. Барлығы кодпен синтезделген (`audio/urei.py`).', '',
     f'**Барлық SFX белгілері: {len(S["cues"])}**, фон қабаттары: {len(S["beds"])}, тыныштық терезелері: {len(S["silence"])}.', '']
c = Counter(x['name'] for x in S['cues']); L += ['## Түрлері бойынша', '', '| SFX | атауы | саны |', '|---|---|---|']
L += [f'| `{k}` | {KZ.get(k, k)} | {v} |' for k, v in c.most_common()]
L += ['', '## Фон қабаттары (beds)', '', '| бастап | дейін | қабат | dB |', '|---|---|---|---|']
L += [f'| {tc(b["start"])} | {tc(b["end"])} | {KZ.get(b["name"], b["name"])} | {b.get("gain")} |' for b in S['beds']]
L += ['', '## Тыныштық [ТЫНЫШТЫҚ] терезелері', '', '| бастап | дейін | терең., dB |', '|---|---|---|']
L += [f'| {tc(s["start"])} | {tc(s["end"])} | {s["depth"]} |' for s in S['silence']]
L += ['', '## Дауыс өңдеу', '', '- `wall` (бала дауысы «қабырға ішінен»): ' + ', '.join(f'{tc(v["start"])}–{tc(v["end"])}' for v in S['voiceFx']),
      '- TTS оқып қойған режиссерлік ескертпелер өшірілді: ' + ', '.join(f'{tc(m["start"])}–{tc(m["end"])}' for m in S['mute']), '',
      '## Толық белгілер тізімі', '', '| # | уақыт | кадр | SFX | атауы | dB |', '|---|---|---|---|---|---|']
for i, x in enumerate(S['cues'], 1):
    L.append(f'| {i} | {tc(x["t"])} | {shot_at(x["t"])["id"]} | `{x["name"]}` | {KZ.get(x["name"], x["name"])} | {x["gain"]} |')
open(os.path.join(H, 'SFX_LIST.md'), 'w').write('\n'.join(L) + '\n'); print(len(S['cues']))
