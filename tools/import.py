"""Builds streams.js and img/ from the shared content folder. python tools/import.py /mnt/project-files/streams [id id ...]"""
import sys,os,json,hashlib,shutil
from PIL import Image
src=sys.argv[1];order=sys.argv[2:] or sorted(d for d in os.listdir(src) if os.path.exists(f'{src}/{d}/stream.json'))
here=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));out=here+'/img'
shutil.rmtree(out,ignore_errors=True);os.makedirs(out);imgs=[];warn=[]
def take(sid,ref):
    if not ref:return None
    p=next((q for q in(f'{src}/{sid}/{ref}',f'{src}/{ref}',ref) if os.path.isfile(q)),None)
    if not p:warn.append(f'{sid}: missing picture {ref}');return None
    im=Image.open(p)
    if im.mode!='RGBA' or im.getchannel('A').getextrema()[0]>0:warn.append(f'{sid}: {ref} has a solid background')
    name=f"img/{sid}-{os.path.splitext(os.path.basename(ref))[0]}-{hashlib.sha1(open(p,'rb').read()).hexdigest()[:6]}.webp"
    if name not in imgs:
        im.save(f'{here}/{name}',quality=88) if not p.endswith('.webp') else shutil.copy(p,f'{here}/{name}');imgs.append(name)
    return name
def thumb(sid,ref):
    # list pictures: the same drawing trimmed to the figure, and small
    p=f'{src}/{sid}/{ref}'
    if not ref or not os.path.isfile(p):return None
    im=Image.open(p).convert('RGBA');b=im.getchannel('A').point(lambda v:255 if v>14 else 0).getbbox();im=im.crop(b);im.thumbnail((420,420))
    name=f"img/t-{sid}-{os.path.splitext(os.path.basename(ref))[0]}-{hashlib.sha1(open(p,'rb').read()).hexdigest()[:6]}.webp"
    if name not in imgs:im.save(f'{here}/{name}',quality=86);imgs.append(name)
    return name
S=[]
for sid in order:
    s=json.load(open(f'{src}/{sid}/stream.json'));ids=[p['id'] for p in s['steps']]
    if len(set(ids))!=len(ids):warn.append(f'{sid}: repeated step ids')
    for p in s['steps']:
        p['thumb']=thumb(sid,p.get('image'));p['image']=take(sid,p.get('image'))
        for f in p.get('frames') or []:f['image']=take(sid,f['image'])
        if p.get('mistake_image'):p['mistake_image']=take(sid,p['mistake_image'])
        for k in('name','target','target_text'):
            if not p.get(k):warn.append(f"{sid}/{p['id']}: no {k}")
        t=p['target']
        if not t.get('seconds' if t.get('type')=='hold' else 'reps'):warn.append(f"{sid}/{p['id']}: target has no amount")
    s['cover']=thumb(sid,s.get('cover')) or s['steps'][-1]['thumb'];s.pop('sources',None);S.append(s)
js='const STREAMS = '+json.dumps(S,ensure_ascii=False,indent=1)+';\nconst IMAGES = '+json.dumps(imgs)+';\n'
code=''.join(open(f'{here}/{f}').read() for f in('app.js','core.js','styles.css','index.html','sw.js'))
js+=f"const VERSION = '{hashlib.sha1((js+code).encode()).hexdigest()[:10]}';\n"
open(here+'/streams.js','w').write(js);print(len(S),'streams',sum(len(s['steps']) for s in S),'steps',len(imgs),'pictures');print('\n'.join(warn))
