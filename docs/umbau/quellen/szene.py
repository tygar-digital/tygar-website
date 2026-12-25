"""3D-Szene der Startseite rendern.
Aufruf:  python szene.py szene 1.7 40   oder   python szene.py tiger 0.8 24
         (Motiv, Groesse, Qualitaet) Braucht: pip install bpy (getestet mit 5.3.1, Python 3.13).
Neue Beispiele: Screenshot in screens/ ersetzen, siehe panel(...) unten. Ergebnis: szene/<Motiv>.png
"""
import bpy,math,re,sys
from mathutils import Vector
from pathlib import Path
S=str(Path(__file__).resolve().parent)+'/'
name={'szene':'S','tiger':'T'}[sys.argv[1]]; scale=float(sys.argv[2]); spp=int(sys.argv[3])
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene; col=sc.collection
def lin(h):
    c=[int(h[i:i+2],16)/255 for i in(1,3,5)];return[*[x/12.92 if x<=.04045 else((x+.055)/1.055)**2.4 for x in c],1]
def mat(n,h,rough=.6,coat=0,sheen=0,metal=0):
    m=bpy.data.materials.new(n);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];I=b.inputs
    I['Base Color'].default_value=lin(h);I['Roughness'].default_value=rough;I['Coat Weight'].default_value=coat;I['Coat Roughness'].default_value=.12;I['Sheen Weight'].default_value=sheen;I['Metallic'].default_value=metal;I['Specular IOR Level'].default_value=.22;return m
BE=mat('beere','#7A003C',.5,.12);BF=mat('stoffb','#80003F',.95,0,0);WF=mat('stoffw','#F4F2EF',.85,0,.15);LF=mat('stoffl','#E4E52E',.9,0,.05)
WA=mat('wand','#F3F2F0',.9);W2=mat('stein','#E9E7E4',.7);LE=mat('lemon','#F1F53F',.5);DK=mat('innen','#D9D4D1',.8);ME=mat('metall','#C9C6C4',.3,0,0,.8)
def mesh(n,v,f,m,smooth=False,mi=None):
    d=bpy.data.meshes.new(n);d.from_pydata(v,[],f);d.update()
    for x in(m if isinstance(m,list) else[m]):d.materials.append(x)
    for i,p in enumerate(d.polygons):
        p.use_smooth=smooth
        if mi:p.material_index=mi[i]
    o=bpy.data.objects.new(n,d);col.objects.link(o);return o
def box(x0,x1,y0,y1,z0,z1,m,bev=.012):
    v=[(x,y,z) for x in(x0,x1) for y in(y0,y1) for z in(z0,z1)]
    o=mesh('b',v,[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)],m)
    if bev:
        b=o.modifiers.new('b','BEVEL');b.width=bev;b.segments=3
    return o
def screen(x0,x1,y,z0,z1,img,top=0,pad=0):
    im=bpy.data.images.load(S+'screens/'+img);w,h=im.size;asp=(z1-z0)/(x1-x0);vh=asp*w/h
    o=mesh('s',[(x0,y,z0),(x1,y,z0),(x1,y,z1),(x0,y,z1)],[(0,1,2,3)],None or DK)
    uv=o.data.uv_layers.new();t=1-top/h+pad/(x1-x0)*w/h
    for i,c in enumerate([(0,t-vh),(1,t-vh),(1,t),(0,t)]):uv.data[i].uv=c
    m=bpy.data.materials.new('scr');m.use_nodes=True;N=m.node_tree.nodes;L=m.node_tree.links;N.clear()
    out=N.new('ShaderNodeOutputMaterial');e=N.new('ShaderNodeEmission');e.inputs[1].default_value=.95;tx=N.new('ShaderNodeTexImage');tx.image=im;tx.extension='EXTEND'
    gl=N.new('ShaderNodeBsdfGlossy');gl.inputs['Roughness'].default_value=.03;mx=N.new('ShaderNodeAddShader');fr=N.new('ShaderNodeMixShader');tr=N.new('ShaderNodeBsdfTransparent')
    blk=N.new('ShaderNodeEmission');blk.inputs[1].default_value=0;fr.inputs[0].default_value=.012
    L.new(tx.outputs[0],e.inputs[0]);L.new(blk.outputs[0],fr.inputs[1]);L.new(gl.outputs[0],fr.inputs[2]);L.new(e.outputs[0],mx.inputs[0]);L.new(fr.outputs[0],mx.inputs[1]);L.new(mx.outputs[0],out.inputs[0])
    o.data.materials[0]=m
raw=open(S+'../../../public/logo.svg').read()
PT=[[tuple(map(float,q.split(','))) for q in p.split()] for p in re.findall(r'points="([^"]+)"',raw)]
def tiger(x,z,y,w,th=.1,body=LE,front=None):
    s=w/58.5
    def ex(ps,y0,y1,m,bv):
        c=bpy.data.curves.new('p','CURVE');c.dimensions='2D';c.fill_mode='BOTH';c.extrude=(y1-y0)/2;c.bevel_depth=bv;c.bevel_resolution=2
        for p in ps:
            sp=c.splines.new('POLY');sp.points.add(len(p)-1);sp.use_cyclic_u=True
            for i,(a,b) in enumerate(p):sp.points[i].co=((a-.9)*s,(35.2-b)*s,0,1)
        o=bpy.data.objects.new('p',c);o.rotation_euler=(math.pi/2,0,0);o.location=(x,(y0+y1)/2,z);c.materials.append(m);col.objects.link(o)
    ex(PT,y-th/2,y+th/2,front or BE,s*.06)
    if body:
        html=open(S+'szene/tiger-koerper.txt').read();polys=[[tuple(map(float,q.split(','))) for q in d.strip('MZ ').split('L')] for d in html.split('Z') if d.strip()]
        ex(polys,y-th*.3,y+th*.3,body,0)
def cam(loc,tgt,lens=None,ortho=None,shift=(0,0)):
    c=bpy.data.cameras.new('c');o=bpy.data.objects.new('c',c);o.location=loc;o.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler();col.objects.link(o);sc.camera=o
    if ortho:c.type='ORTHO';c.ortho_scale=ortho
    else:c.lens=lens
    c.shift_x,c.shift_y=shift;c.clip_end=200
def light(loc,tgt,size,e,col_=(1,1,1)):
    l=bpy.data.lights.new('l','AREA');l.size=size;l.energy=e;l.color=col_;o=bpy.data.objects.new('l',l);o.location=loc;o.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler();col.objects.link(o)
def floor(z=0,wall=None):
    o=mesh('f',[(-60,-60,z),(60,-60,z),(60,60,z),(-60,60,z)],[(0,1,2,3)],WA);o.is_shadow_catcher=True
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(1,1,1,1);w.node_tree.nodes['Background'].inputs[1].default_value=.62
R=sc.render;R.engine='CYCLES';sc.cycles.samples=spp;sc.cycles.use_denoising=True;sc.cycles.max_bounces=5;R.film_transparent=True;sc.view_settings.view_transform='Standard';R.image_settings.file_format='PNG';R.image_settings.color_mode='RGBA'
if name=='S':
    TB=mat('tb','#7C1247',.6);nb=TB.node_tree.nodes['Principled BSDF'].inputs;nb['Specular IOR Level'].default_value=.1;nb['Emission Color'].default_value=lin('#8C1650');nb['Emission Strength'].default_value=.12
    TL=mat('tl','#F1F53F',.6);nl=TL.node_tree.nodes['Principled BSDF'].inputs;nl['Emission Color'].default_value=lin('#F1F53F');nl['Emission Strength'].default_value=.45
    ED=mat('ed','#1B1719',.35)
    def panel(cx,y,w,h,img,top,rot):
        r=.09;K=10;pts=[]
        for sx,sz,a0 in((1,1,0),(-1,1,90),(-1,-1,180),(1,-1,270)):
            for k in range(K+1):
                a=math.radians(a0+90*k/K);pts.append((sx*(w/2-r)+r*math.cos(a),h/2+sz*(h/2-r)+r*math.sin(a)))
        n=len(pts);T=.07
        v=[(x,-T/2,z) for x,z in pts]+[(x,T/2,z) for x,z in pts]
        o=mesh('pn',v,[tuple(range(n))[::-1],tuple(range(n,2*n))]+[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)],ED)
        b=o.modifiers.new('b','BEVEL');b.width=.012;b.segments=3;b.limit_method='ANGLE'
        screen(-w/2,w/2,-T/2-.004,0,h,img,top);q=bpy.context.scene.collection.objects[-1]
        me=bpy.data.meshes.new('sc');uu=q.data.uv_layers[0].data;t1=uu[3].uv[1];t0=uu[0].uv[1];e=.022;f=[(x*(1-2*e/w),-T/2-.006,h/2+(z-h/2)*(1-2*e/h)) for x,z in pts]
        me.from_pydata(f,[],[tuple(range(n))]);uv=me.uv_layers.new()
        for i,(x,_,z) in enumerate(f):uv.data[i].uv=((x+w/2)/w,t0+(t1-t0)*z/h)
        me.materials.append(q.data.materials[0]);q.data=me
        for z in(o,q):z.location=(cx,y,0);z.rotation_euler=(0,0,math.radians(rot))
    panel(-3.75,1.0,4.3,2.75,'cafe.webp',0,-13);panel(3.75,1.0,4.3,2.75,'friseur.webp',0,13);panel(0,0,5.2,3.3,'elektriker.webp',0,0)
    BE=TB;tiger(-1.55,3.3,0,3.0,.16,TL,TB);floor(0)
    cam((0,-21,2.7),(0,0,2.7),lens=64,shift=(0,-.012));light((-7,-7,11),(0,0,1),3,1500,(1,.98,.95));R.resolution_x,R.resolution_y=1440,760
if name=='T':
    TB=mat('tb','#7C1247',.6);nb=TB.node_tree.nodes['Principled BSDF'].inputs;nb['Specular IOR Level'].default_value=.1;nb['Emission Color'].default_value=lin('#8C1650');nb['Emission Strength'].default_value=.12
    TL=mat('tl','#F1F53F',.6);nl=TL.node_tree.nodes['Principled BSDF'].inputs;nl['Emission Color'].default_value=lin('#F1F53F');nl['Emission Strength'].default_value=.45
    tiger(-1.5,0,0,3,.16,TL,TB);cam((0,-21,.72),(0,0,.72),ortho=3.1);light((-7,-7,11),(0,0,1),3,1500);R.resolution_x,R.resolution_y=1400,700
R.resolution_percentage=int(100*scale);R.filepath=S+f'szene/{sys.argv[1]}.png';bpy.ops.render.render(write_still=True)
