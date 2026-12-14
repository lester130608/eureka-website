import re, json, sys
from svgelements import Path, Polygon
s=open('src/home-children.svg',encoding='utf-8').read()
body=s[s.find('<g class="cls-1">'):]
els=[]
depth50=0
# tokenise elements in order, tracking cls-50 groups
for m in re.finditer(r'<g class="cls-50">|</g>|<path[^>]*?/>|<polygon[^>]*?/>|<g[^>]*>',body):
    t=m.group(0)
    if t=='<g class="cls-50">': depth50+=1; continue
    if t=='</g>':
        if depth50>0: depth50-=1
        continue
    if t.startswith('<g'): continue
    cls=re.search(r'class="([^"]+)"',t)
    if t.startswith('<path'):
        d=re.search(r'\sd="([^"]+)"',t).group(1)
        try: bb=Path(d).bbox()
        except Exception as e: bb=None
    else:
        pts=re.search(r'points="([^"]+)"',t).group(1)
        bb=Polygon(pts).bbox()
    els.append(dict(i=len(els),raw=t,cls=cls.group(1) if cls else '',bb=bb,g50=depth50>0))
json.dump(els,open('work/els.json','w'))
print(len(els), sum(1 for e in els if e['bb'] is None), sum(1 for e in els if e['g50']))
import collections
big=[e for e in els if e['bb'] and (e['bb'][2]-e['bb'][0])>300]
print('wide',[(e['i'],[round(x) for x in e['bb']]) for e in big][:20])
