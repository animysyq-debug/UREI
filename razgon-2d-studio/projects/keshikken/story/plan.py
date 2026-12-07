# builds story/shots.json from the hook list + the part tables below. (id, start, transition)
import json, sys
hook = json.load(open('story/plan_hook.json'))
T = lambda typ, **k: dict(type=typ, **k)
P1 = [('P09a',79.74,T('flash',dur=0.3)),('P09b',82.0,None),('P09c',84.2,T('fade',dur=0.3)),('P09d',86.5,T('fade',dur=0.25)),('P09e',88.9,None),('P09f',91.3,T('match',scale=1.4)),
 ('P09g',93.5,T('fade',dur=0.25)),('P09h',96.0,None),('P09i',99.3,None),
 ('P10a',101.0,None),('P10b',102.7,None),('P10c',104.4,T('smash')),('P10d',106.5,None),('P10e',110.0,None),('P10f',113.4,T('dip',dur=0.3)),
 ('P11a',114.6,None),('P11b',117.0,None),('P11c',118.7,None),('P11d',120.3,T('fade',dur=0.3)),('P11e',124.3,T('fade',dur=0.3)),('P11f',127.4,T('fade',dur=0.3)),('P11g',130.8,None),
 ('P12a',133.8,T('flash',dur=0.3)),('P12b',137.6,T('fade',dur=0.3)),('P12c',142.6,None),('P12d',145.5,T('flash',dur=0.4)),('P12e',148.3,None),
 ('P13a',151.5,T('dip',dur=0.4)),('P13b',154.0,None),('P13c',156.5,None),('P13d',158.8,None),('P13e',163.1,T('whip',dir=1)),
 ('P14a',167.1,T('fade',dur=0.4)),('P14b',171.3,T('fade',dur=0.3)),('P14c',173.9,None),('P14d',175.1,T('smash')),('P14e',176.6,None)]
P2 = [('P15a',178.9,T('fade',dur=0.4)),('P15b',181.0,None),('P15c',183.4,None),('P15d',186.1,None),
 ('P16a',188.2,None),('P16b',190.0,None),('P16c',191.7,T('fade',dur=0.4)),('P16d',193.2,None),('P16e',196.3,T('dipWhite',dur=0.3)),('P16f',198.0,None),('P16g',199.6,None),('P16h',202.9,None),('P16i',206.4,T('smash')),
 ('P17a',207.5,T('fade',dur=0.3)),('P17b',211.5,None),('P17c',213.5,None),('P17d',214.4,None),
 ('P18a',216.6,T('iris',at=[0.45,0.5])),('P18b',218.4,None),('P18c',222.3,None),('P18d',225.9,None),('P18e',229.1,None),('P18f',233.5,None),('P18g',238.3,None),('P18h',241.4,None),
 ('P19a',243.5,None),('P19b',245.3,None),('P19c',246.8,None),('P19d',249.0,None),('P19e',252.4,None),('P19f',255.0,None)]
P3 = [('P20a',256.6,T('dip',dur=0.4)),('P20b',258.0,None),('P20c',260.0,None),('P20d',262.5,None),
 ('P21a',264.8,T('flash',dur=0.15)),('P21b',267.5,None),('P21c',269.4,None),('P21d',270.5,None),('P21e',273.0,None),('P21f',274.6,None),('P21g',276.9,T('fade',dur=0.4)),
 ('P22a',278.6,None),('P22b',280.9,T('flash',dur=0.2)),('P22c',282.9,T('flash',dur=0.2)),('P22d',285.4,None),('P22e',286.8,None),('P22f',289.1,None),('P22g',294.5,None),
 ('P23a',296.4,None),('P23b',298.0,None),('P23c',300.1,None),('P23d',301.7,None),('P23e',304.1,None),('P23f',306.8,None),('P23g',309.7,None),
 ('P24a',313.0,T('smash')),('P24b',314.2,None),('P24c',316.2,None),
 ('P25a',318.9,None),('P25b',320.7,None),('P25c',323.6,None),('P25d',325.0,None),
 ('P26a',326.4,None),('P26b',327.0,T('smash')),('P26c',327.9,T('smash')),('P26d',329.2,None),('P26e',329.9,None),('P26f',332.2,None),
 ('P27a',333.6,None),('P27b',334.8,None),('P27c',336.2,None),('P27d',338.2,None),('P27e',339.3,T('smash')),('P27f',340.3,None),('P27g',342.1,None),('P27h',344.2,None),
 ('P28a',346.2,None),('P28b',347.8,None),('P28c',348.6,None),('P28d',350.6,None),('P28e',351.6,None),('P28f',353.2,None),
 ('P29a',355.8,T('smash')),('P29b',357.6,None),('P29c',359.8,T('smash')),('P29d',361.1,None),('P29e',363.6,T('flash',dur=0.25)),('P29f',365.1,None),('P29g',367.6,T('dip',dur=0.3)),('P29h',368.7,None),('P29i',370.8,None)]
P4 = [('P30a',371.9,T('smash')),('P30b',373.0,None),('P30c',374.7,None),
 ('P31a',377.8,None),('P31b',380.2,T('fade',dur=0.4)),('P31c',382.0,None),('P31d',383.3,None),('P31e',387.1,None),
 ('P32a',388.1,None),('P32b',390.9,None),('P32c',393.2,None),('P32d',394.8,None),('P32e',397.2,None),('P32f',398.8,None),('P32g',401.0,None),('P32h',403.2,None),('P32i',405.3,None),('P32j',406.8,T('smash')),
 ('P33a',409.4,T('dipWhite',dur=0.6)),('P33b',412.5,None),
 ('P34a',416.2,T('fade',dur=0.3)),('P34b',419.2,None),('P34c',421.0,None),('P34d',422.6,None),('P34e',425.8,None),('P34f',428.3,None),
 ('P35a',431.2,T('dip',dur=0.5)),('P35b',434.4,None),('P35c',437.2,None),('P35d',440.4,T('fade',dur=0.4)),('P35e',445.0,T('fade',dur=0.3)),('P35f',448.2,None),('P35g',448.9,None),('P35h',452.5,T('fade',dur=0.4)),
 ('P36a',457.0,T('dip',dur=0.4)),('P36b',460.3,None),('P36c',462.8,None),('P36d',465.3,None),('P36e',468.0,T('smash')),('P36f',470.1,None),
 ('P37a',472.2,None),('P37b',475.4,T('dip',dur=0.4)),('P37c',479.3,None),('P37d',481.7,None),
 ('P38a',484.8,None),('P38b',487.1,None),('P38c',491.5,None),('P38d',493.9,None),('P38e',496.5,None),
 ('P39a',499.4,None),('P39b',500.6,None),('P39c',505.1,None),
 ('P40a',507.4,None),('P40b',510.1,T('fade',dur=0.4)),('P40c',513.9,T('fade',dur=0.4)),('P40d',517.9,T('fade',dur=0.4))]
PARTS = [P1, P2, P3, P4]
for extra in sys.argv[1:]: pass
rows = []
for part in PARTS: rows += part
END = {'P1': 178.9}
shots = list(hook)
allrows = rows
ends = [r[1] for r in allrows[1:]] + [float(open('story/part_end.txt').read()) if False else None]
# end of the last row = start of next part (filled per batch)
LAST_END = float(sys.argv[1]) if len(sys.argv) > 1 else 256.6
for i, (sid, st, tr) in enumerate(allrows):
    en = allrows[i + 1][1] if i + 1 < len(allrows) else LAST_END
    d = dict(id=sid, start=st, end=en, line='', scene=int(sid[1:3]))
    if tr: d['in'] = tr
    shots.append(d)
json.dump({'title': 'КЕШІККЕН ОҚУШЫ', 'duration': shots[-1]['end'], 'shots': shots}, open('story/shots.json', 'w'), ensure_ascii=False, indent=0)
print(len(shots), 'shots, end', shots[-1]['end'])
