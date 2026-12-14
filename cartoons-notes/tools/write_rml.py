import math, base64, sys, shutil, os
sys.path.insert(0,'work')
import rig
from rig import *
def pack(w):
    it=[(TEND.index(k)+1,v) for k,v in w.items() if v>0.01]; it.sort(key=lambda t:-t[1]); it=it[:4]
    tot=sum(v for _,v in it); vals=[int(round(v/tot*255)) for _,v in it]; vals[0]+=255-sum(vals)
    return sum(i<<(8*s) for s,(i,_) in enumerate(it)), sum(v<<(8*s) for s,v in enumerate(vals))
def varuint(v):
    out=bytearray()
    while True:
        b=v&0x7f; v>>=7
        if v: out.append(b|0x80)
        else: out.append(b); break
    return bytes(out)
tb=base64.b64encode(b''.join(varuint(int(i)) for tri in T for i in tri)).decode()
mesh=[]
for i,p in enumerate(V):
    idx,val=pack(WT[i]); tag='ContourMeshVertex' if i<n else 'MeshVertex'
    mesh.append(f'                <{tag} x="{p[0]-W/2:.1f}" y="{p[1]-H/2:.1f}" u="{p[0]/W:.4f}" v="{p[1]/H:.4f}"><Weight values="{val}" indices="{idx}"/></{tag}>')
ids=dict(Root='0:40',Spine='0:41',Head='0:42',ClavL='0:43',ArmL='0:44',ClavR='0:46',ArmR='0:47')
def tendon(nm):
    Mx=bind[nm]; return f'                    <Tendon boneId="{ids[nm]}" xx="{Mx[0,0]:.6f}" xy="{Mx[1,0]:.6f}" yx="{Mx[0,1]:.6f}" yy="{Mx[1,1]:.6f}" tx="{Mx[0,2]:.2f}" ty="{Mx[1,2]:.2f}" name="{nm}"/>'
E='<CubicEaseInterpolator x1="0.42" y1="0" x2="0.58" y2="1"/>'
def keys(bone,seq):
    k=''.join(f'                    <KeyFrameDouble value="{rel[bone]+dv:.5f}" frame="{f}" interpolationType="cubic">{E}</KeyFrameDouble>\n' for f,dv in seq)
    return f'            <KeyedObject objectId="{ids[bone]}">\n                <KeyedProperty property="rotation">\n{k}                </KeyedProperty>\n            </KeyedObject>\n'
anim=(keys('Spine',[(0,-0.05),(60,0.05),(120,-0.05)])+keys('Head',[(0,-0.08),(30,0.08),(60,-0.03),(90,0.10),(120,-0.08)])
 +keys('ArmL',[(0,-0.12),(18,0.22),(36,-0.12),(54,0.22),(72,-0.12),(96,0.16),(120,-0.12)])
 +keys('ArmR',[(0,0.06),(45,-0.36),(70,-0.22),(95,-0.36),(120,0.06)]))
hx,hy=art('H')
rml=f'''<Rive version="1" kind="fragment">
    <!-- Eureka cartoons, test 2: the boy with the brush as one image, bent by a bone rig.
         Mesh vertices, triangles and weights were computed once from the image's alpha
         channel and the bone positions; edit them here by hand from now on. -->
    <Artboard defaultStateMachineId="0:7" styleId="0:5" width="620" height="940" name="BoyBrush" id="0:2">
        <LayoutComponentStyle name="Artboard Style" id="0:5"/>

        <Fill name="Background">
            <SolidColor colorValue="FFFFFFFF" name="Color"/>
        </Fill>

        <!-- Skeleton. Root sits at the hips and stays still; everything else hangs off Spine.
             The hand and the brush are rigid with ArmL. -->
        <RootBone x="{hx:.2f}" y="{hy:.2f}" length="0" rotation="{rel['Root']:.6f}" name="Root" id="{ids['Root']}">
            <Bone length="{length['Spine']:.2f}" rotation="{rel['Spine']:.6f}" name="Spine" id="{ids['Spine']}">
                <Bone length="{length['Head']:.2f}" rotation="{rel['Head']:.6f}" name="Head" id="{ids['Head']}"/>
                <Bone length="{length['ClavL']:.2f}" rotation="{rel['ClavL']:.6f}" name="ClavL" id="{ids['ClavL']}">
                    <Bone length="{length['ArmL']:.2f}" rotation="{rel['ArmL']:.6f}" name="ArmL" id="{ids['ArmL']}"/>
                </Bone>
                <Bone length="{length['ClavR']:.2f}" rotation="{rel['ClavR']:.6f}" name="ClavR" id="{ids['ClavR']}">
                    <Bone length="{length['ArmR']:.2f}" rotation="{rel['ArmR']:.6f}" name="ArmR" id="{ids['ArmR']}"/>
                </Bone>
            </Bone>
        </RootBone>

        <Image x="{AX:.0f}" y="{AY:.0f}" assetId="0:60" name="Boy" id="0:20">
            <Mesh triangleIndexBytes="{tb}" name="Mesh" id="0:21">
{chr(10).join(mesh)}
                <!-- Tendon order is what the Weight indices count: 1 Root, 2 Spine, 3 Head, 4 ArmL, 5 ArmR -->
                <Skin tx="{AX:.0f}" ty="{AY:.0f}" name="Skin">
{chr(10).join(tendon(t_) for t_ in TEND)}
                </Skin>
            </Mesh>
        </Image>

        <StateMachine name="State Machine 1" id="0:7">
            <StateMachineLayer name="Layer 1" id="0:8">
                <EntryState>
                    <StateTransition stateToId="0:12"/>
                </EntryState>
                <AnimationState x="200" animationId="0:6" id="0:12"/>
            </StateMachineLayer>
        </StateMachine>

        <LinearAnimation loopValue="loop" duration="120" name="Idle" id="0:6">
{anim}        </LinearAnimation>
    </Artboard>

    <ImageAsset file="boy-brush.png" name="boy-brush" id="0:60"/>
</Rive>
'''
open('/mnt/user-data/outputs/rive/scene.rml','w').write(rml)
print(len(rml),{k:round(v,3) for k,v in rel.items()})
# my own preview of the loop extremes
import cv2, numpy as np
fr=[rig.render(p) for p in ({'Spine':-0.05,'Head':-0.08,'ArmL':-0.12,'ArmR':0.06},{'Spine':0.0,'Head':0.08,'ArmL':0.22,'ArmR':-0.3},{'Spine':0.05,'Head':-0.03,'ArmL':0.22,'ArmR':-0.3})]
cv2.imwrite('work/sim2.png',np.hstack(fr))
