import json, re, os, cairosvg, math
from PIL import Image
els=json.load(open('work/els.json'))
s=open('src/home-children.svg',encoding='utf-8').read()
style=re.search(r'<style>(.*?)</style>',s,re.S).group(1)
rules=dict(re.findall(r'\.(cls-\d+)\{([^}]*)\}',style))
# combined selectors like .cls-1,.cls-2{...}
for sel,body in re.findall(r'((?:\.cls-\d+,?)+)\{([^}]*)\}',style):
    for c in re.findall(r'cls-\d+',sel):
        rules[c]=rules.get(c,'') if c in rules and rules[c]==body else (rules.get(c,'')+body if c not in rules or body not in rules[c] else rules[c])
defs_inner=s[s.find('<defs>')+6:s.find('</defs>')]
grads=dict((m.group(1),m.group(0)) for m in re.finditer(r'<radialGradient id="([^"]+)".*?</radialGradient>',defs_inner,re.S))
os.makedirs('out',exist_ok=True)
pieces={}
for e in els: pieces.setdefault(e['piece'],[]).append(e)
meta={}
for name,items in pieces.items():
    bbs=[e['bb'] for e in items if not e.get('nobb')]
    x0=min(b[0] for b in bbs)-3;y0=min(b[1] for b in bbs)-3;x1=max(b[2] for b in bbs)+3;y1=max(b[3] for b in bbs)+3
    body='';open50=False;used=set()
    for e in items:
        if e['g50'] and not open50: body+='<g style="mix-blend-mode:multiply">';open50=True
        if not e['g50'] and open50: body+='</g>';open50=False
        body+=e['raw']; used.update(e['cls'].split())
    if open50: body+='</g>'
    css=''.join(f'.{c}{{{rules[c]}}}' for c in sorted(used,key=lambda c:int(c.split("-")[1])) if c in rules)
    need=set(gid for gid in grads if f'url(#{gid})' in css or f'url(#{gid})' in body)
    ch=True
    while ch:
        ch=False
        for gid in list(need):
            for r in re.findall(r'xlink:href="#([^"]+)"',grads[gid]):
                if r in grads and r not in need: need.add(r); ch=True
    gused=''.join(g for gid,g in grads.items() if gid in need)
    w=x1-x0;h=y1-y0
    svg=f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="{x0:.1f} {y0:.1f} {w:.1f} {h:.1f}" width="{w:.0f}" height="{h:.0f}"><defs>{gused}<style>{css}</style></defs>{body}</svg>'
    open(f'out/{name}.svg','w').write(svg)
    meta[name]=dict(x=round(x0,1),y=round(y0,1),w=round(w,1),h=round(h,1),paths=len(items),bytes=len(svg))
json.dump(meta,open('out/pieces.json','w'),indent=1)
for n,m in sorted(meta.items(),key=lambda kv:kv[1]['x']): print(n,m)
# contact sheet
names=sorted(meta,key=lambda n:(not ('girl' in n or 'boy' in n), meta[n]['x']))
cell=300; cols=6; rows=math.ceil(len(names)/cols)
sheet=Image.new('RGB',(cols*cell,rows*cell),'white')
from PIL import ImageDraw
d=ImageDraw.Draw(sheet)
import io
for k,n in enumerate(names):
    m=meta[n]; sc=min((cell-30)/m['w'],(cell-40)/m['h'])
    png=cairosvg.svg2png(url=f'out/{n}.svg',output_width=max(1,int(m['w']*sc)),output_height=max(1,int(m['h']*sc)))
    im=Image.open(io.BytesIO(png)).convert('RGBA')
    cx=(k%cols)*cell; cy=(k//cols)*cell
    sheet.paste(im,(cx+(cell-im.width)//2, cy+8),im)
    d.text((cx+6,cy+cell-16),n,fill=(0,0,0)); d.rectangle([cx,cy,cx+cell-1,cy+cell-1],outline=(210,210,210))
sheet.save('work/sheet.png')
