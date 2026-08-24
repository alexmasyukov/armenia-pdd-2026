import math
BLUE='#234795'; BLACK='#0C0C0E'; GREY='#A8A8AD'; RED='#E3272F'; WHITE='#FFFFFF'
CY=120.0
FAR_X, NEAR_X = 80.0, 134.0          # левый (дальний) и правый (ближний) обода
def cx(u): return FAR_X + (NEAR_X-FAR_X)*u
def rx(u): return 38.0 - 3.0*u
def ry(u): return 84.0 - 5.0*u
def P(u,v):
    a=math.radians(v); return (cx(u)+rx(u)*math.cos(a), CY+ry(u)*math.sin(a))
def f(p): return f'{p[0]:.2f},{p[1]:.2f}'
def arc(u,v0,v1,n=56):
    return 'M '+' L '.join(f(P(u,v0+(v1-v0)*i/n)) for i in range(n+1))

U=[0.07,0.5,0.93]
V0,V1=94.0,266.0
NV=7
step=(V1-V0)/NV
cols=[]
for ci,u in enumerate(U):
    off=0.0 if ci%2==0 else step/2
    v=V0+off; col=[]
    while v<=V1+0.01: col.append((u,v)); v+=step
    cols.append(col)
links=[]
for ci in range(len(U)-1):
    for a in cols[ci]:
        for b in cols[ci+1]:
            if abs(b[1]-a[1])<step*0.75: links.append((a,b))

def svg(crossed):
    o=['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240">']
    o.append(f'<circle cx="120" cy="120" r="118" fill="{WHITE}" stroke="{GREY}" stroke-width="2.5"/>')
    o.append(f'<circle cx="120" cy="120" r="110" fill="{BLUE}"/>')
    tf,tr,bf,br=P(0,270),P(1,270),P(0,90),P(1,90)
    body=(f'M {f(tf)} L {f(tr)} A {rx(1):.2f},{ry(1):.2f} 0 0 1 {f(br)} '
          f'L {f(bf)} A {rx(0):.2f},{ry(0):.2f} 0 0 1 {f(tf)} Z')
    o.append(f'<clipPath id="tyre"><path d="{body}"/></clipPath>')
    o.append(f'<path d="{body}" fill="{WHITE}" stroke="{BLACK}" stroke-width="4.5" stroke-linejoin="round"/>')
    o.append(f'<g clip-path="url(#tyre)" fill="none" stroke="{BLACK}" stroke-linecap="round">')
    for u in (U[0],U[-1]):
        o.append(f'<path d="{arc(u,V0-8,V1+8)}" stroke-width="5" stroke-dasharray="8 6"/>')
    for a,b in links:
        o.append(f'<path d="M {f(P(*a))} L {f(P(*b))}" stroke-width="4.5" stroke-dasharray="7 5.5"/>')
    o.append('</g>')
    o.append('<g clip-path="url(#tyre)">')
    for col in cols:
        for nd in col:
            p=P(*nd)
            o.append(f'<circle cx="{p[0]:.2f}" cy="{p[1]:.2f}" r="3.8" fill="{WHITE}" stroke="{BLACK}" stroke-width="2.4"/>')
    o.append('</g>')
    # колёсный диск (ближняя сторона)
    o.append(f'<ellipse cx="{NEAR_X}" cy="{CY}" rx="{rx(1):.1f}" ry="{ry(1):.1f}" fill="{WHITE}" stroke="{BLACK}" stroke-width="4.5"/>')
    o.append(f'<ellipse cx="{NEAR_X}" cy="{CY}" rx="24" ry="56" fill="{WHITE}" stroke="{BLACK}" stroke-width="4"/>')
    o.append(f'<ellipse cx="{NEAR_X}" cy="{CY}" rx="6.5" ry="24" fill="{BLACK}"/>')
    if crossed:
        o.append(f'<path d="M 42,198 L 198,42" stroke="{RED}" stroke-width="21"/>')
    o.append('</svg>')
    return '\n'.join(o)

open('4.9.1.svg','w').write(svg(False)); open('4.9.2.svg','w').write(svg(True))
print('ok')
