import json, re
meta=json.load(open('out/pieces.json'))
W,H=1576.2,439.35
def kind(n):
    return 'char' if n.startswith(('girl','boy')) else 'hand' if n.startswith('hand') else 'doodle'
pieces=''
for n,m in sorted(meta.items(), key=lambda kv: kv[1]['x']):
    svg=open(f'out/{n}.svg',encoding='utf-8').read()
    svg=re.sub(r'<svg ([^>]*?) width="\d+" height="\d+">', r'<svg \1 aria-hidden="true" focusable="false">', svg, count=1)
    k=kind(n)
    attrs=f'class="piece {k}" data-name="{n}" style="left:{m["x"]/W*100:.3f}%;top:{m["y"]/H*100:.3f}%;width:{m["w"]/W*100:.3f}%"'
    if k=='char':
        pieces+=f'<button type="button" {attrs} aria-label="Animar personaje"><span class="inner">{svg}</span></button>\n'
    else:
        pieces+=f'<div {attrs}><span class="inner">{svg}</span></div>\n'
html=open('work/demo_template.html',encoding='utf-8').read().replace('<!--PIECES-->',pieces)
open('demo/index.html','w',encoding='utf-8').write(html)
print(len(html))
