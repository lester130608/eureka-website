import numpy as np, cv2, triangle, math, base64, json, sys
from shapely.geometry import Polygon, Point
S=2.0; OX,OY=796.0,18.0; W,H=466,786; AX,AY=310.0,470.0
im=cv2.imread('work/boy-brush.png',cv2.IMREAD_UNCHANGED); a=im[:,:,3]
m=(a>26).astype(np.uint8)
md=cv2.dilate(m,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(13,13)))
cs,_=cv2.findContours(md,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)
ap=cv2.approxPolyDP(max(cs,key=cv2.contourArea),3.0,True)[:,0,:].astype(float)
poly=Polygon(ap); n=len(ap)
inner=[]; step=44
for j,y in enumerate(np.arange(step/2,H,step*0.87)):
    for x in np.arange(step/2+(step/2 if j%2 else 0),W,step):
        p=Point(x,y)
        if poly.contains(p) and poly.exterior.distance(p)>15: inner.append((x,y))
pts=np.vstack([ap,np.array(inner)])
t=triangle.triangulate({'vertices':pts,'segments':[[i,(i+1)%n] for i in range(n)]},'p')
V=t['vertices']; T=t['triangles']; assert len(V)==len(pts)
def sv(p): return np.array([(p[0]-OX)*S,(p[1]-OY)*S])
# joints in svg units
J={'H':(932,286),'S':(918,213),'T':(912,140),'A':(868,206),'HL':(806,124),'B':(985,214),'HR':(1012,286)}
P={k:sv(v) for k,v in J.items()}
chain=[('Root',None,'H','S'),('Spine','Root','H','S'),('Head','Spine','S','T'),('ClavL','Spine','S','A'),('ArmL','ClavL','A','HL'),('ClavR','Spine','S','B'),('ArmR','ClavR','B','HR')]
TEND=['Root','Spine','Head','ArmL','ArmR']
def segd(p,a,b):
    ab=b-a; tt=np.clip(np.dot(p-a,ab)/np.dot(ab,ab),0,1); return np.linalg.norm(p-(a+tt*ab))
cl=lambda x:float(min(1,max(0,x)))
def weights(p):
    x,y=p[0]/S+OX,p[1]/S+OY
    w=dict.fromkeys(TEND,0.0)
    dA=segd(p,P['A'],P['HL'])/S; dR=segd(p,P['B'],P['HR'])/S
    if (dA<18 and x<872) or (x<836 and y<176):
        k=cl((np.linalg.norm(p-P['A'])/S-1)/20); w['ArmL']=k; w['Spine']=1-k
    elif (x>983 and 250<y<306) or (x>979 and 196<y<306 and dR<22):
        k=cl((np.linalg.norm(p-P['B'])/S-3)/20); w['ArmR']=k; w['Spine']=1-k
    elif x>977 and 262<y<284:
        k=cl((x-977)/6); w['ArmR']=k; w['Spine']=1-k
    elif y<222 and 856<x<(980 if y<202 else 970):
        k=cl((222-y)/14); w['Head']=k; w['Spine']=1-k
    else:
        k=cl((304-y)/40); w['Spine']=k; w['Root']=1-k
    return w
WT=[weights(p) for p in V]
def art(k): return P[k]-np.array([W/2,H/2])+np.array([AX,AY])
world0={n_:math.atan2(*(art(b)-art(a_))[::-1]) for n_,par,a_,b in chain}
length={n_:float(np.linalg.norm(art(b)-art(a_))) for n_,par,a_,b in chain}; length['Root']=0.0
par={n_:p_ for n_,p_,_,_ in chain}; start={n_:a_ for n_,_,a_,_ in chain}
def wrap(x):
    while x>math.pi: x-=2*math.pi
    while x<-math.pi: x+=2*math.pi
    return x
rel={n_:(world0[n_] if par[n_] is None else wrap(world0[n_]-world0[par[n_]])) for n_ in world0}
def M(th,tx,ty): c,s=math.cos(th),math.sin(th); return np.array([[c,-s,tx],[s,c,ty],[0,0,1]])
def pose(delta):
    out={}
    for n_,p_,_,_ in chain:
        if p_ is None: out[n_]=M(rel[n_]+delta.get(n_,0),*art('H'))
        else: out[n_]=out[p_]@M(0,length[p_],0)@M(rel[n_]+delta.get(n_,0),0,0)
    return out
bind=pose({}); binv={k:np.linalg.inv(v) for k,v in bind.items()}
Vart=np.c_[V-np.array([W/2,H/2])+np.array([AX,AY]),np.ones(len(V))]
def deform(delta):
    ps=pose(delta); out=np.zeros((len(V),2))
    for i,v in enumerate(Vart):
        acc=np.zeros(3)
        for k,wv in WT[i].items():
            if wv>0: acc+=wv*(ps[k]@binv[k]@v)
        out[i]=acc[:2]
    return out
def render(delta,size=(620,940)):
    D=deform(delta); canvas=np.full((size[1],size[0],3),255,np.float32)
    src=im[:,:,:3].astype(np.float32); al=(a.astype(np.float32)/255)[...,None]
    for tri in T:
        s3=V[tri].astype(np.float32); d3=D[tri].astype(np.float32)
        x0,y0=np.floor(d3.min(0)).astype(int)-1; x1,y1=np.ceil(d3.max(0)).astype(int)+1
        x0=max(x0,0);y0=max(y0,0);x1=min(x1,size[0]);y1=min(y1,size[1])
        if x1<=x0 or y1<=y0: continue
        A_=cv2.getAffineTransform(s3,(d3-np.float32([x0,y0])))
        wc=cv2.warpAffine(src,A_,(x1-x0,y1-y0),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
        wa=cv2.warpAffine(al,A_,(x1-x0,y1-y0),flags=cv2.INTER_LINEAR)
        if wa.ndim==2: wa=wa[...,None]
        mk=np.zeros((y1-y0,x1-x0),np.uint8); cv2.fillConvexPoly(mk,np.round(d3-np.float32([x0,y0])).astype(np.int32),1,cv2.LINE_8)
        mk=mk[...,None].astype(np.float32)
        reg=canvas[y0:y1,x0:x1]; canvas[y0:y1,x0:x1]=reg*(1-wa*mk)+wc*wa*mk
    return canvas.astype(np.uint8)
if __name__=='__main__':
    poses=[{}, {'ArmL':0.2,'Head':0.1,'Spine':0.05,'ArmR':-0.35}, {'ArmL':-0.14,'Head':-0.09,'Spine':-0.05,'ArmR':0.1}]
    fr=[render(p) for p in poses]
    ov=fr[0].copy()
    col={'Root':(120,120,120),'Spine':(0,150,0),'Head':(0,0,200),'ArmL':(220,0,0),'ArmR':(0,140,230)}
    for i,p in enumerate(Vart):
        c=np.sum([np.array(col[k])*v for k,v in WT[i].items()],axis=0); cv2.circle(ov,(int(p[0]),int(p[1])),4,tuple(int(v) for v in c),-1)
    for n_,p_,a_,b in chain: cv2.line(ov,tuple(int(v) for v in art(a_)),tuple(int(v) for v in art(b)),(0,0,0),2)
    cv2.imwrite('work/sim.png',np.hstack([ov]+fr[1:]))
    print('verts',len(V),'tris',len(T))
