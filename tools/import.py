"""Builds streams.js and img/ from the shared content folder. python tools/import.py /mnt/project-files/streams [id id ...]"""
import re,sys,os,json,hashlib,shutil
from PIL import Image
src=sys.argv[1];order=sys.argv[2:] or sorted(d for d in os.listdir(src) if os.path.exists(f'{src}/{d}/stream.json'))
here=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));out=here+'/img'
shutil.rmtree(out,ignore_errors=True);os.makedirs(out);imgs=[];warn=[]
def box(sid,refs):
    # one crop for a whole sequence, so the figure doesn't jump between positions
    B=[Image.open(f'{src}/{sid}/{r}').convert('RGBA').getchannel('A').point(lambda v:255 if v>14 else 0).getbbox() for r in refs if r and os.path.isfile(f'{src}/{sid}/{r}')]
    return (min(b[0] for b in B),min(b[1] for b in B),max(b[2] for b in B),max(b[3] for b in B)) if B else None
def take(sid,ref,b=None):
    if not ref:return None
    p=next((q for q in(f'{src}/{sid}/{ref}',f'{src}/{ref}',ref) if os.path.isfile(q)),None)
    if not p:warn.append(f'{sid}: missing picture {ref}');return None
    im=Image.open(p)
    if im.mode!='RGBA' or im.getchannel('A').getextrema()[0]>0:warn.append(f'{sid}: {ref} has a solid background')
    name=f"img/{sid}-{'' if b is None else str(abs(hash(b))%997)+'-'}{os.path.splitext(os.path.basename(ref))[0]}-{hashlib.sha1(open(p,'rb').read()).hexdigest()[:6]}.webp"
    if name not in imgs:
        (im.crop(b) if b else im).save(f'{here}/{name}',quality=90);imgs.append(name)
    return name
def thumb(sid,ref):
    # list pictures: the same drawing trimmed to the figure, and small
    p=f'{src}/{sid}/{ref}'
    if not ref or not os.path.isfile(p):return None
    im=Image.open(p).convert('RGBA');b=im.getchannel('A').point(lambda v:255 if v>14 else 0).getbbox();im=im.crop(b);im.thumbnail((420,420))
    name=f"img/t-{sid}-{os.path.splitext(os.path.basename(ref))[0]}-{hashlib.sha1(open(p,'rb').read()).hexdigest()[:6]}.webp"
    if name not in imgs:im.save(f'{here}/{name}',quality=86);imgs.append(name)
    return name
# these are drawn as close-ups of the hand, so the whole body goes first to show how to kneel
CLOSE={'palm-rocks','fingers-back-rocks','back-of-hand-rocks','palm-lifts'}
def build(sid,s):
    ids=[p['id'] for p in s['steps']]
    s.pop('start_step',None) # Ollie starts every stream from step 1
    if len(set(ids))!=len(ids):warn.append(f'{sid}: repeated step ids')
    for p in s['steps']:
        whole=p.get('image')
        p['thumb']=thumb(sid,p.get('image'));p['image']=take(sid,p.get('image'),box(sid,[p.get('image')]))
        if p['id'] in CLOSE:p['frames']=[{'image':whole,'label':'Position','alt':p.get('alt')}]+p['frames']
        fb=box(sid,[f['image'] for f in p.get('frames') or []])
        for f in p.get('frames') or []:
            # the main drawing can also be a frame, so frames get their own file
            r=f['image'];f['image']=take(sid,r,fb)
        if p.get('mistake_image'):p['mistake_image']=take(sid,p['mistake_image'],box(sid,[p['mistake_image']]))
        for k in('name','target','target_text'):
            if not p.get(k):warn.append(f"{sid}/{p['id']}: no {k}")
        t=p['target']
        if not s.get('daily'):
            # the line that says when to move on has to carry the target's own numbers, so a changed target can't leave it behind
            nums=re.findall(r'\d+',p.get('move_on') or '')
            need=[t.get('seconds') if t.get('type')=='hold' else t.get('reps'),t.get('seconds'),t['sets'] if (t.get('sets') or 1)>1 else None]
            lost=[n for n in need if n and str(n) not in nums]
            if not nums or lost:raise SystemExit(f"{sid}/{p['id']}: move_on is missing or doesn't match the target {lost}")
        w=lambda v:set(re.findall(r'[a-z0-9]+',(v or '').lower()))
        if not t.get('note') or len(w(t['note'])&w(p['target_text']))/len(w(t['note']))>=.5:t.pop('note',None) # it only repeats the target
        if 'in each shape' in p['target_text']:t['sets']=2 # one hold for each shape
        if not t.get('seconds' if t.get('type')=='hold' else 'reps'):warn.append(f"{sid}/{p['id']}: target has no amount")
    s['cover']=thumb(sid,s.get('cover')) or s['steps'][-1]['thumb'];s.pop('sources',None);return s
S=[build(sid,json.load(open(f'{src}/{sid}/stream.json'))) for sid in order]
# the warm-up sits beside the streams folder and is ticked off afresh each day
src=os.path.dirname(src.rstrip('/'));W=json.load(open(src+'/warm-up/warm-up.json'));W['steps']=W.pop('moves');W['daily']=True;W=build('warm-up',W)
# saved progress hangs off step ids, so one that was ever live has to still be here, in its stream or its retired list
old=here+'/streams.js'
if os.path.exists(old):
    for a in json.JSONDecoder().raw_decode(open(old).read()[len('const STREAMS = '):])[0]:
        n=next((s for s in S if s['id']==a['id']),None);have={p['id'] for p in n['steps']+n.get('retired',[])} if n else set()
        gone=[p['id'] for p in a['steps']+a.get('retired',[]) if p['id'] not in have]
        if gone:raise SystemExit(f"{a['id']}: live step ids missing: {', '.join(gone)}")
js='const STREAMS = '+json.dumps(S,ensure_ascii=False,indent=1)+';\nconst WARMUP = '+json.dumps(W,ensure_ascii=False,indent=1)+';\nconst IMAGES = '+json.dumps(imgs)+';\n'
# every file carries the version, so old and new can't be mixed; the app checks each against its fingerprint
read=lambda f:open(f'{here}/{f}','rb').read()
def stamp(v):
    for f,a,b in(('index.html',r'((?:src|href)="[\w-]+\.(?:js|css))(?:\?v=\w*)?"',rf'\1?v={v}"'),('sw.js',r"const V = '\w*'",f"const V = '{v}'")):
        t=read(f).decode();n=re.sub(a,b,t);open(f'{here}/{f}','w').write(n)
stamp('')
code=['app.js','core.js','styles.css','liquid.js','gate.js','style/satoshi.woff2','style/mist.webp','manifest.webmanifest','icons/apple-touch-icon.png','icons/icon-192.png','icons/mark.svg']
v=hashlib.sha1(js.encode()+b''.join(read(f) for f in code+['index.html','sw.js'])).hexdigest()[:10];stamp(v)
js+='const FILES = '+json.dumps({f:hashlib.sha256(read(f)).hexdigest()[:20] for f in code+['index.html']})+f";\nconst VERSION = '{v}';\n"
open(here+'/streams.js','w').write(js);print(len(S),'streams',sum(len(s['steps']) for s in S),'steps',len(imgs),'pictures');print('\n'.join(warn))
