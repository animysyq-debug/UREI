"""Sound design for scenes 9–40 (79.74–524.1 s). Rewrites everything after the hook in sound.json.
python3 story/sound_rest.py   (run from projects/keshikken)
Rules: no music; drones/wind/room tone only; an SFX on every transition; my drones avoid the
drone windows already baked into the voiceover; total silence after the third call."""
import json, os
HOOK_END = 79.74
HERE = os.path.dirname(os.path.abspath(__file__))
S = json.load(open(os.path.join(HERE, 'sound.json')))
shots = json.load(open(os.path.join(HERE, 'shots.json')))
shots = shots['shots'] if isinstance(shots, dict) else shots

cues = [c for c in S['cues'] if c['t'] < HOOK_END]
def C(t, name, gain=-22, pan=0, **kw):
    c = {'t': round(t, 3), 'name': name, 'gain': gain, 'pan': pan}
    if kw: c['kw'] = kw
    cues.append(c)

# ---- 1. an SFX on every transition ------------------------------------------------
DEAD = [(361.1, 371.85)]                       # after the third tally: nothing, not even cut foley
def dead(t): return any(a <= t < b for a, b in DEAD)
small = ['swish', 'cloth', 'tick', 'paper', 'swish', 'chalk_line']
k = 0
for s in shots:
    t = s['start']
    if t < HOOK_END - 0.01 or dead(t): continue
    tr = (s.get('in') or {}).get('type', 'cut'); seed = 900 + k; k += 1
    if tr == 'flash':   C(t - 0.02, 'flash_click', -20, seed=seed); C(t - 0.25, 'whoosh', -28, seed=seed)
    elif tr == 'smash': C(t, 'hit', -20, seed=seed); C(t, 'sub_boom', -22, seed=seed)
    elif tr == 'dip':   C(t - 0.5, 'reverse_swell', -27, seed=seed, dur=0.8)
    elif tr == 'dipWhite': C(t - 0.9, 'riser', -28, seed=seed, dur=1.2); C(t, 'ring_high', -32, seed=seed, dur=2.0)
    elif tr == 'fade':  C(t - 0.3, 'reverse_swell', -31, seed=seed, dur=0.6)
    elif tr == 'whip':  C(t - 0.15, 'whoosh', -22, seed=seed)
    elif tr == 'iris':  C(t - 0.3, 'reverse_swell', -27, seed=seed, dur=0.7); C(t, 'tick', -26, seed=seed)
    elif tr == 'match': C(t - 0.1, 'swish', -24, seed=seed)
    else:               C(t - 0.04, small[k % len(small)], -31, pan=((k % 5) - 2) * 0.15, seed=seed)

# ---- 2. scene foley -------------------------------------------------------------------
# S9 1976 survey at the old cemetery (sepia)
C(80.3, 'crow', -26, pan=-0.5); C(83.0, 'snow_step', -28); C(83.5, 'snow_step', -29, seed=2)
for i, t in enumerate([86.7, 87.3, 87.9, 88.5]): C(t, 'thud', -24 - i, seed=60 + i)        # stakes hammered
C(89.3, 'radio', -32, dur=2.5)                                                              # car radio, far
C(91.6, 'paper', -24); C(92.0, 'scratch_desk', -26, dur=1.2)                                # red pencil circle
C(96.4, 'wind', -30, dur=3.0, gust=0.9, seed=71); C(99.6, 'crow', -30, pan=0.6, seed=72)
# S10 shovel onto the board, concrete
C(102.9, 'shovel', -21, wood=True); C(103.6, 'shovel', -22, seed=3, wood=True)
C(104.4, 'thud', -18, seed=74)
C(106.6, 'concrete_pour', -24, dur=3.4); C(110.2, 'shovel', -24, seed=5); C(111.0, 'shovel', -25, seed=6)
C(112.6, 'metal_scrape', -30, dur=0.8)
# S11 the book on the stool under snow
C(115.0, 'snow_step', -30, seed=8); C(117.3, 'paper', -30, seed=9); C(121.0, 'page_turn', -27)
C(125.0, 'wind', -31, dur=2.6, gust=0.8, seed=12); C(128.0, 'page_turn', -29, seed=13); C(131.2, 'cloth', -28)
# S12 the door is plastered over
C(134.0, 'phone_rec', -30); C(138.0, 'metal_scrape', -27, dur=1.6, seed=14); C(140.2, 'metal_scrape', -28, dur=1.4, seed=15)
C(143.0, 'drip', -28); C(146.0, 'thud', -26, seed=16); C(148.8, 'metal_scrape', -29, dur=1.8, seed=17)
# S13 years pass: radio, clock
C(152.0, 'radio', -30, dur=3.0, seed=18); C(156.8, 'clockwork', -30, dur=3.5); C(159.2, 'creak', -28, seed=19)
C(161.5, 'desk_creak', -28); C(164.5, 'buzz', -32, dur=1.8)
# S14
C(168.0, 'wind', -30, dur=3.0, seed=20); C(172.0, 'tick', -26); C(174.0, 'breath', -30); C(175.1, 'thud', -20, seed=21)
C(177.0, 'glass_rattle', -30)
# S15 schoolyard 2004, cold sunset, the view counter, the crow lifts off
C(179.2, 'step_sneaker', -28); C(179.6, 'step_sneaker', -29, seed=22)
for i in range(6): C(183.5 + i * 0.35, 'tick', -27 - (i % 2), seed=30 + i)
C(186.4, 'crow', -22, pan=0.4, seed=23); C(186.7, 'cloth', -28, seed=24)
# S16 Saken: the wall full of words
C(188.5, 'chalk', -26, strokes=5); C(192.0, 'breath', -29, seed=25); C(194.0, 'chalk', -25, seed=26, strokes=6)
C(196.5, 'gasp', -26); C(198.3, 'cloth', -28, seed=27)
for i in range(5): C(200.0 + i * 0.9, 'chalk_line', -26 - i % 2, seed=40 + i)
C(203.2, 'breath', -27, fast=True, seed=28); C(205.0, 'chalk', -24, seed=29, strokes=8)
# S17 the old hand with the chalk; the chalk lies broken
C(208.0, 'chalk', -25, seed=31, strokes=3); C(210.0, 'breath', -30, seed=32); C(212.0, 'chalk_line', -24, seed=33)
C(213.55, 'tick', -20, seed=34); C(213.6, 'thud', -30, seed=35)
# S18 grandma's house (warm): samovar, tea, beads
C(217.0, 'creak', -29, seed=36, pitch=0.8); C(219.0, 'cloth', -30, seed=37)
C(222.6, 'tick', -24, seed=38); C(223.0, 'tick', -27, seed=39)                              # cup on saucer
C(226.5, 'samovar', -27, dur=3.0, seed=49); C(229.5, 'glass_rattle', -32, seed=50)
C(233.8, 'beads', -24, n_clicks=4); C(235.5, 'beads', -26, seed=51, n_clicks=3); C(238.8, 'wind', -31, dur=2.5, seed=52)
# S19 photo frame face down, beads, the lamp flame gutters
C(243.8, 'thud', -28, seed=53); C(245.6, 'beads', -25, seed=54); C(247.2, 'cloth', -30, seed=55)
C(249.5, 'creak', -30, seed=56); C(252.7, 'beads', -24, seed=57, n_clicks=5); C(255.3, 'sputter', -22); C(256.2, 'sputter', -26, seed=58)
# S20 boiler room window, sneaker slides in, snow falls in
C(257.0, 'wind', -26, dur=3.0, gust=1.0, seed=59); C(258.2, 'metal_scrape', -27, dur=0.9, seed=60)
C(260.3, 'cloth', -25, seed=61); C(260.8, 'step_sneaker', -24, seed=62); C(261.4, 'snow_step', -28, seed=63)
C(262.6, 'breath', -30, seed=64)                                                            # inside the silence
# S21 selfie, the village dogs, all fall silent at once at 274.6, heads turn
C(265.0, 'phone_rec', -24, seed=65); C(267.8, 'cloth', -28, seed=66)
C(266.0, 'dogs', -26, dur=8.7, stop=8.6, seed=42)                                           # 266.0 → stops 274.6
C(274.6, 'reverse_whisper', -30, seed=67); C(275.0, 'cloth', -24, seed=68); C(277.2, 'step_sneaker', -27, seed=69)
# S22 door 12 creaks open, flashlight
C(279.0, 'creak', -22, seed=70, pitch=0.9); C(281.0, 'flash_click', -24, seed=71); C(283.0, 'flash_click', -24, seed=72)
C(285.6, 'step_sneaker', -27, seed=73); C(286.2, 'step_sneaker', -28, seed=74); C(287.2, 'desk_creak', -26, seed=75)
C(292.0, 'drip', -28, seed=76); C(294.8, 'breath', -29, seed=77)
# S23 the dusty register: the cover lifts
C(296.6, 'paper', -24, seed=78); C(298.3, 'page_turn', -22, seed=79); C(300.4, 'page_turn', -24, seed=80)
C(302.0, 'scratch_desk', -28, seed=81); C(304.4, 'page_turn', -24, seed=82); C(307.0, 'tick', -26, seed=83)
C(310.0, 'paper', -26, seed=84); C(311.8, 'reverse_whisper', -28, seed=85)
# S24 (bell baked in the VO 313–316) — only a low hit under it
C(314.4, 'glass_rattle', -28, seed=86)
# S25 phone in hand: the real old door on screen
C(319.0, 'buzz', -30, dur=2.0, seed=87); C(321.0, 'glitch', -26, seed=88); C(323.8, 'cloth', -28, seed=89); C(325.3, 'glitch', -27, seed=90)

# ---- 3. the three calls: chalk tally + hit, each one heavier -----------------------
for i, (t, g) in enumerate([(327.0, -22), (333.8, -20), (359.8, -17)]):
    C(t + 0.05, 'chalk_line', g - 2, seed=110 + i); C(t + 0.3, 'chalk_line', g, seed=120 + i)
    C(t, 'reverse_whisper', g - 6, seed=130 + i); C(t + 0.9, 'sub_boom', g - 2, seed=140 + i)
C(328.5, 'breath', -26, fast=True, seed=91)
C(330.5, 'heartbeat', -26, seed=92); C(331.4, 'heartbeat', -27, seed=93)                    # in the silence
C(336.5, 'cloth', -26, seed=94); C(337.0, 'beads', -30, seed=95)                            # тұмар squeezed
C(338.4, 'breath', -26, fast=True, seed=96); C(340.6, 'drip', -28, seed=97)
C(342.4, 'step_sneaker', -27, seed=98); C(344.5, 'creak', -24, seed=99, pitch=1.2)
# S28 heartbeat only in 351.6–354.8
C(346.5, 'breath', -27, seed=100); C(348.0, 'gasp', -25, seed=101); C(349.0, 'tick', -26, seed=102)
for i in range(5): C(351.7 + i * 0.62, 'heartbeat', -22 - (i % 2), seed=150 + i)
# S29 Dana from inside the door; then nothing
C(356.0, 'creak', -24, seed=103, pitch=0.7); C(357.8, 'reverse_whisper', -27, seed=104)
C(368.8, 'heartbeat', -34, seed=105); C(370.0, 'heartbeat', -36, seed=106)                 # barely there, in the dead zone
# ---- 4. the class assembles ------------------------------------------------------------
C(372.2, 'door_slam', -20); C(373.2, 'breath', -26, fast=True, seed=107)
C(375.0, 'heartbeat', -28, seed=108); C(376.0, 'heartbeat', -29, seed=109)
C(378.0, 'desk_creak', -26, seed=160); C(380.5, 'cloth', -28, seed=161); C(382.2, 'desk_creak', -27, seed=162)
C(384.0, 'cloth', -29, seed=163); C(386.0, 'cloth', -28, seed=164); C(387.3, 'chalk_line', -27, seed=165)
# S32 roll call — chairs, pen, nods, the bench slides out
C(389.0, 'chairs13', -21)
C(391.1, 'page_turn', -25, seed=166); C(392.0, 'scratch_desk', -27, seed=167, dur=0.8)
for i in range(5): C(394.9 + i * 0.55, 'tick', -30, seed=170 + i)                           # nods
C(397.4, 'scratch_desk', -27, seed=175, dur=0.7); C(399.0, 'cloth', -28, seed=176)
C(401.2, 'desk_creak', -24, seed=177); C(403.4, 'creak', -22, seed=178, pitch=1.4)           # the bench slides
C(405.5, 'reverse_whisper', -26, seed=179)
C(407.2, 'heartbeat', -26, seed=180); C(408.2, 'heartbeat', -27, seed=181)
# S33 morning: Dana on the floor, frost, cleaners
C(410.5, 'crow', -28, pan=-0.6, seed=182); C(411.5, 'step_sneaker', -28, seed=183); C(412.8, 'gasp', -24, seed=184)
C(413.6, 'cloth', -27, seed=185); C(415.0, 'step_sneaker', -29, seed=186)
# S34 first lesson: chalk on the board, the small shadow
C(416.6, 'chalk', -25, seed=187, strokes=5); C(419.5, 'desk_creak', -27, seed=188); C(421.3, 'cloth', -29, seed=189)
C(423.0, 'chalk_line', -26, seed=190); C(426.0, 'tick', -26, seed=191); C(428.0, 'reverse_swell', -30, seed=192, dur=0.6)
# S35 grandma at the 14th door, the uniform on the nail
C(431.6, 'step_barefoot', -28); C(432.3, 'step_barefoot', -29, seed=193); C(434.6, 'beads', -24, seed=194, n_clicks=4)
C(437.5, 'beads', -25, seed=195); C(440.8, 'breath', -29, seed=196); C(443.0, 'wind', -30, dur=2.5, seed=197)
C(445.4, 'cloth', -26, seed=198); C(448.25, 'hit', -24, seed=199); C(449.2, 'creak', -27, seed=200)
C(452.8, 'drip', -28, seed=201); C(455.0, 'wind', -30, dur=2.0, seed=202)
# S36 ghost and Aibek at the window
C(457.4, 'glass_rattle', -28, seed=203); C(460.6, 'cloth', -28, seed=204); C(463.0, 'breath', -29, seed=205)
C(465.6, 'reverse_whisper', -27, seed=206); C(470.4, 'tick', -26, seed=207)
# S37–40 narrator's studio: lamp buzz, flicker, ҮН ҚАТПА, children's laughter, bell, card
C(472.5, 'buzz', -32, dur=2.5, seed=208); C(476.0, 'paper', -27, seed=209); C(479.6, 'page_turn', -27, seed=210)
C(482.0, 'cloth', -29, seed=211); C(485.0, 'paper', -28, seed=212); C(487.5, 'tick', -27, seed=213)
C(491.8, 'sputter', -24, seed=214); C(492.6, 'sputter', -27, seed=215)                       # lamp flicker
C(494.0, 'chalk', -22, seed=216, strokes=7)                                                 # ҮН ҚАТПА written
C(496.5, 'child_laugh', -28, dur=1.6, pitch=1.0, seed=217); C(496.9, 'child_laugh', -30, dur=1.5, pitch=1.15, seed=218)
C(497.3, 'child_laugh', -31, dur=1.4, pitch=0.9, seed=219); C(497.8, 'child_laugh', -32, dur=1.3, pitch=1.25, seed=220)
C(499.6, 'reverse_whisper', -28, seed=221); C(501.0, 'step_sneaker', -30, seed=222); C(503.0, 'creak', -28, seed=223)
C(505.3, 'heartbeat', -30, seed=224)
C(507.6, 'chalk_line', -22, seed=225)                                                       # ONE tally
C(510.4, 'paper', -28, seed=226); C(514.2, 'tick', -26, seed=227); C(518.0, 'sub_boom', -22, seed=228)
C(518.2, 'chalk_line', -28, seed=229); C(521.5, 'reverse_swell', -34, seed=230, dur=1.5)

cues.sort(key=lambda c: c['t'])
S['cues'] = cues

# ---- beds (no drone of mine inside the baked windows 116–178, 264–316, 324–342, 388–406)
beds = [b for b in S['beds'] if b['start'] < HOOK_END]
beds += [
    {'start': 79.74, 'end': 361.1, 'name': 'room_tone', 'gain': -36, 'kw': {'seed': 81}},
    {'start': 371.9, 'end': 524.1, 'name': 'room_tone', 'gain': -36, 'kw': {'seed': 82}},
    {'start': 79.74, 'end': 101.0, 'name': 'wind', 'gain': -30, 'kw': {'gust': 0.7, 'seed': 83}},
    {'start': 79.74, 'end': 115.8, 'name': 'drone', 'gain': -31, 'kw': {'base': 36.0, 'seed': 84}},
    {'start': 114.6, 'end': 133.8, 'name': 'wind', 'gain': -32, 'kw': {'gust': 0.5, 'seed': 85}},
    {'start': 178.9, 'end': 188.2, 'name': 'wind', 'gain': -29, 'kw': {'gust': 0.8, 'seed': 86}},
    {'start': 178.4, 'end': 214.4, 'name': 'drone', 'gain': -31, 'kw': {'base': 39.0, 'seed': 87}},
    {'start': 216.6, 'end': 256.6, 'name': 'samovar', 'gain': -36, 'kw': {'seed': 88}},  # the only warm place
    {'start': 243.5, 'end': 262.5, 'name': 'drone', 'gain': -32, 'kw': {'base': 34.0, 'seed': 89}},
    {'start': 256.6, 'end': 278.6, 'name': 'wind', 'gain': -30, 'kw': {'gust': 0.9, 'seed': 90}},
    {'start': 316.5, 'end': 323.6, 'name': 'drone', 'gain': -32, 'kw': {'base': 44.0, 'seed': 91}},
    {'start': 342.3, 'end': 361.1, 'name': 'drone', 'gain': -30, 'kw': {'base': 37.0, 'seed': 92}},
    {'start': 406.3, 'end': 416.2, 'name': 'wind', 'gain': -32, 'kw': {'gust': 0.4, 'seed': 93}},
    {'start': 416.2, 'end': 499.4, 'name': 'drone', 'gain': -32, 'kw': {'base': 35.0, 'seed': 94}},
    {'start': 472.2, 'end': 505.1, 'name': 'buzz', 'gain': -40, 'kw': {'seed': 95}},     # the studio lamp
]
S['beds'] = beds
S['silence'] = [s for s in S['silence'] if s['start'] < HOOK_END] + [
    {'start': 214.4, 'end': 216.6, 'depth': -40}, {'start': 262.5, 'end': 265.2, 'depth': -40},
    {'start': 329.9, 'end': 332.2, 'depth': -40}, {'start': 351.6, 'end': 354.8, 'depth': -40},
    {'start': 361.1, 'end': 371.9, 'depth': -60},                                         # after the third call
    {'start': 374.7, 'end': 377.8, 'depth': -40}, {'start': 406.8, 'end': 409.4, 'depth': -40},
    {'start': 505.1, 'end': 507.9, 'depth': -40}]
S['voiceFx'] = [v for v in S['voiceFx'] if v['start'] < HOOK_END] + [
    {'start': 327.0, 'end': 327.9, 'fx': 'wall'}, {'start': 333.8, 'end': 334.7, 'fx': 'wall'},
    {'start': 355.9, 'end': 359.8, 'fx': 'wall'}, {'start': 393.2, 'end': 398.6, 'fx': 'wall'},
    {'start': 428.3, 'end': 431.3, 'fx': 'wall'}]
json.dump(S, open(os.path.join(HERE, 'sound.json'), 'w'), ensure_ascii=False, indent=1)
print('cues', len(cues), 'after hook', sum(c['t'] >= HOOK_END for c in cues), 'beds', len(beds))
