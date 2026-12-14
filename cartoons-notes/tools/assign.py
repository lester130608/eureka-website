import json, re, cairosvg, colorsys
els=json.load(open('work/els.json'))
def R(x0,y0,x1,y1): return lambda x,y: x0<=x<x1 and y0<=y<y1
def poly(pts):
    def f(x,y):
        ins=False; n=len(pts)
        for i in range(n):
            x1,y1=pts[i]; x2,y2=pts[(i+1)%n]
            if (y1>y)!=(y2>y) and x<(x2-x1)*(y-y1)/(y2-y1)+x1: ins=not ins
        return ins
    return f
def U(*fs): return lambda x,y: any(f(x,y) for f in fs)
rules=[
 ('hand-pink-1',R(266,30,302,72)),
 ('hand-blue-1',R(353,58,395,99)),
 ('hand-orange-1',R(288,72,342,126)),
 ('hand-green',R(546,130,594,174)),
 ('hand-yellow',R(743,122,792,170)),
 ('hand-slate',R(820,214,862,258)),
 ('hand-orange-2',R(1328,118,1380,170)),
 ('hand-pink-2',R(1293,262,1326,302)),
 ('hand-blue-2',R(1355,308,1397,349)),
 ('doodle-cat-outline',R(83,55,217,167)),
 ('doodle-math',R(158,218,208,272)),
 ('doodle-numbers',R(448,72,532,102)),
 ('boy-pencil',U(R(172,108,350,441),R(350,125,377,172))),
 ('doodle-castle',U(R(350,95,556,425),R(550,300,582,425))),
 ('girl-glasses',R(0,130,172,441)),
 ('girl-crayon',R(655,172,858,441)),
 ('doodle-boat',R(553,148,662,302)),
 ('boy-brush',U(R(858,145,998,441),R(998,272,1030,320),R(796,46,819,172),poly([(795,45),(835,45),(900,140),(900,215),(858,215),(800,150)]))),
 ('doodle-building',R(818,0,965,150)),
 ('doodle-heart-big',R(996,148,1066,230)),
 ('doodle-heart-small',R(1068,126,1114,177)),
 ('doodle-squiggle',R(1005,298,1158,382)),
 ('doodle-flower',R(1076,163,1144,221)),
 ('doodle-sun-cloud',U(R(1098,0,1222,140),R(1222,0,1260,70))),
 ('doodle-cloud',R(1222,70,1332,140)),
 ('girl-chalk',R(1078,140,1292,441)),
 ('doodle-cat-yellow',R(1292,160,1441,262)),
 ('palette',R(1320,366,1418,441)),
 ('girl-paint',R(1322,175,1577,441)),
]
names=[n for n,_ in rules]
un=[]
for e in els:
    b=e['bb']; x=(b[0]+b[2])/2; y=(b[1]+b[3])/2
    e['piece']=None
    for n,f in rules:
        if f(x,y): e['piece']=n; break
    if e['piece'] is None: un.append((e['i'],[round(v) for v in b]))
for e in els:
    if 11<=e['i']<=56: e['piece']='doodle-building'
    if e['i'] in (451,538): e['piece']='boy-brush'
    if e['i'] in (353,389): e['piece']='boy-pencil'
json.dump(els,open('work/els.json','w'))
import collections
print(collections.Counter(e['piece'] for e in els))
print('unassigned',un)
# overview: each piece tinted box + label
s=open('src/home-children.svg',encoding='utf-8').read()
head=s[:s.find('<g class="cls-1">')]
ov=''
box={}
for e in els:
    if not e['piece'] or e.get('nobb'): continue
    b=box.setdefault(e['piece'],[1e9,1e9,-1e9,-1e9]); bb=e['bb']
    b[0]=min(b[0],bb[0]);b[1]=min(b[1],bb[1]);b[2]=max(b[2],bb[2]);b[3]=max(b[3],bb[3])
json.dump(box,open('work/boxes.json','w'))
for k,(n,b) in enumerate(box.items()):
    r,g,bl=[int(c*255) for c in colorsys.hsv_to_rgb((k*0.31)%1,1,.75)]
    ov+=f'<rect x="{b[0]:.0f}" y="{b[1]:.0f}" width="{b[2]-b[0]:.0f}" height="{b[3]-b[1]:.0f}" fill="none" stroke="rgb({r},{g},{bl})" stroke-width="1.2"/><text x="{b[0]+2:.0f}" y="{b[1]+9:.0f}" font-size="8" font-family="sans-serif" fill="rgb({r},{g},{bl})">{n}</text>'
open('work/over.svg','w').write(s.replace('</svg>',ov+'</svg>'))
cairosvg.svg2png(url='work/over.svg',write_to='work/over.png',output_width=2400,background_color='white')
