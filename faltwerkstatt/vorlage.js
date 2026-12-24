// Druckvorlagen als PDF, in Zentimetern aus derselben Geometrie wie das 3D-Bild.
// spiegel=true: Linien auf der Rückseite, die schöne Seite bleibt sauber. Farben gelten immer für die Vorderseite.
const VORLAGE=(()=>{
const T=(x,y,s,g=9,b)=>({k:'text',x,y,s,g,b}),C=p=>({k:'cut',p}),B=(s,p)=>({k:s>0?'berg':'tal',p}),sh=(p,x,y)=>p.map(q=>[q[0]+x,q[1]+y]);
const rect=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y]];
const accI=(m,x,y)=>{const o=[C(sh(m.out,x,y))];for(let c=1;c<m.N;c++)o.push(B(c%2?1:-1,sh([[c*m.p,m.Lb[c]],[c*m.p,m.Lt[c]]],x,y)));return o};
const falze=(m,x,y)=>{               // gleiche, aneinanderstoßende Falze zu langen Linien verbinden
  const g={};m.C.forEach(([a,b,s,k])=>{const p=m.U[a],q=m.U[b];(g[s+'|'+k]=g[s+'|'+k]||[]).push([p,q])});const o=[];
  for(const key in g){let L=null;const s=+key.split('|')[0];g[key].forEach(([p,q])=>{if(L&&Math.hypot(L[L.length-1][0]-p[0],L[L.length-1][1]-p[1])<1e-4)L.push(q);else o.push(B(s,L=[p,q]))})}return o.map(i=>({...i,p:sh(i.p,x,y)}))};
function seiten(id,sp){
  const ob=OBJ.find(o=>o.id==id);if(ob.vorlage)return ob.vorlage(sp);
  const P=(t,land,items,n)=>({t,land,items,n}),pr=OBJ.find(o=>o.id==id).parts;
  if(id=='palmblatt')return[P('Palmblatt',1,[...accI(pr.b,.85,1.5)])];
  if(id=='schwarm'){const k=pr.k,b=[];[3.6,9.4,15.2].forEach(y=>{b.push(C(sh(k.out,14.6,y)),C(rect(14.6+1.6-.13,y-.18,.26,1.26)),{k:'punkt',p:[[14.6+1.9,y+1.38]]})});return[P('Schwarm: Flügel für einen Vogel',0,[...accI({...pr.w,out:pr.w.out},1.2,14.2)]),P('Schwarm: drei Körper, festes Papier',1,b)]}
  if(id=='stern'){const o=[],S=(L,p,y,x=.6)=>{const N=L.length-1,out=[[0,0],[N*p+.7,0],[N*p+.7,L[N]-1],...L.map((l,c)=>[c*p,l]).reverse(),[0,0]];o.push(C(sh(out,x,y)));for(let c=1;c<=N;c++)o.push(B(c%2?1:-1,sh([[c*p,0],[c*p,L[c]]],x,y)));o.push(T(x+N*p+.12,y+.3,'Lasche',5))};
    const b=Array.from({length:21},(_,c)=>STAR.big.W-(c%2?STAR.big.cut:0)),s=Array.from({length:29},(_,c)=>STAR.small.W-(c%2?STAR.small.cut:0));S(b,STAR.big.p,13);S(b,STAR.big.p,5.5);S(s,STAR.small.p,1.25);return[P('Zackenstern',1,o)]}
  if(id=='federn'){const f=pr.f,o=[];[1.2,9.2].forEach(x=>{const m=x+3.6;o.push(C(rect(x,2,7.2,23)),B(1,[[m,2],[m,25]]),C(sh([[0,0],...f.edge,[0,f.L]],m,2)));for(let i=1;i<f.nb;i++)o.push(C(sh(f.cutU(i),m,2)));o.push({k:'hilf',p:[[m+f.m,2.3],[m+f.m,24.6]]})});return[P('Federn: zwei Stück',0,o)]}
  if(id=='magnolie'){const o=[],a=pr.o0,b=pr.i0;for(let i=0;i<6;i++)o.push(C(sh(a.out,3.6+(i%3)*5.4,i<3?1.9:11.4)));for(let i=0;i<3;i++)o.push(C(sh(b.out,3.6+i*5.4,20.9)));
    const g=pr.g,x=17.75,y=2.2,r=([a,b])=>[x+2.4-b,y+a];o.push(C(rect(x,y,2.4,14)));for(let i=1;i<56;i++)o.push(C([[i*.25,.8],[i*.25,2.4]].map(r)));o.push(T(x-.05,y+14.2,'Staubfäden',7));return[P('Magnolie: eine Blüte',0,o)]}
  if(id=='duenen'){const m=pr.b;return[P('Dünen',0,[C(sh(m.out,.7,1.8)),...falze(m,.7,1.8)])]}
  if(id=='arkaden'||id=='rundbau'||id=='lamellen'||id=='kathedrale'){const m=pr.b,x=(21-m.wid)/2,y=2,o=[C(rect(x,y,m.wid,m.DD+m.H))];m.arcs.forEach(a=>o.push(C(sh([...a,a[0]].map(i=>m.U[i]),x,y))));m.lines.forEach(a=>o.push(C(sh(a.map(i=>m.U[i]),x,y))));
    const f=m.C.map(([a,b,s])=>({s,y:m.U[a][1],a:m.U[a][0],b:m.U[b][0]})).sort((p,q)=>p.s-q.s||p.y-q.y||p.a-q.a),j=[];f.forEach(e=>{const l=j[j.length-1];if(l&&l.s==e.s&&Math.abs(l.y-e.y)<1e-4&&Math.abs(l.b-e.a)<1e-4)l.b=e.b;else j.push({...e})});j.forEach(e=>o.push(B(e.s,sh([[e.a,e.y],[e.b,e.y]],x,y))));return[P(OBJ.find(o=>o.id==id).name,0,o)]}
  if(id=='qualle'){const o=[],R=SCHIRM;[pr.a,pr.b].forEach((m,h)=>{const x=.9,y=h?1.3:10.95,v=R.vv,e=c=>[c*m.p,v[c%2][R.r1]],top=c=>[c*m.p,v[c%2][R.J]],out=[[0,0],[27.7,0],[27.7,9.2],...Array.from({length:21},(_,c)=>top(20-c)),[0,0]];o.push(C(sh(out,x,y)));for(let c=1;c<=20;c++){o.push(B(c%2?1:-1,sh([[c*m.p,0],e(c)],x,y)),B(c%2?-1:1,sh([e(c),top(c)],x,y)))}o.push(B(-1,sh(Array.from({length:21},(_,c)=>e(c)),x,y)));for(let c=0;c<20;c++)o.push({k:'punkt',p:sh([[(c+.5)*m.p,.35]],x,y)});o.push(T(x+27.05,y+.3,'Lasche',4.5))});
    const t=[];for(let i=0;i<=20;i++)t.push(C([[1.5+i*.7,1.8],[1.5+i*.7,27]]));t.push(C([[1.5,1.8],[15.5,1.8]]),C([[1.5,27],[15.5,27]]));return[P('Qualle: Schirm',1,o),P('Qualle: Fangarme für zwei Quallen',0,t)]}
  if(id=='drehlicht'){const m=pr.b,x=.9,y=2.4,n=TW.n,id2=(i,j)=>j*(n+1)+i,fl=j=>(n+1)*(TW.rows+1)+j,U=m.U,out=[];for(let i=0;i<=n;i++)out.push(U[id2(i,0)]);for(let j=0;j<=TW.rows;j++)out.push(U[fl(j)]);for(let i=n;i>=0;i--)out.push(U[id2(i,TW.rows)]);for(let j=TW.rows;j>=0;j--)out.push(U[id2(0,j)]);return[P('Drehlicht',1,[C(sh(out,x,y)),...falze(m,x,y)])]}
  if(id=='sattel'){const m=pr.b,mn=[0,1].map(k=>Math.min(...m.U.map(u=>u[k]))),mx=[0,1].map(k=>Math.max(...m.U.map(u=>u[k]))),x=1-mn[0],y=5-mn[1];return[P('Sattel',0,[C(rect(1,5,mx[0]-mn[0],mx[1]-mn[1])),...falze(m,x,y)])]}
}
const enc=s=>[...s].map(c=>{const k=c.charCodeAt(0);return c=='('||c==')'||c=='\\'?'\\'+c:k>255?'-':k>126?'\\'+k.toString(8).padStart(3,'0'):c}).join('');
function pdf(id,spiegel){
  const S=seiten(id,spiegel).map(p=>id=='federn'&&spiegel?{...p,items:p.items.map(i=>i.k=='berg'?{...i,k:'tal'}:i)}:p),   // Feder: Linien liegen beim Schneiden immer außen
   k=72/2.54,f=x=>x.toFixed(2),ob=[],pg=[];
  S.forEach(s=>{const sp=spiegel&&!s.fest,w=s.land?29.7:21,h=s.land?21:29.7,X=x=>f((sp?w-x:x)*k),L=['1 J 1 j'];
    const st={cut:'0.12 0.07 0.09 RG 0.7 w [] 0 d',berg:'0.83 0.17 0.09 RG 0.8 w [6 2.5] 0 d',tal:'0.11 0.29 0.79 RG 0.8 w [6 2.2 0.4 2.2] 0 d',hilf:'0.5 g 0.5 G 0.5 w [0.1 3] 0 d'};
    const text=(x,y,t,g,b,c='0.12 0.07 0.09 rg')=>L.push(`BT ${c} /F${b?2:1} ${g} Tf ${f(x*k)} ${f(y*k)} Td (${enc(t)}) Tj ET`);
    s.items.filter(i=>i.k=='voll').forEach(i=>L.push('0.106 0.165 0.333 rg '+i.p.map((p,n)=>`${X(p[0])} ${f(p[1]*k)} ${n?'l':'m'}`).join(' ')+' h f'));
    for(const q of['hilf','tal','berg','cut']){const I=s.items.filter(i=>i.k==q);if(!I.length)continue;L.push(st[q]);I.forEach(i=>L.push(i.p.map((p,n)=>`${X(p[0])} ${f(p[1]*k)} ${n?'l':'m'}`).join(' ')+' S'))}
    s.items.filter(i=>i.k=='punkt').forEach(i=>{const[x,y]=i.p[0],r=.07;L.push('[] 0 d 0.12 0.07 0.09 RG 0.6 w '+Array.from({length:13},(_,n)=>`${X(x+r*Math.cos(n*Math.PI/6))} ${f((y+r*Math.sin(n*Math.PI/6))*k)} ${n?'l':'m'}`).join(' ')+' S')});
    s.items.filter(i=>i.k=='text').forEach(i=>text(sp?w-i.x-i.s.length*i.g*.018:i.x,i.y,i.s,i.g,i.b));
    // Fußzeile: Titel, Legende, Kontrollmaß
    const y=.75;text(1,y,s.t,s.land?9.5:Math.min(9.5,9.5*31/s.t.length),1);const x0=w-13.6;
    const leg=(x,q,t)=>{L.push(st[q],`${f(x*k)} ${f((y+.1)*k)} m ${f((x+.9)*k)} ${f((y+.1)*k)} l S`);text(x+1.05,y,t,7)};
    leg(x0,'cut','schneiden');leg(x0+2.7,'berg','Berg');leg(x0+4.7,'tal','Tal');L.push('0.12 0.07 0.09 RG 0.7 w [] 0 d',`${f((w-6)*k)} ${f((y+.1)*k)} m ${f((w-1)*k)} ${f((y+.1)*k)} l S`);[w-6,w-1].forEach(x=>L.push(`${f(x*k)} ${f((y-.02)*k)} m ${f(x*k)} ${f((y+.22)*k)} l S`));text(w-5.6,y+.2,'5 cm, Druck auf 100 %',6.5);
    text(1,y-.34,s.fuss?s.fuss:s.fest?'Diese Seite bleibt, wie sie ist. Sie wird nicht gefaltet.':spiegel?'Auf die Rückseite des schönen Papiers drucken. Hier schneiden und rillen, dann umdrehen und nach der 3D-Anleitung falten.':'Übungsvorlage: Die bedruckte Seite liegt oben.',6.5);
    pg.push([w,h,L.join('\n')])});
  const n=pg.length;ob[1]='<</Type/Catalog/Pages 2 0 R>>';ob[2]=`<</Type/Pages/Count ${n}/Kids[${pg.map((_,i)=>`${5+2*i} 0 R`).join(' ')}]>>`;ob[3]='<</Type/Font/Subtype/Type1/BaseFont/Helvetica/Encoding/WinAnsiEncoding>>';ob[4]='<</Type/Font/Subtype/Type1/BaseFont/Helvetica-Bold/Encoding/WinAnsiEncoding>>';
  pg.forEach(([w,h,c],i)=>{ob[5+2*i]=`<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${f(w*k)} ${f(h*k)}]/Resources<</Font<</F1 3 0 R/F2 4 0 R>>>>/Contents ${6+2*i} 0 R>>`;ob[6+2*i]=`<</Length ${c.length}>>\nstream\n${c}\nendstream`});
  let o='%PDF-1.4\n';const at=[];for(let i=1;i<ob.length;i++){at[i]=o.length;o+=`${i} 0 obj\n${ob[i]}\nendobj\n`}const x=o.length;o+=`xref\n0 ${ob.length}\n0000000000 65535 f \n`+at.slice(1).map(a=>String(a).padStart(10,'0')+' 00000 n \n').join('')+`trailer\n<</Size ${ob.length}/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`;return o}
return{seiten,pdf}})();
if(typeof module!='undefined')module.exports=VORLAGE;
