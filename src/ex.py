# Weekly Math II exercise solutions (Canvas "Excercises & Solutions", Week 1–6) -> one PNG per exercise, split into task (-q) and solution (-a).
# Split: at "Pointers to the solution" / "Solution"; fallback: the solution starts at the 2nd "(a)" at line start inside an exercise (the task lists (a),(b)… first, the solution repeats them);
# exercises with "Note: The solution … discussed in the tutorials" have no solution.  Usage: python3 ex.py <dir with week PDFs>
import re, json, subprocess, os, sys, tempfile
import numpy as np
from PIL import Image
SRC=sys.argv[1]
OUT=os.path.expanduser("~/Desktop/EBS/S2:2/Study Hub/ex"); os.makedirs(OUT,exist_ok=True)
DPI=110; S=DPI/72
meta=[]
for wk in range(1,7):
    pdf=os.path.join(SRC,f"MathII_ExercisesSolutions_Week{wk}.pdf")
    tmp=tempfile.mkdtemp()
    subprocess.run(['pdftotext','-bbox',pdf,f'{tmp}/b.html'],check=True)
    html=open(f'{tmp}/b.html').read()
    pages=re.findall(r'<page width="([\d.]+)" height="([\d.]+)">(.*?)</page>',html,re.S)
    W,H=float(pages[0][0]),float(pages[0][1])
    words=[]
    for pi,(w,h,body) in enumerate(pages,1):
        for m in re.finditer(r'<word xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)" yMax="([\d.]+)">(.*?)</word>',body):
            words.append((pi,float(m.group(2)),float(m.group(1)),m.group(5)))
    title=None
    heads=[]
    for i,(p,y,x,t) in enumerate(words):
        nxt=words[i+1][3] if i+1<len(words) else ''
        if t in('Exercise','Exercises') and re.match(r'^\d+:?$',nxt) and x<140:
            # title words on the same line
            tw=[w[3] for w in words[i+2:i+12] if w[0]==p and abs(w[1]-y)<2]
            heads.append((p,y,int(nxt.rstrip(':')),' '.join(tw).replace('&amp;','&')))
        if t=='Additional' and nxt.startswith('Exercise') and x<140:
            tw=[w[3] for w in words[i+1:i+16] if w[0]==p and abs(w[1]-y)<2]
            heads.append((p,y,0,' '.join(tw).replace('&amp;','&')))
    heads.sort(key=lambda h:(h[0],h[1]))
    # left margin of body text
    xs=[x for (p,y,x,t) in words if p>1]; LM=min(xs) if xs else 70
    cache={}
    def pageimg(p):
        if p not in cache:
            subprocess.run(['pdftoppm','-gray','-r',str(DPI),'-f',str(p),'-l',str(p),'-png',pdf,f'{tmp}/pg'],check=True)
            c=[f for f in os.listdir(tmp) if f.startswith('pg') and f.endswith('.png')][0]
            cache[p]=Image.open(f'{tmp}/{c}').convert('L'); os.remove(f'{tmp}/{c}')
        return cache[p]
    TOP=40; BOT=H-75
    def crop(a,b):
        (p1,y1),(p2,y2)=a,b; ims=[]
        for p in range(p1,p2+1):
            ya=y1-4 if p==p1 else TOP
            pn=[w[1] for w in words if w[0]==p and w[1]>H-140 and re.match(r'^\d+$',w[3]) and abs(w[2]-W/2)<25
                and not any(v[0]==p and abs(v[1]-w[1])<3 and v is not w for v in words)]
            bot=min(pn)-4 if pn else BOT
            yb=min(y2-4,bot) if p==p2 else bot
            if yb-ya<8: continue
            im=pageimg(p).crop((int((LM-12)*S),int(ya*S),int((W-25)*S),int(yb*S)))
            if im.getextrema()[0]>245: continue
            ims.append(im)
        if not ims: return None
        w=max(i.width for i in ims); h=sum(i.height for i in ims)
        out=Image.new('L',(w,h),255); yy=0
        for i in ims: out.paste(i,(0,yy)); yy+=i.height
        return out
    def squeeze(im,keep=18,thr=248):
        a=np.asarray(im); blank=(a.min(axis=1)>=thr); rows=[]; run=0
        for i,b in enumerate(blank):
            run=run+1 if b else 0
            if not b or run<=keep: rows.append(i)
        while rows and blank[rows[-1]]: rows.pop()
        return Image.fromarray(a[rows])
    last=len(pages)
    seen={}
    for k,(p,y,n,ttl) in enumerate(heads):
        end=(heads[k+1][0],heads[k+1][1]) if k+1<len(heads) else (last,H)
        if p==1 and k==0 and 'Week' in ttl: continue
        seg=[w for w in words if (w[0],w[1])>(p,y+3) and (w[0],w[1])<end]
        segtxt=' '.join(w[3] for w in seg)
        nosol='discussed in the tutorial' in segtxt
        # "(a)" at line start (x near left margin)
        ptr=[(w[0],w[1]) for j,w in enumerate(seg) if w[3] in('Pointers','Pointer','Solution','Solution:') and w[2]<LM+40 and (w[3].startswith('Solution') or (j+1<len(seg) and seg[j+1][3]=='to'))]
        aa=[(w[0],w[1]) for w in seg if w[3]=='(a)' and w[2]<LM+40]
        sol=None if nosol else (ptr[0] if ptr else (aa[1] if len(aa)>=2 else None))
        extra = n==0
        if extra: n=heads[k-1][2] if k else 0
        slug=f"w{wk}-e{n}"+('x' if extra else '')
        while slug in seen: slug+='b'
        seen[slug]=1
        q=crop((p,y),sol or end); a=crop(sol,end) if sol else None
        ent={'id':slug,'week':wk,'n':n,'title':ttl.strip(),'nosol':nosol,'extra':extra or 'not relevant' in ttl}
        if q: q=squeeze(q).quantize(16); q.save(f"{OUT}/{slug}-q.png",optimize=True); ent['q']=f"ex/{slug}-q.png"
        if a: a=squeeze(a).quantize(16); a.save(f"{OUT}/{slug}-a.png",optimize=True); ent['a']=f"ex/{slug}-a.png"
        meta.append(ent)
json.dump(meta,open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'ex_meta.json'),'w'),indent=0)
print(len(meta), sum(1 for m in meta if 'a' in m), sum(1 for m in meta if m['nosol']))
