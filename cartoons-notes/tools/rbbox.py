import json, re, io
import cairosvg, numpy as np
from PIL import Image
from multiprocessing import Pool
s=open('src/home-children.svg',encoding='utf-8').read()
style=re.search(r'<style>.*?</style>',s,re.S).group(0)
defs=s[s.find('<defs>'):s.find('</defs>')+7]
els=json.load(open('work/els.json'))
W,H=1576.2,439.35
SC=1.0
def bbox(e):
    raw=re.sub(r'class="[^"]*"','fill="#000"',e['raw'])
    svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="-40 -40 {W+80} {H+80}">{raw}</svg>'
    png=cairosvg.svg2png(bytestring=svg.encode(),output_width=int((W+80)*SC))
    a=np.array(Image.open(io.BytesIO(png)))[:,:,3]
    ys,xs=np.nonzero(a>20)
    if len(xs)==0: return None
    return [xs.min()/SC-40, ys.min()/SC-40, (xs.max()+1)/SC-40, (ys.max()+1)/SC-40]
if __name__=='__main__':
    with Pool(4) as p: bbs=p.map(bbox,els,chunksize=20)
    for e,b in zip(els,bbs): e['bb']=[float(x) for x in b] if b else None
    json.dump(els,open('work/els.json','w'))
    print(sum(1 for b in bbs if b is None), max(b[2] for b in bbs if b), max(b[3] for b in bbs if b))
