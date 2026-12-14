import sys; sys.path.insert(0,'work')
import rig, numpy as np, cv2
from PIL import Image
K={'Spine':[(0,-0.05),(60,0.05),(120,-0.05)],'Head':[(0,-0.08),(30,0.08),(60,-0.03),(90,0.10),(120,-0.08)],
   'ArmL':[(0,-0.12),(18,0.22),(36,-0.12),(54,0.22),(72,-0.12),(96,0.16),(120,-0.12)],
   'ArmR':[(0,0.06),(45,-0.36),(70,-0.22),(95,-0.36),(120,0.06)]}
def ease(t):  # cubic-bezier(.42,0,.58,1) approximated
    return t*t*(3-2*t)
def val(seq,f):
    for (f0,v0),(f1,v1) in zip(seq,seq[1:]):
        if f0<=f<=f1: return v0+(v1-v0)*ease((f-f0)/(f1-f0))
    return seq[-1][1]
frames=[]
for f in range(0,120,3):
    fr=rig.render({b:val(s,f) for b,s in K.items()})
    fr=cv2.cvtColor(fr,cv2.COLOR_BGR2RGB)[40:900,0:620]
    frames.append(Image.fromarray(fr).resize((372,516),Image.LANCZOS))
frames[0].save('/mnt/user-data/outputs/nino-pincel-animado.gif',save_all=True,append_images=frames[1:],duration=50,loop=0)
print(len(frames))
