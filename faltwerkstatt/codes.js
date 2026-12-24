// Codes fürs Zuhause: sechs Stücke, die einen eigenen QR-Code tragen. Zentimeter wie überall.
// netz(): beliebiges Faltteil aus fertigen 3D-Flächen. Rechnet das flache Netz und jede Zwischenlage dehnungsfrei.
const QRC=(()=>{
const s={k:'wlan',ssid:'Gästenetz',psw:'willkommen',url:'https://example.org',txt:'Schön, dass du da bist!',bsp:true};let M=null,key='';
const esc=t=>t.replace(/([\\;,:"])/g,'\\$1');
const daten=()=>s.k=='wlan'?`WIFI:T:${s.psw?'WPA':'nopass'};S:${esc(s.ssid)};${s.psw?`P:${esc(s.psw)};`:''};`:(s.k=='link'?s.url:s.txt).trim()||' ';
// Mindestens 29 Felder: darauf sind Stadt und Basalt abgestimmt. Höchstens 37, sonst werden die Felder zu fein.
function matrix(){const d=daten();if(d==key)return M;qrcode.stringToBytes=t=>[...new TextEncoder().encode(t)];let r=null;
  for(const[v,l]of[[3,'H'],[3,'Q'],[3,'M'],[4,'Q'],[4,'M'],[5,'Q'],[5,'M'],[5,'L']]){try{const q=qrcode(v,l);q.addData(d);q.make();r=q;break}catch(e){}}
  if(!r)throw new Error('lang');const n=r.getModuleCount();M={n,d:(y,x)=>r.isDark(y,x)};key=d;return M}
// dunkle Läufe als Rechtecke in einem Quadrat der Seite g um den Nullpunkt, y nach oben
function felder(g){const m=matrix(),a=g/m.n,o=[],e=.004;for(let y=0;y<m.n;y++)for(let x=0;x<m.n;x++)if(m.d(y,x)){let z=x;while(z<m.n&&m.d(y,z))z++;o.push([x*a-g/2-e,g/2-(y+1)*a-e,z*a-g/2+e,g/2-y*a+e]);x=z}return o}
const eck=([a,b,c,d])=>[[a,b],[c,b],[c,d],[a,d]];
return{s,daten,matrix,felder,eck}})();

(()=>{
const D=PI/180,S=Math.sin,Co=Math.cos,{map,move,rx,ry,rz,tr,chain,ears,rnd=i=>{const x=Math.sin(i*127.1+11.7)*43758.5;return x-Math.floor(x)}}=W,{pt,mix,along,JA,cut,score,RILL,INK}=FW,{rep,repP}=W2;
const TINTE='#1b2a55',sub=(a,b)=>a.map((x,i)=>x-b[i]),add=(a,b,t=1)=>a.map((x,i)=>x+b[i]*t),dot=(a,b)=>a.reduce((q,x,i)=>q+x*b[i],0),len=a=>Math.hypot(...a),un=a=>{const l=len(a);return a.map(x=>x/l)},X=(u,v)=>[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];
const rot=(v,k,a)=>{const c=Co(a),q=S(a),w=X(k,v),d=dot(k,v)*(1-c);return v.map((x,i)=>x*c+w[i]*q+k[i]*d)};
const sh=(p,x,y)=>p.map(q=>[q[0]+x,q[1]+y]),nach=(u,i,n,a=.04,b=.96)=>seg((u-a)/(b-a)*n-i,0,1);
const clip=(p,c)=>{let o=p;for(let i=0;i<c.length&&o.length;i++){const a=c[i],b=c[(i+1)%c.length],f=q=>(b[0]-a[0])*(q[1]-a[1])-(b[1]-a[1])*(q[0]-a[0]),r=o;o=[];r.forEach((q,k)=>{const w=r[(k+1)%r.length],s=f(q),t=f(w);if(s>=0)o.push(q);if(s*t<0){const z=s/(s-t);o.push([q[0]+z*(w[0]-q[0]),q[1]+z*(w[1]-q[1])])}})}return o};
// Vielecke als Fläche ohne Falze
const flaeche=L=>{const U=[],T=[];L.forEach(p=>{const b=U.length;p.forEach(q=>U.push(q));for(let i=2;i<p.length;i++)T.push([b,b+i-1,b+i])});if(!U.length){U.push([0,0],[0,0],[0,0]);T.push([0,1,2])}return{U,T,C:[]}};
const legen=(m,x=0,y=0,z=0)=>map(m,(a,b)=>[a+x,b+y,z]);

/* ----- Netz -----  F: [{p:[3D-Punkte, von der schönen Seite gegen den Uhrzeiger], e:[Elternfläche, a, b] mit a→b in Elternrichtung, hin:Lasche, g:Falzgruppe}] */
function netz(F){
  const N=F.map(f=>{let n=[0,0,0];const p=f.p;for(let i=1;i<p.length-1;i++)n=add(n,X(sub(p[i],p[0]),sub(p[i+1],p[0])));return un(n)}),fl=[],U=[],T=[],C=[],B=[],K=[];
  F.forEach((f,i)=>{let q;
    if(!f.e){const t=un(sub(f.p[1],f.p[0])),o=X(N[i],t);q=f.p.map(p=>[dot(sub(p,f.p[0]),t),dot(sub(p,f.p[0]),o)]);K.push(null)}
    else{const[h,a,b]=f.e,H=F[h],ix=v=>H.p.findIndex(p=>len(sub(p,v))<1e-5),a2=fl[h][ix(a)],b2=fl[h][ix(b)],l=len(sub(b,a)),t=un(sub(b,a)),t2=[(b2[0]-a2[0])/l,(b2[1]-a2[1])/l],o=X(t,N[i]),o2=[t2[1],-t2[0]];   // o zeigt von der Kante ins Kind
      q=f.p.map(p=>{const d=sub(p,a),u=dot(d,t),w=dot(d,o);return[a2[0]+t2[0]*u+o2[0]*w,a2[1]+t2[1]*u+o2[1]*w]});
      K.push({h,a:[...a2,0],t:[...t2,0],w:Math.atan2(dot(X(N[h],N[i]),t),dot(N[h],N[i]))})}
    fl.push(q);const b=U.length;f.v=b;q.forEach(p=>{U.push(p);B.push(i)});ears(q).forEach(t=>T.push(t.map(v=>v+b)))});
  F.forEach((f,i)=>{if(!f.e)return;const[h,a,b]=f.e,H=F[h],ix=v=>H.v+H.p.findIndex(p=>len(sub(p,v))<1e-5);C.push([ix(a),ix(b),K[i].w>=0?1:-1,f.g??i])});
  // Schnittkanten: alle Ränder, die kein Falz sind
  const k=p=>Math.round(p[0]*2e3)+','+Math.round(p[1]*2e3),falz=new Set(C.flatMap(([a,b])=>[k(U[a])+'|'+k(U[b]),k(U[b])+'|'+k(U[a])])),E=new Map;
  fl.forEach(q=>q.forEach((p,i)=>{const r=q[(i+1)%q.length];if(!falz.has(k(p)+'|'+k(r))&&k(p)!=k(r)){const s=E.get(k(p))||[];s.push([p,r]);E.set(k(p),s)}}));
  const rand=[];for(const[,s]of E)while(s.length){let[p,r]=s.pop();const L=[p,r];for(;;){const w=E.get(k(r));if(!w||!w.length)break;r=w.pop()[1];L.push(r);if(k(r)==k(p))break}rand.push(L)}
  const f0=F[0],t0=un(sub(f0.p[1],f0.p[0])),o0=X(N[0],t0);
  return{U,T,C,B,K,F,fl,rand,ziel:(x,y,z)=>add(add(add(f0.p[0],t0,x),o0,y),N[0],z)}}
// q: Anteil je Fläche (Zahl oder Funktion); f: danach anzuwendende Lage
function falte(m,q,f=(x,y,z)=>[x,y,z]){const g=typeof q=='function'?q:()=>q,L=[];
  m.K.forEach((k,i)=>{if(!k){L.push([p=>p,v=>v]);return}const[pp,pv]=L[k.h],w=k.w*g(i);L.push([p=>pp(add(k.a,rot(sub(p,k.a),k.t,w))),v=>pv(rot(v,k.t,w))])});
  const o=new Float32Array(3*m.U.length);m.U.forEach((u,i)=>{const b=m.B[i];let p=L[b][0]([u[0],u[1],0]);if(m.F[b].hin)p=add(p,L[b][1]([0,0,1]),-.035*Math.min(1,Math.abs(g(b))));const r=f(...p);o[3*i]=r[0];o[3*i+1]=r[1];o[3*i+2]=r[2]});return o}
const boden=P=>{let m=1e9;for(let i=2;i<P.length;i+=3)m=Math.min(m,P[i]);return move(P,tr(0,0,-m+.01))};
const kasten=m=>[0,1].map(k=>[Math.min(...m.U.map(u=>u[k])),Math.max(...m.U.map(u=>u[k]))]);
const mitteN=m=>{const b=kasten(m);return[-(b[0][0]+b[0][1])/2,-(b[1][0]+b[1][1])/2]};
// Lasche an Kante a→b der Fläche h, in Richtung r (3D), Höhe w, Gehrung c
const lasche=(h,a,b,r,w,c=.5,g)=>{const t=un(sub(b,a)),l=len(sub(b,a)),d=un(add(r,t,-dot(r,t))),k=Math.min(w*c,l*.42);return{e:[h,a,b],hin:1,g,p:[b,a,add(add(a,t,k),d,w),add(add(b,t,-k),d,w)]}};
const items=(m,x,y,w=0)=>{const c=Co(w),s=S(w),r=p=>p.map(q=>[c*q[0]-s*q[1]+x,s*q[0]+c*q[1]+y]);return[...m.rand.map(p=>({k:'cut',p:r(p)})),...m.C.map(([a,b,v])=>({k:v>0?'berg':'tal',p:r([m.U[a],m.U[b]])}))]};
const voll=(L,x,y,f=q=>q)=>L.map(p=>({k:'voll',p:sh(p.map(f),x,y)}));
const karteSeite=(t,g,rand,L=[[10.5,16]],txt)=>({t,land:0,fest:1,items:[...L.flatMap(([x,y])=>[...voll(QRC.felder(g).map(QRC.eck),x,y),{k:'cut',p:sh(rand,x,y)}]),{k:'text',x:1,y:28.3,s:txt||'Auf festes, mattes Papier drucken. Der weiße Rand um den Code gehört dazu.',g:9}]});
const kreis=(r,n=48,a0=0)=>Array.from({length:n+1},(_,i)=>[r*Co(a0+i*2*PI/n),r*S(a0+i*2*PI/n)]);
const quad=h=>[[-h,-h],[h,-h],[h,h],[-h,h],[-h,-h]];
const punkt=(f,x,y,z)=>f(x,y,z);
const stelle=(o)=>OBJ.push(o),SCAN='Halte das Handy gerade davor, etwa eine Unterarmlänge entfernt.';
const code=(g)=>flaeche(QRC.felder(g).map(QRC.eck));
const RILLT=['Es knickt neben der Linie','Zieh die Linie noch einmal kräftiger nach. Auf festem Papier hilft ein Lineal, über das du die Falte hochbiegst.'];

/* ---------- 1 Codeblüte ---------- */
{const n=9,R=4.25,h=1.7,g=5.75,Rc=R/Co(PI/n),al=i=>(i-.5)*2*PI/n-PI/2,e3=(i,r,z)=>[r*Co(al(i)),r*S(al(i)),z];
 const F=[{p:Array.from({length:n},(_,i)=>e3(i,Rc,h))}];
 for(let i=0;i<n;i++){const a=e3(i,Rc,h),b=e3(i+1,Rc,h),a0=e3(i,Rc,0),b0=e3(i+1,Rc,0),k=F.length,m=i*2*PI/n-PI/2;F.push({e:[0,a,b],g:'o',p:[b,a,a0,b0]});F.push(lasche(k,a0,b0,[-Co(m),-S(m),0],.7,.5,'u'));const m2=(i+1)*2*PI/n-PI/2;F.push(lasche(k,b0,b,[-S(m2),Co(m2),0],.42,1.6,'s'))}
 const deckel=netz(F),dP=(q,z=0)=>falte(deckel,q,(x,y,zz)=>{const p=deckel.ziel(x,y,zz);return[p[0],p[1],p[2]+z]});
 // Blütenblatt mit Mittelfalz, beide Hälften leicht gewölbt; Querschnitt wird längs verschoben, also dehnungsfrei
 const blatt=(L,w)=>{const nv=20,na=10,U=[],T=[],C=[],hw=v=>v<.12?lerp(.95,w*S(PI*(.12*.86+.14))**.8,ease(v/.12)):w*Math.max(.004,S(PI*(v*.86+.14))**.8);for(let j=0;j<=nv;j++)for(let i=0;i<=na;i++)U.push([hw(j/nv)*(2*i/na-1),j/nv*L]);
  for(let j=0;j<nv;j++)for(let i=0;i<na;i++){const a=j*(na+1)+i;T.push([a,a+1,a+na+2],[a,a+na+2,a+na+1])}for(let j=0;j<nv;j++)C.push([j*(na+1)+5,(j+1)*(na+1)+5,-1,'m']);
  const o=[];for(let j=0;j<=nv;j++)o.push(U[j*(na+1)]);for(let j=nv;j>=0;j--)o.push(U[j*(na+1)+na]);o.push(o[0]);return{U,T,C,L,w,out:o}};
 const bP=(m,q,f)=>map(m,(s,v)=>{const a=Math.abs(s),k=.13*q,w=32*D*q,b=k<1e-3?a*Co(w):(S(w)-S(w-k*a))/k,z=k<1e-3?a*S(w):(Co(w-k*a)-Co(w))/k;return f(Math.sign(s)*b,v,z)});
 const KR=[[12.4,2.75,5,5.0,0,'#c9566a'],[10.8,2.5,24,4.8,.5,'#df7b84'],[8.9,2.2,43,4.62,0,'#efaaa5'],[6.6,1.85,62,4.45,.5,'#fadcd0']].map(([L,w,t,r,o,c])=>{const m=blatt(L,w);return{m,r:rep(m,n),t,r0:r,o,c}});
 const parts={d:deckel,p:KR[0].m},farben={d:['#fffdf8','#f3e9dc'],p:['#e58a94','#c9566a'],c:[TINTE,TINTE]};KR.forEach((k,i)=>{parts['k'+i]=k.r;farben['k'+i]=[k.c,k.c]});
 const kr=(i,u)=>{const k=KR[i];return repP(k.r,j=>{const t=u>=1?1:nach(u,j,n,0,1);return bP(k.m,1,chain(rx(k.t*D),tr(0,k.r0+7*(1-t),.04+.02*(3-i)+5*(1-t)),rz((j+k.o)*2*PI/n+PI)))})};
 const bis=(k,u)=>{const o={};for(let i=0;i<k;i++)o['k'+i]=kr(i,1);if(k<4)o['k'+k]=kr(k,u);return o},cP=(z=0)=>legen(parts.c,0,0,h+.03+z);
 stelle({id:'codebluete',qr:1,name:'Codeblüte',bg:'#8fb3a8',teil:'36 Blätter mit Mittelfalz',farben,goal:'Eine offene Seerose für den Tisch. In ihrer Mitte wartet dein Code, zum Beispiel für das Gästenetz oder eine Playlist.',
 mat:['4 Blatt A4 von Himbeer bis Blassrosa, 120 g','1 Blatt Weiß für die Mitte, 160 g','Fester Karton, 10 cm rund','Leerer Kugelschreiber, Bastelkleber'],parts,neu(){parts.c=code(g)},
 vorlage(r){const o=[],a=mitteN(deckel);KR.forEach((k,i)=>{const it=[],w=k.w=2*Math.max(...k.m.out.map(p=>p[0]))+.3,sp=Math.min(5,Math.floor(19.4/w));for(let j=0;j<n;j++){const z=Math.floor(j/sp),dreh=0;const x=.8+w/2+(j%sp)*w,y=1.5+z*(k.m.L+.3);it.push({k:'cut',p:sh(k.m.out,x,y)},{k:'tal',p:[[x,y],[x,y+k.m.L]]})}
   const hoch=1.5+Math.ceil(n/sp)*(k.m.L+.3);if(hoch>29.2){const je=sp*Math.floor(27.6/(k.m.L+.3));o.push({t:`Codeblüte, Kranz ${i+1}: ${Math.ceil(n/je)}-mal drucken, 9 Blätter nötig`,land:0,items:it.slice(0,2*je)})}else o.push({t:`Codeblüte, Kranz ${i+1}: 9 Blätter`,land:0,items:it})});
   const b=kasten(deckel),x=10.5+a[0],y=15+a[1],c=deckel.fl[0],m=[c.reduce((s,p)=>s+p[0]/n,0)+x,c.reduce((s,p)=>s+p[1]/n,0)+y],q=voll(QRC.felder(g).map(QRC.eck),...m),t=Math.atan2(deckel.fl[0][1][1]-deckel.fl[0][0][1],deckel.fl[0][1][0]-deckel.fl[0][0][0]);
   if(r)o.push({t:'Codeblüte: Mitte, Vorderseite',land:0,fest:1,fuss:'Vorderseite. Beidseitig drucken, über die lange Kante wenden.',items:q},{t:'Codeblüte: Mitte, Rückseite',land:0,items:items(deckel,x,y)});else o.push({t:'Codeblüte: Mitte mit Code',land:0,items:[...q,...items(deckel,x,y)]});return o},
 steps:[
 {n:'Ausschneiden',s:9,t:'Schneide die Blätter aus und sortiere sie in vier Stapel nach Größe.',p:'Drei Lagen Papier auf einmal schneiden geht gut und spart viel Zeit.',cam:{az:-6,el:62},f(u,A){const o={},L=[];KR.forEach((k,i)=>{const x=(i-1.5)*5.6;L.push(sh(k.m.out,x,-6).map(p=>[...p,.06]));o['k'+i]=repP(k.r,j=>map(k.m,(a,b)=>[a+x,b-6,-.004*j]))});cut(A,L,u);return o},chk:[JA()]},
 {n:'Mittelfalz',s:6,t:'Rille jedes Blatt einmal längs in der Mitte und falte es zu dir hin. Danach wölbst du beide Hälften über dem Finger.',p:'Der Falz gibt dem Blatt Halt. Es bleibt später von selbst oben.',cam:{az:-28,el:40},f(u,A){const m=KR[0].m,q=seg(u,.3,.95),P=boden(bP(m,q,(x,y,z)=>[x,y-6,z]));if(u<.3)A.pen([0,-6+m.L*u/.3,.05]);else if(u<1)[-1,1].forEach((s,i)=>A.finger(i,[s*2.2,.4,1.1+q],[s*.7,0,.7]));A.hi=()=>.09;return{p:P}},chk:[JA('Dann alle übrigen genauso. Das geht schnell.'),RILLT]},
 {n:'Mitte falten',s:9,t:'Schneide das Neuneck mit dem Code aus. Knick alle neun Seiten nach unten, dann die kleinen Laschen nach innen.',p:'Der Code bleibt dabei glatt liegen. Streich nur über die Kanten.',cam:{az:-24,el:42},f(u,A){const a=seg(u,.05,.55),b=seg(u,.5,.92);A.hi=()=>.05;return{d:dP(i=>deckel.F[i].g=='o'?a:b,.02),c:cP(.02)}},chk:[JA(),['Die Seiten springen auf','Kleb jede Seite mit ihrer schmalen Lasche an die Nachbarseite. Danach steht der Sockel fest.']]},
 {n:'Erster Kranz',s:9,t:'Kleb den Sockel mitten auf den runden Karton. Setz dann die neun größten Blätter ringsum an seinen Fuß, fast flach.',p:'An jede Seite des Neunecks kommt genau ein Blatt. So stimmt der Abstand von selbst.',cam:{az:-18,el:46},f(u,A){A.disc(5,.03,true);A.hi=()=>.03;return{d:dP(1),c:cP(),k0:kr(0,u)}},chk:[JA(),['Die Blätter kippen nach unten','Knick das unterste Stück jedes Blatts ein wenig ab und kleb es flach auf den Karton.']]},
 {n:'Drei weitere Kränze',s:14,t:'Jetzt Kranz für Kranz nach innen, immer auf die Lücken davor und jedes Mal steiler.',p:'Die letzten neun lehnen sich an den Sockel.',cam:{az:-18,el:44},f(u,A){A.disc(5,.03,true);A.hi=()=>.03;const k=Math.min(2,Math.floor(u*3));return{d:dP(1),c:cP(),...bis(k+1,u>=1?1:u*3-k)}},chk:[JA(),['Ein Blatt verdeckt den Code','Bieg es etwas weiter nach außen. Von oben muss der ganze weiße Rand frei bleiben.']]},
 {n:'Scannen',s:4,t:'Schau von oben in die Blüte und halte die Kamera darüber.',p:SCAN,cam:{az:0,el:86},f(u,A){A.disc(5,.03,true);A.hi=()=>0;return{d:dP(1),c:cP(),...bis(4,1)}},chk:[JA('Fertig. Stell sie dorthin, wo Gäste sitzen.'),['Der Code wird nicht erkannt','Meist liegt Schatten darauf. Dreh die Blüte ins Licht oder biege die inneren Blätter auf.']]}]})}

/* ---------- 2 Strudel ---------- */
{const K=8,s0=8.8,s1=3.15,Hh=7,z1=.5,g=5.3,Ro=10,sk=k=>s0*(s1/s0)**(k/K),zk=k=>Hh-(Hh-z1)*(k/K)**.88+(k%2?.42:0)*(1-k/K*.35),P=(k,i)=>{const a=k*90/K*D+(i-.5)*PI/2-PI/2-PI/4+PI/4,r=sk(k)*Math.SQRT2;return[r*Co(a),r*S(a),zk(k)]};
 const N=(a,b,c)=>un(X(sub(b,a),sub(c,a))),F=[];
 for(let k=0;k<K;k++){const A=P(k,0),B=P(k,1),C=P(k+1,1),E=P(k+1,0),i=F.length;F.push(k?{p:[A,B,C],e:[bk,B,A],g:'r'+k}:{p:[A,B,C]});F.push({p:[A,C,E],e:[i,C,A],g:'d'+k});var bk=i+1}
 // Nachbarbahn: Klebelaschen an der Längskante B→C liegen hinter deren Fläche
 for(let k=0;k<K;k++){const B=P(k,1),C=P(k+1,1),a=B,c=P(k+1,2),e=P(k+1,1),n=N(a,c,e),t=un(sub(C,B));F.push(lasche(2*k,B,C,X(n,sub(B,C)),.62,.62,'l'))}
 {const A=P(0,0),B=P(0,1),m=un([(A[0]+B[0])/2,(A[1]+B[1])/2,0]);F.push(lasche(0,A,B,m,.8,1,'a'));const C=P(K,1),E=P(K,0),q=un([(C[0]+E[0])/2,(C[1]+E[1])/2,0]);F.push(lasche(2*K-1,C,E,q,.6,1,'b'))}
 const bahn=netz(F),hinK=bahn.F.map(f=>f.g);
 const G=[],q4=(x,y,z)=>[x,y,z],y0=-Ro,yi=-s0,zf=Hh+.06;G.push({p:[q4(-Ro,y0,zf),q4(Ro,y0,zf),q4(s0,yi,zf),q4(-s0,yi,zf)]});G.push({e:[0,q4(-Ro,y0,zf),q4(Ro,y0,zf)],g:'k',p:[q4(Ro,y0,zf),q4(-Ro,y0,zf),q4(-Ro,y0,0),q4(Ro,y0,0)]});G.push(lasche(1,q4(-Ro,y0,0),q4(Ro,y0,0),[0,1,0],1,1,'u'));G.push(lasche(1,q4(Ro,y0,0),q4(Ro,y0,zf),[0,1,0],.8,.5,'s'));
 const leiste=netz(G),dreh=i=>rz(i*PI/2);
 const bz=(q,i,...f)=>falte(bahn,q,chain(bahn.ziel,...f,dreh(i))),lz=(q,i,...f)=>falte(leiste,q,chain(leiste.ziel,...f,dreh(i)));
 const bm=mitteN(bahn),lm=mitteN(leiste),liegt=(m,q,c)=>boden(falte(m,q,(x,y,z)=>[x+c[0],y+c[1],z]));
 const FB=['#f8d9a0','#f0a868','#e2703f','#b04a45'],parts={b:bahn,r:leiste,k:flaeche([quad(Ro-.1).slice(0,4)]),w:flaeche([quad(3.6).slice(0,4)])},farben={b:['#f0a868','#f7d3ac'],r:['#fffdf8','#f0e6d8'],k:['#efe4da','#e4d5c5'],w:['#fffdf8','#fffdf8'],c:[TINTE,TINTE]};
 for(let i=0;i<4;i++){parts['b'+i]=bahn;parts['r'+i]=leiste;farben['b'+i]=[FB[i],FB[i]];farben['r'+i]=['#fffdf8','#f0e6d8']}
 const grund=(z=0)=>({k:legen(parts.k,0,0,.0),w:legen(parts.w,0,0,z1-.12+z),c:legen(parts.c,0,0,z1-.09+z)});
 stelle({id:'codestrudel',qr:1,name:'Strudel',bg:'#d9c3ae',teil:'4 gleiche Bahnen im Kasten',farben,goal:'Ein Trichter aus Papier, der sich um neunzig Grad in die Tiefe dreht. Am Grund liegt dein Code.',
 mat:['4 Blatt A4 in vier Tönen von Gelb bis Rot, 160 g','2 Blatt Weiß für den Kasten, 200 g','Karton 20 × 20 cm als Rückwand, ein Stück Moosgummi 5 mm','Lineal, leerer Kugelschreiber, Bastelkleber'],parts,neu(){parts.c=code(g)},
 vorlage(){const it=[],b=kasten(leiste);[1.35,1.35+b[1][1]-b[1][0]+.3].forEach(y=>it.push(...items(leiste,14.85+lm[0],y-b[1][0])));const kb=kasten(bahn),land=(kb[0][1]-kb[0][0])>19.6?1:0;return[{t:'Strudel: eine Bahn, 4-mal in vier Tönen',land,items:items(bahn,(land?14.85:10.5)+bm[0],(land?10.9:15.4)+bm[1])},{t:'Strudel: zwei Kastenleisten, 2-mal',land:1,items:it},karteSeite('Strudel: Code für den Grund',g,quad(3.6),[[10.5,20]])]},
 steps:[
 {n:'Ausschneiden',s:10,t:'Schneide die vier Bahnen aus. Alle vier sind gleich, nur die Farbe wechselt.',p:'Die kleinen Laschen an der Längskante gehören dazu.',cam:{az:-6,el:62},f(u,A){cut(A,bahn.rand.map(L=>L.map(p=>[p[0]+bm[0],p[1]+bm[1],.06])),u);return{b:liegt(bahn,0,bm)}},chk:[JA(),['Eine Lasche ist ab','Kein Problem. Kleb an der Stelle später einen schmalen Papierstreifen dahinter.']]},
 {n:'Rillen',s:12,t:RILL,p:'Die Linien stehen schräg zueinander. Genau das erzeugt später die Drehung.',cam:{az:-10,el:56},f(u,A){const P=liegt(bahn,0,bm);score(A,bahn,P,u,'b');return{b:P}},chk:[JA(),RILLT]},
 {n:'Bahn falten',s:9,t:'Falte die Linien der Reihe nach. Blau knickt zu dir hin, Rot von dir weg. Die Bahn beginnt sich von selbst zu drehen.',p:'Fang am breiten Ende an und arbeite dich zum schmalen vor.',cam:{az:-30,el:40},f(u,A){const n=2*K,k=u*1.06*n;A.hi=(p,c)=>.05;return{b:liegt(bahn,i=>{const f=bahn.F[i],j=f.hin?(f.g=='l'?2*(i-2*K):f.g=='a'?0:n-1):i;return ease(clamp(k-j+(u>=1?9:0)))},bm)}},chk:[JA('Und jetzt die drei anderen Bahnen.'),['Die Bahn dreht sich nicht','Zwei benachbarte Linien haben die gleiche Richtung. Vergleich die Farben auf der Vorlage.']]},
 {n:'Vier werden eins',s:12,t:'Kleb die Bahnen an den Laschen nacheinander aneinander. Die letzte schließt den Ring.',p:'Halte jede Naht kurz fest, bevor du die nächste klebst.',cam:{az:-26,el:52},f(u,A){const o={};for(let i=0;i<4;i++){const t=i?nach(u,i-1,3):1,d=9*(1-t);if(t>0||!i)o['b'+i]=bz(1,i,tr(0,-d,2*(1-t)));}A.hi=()=>.03;return o},chk:[JA(),['Der Ring schließt nicht','Die Falten sind noch zu flach. Knick alle Bahnen etwas stärker nach, dann treffen sich die Kanten.']]},
 {n:'Kasten bauen',s:9,t:'Falte die vier weißen Leisten und kleb sie an den Ecken zum Rahmen.',p:'Der Kasten ist sieben Zentimeter tief. Er gibt dem Strudel Halt und Schatten.',cam:{az:-30,el:34},f(u,A){const o={},q=seg(u,.05,.45);for(let i=0;i<4;i++)o['r'+i]=lz(q,i,tr(0,-4*(1-seg(u,.5,.95)),0));A.hi=()=>.05;return o},chk:[JA(),['Der Rahmen ist verzogen','Stell ihn auf den Tisch und richte ihn an einem Buch rechtwinklig aus, solange der Kleber weich ist.']]},
 {n:'Einsetzen',s:9,t:'Kleb den Code mitten auf den Karton. Setz den Strudel darüber und leg zum Schluss den Kasten auf.',p:'Ein Stück Moosgummi unter dem Code hebt ihn auf die richtige Höhe. Die untersten Laschen kommen auf denselben Moosgummi.',cam:{az:-24,el:46},f(u,A){const o=grund(4*(1-seg(u,.02,.25))),a=9*(1-seg(u,.3,.6)),b=12*(1-seg(u,.65,.95));A.hi=()=>.02;for(let i=0;i<4;i++){o['b'+i]=bz(1,i,tr(0,0,a));o['r'+i]=lz(1,i,tr(0,0,a+b))}return o},chk:[JA(),['Der Code sitzt schief im Quadrat','Schieb ihn mit einem Stift zurecht, bevor der Strudel festklebt.']]},
 {n:'Scannen',s:4,t:'Häng den Kasten auf Augenhöhe und schau gerade hinein.',p:SCAN,cam:{az:0,el:87},f(u,A){const o=grund();A.hi=()=>0;for(let i=0;i<4;i++){o['b'+i]=bz(1,i);o['r'+i]=lz(1,i)}return o},chk:[JA('Fertig. Seitliches Licht zeichnet die Stufen am schönsten.'),['Es ist zu dunkel am Grund','Nimm für die innersten Töne hellere Farben oder häng den Kasten gegenüber vom Fenster auf.']]}]})}

/* ---------- 3 Wogenring ---------- */
{const r0=5,dr=.76,J=12,n3=3,NA=144,b1=36*D,g=5.1;
 // geschlossene Welle auf der Einheitskugel mit Länge 2π/cos(b): so viel Umfang bleibt übrig, wenn sich der Ring beim Falten zusammenzieht
 const welle=(b)=>{const L=2*PI/Co(b),m=1440,ln=A=>{let s=0;for(let i=0;i<m;i++){const a=(i+.5)*2*PI/m;s+=Math.hypot(A*n3*Co(n3*a),Co(A*S(n3*a)))*2*PI/m}return s};let lo=0,hi=1;for(let i=0;i<30;i++){const c=(lo+hi)/2;ln(c)<L?lo=c:hi=c}const A=(lo+hi)/2,G=[],s=[0],pos=a=>{const t=A*S(n3*a);return[Co(t)*Co(a),Co(t)*S(a),S(t)]};
  for(let i=0;i<m;i++)s.push(s[i]+len(sub(pos((i+1)*2*PI/m),pos(i*2*PI/m))));let k=0;for(let i=0;i<=NA;i++){const z=s[m]*i/NA;while(k<m-1&&s[k+1]<z)k++;const a=(k+(z-s[k])/(s[k+1]-s[k]))*2*PI/m,p=pos(a),q=pos(a+1e-3);G.push([p,un(X(p,un(sub(q,p))))])}return G};
 const cache={},wl=b=>cache[Math.round(b*2000)]??=welle(Math.max(.002,b));
 const halb=(()=>{const U=[],T=[],C=[],n=NA/2,id=(j,i)=>j*(n+1)+i;for(let j=0;j<=J;j++)for(let i=0;i<=n;i++){const a=i*PI/n,r=r0+j*dr;U.push([r*Co(a),r*S(a)])}for(let j=0;j<J;j++)for(let i=0;i<n;i++)T.push([id(j,i),id(j+1,i),id(j+1,i+1)],[id(j,i),id(j+1,i+1),id(j,i+1)]);for(let j=1;j<J;j++)for(let i=0;i<n;i++)C.push([id(j,i),id(j,i+1),j%2?1:-1,j]);
  const bo=j=>U.slice(id(j,0),id(j,n)+1),out=[...bo(J),...[[-r0-J*dr,-.7],[-r0,-.7]],...bo(0).reverse(),bo(J)[0]];return{U,T,C,n,out}})();
 const ganz=rep(halb,2);
 const ring=(h,b,k=()=>1)=>{const G=wl(b),o=new Float32Array(3*halb.U.length),n=halb.n;let s=r0*Co(b);const sj=[s],hj=[];for(let j=0;j<=J;j++){const bb=b*k(j);if(j)sj.push(sj[j-1]+dr*Co(bb));hj.push((j%2?1:-1)*dr*S(b*k(Math.max(1,Math.min(J-1,j))))/2)}
  halb.U.forEach((_,v)=>{const j=Math.floor(v/(n+1)),i=v%(n+1),[p,q]=G[(h*n+i)%NA===0&&h*n+i>0?NA:h*n+i];for(let c=0;c<3;c++)o[3*v+c]=p[c]*sj[j]+q[c]*hj[j]});return o};
 const beide=(b,f)=>{const A0=ring(0,b),A1=ring(1,b),o=new Float32Array(A0.length*2);o.set(A0);o.set(A1,A0.length);let m=1e9;for(let i=2;i<o.length;i+=3)m=Math.min(m,o[i]);return move(o,tr(0,0,-m+(f||0)))};
 const hoeh=(()=>{const a=ring(0,b1),c=ring(1,b1);let m=1e9;[a,c].forEach(o=>{for(let i=2;i<o.length;i+=3)m=Math.min(m,o[i])});return-m})();
 const Rs=r0*Co(b1)-.14,parts={h:halb,g:ganz,s:flaeche([kreis(Rs).slice(0,-1)])},farben={h:['#cbbcf0','#f2ecfb'],g:['#a690e2','#e6dcf8'],s:['#fffdf8','#fffdf8'],c:[TINTE,TINTE]},zs=hoeh+.45;
 const mit=(A,z=0)=>({s:legen(parts.s,0,0,zs+z),c:legen(parts.c,0,0,zs+.03+z)});
 stelle({id:'codewoge',qr:1,name:'Wogenring',bg:'#c9b9d9',teil:'11 runde Falten',farben,goal:'Faltet man einen Ring in lauter Kreisen, hat er plötzlich zu viel Rand und bäumt sich auf. Die ruhige Mitte trägt deinen Code.',
 mat:['2 Blatt A4 in Flieder, 120 g, zäh und glatt','1 Blatt Weiß für die Scheibe, 200 g','Zirkel mit leerer Mine oder stumpfer Spitze','Bastelkleber, 1 Korken oder Kartonröhrchen, 3 kleine Holzkugeln'],parts,neu(){parts.c=code(g)},
 vorlage(){const x=14.85,y=2.6;return[{t:'Wogenring: ein Halbring, 2-mal',land:1,items:[{k:'cut',p:sh(halb.out,x,y)},...Array.from({length:J-1},(_,j)=>({k:(j+1)%2?'berg':'tal',p:sh(Array.from({length:73},(_,i)=>[(r0+(j+1)*dr)*Co(i*PI/72),(r0+(j+1)*dr)*S(i*PI/72)]),x,y)})),{k:'punkt',p:[[x,y]]},{k:'text',x:x-13.6,y:y-.5,s:'Lasche',g:7},{k:'text',x:x+.3,y:y-.1,s:'Zirkel hier einstechen',g:7}]},karteSeite('Wogenring: Scheibe mit Code',g,kreis(Rs),[[10.5,20]])]},
 steps:[
 {n:'Ausschneiden',s:8,t:'Schneide beide Halbringe aus und lass dabei die Lasche an einem Ende stehen.',p:'Innen zuerst schneiden, dann bleibt das Papier länger stabil.',cam:{az:-4,el:62},f(u,A){cut(A,[halb.out.map(p=>[p[0],p[1]-7,.06])],u);return{h:legen(halb,0,-7)}},chk:[JA()]},
 {n:'Kreise rillen',s:12,t:'Stich den Zirkel in den markierten Punkt und zieh alle elf Kreise mit der leeren Mine nach.',p:'Das ist der wichtigste Schritt. Zweimal leicht ist besser als einmal fest.',cam:{az:-8,el:56},f(u,A){const P=legen(halb,0,-7);score(A,halb,P,u,'h');return{h:P}},chk:[JA('Du spürst elf feine Rillen.'),['Die Mine springt aus der Spur','Kleb das Blatt mit ablösbarem Klebeband auf eine Pappe, dann verrutscht nichts.']]},
 {n:'Zum Ring kleben',s:6,t:'Kleb beide Hälften an den Laschen zu einem geschlossenen, flachen Ring.',p:'Die Rillen müssen an der Naht genau weiterlaufen.',cam:{az:-10,el:52},f(u,A){const d=5*(1-seg(u,.05,.9)),o=new Float32Array(6*halb.U.length);o.set(legen(halb,0,d));o.set(map(halb,(x,y)=>[-x,-y-d,.01]),3*halb.U.length);A.hi=()=>.03;return{g:o}},chk:[JA(),['Die Kreise treffen sich nicht','Lös die Naht und richte zuerst den äußersten Kreis aus.']]},
 {n:'Kreis für Kreis falten',s:12,t:'Kneif die Falten rundherum vor, außen beginnend: eine nach oben, die nächste nach unten. Immer nur ein kleines Stück, dann weiterdrehen.',p:'Der Ring wehrt sich und beginnt zu wippen. So soll es sein.',cam:{az:-20,el:38},f(u,A){const b=lerp(.01,.62,seg(u,.04,.95))*b1,P=beide(b);if(u<1){const a=u*5*PI,i=Math.floor(((a/(2*PI))%1)*72),e=pt(P,(J-1)*73+i);A.finger(0,[e[0],e[1],e[2]+.3],[Co(a)*.4,S(a)*.4,.9])}A.hi=()=>.04;return{g:P}},chk:[JA('Es müssen noch nicht alle Falten scharf sein.'),['Das Papier knittert quer','Du bist zu schnell. Geh mehrmals ganz herum und falte jede Runde nur ein bisschen stärker.']]},
 {n:'Aufbäumen lassen',s:7,t:'Drück alle Falten fest zusammen. Der Ring zieht sich zusammen und der Rand steigt in drei Wellen auf.',p:'Von allein wird es oft nur ein Sattel mit zwei Wellen. Heb den Rand an drei Stellen an und stütz ihn dort mit den Holzkugeln.',cam:{az:-24,el:32},f(u,A){const P=beide(lerp(.62,1,seg(u,.05,.95))*b1);if(u<1)[30,78,126].forEach((i,k)=>{const h=i<72?0:1,e=pt(P,h*halb.U.length+J*73+(i%72));A.finger(k,[e[0],e[1],e[2]+.3],[e[0]*.05,e[1]*.05,.8])});A.hi=()=>.03;return{g:P}},chk:[JA(),['Es bleibt bei zwei Wellen','Auch das sieht schön aus und trägt den Code genauso. Für drei Wellen brauchst du die Stützen.']]},
 {n:'Mitte einsetzen',s:6,t:'Kleb die Scheibe mit dem Code auf den Korken und setz beides in die Mitte.',p:'Die Scheibe berührt den Ring nicht. Sie schwebt ein wenig darüber.',cam:{az:-20,el:40},f(u,A){const z=6*(1-seg(u,.05,.9));A.hi=()=>.02;A.rod([0,0,0+z],[0,0,zs-.05+z],1.1,'#b98d5e');return{g:beide(b1),...mit(A,z)}},chk:[JA(),['Die Scheibe steht schief','Schleif den Korken gerade oder unterleg ihn mit Karton. Der Code sollte parallel zur Wand liegen.']]},
 {n:'Scannen',s:4,t:'Häng den Ring auf und schau gerade auf die Mitte.',p:SCAN,cam:{az:0,el:87},f(u,A){A.hi=()=>0;A.rod([0,0,0],[0,0,zs-.05],1.1,'#b98d5e');return{g:beide(b1),...mit(A)}},chk:[JA('Fertig. Bei Seitenlicht wandern die Schatten durch die Rillen.')]}]})}

/* ---------- 4 Aufbruch ---------- */
{const g=14.2,h=8.2,t=1.6,F=[{p:[[-h,-h,t],[h,-h,t],[h,h,t],[-h,h,t]]}];
 for(let i=0;i<4;i++){const c=i*PI/2,r=(x,y,z)=>[x*Co(c)-y*S(c),x*S(c)+y*Co(c),z],a=r(-h,-h,t),b=r(h,-h,t),k=F.length;F.push({e:[0,a,b],g:'o',p:[b,a,r(-h,-h,0),r(h,-h,0)]});F.push(lasche(k,r(h,-h,0),b,r(0,1,0),.8,.4,'s'))}
 const tafel=netz(F),tP=(q,x=0,y=0,z=0)=>falte(tafel,q,chain(tafel.ziel,tr(x,y,z)));
 // Vogel aus einem Stück mit einem Falz
 const vo=[[0,.82],[.09,.6],[.17,.36],[.5,.33],[.82,.12],[1.06,-.18],[1.2,-.5],[.86,-.26],[.5,-.22],[.22,-.34],[.17,-.62],[.33,-1.04],[0,-.7]],vog=(()=>{const R=vo,L=vo.slice(1,-1).map(([x,y])=>[-x,y]).reverse(),U=[...R],o=[...R,...L],Ta=ears(R).map(q=>q),lu=[[...vo[0]],...L.slice().reverse(),[...vo[vo.length-1]]],b=R.length,Tb=ears(lu).map(q=>q.map(i=>i+b));return{U:[...R,...lu],T:[...Ta,...Tb],C:[[0,vo.length-1,-1,'m']],out:[...o,o[0]]}})();
 const FA=['#1b2a55','#3d3a74','#6b3a78','#b5506a','#e0745a','#f0a35e'],GR=[[14,1.15],[13,1.6],[11,2.1],[9,2.7],[7,3.4],[6,3.85]],ox=-9.5,oy=-11.5;
 const V=[],NEU=[];GR.forEach(([n,s],f)=>{const m=rep({...vog,U:vog.U.map(q=>q.map(x=>x*s)),C:[]},n);V.push({n,s,m,lage:Array.from({length:n},(_,i)=>{let b=null,bd=-1;const u=(f+(i+.5)/n)/6;for(let v=0;v<40;v++){const a=rnd(f*91+i*17+v*3.1),c=rnd(f*37+i*29+v*7.7),x=ox+h+1.2+15*u+3.4*S(u*5)+(a-.5)*(4+21*u),y=oy+h+1.5+21*u**.85+(c-.5)*(4+16*u),d=Math.min(9,...V.flatMap(q=>q.lage||[]).concat(NEU).map(p=>Math.hypot(p.x-x,p.y-y)/((p.s+s)*.62)));if(d>bd&&(x>ox+h+s*.8||y>oy+h+s*.8)){bd=d;b={x,y,s,z:.35+5.5*u*(.5+.5*rnd(i*7+f)),w:-(38+(rnd(i*13+f*5)-.5)*46+16*S(u*5))*D,k:(28+34*rnd(i*3+f*11))*D}}if(bd>1.6)break}NEU.push(b);return b})});NEU.length=0});
 
 stelle.v=V;
 const parts={t:tafel,v:{...vog,U:vog.U.map(q=>q.map(x=>3.85*x)),C:vog.C}},farben={t:['#fffdf8','#f3e9dc'],v:[FA[5],'#f7c795'],c:[TINTE,TINTE]};V.forEach((q,i)=>{parts['v'+i]=q.m;farben['v'+i]=[FA[i],FA[i]]});
 const vP=(m,k,f)=>map(m,(x,y)=>f(Math.abs(x)*Co(k)*Math.sign(x),y,Math.abs(x)*S(k)));
 const sch=(u,A)=>{const o={},ges=6;V.forEach((q,f)=>{o['v'+f]=repP(q.m,i=>{const l=q.lage[i],e=u>=1?1:seg(u*(ges+1.2)-(f+i/q.n),0,1),d=1-e;return vP(q.m.eins,l.k*(.3+.7*e),chain(rx(-.18),rz(l.w),tr(lerp(ox+h-2,l.x,e),lerp(oy+h-2,l.y,e),lerp(t+.1,l.z,e)+3*S(PI*e)*(e<1?1:0))))});if(A)A.alpha={...(A.alpha||{}),['v'+f]:u*(ges+1.2)>f-.02||u>=1?1:0}});return o};
 const cP=(z=0)=>legen(parts.c,ox,oy,t+.03+z);
 const nadeln=()=>{};
 stelle({id:'codeaufbruch',qr:1,name:'Aufbruch',bg:'#dccbb8',teil:'60 Vögel mit einem Falz',farben,goal:'Der Code hängt ruhig an der Wand, und an seiner Ecke löst sich ein Schwarm. Jeder Vogel ist ein Schnitt und ein einziger Knick.',
 mat:['1 Blatt Weiß für die Tafel, 200 g','6 Blatt A4 von Nachtblau bis Orange, 120 g','Lange Stecknadeln oder dünner Draht','Klebepads, Schere, Falzbein oder Fingernagel'],parts,neu(){parts.c=code(g)},
 vorlage(r){const o=[],a=kasten(tafel),x=10.5-(a[0][0]+a[0][1])/2,y=15.4-(a[1][0]+a[1][1])/2,m=[x+h,y+h],q=voll(QRC.felder(g).map(QRC.eck),...m);
  if(r)o.push({t:'Aufbruch: Tafel, Vorderseite',land:0,fest:1,fuss:'Vorderseite. Beidseitig drucken, über die lange Kante wenden.',items:q},{t:'Aufbruch: Tafel, Rückseite',land:0,items:items(tafel,x,y)});else o.push({t:'Aufbruch: Tafel mit Code',land:0,items:[...q,...items(tafel,x,y)]});
  V.forEach((k,f)=>{const it=[],w=2.42*k.s+.2,hh=1.88*k.s+.25,sp=Math.floor(19.6/w);for(let i=0;i<k.n;i++){const cx=.7+w/2+(i%sp)*w,cy=1.6+k.s+Math.floor(i/sp)*hh;it.push({k:'cut',p:vog.out.map(p=>[p[0]*k.s+cx,p[1]*k.s+cy])},{k:'tal',p:[[cx,cy-.7*k.s],[cx,cy+.82*k.s]]})}o.push({t:`Aufbruch: ${k.n} Vögel, ${['Nachtblau','Tintenblau','Violett','Beere','Koralle','Orange'][f]}`,land:0,items:it})});
  const z=.42,X0=10.5-3*z,Y0=14.5-3*z,p=[];p.push({k:'cut',p:quad(h).map(([a,b])=>[(a+ox)*z+X0,(b+oy)*z+Y0])});V.forEach((k,f)=>k.lage.forEach(l=>{const c=Co(l.w),s=S(l.w);p.push({k:f%2?'hilf':'cut',p:vog.out.map(([a,b])=>{const u=a*Co(l.k)*k.s,v=b*k.s;return[(c*u-s*v+l.x)*z+X0,(s*u+c*v+l.y)*z+Y0]})})}));p.push({k:'text',x:1,y:28.4,s:'Flugplan, Maßstab 42 %. Er ist ein Vorschlag, dein Schwarm darf anders fliegen.',g:10,b:1});o.push({t:'Aufbruch: Flugplan',land:0,items:p,fest:1});return o},
 steps:[
 {n:'Tafel falten',s:9,t:'Schneide die Tafel aus, knick die vier Ränder nach hinten und kleb sie an den Ecken zusammen.',p:'Der Rand hebt den Code von der Wand ab. Das gibt ihm einen Schatten.',cam:{az:-22,el:44},f(u,A){const q=seg(u,.25,.95),L=tafel.rand.map(l=>l.map(p=>tafel.ziel(p[0],p[1],.06)).map(p=>[p[0]+ox,p[1]+oy,p[2]]));if(u<.25)cut(A,L,u/.25);A.hi=()=>.06;return{t:tP(q,ox,oy),c:cP()}},chk:[JA(),RILLT]},
 {n:'Vögel schneiden',s:8,t:'Schneide die Vögel aus. Es gibt sechs Größen, jede in ihrer eigenen Farbe.',p:'Falte das Papier vorher auf Mitte, dann schneidest du beide Flügel gleichzeitig.',cam:{az:-6,el:60},f(u,A){cut(A,[vog.out.map(p=>[p[0]*3.85,p[1]*3.85,.06])],u);return{v:legen(parts.v)}},chk:[JA('Mit fünfzehn Stück kannst du schon anfangen.'),['Die Schwanzspitze reißt','Schneid die Kerbe zuerst und von innen nach außen.']]},
 {n:'Ein Knick',s:5,t:'Falte den Vogel längs in der Mitte zu dir hin und lass die Flügel wieder etwas aufgehen.',p:'Mal weit offen, mal fast geschlossen. So sieht jeder anders aus.',cam:{az:-34,el:30},f(u,A){const k=(82*seg(u,.05,.5)-38*seg(u,.6,.95))*D;A.hi=()=>.12;if(u<1)[-1,1].forEach((s,i)=>A.finger(i,[s*2.6*Co(k),-.8,2.6*S(k)+.3],[s*S(k),0,Co(k)]));return{v:vP(parts.v,k,(x,y,z)=>[x,y,z+.02])}},chk:[JA(),['Der Falz ist schief','Leg beide Flügelspitzen genau aufeinander und streich dann von der Nase zum Schwanz.']]},
 {n:'Der Schwarm löst sich',s:16,t:'Beginne mit den kleinen blauen direkt an der Ecke. Dann werden die Vögel größer, heller und fliegen weiter auseinander.',p:'Steck eine Nadel durch den Falz in die Wand. Je weiter weg vom Code, desto länger darf sie herausschauen.',cam:{az:-14,el:58},f(u,A){A.hi=()=>.02;return{t:tP(1,ox,oy),c:cP(),...sch(u,A)}},chk:[JA(),['Es sieht nach Haufen aus, nicht nach Schwarm','Dreh alle Schnäbel ungefähr in dieselbe Richtung und lass nach außen immer größere Lücken.'],['Ein Vogel sitzt auf dem Code','Häng ihn um. Der weiße Rand rund um den Code bleibt frei, sonst findet ihn die Kamera nicht.']]},
 {n:'Scannen',s:4,t:'Stell dich gerade vor die Tafel und halte die Kamera auf den Code.',p:SCAN,cam:{az:0,el:87},f(u,A){A.hi=()=>0;return{t:tP(1,ox,oy),c:cP(),...sch(1)}},chk:[JA('Fertig. Der Schwarm darf weiterwachsen, auch um die nächste Ecke.')]}]})}

/* ---------- 5 Codestadt ---------- */
{const DD=9.6,H=17.2,g=15,E=52,zm=8.95,B=9.35;
 // Streifen in Zentimetern; über den drei Suchmarken bleibt die Wand glatt
 const a=g/29,X0=-g/2,st=[];let seed=3;const z=()=>rnd(seed++*1.37),br=[1,2,2,1,2,1,2,1,2,2,1,2,1],s=[[-B,X0+9*a,[[DD,0],[0,0],[0,H]],[]]];let x=9;
 const bs=[];while(x<21){const w=Math.min(1+Math.floor(z()*2.3),21-x);bs.push([x,w,1]);x+=w}while(x<29){const w=Math.min(1+Math.floor(z()*2.6),29-x);bs.push([x,w,0]);x+=w}
 bs.forEach(([x,w,mi])=>{const n=mi?3+Math.floor(z()*2):2+Math.floor(z()*2),top=mi?23+Math.floor(z()*5):14+Math.floor(z()*5),tief=mi?(3.2+4.9*Math.exp(-((((x+w/2)-15)/4.5)**2)))*(.8+.25*z()):2.0+2.2*z(),hs=[],ds=[];
  for(let i=0;i<n;i++){hs.push(i==n-1?top:Math.round(top*((i+1)/n)**1.05*(.72+.3*z())));ds.push(tief*(1-i/n)*(.86+.14*z())+.3)}for(let i=1;i<n;i++)if(hs[i]<=hs[i-1]+1)hs[i]=hs[i-1]+2;const p=[[DD,0]];let zz=0;hs.forEach((hm,i)=>{const y=+Math.min(DD-.9,ds[i]).toFixed(3),zo=+(1.45+hm*a).toFixed(3);p.push([y,zz],[y,zo]);zz=zo});p.push([0,zz],[0,H]);s.push([+(X0+x*a).toFixed(4),+(X0+(x+w)*a).toFixed(4),p,[]])});
 s.push([X0+29*a,B,[[DD,0],[0,0],[0,H]],[]]);
 const m=W.pop(s,DD,H),kP=(M,th)=>{const c=Co(th),q=S(th),o=new Float32Array(3*M.Q.length);M.Q.forEach(([x,y,z],i)=>{const v=M.v?.02:0;o[3*i]=x;o[3*i+1]=-y+z*c-v*q;o[3*i+2]=z*q+v*c});return o};
 // Code von einem Auge in E cm Abstand auf jede senkrechte Fläche gerechnet
 function felder(){const Q=[],U=[],T=[],L=[];const F=QRC.felder(g);m.strips.forEach(([x0,x1,P])=>{for(let i=0;i<P.length-1;i++){const[y,za]=P[i],[yb,zb]=P[i+1];if(Math.abs(y-yb)>1e-9)continue;const f=(E-y)/E;F.forEach(([a,b,c,d])=>{const l=Math.max(x0,a*f),r=Math.min(x1,c*f),u=Math.max(za,zm+b*f),o=Math.min(zb,zm+d*f);if(r-l<.004||o-u<.004)return;const k=Q.length;[[l,u],[r,u],[r,o],[l,o]].forEach(([p,q])=>{Q.push([p,y,q]);U.push([p+B,DD-y+q])});T.push([k,k+1,k+2],[k,k+2,k+3]);L.push(U.slice(k))})}});return{U,T,C:[],Q,L,v:1}}
 const parts={b:m},farben={b:['#fffdf8','#f3e3d4'],c:[TINTE,TINTE]},paar=th=>({b:kP(m,th),c:kP(parts.c,th)}),mv=(o,f)=>{for(const k in o)o[k]=move(o[k],f);return o},FL=0;
 stelle({id:'codestadt',qr:1,name:'Codestadt',bg:'#d98a6c',teil:'Ein Blatt, ohne Kleber',farben,goal:'Aus einem einzigen Blatt steigt eine kleine Stadt. Ihre Fassaden tragen Bruchstücke, die sich nur von vorn zu deinem Code zusammensetzen.',
 mat:['1 Blatt A4, matt, 160 bis 200 g','Bastelmesser, Schneidematte, Metalllineal','Zahnstocher oder Pinzette'],parts,neu(){parts.c=felder()},
 vorlage(r){const x=(21-m.wid)/2,y=1.75,q=parts.c.L.map(p=>({k:'voll',p:sh(p,x,y)})),l=[{k:'cut',p:sh([[0,0],[m.wid,0],[m.wid,DD+H],[0,DD+H],[0,0]],x,y)}];m.lines.forEach(a=>l.push({k:'cut',p:sh(a.map(i=>m.U[i]),x,y)}));
  const f=m.C.map(([a,b,s])=>({s,y:m.U[a][1],a:m.U[a][0],b:m.U[b][0]})).sort((p,q)=>p.s-q.s||p.y-q.y||p.a-q.a),j=[];f.forEach(e=>{const k=j[j.length-1];if(k&&k.s==e.s&&Math.abs(k.y-e.y)<1e-4&&Math.abs(k.b-e.a)<1e-4)k.b=e.b;else j.push({...e})});j.forEach(e=>l.push({k:e.s>0?'berg':'tal',p:sh([[e.a,e.y],[e.b,e.y]],x,y)}));
  return r?[{t:'Codestadt, Vorderseite',land:0,fest:1,fuss:'Vorderseite. Beidseitig drucken, über die lange Kante wenden.',items:q},{t:'Codestadt, Rückseite',land:0,items:l}]:[{t:'Codestadt',land:0,items:[...q,...l]}]},
 steps:[
 {n:'Schneiden',s:14,t:'Schneide zuerst alle senkrechten Linien im Inneren, danach den Außenrand. Die Linien enden genau dort, wo eine Falte beginnt.',p:'Messer immer vom Körper weg führen und lieber zweimal leicht ziehen.',cam:{az:-4,el:64},f(u,A){const P=paar(FL),L=m.lines.map(l=>l.map(i=>{const p=pt(P.b,i);return[p[0],p[1],.07]}));cut(A,L,u);return P},chk:[JA(),['Ich habe zu weit geschnitten','Kleb die Stelle von hinten mit einem schmalen Klebefilm. Von vorn sieht man es kaum.']]},
 {n:'Rillen',s:12,t:'Alle waagerechten Linien nachfahren. Rot wird später eine Dachkante, Blau eine Ecke am Boden.',p:'Auf die Farbe achten hilft, die Stadt später richtig aufzurichten.',cam:{az:-6,el:58},f(u,A){const P=paar(FL);score(A,m,P.b,u,'b');return P},chk:[JA(),RILLT]},
 {n:'Vorsichtig aufrichten',s:12,t:'Klapp die Rückwand langsam hoch. Hilf dabei jedem Turm mit dem Zahnstocher von hinten nach vorn.',p:'Immer reihum ein kleines Stück. Alle Türme sollen gleichzeitig wachsen.',cam:{az:-30,el:32},f(u,A){const th=lerp(0,68,seg(u,.03,.97))*D,P=paar(th);A.hi=()=>.03;if(u<1){const y=H*.92;A.finger(0,[-6,y*Co(th)+.4,y*S(th)-.2],[0,.9,-.1])}return P},chk:[JA('Fast alle Türme stehen schon leicht nach vorn.'),['Ein Turm klappt nach hinten','Drück ihn von hinten durch und knick seine Dachkante mit dem Finger nach.']]},
 {n:'Ganz zuklappen',s:6,t:'Wenn alle Türme stehen, klapp das Blatt wie ein Buch ganz zu und streich fest darüber.',p:'Jetzt werden alle Falten auf einmal scharf.',cam:{az:-34,el:34},f(u,A){const P=paar(lerp(68,174,seg(u,.05,.95))*D);A.hi=()=>.02;return P},chk:[JA(),['Etwas steht über','Dann ist ein Turm falsch herum geknickt. Öffne noch einmal halb und schau von der Seite hinein.']]},
 {n:'Zur Stadt öffnen',s:7,t:'Öffne das Blatt bis zum rechten Winkel und stell es auf.',p:'Eine Buchstütze oder ein Karton dahinter hält den Winkel dauerhaft.',cam:{az:-34,el:28},f(u,A){A.hi=()=>.015;return paar(lerp(174,90,seg(u,.05,.95))*D)},chk:[JA('Von der Seite zerfällt der Code in lauter Fenster.')]},
 {n:'Von vorn scannen',s:7,t:'Geh langsam nach vorn, bis die Fassaden zum Code verschmelzen. Halte die Kamera auf halber Höhe der Wand.',p:'Etwa 50 cm Abstand sind ideal. Schräg geht es hier nicht.',cam:{az:0,el:0},f(u,A){A.hi=()=>0;return paar(PI/2)},chk:[JA('Fertig. Und jeder, der vorbeigeht, sucht den richtigen Platz.'),['Die Kamera findet nichts','Geh ein Stück zurück und sorg für gleichmäßiges Licht von vorn. Harte Schatten stören hier besonders.']]}]});stelle.stadt={m,E,zm,kP}}

/* ---------- 6 Basalt ---------- */
{const a=1.5,w=a*Math.sqrt(3),R=4,g=12.2,E=48,he=(x,y)=>[a*1.5*x,w*(y+x/2)],SA=[];
 for(let d=0;d<=R;d++)for(let q=-R;q<=R;q++)for(let r=-R;r<=R;r++)if((Math.abs(q)+Math.abs(r)+Math.abs(q+r))/2==d){const[x,y]=he(q,r);SA.push({x,y,d,o:Math.atan2(y,x)})}SA.sort((p,q)=>p.d-q.d||p.o-q.o);
 SA.forEach((s,i)=>s.h=Math.round((1.3+3.3*Math.exp(-((s.x+1.6)**2+(s.y-1.3)**2)/26)+1.1*Math.exp(-((s.x-5)**2+(s.y+4.4)**2)/9)+.75*rnd(i*3.3+2))*4)/4);
 const ec=i=>[a*Co(i*PI/3),a*S(i*PI/3)],hex=Array.from({length:6},(_,i)=>ec(i)),zr=3;
 const saeule=h=>{const F=[{p:hex.map(p=>[...p,h])}],at=(i,z)=>[...ec(((i%6)+6)%6),z],nr={};const wand=(i,e)=>{nr[i]=F.length;F.push({e,g:e[0]?'v':'t',p:[at(i+1,h),at(i,h),at(i,0),at(i+1,0)]})};
  wand(4,[0,at(4,h),at(5,h)]);wand(5,[nr[4],at(5,0),at(5,h)]);wand(0,[nr[5],at(6,0),at(6,h)]);wand(1,[nr[0],at(1,0),at(1,h)]);wand(3,[nr[4],at(4,h),at(4,0)]);wand(2,[nr[3],at(3,h),at(3,0)]);
  const nn=i=>[Co((i+.5)*PI/3),S((i+.5)*PI/3)];F.push(lasche(nr[1],at(2,0),at(2,h),[ec(3)[0]-ec(2)[0],ec(3)[1]-ec(2)[1],0],.55,.5,'s'));[0,1,2,3,5].forEach(i=>F.push(lasche(0,at(i,h),at(i+1,h),[0,0,-1],.5,.7,'o')));[0,1,2,3,4,5].forEach(i=>F.push(lasche(nr[i],at(i,0),at(i+1,0),[-nn(i)[0],-nn(i)[1],0],.45,.7,'u')));return netz(F)};
 const mm=saeule(4),ro=mitteN(mm);
 // fertige Säulen als ein Teil, ohne Laschen
 const alle=(()=>{const U=[],T=[],Q=[];SA.forEach((s,i)=>{const b=U.length;for(const z of[0,s.h])for(let k=0;k<6;k++){U.push([0,0]);Q.push([i,ec(k)[0]*.985,ec(k)[1]*.985,z])}for(let k=0;k<6;k++){const j=(k+1)%6;T.push([b+k,b+j,b+6+j],[b+k,b+6+j,b+6+k])}for(let k=2;k<6;k++)T.push([b+6,b+6+k-1,b+6+k])});return{U,T,C:[],Q}})();
 function felder(){const U=[],T=[],Q=[],F=QRC.felder(g);SA.forEach((s,i)=>{const f=(E-s.h)/(E-zr),H=hex.map(p=>[p[0]*.985,p[1]*.985]);s.L=[];F.forEach(r=>{const p=clip(QRC.eck(r).map(([x,y])=>[x*f-s.x,y*f-s.y]),H);if(p.length<3)return;s.L.push(p);const b=U.length;p.forEach(q=>{U.push([0,0]);Q.push([i,...q,s.h+.025])});for(let k=2;k<p.length;k++)T.push([b,b+k-1,b+k])})});return{U,T,C:[],Q}}
 const br=a*1.5*2*R+2*a+1,ho=w*(2*R+1)+1,parts={s:mm,a:alle,k:flaeche([[[-br/2,-ho/2],[br/2,-ho/2],[br/2,ho/2],[-br/2,ho/2]]])},farben={s:['#fffdf8','#f3e9dc'],a:['#fffdf8','#f3e9dc'],k:['#dcc19a','#c9a878'],c:[TINTE,TINTE]};
 const lage=(M,t)=>{const o=new Float32Array(3*M.Q.length);M.Q.forEach(([i,x,y,z],v)=>{const e=t(i),d=1-e;o[3*v]=SA[i].x+x;o[3*v+1]=SA[i].y+y;o[3*v+2]=e<=0?-.5:z+.06+9*d*d});return o};
 const platte=()=>legen(parts.k,0,0,.02),steht=(t=()=>1)=>({k:platte(),a:lage(alle,t),c:lage(parts.c,t)});
 stelle({id:'codebasalt',qr:1,name:'Basalt',bg:'#c99b52',teil:'61 sechseckige Säulen',farben,goal:'Einundsechzig Säulen in verschiedenen Höhen. Jede trägt nur ein Stück deines Codes, erst zusammen ergibt es Sinn.',
 mat:['8 Blatt A4, matt, 160 g',`Karton oder Holzplatte, ${Math.ceil(br)} × ${Math.ceil(ho)} cm`,'Lineal, leerer Kugelschreiber, Bastelkleber','Bleistift zum Nummerieren'],parts,neu(){parts.c=felder()},
 vorlage(r){const seiten=[],vorn=[],N=SA.map((s,i)=>({s,i,m:saeule(s.h)})).sort((p,q)=>q.s.h-p.s.h||p.i-q.i);let it=[],vo=[],x=.8,y=1.45,zh=0;const schluss=()=>{if(it.length){seiten.push(it);vorn.push(vo)}it=[];vo=[];x=.8;y=1.45;zh=0};
  N.forEach(({s,i,m})=>{const wq=m.fl[1],w0=PI/2-Math.atan2(wq[1][1]-wq[2][1],wq[1][0]-wq[2][0]),dr=p=>[Co(w0)*p[0]-S(w0)*p[1],S(w0)*p[0]+Co(w0)*p[1]];m={...m,U:m.U.map(dr),fl:m.fl.map(q=>q.map(dr)),rand:m.rand.map(q=>q.map(dr))};const b=kasten(m),bw=b[0][1]-b[0][0],bh=b[1][1]-b[1][0];if(x+bw>20.3){x=.8;y+=zh+.25;zh=0}if(y+bh>29.1)schluss();const ox=x-b[0][0],oy=y-b[1][0];it.push(...items(m,ox,oy));
   // Lage der Kopffläche im Netz: Drehung aus zwei Eckpunkten
   const p0=m.fl[0][0],p1=m.fl[0][1],h0=hex[0],h1=hex[1],d=Math.atan2(p1[1]-p0[1],p1[0]-p0[0])-Math.atan2(h1[1]-h0[1],h1[0]-h0[0]),c=Co(d),q=S(d),f=([u,v])=>[c*(u-h0[0])-q*(v-h0[1])+p0[0]+ox,q*(u-h0[0])+c*(v-h0[1])+p0[1]+oy];
   vo.push(...(s.L||[]).map(p=>({k:'voll',p:p.map(f)})));const wa=m.fl[1],cx=wa.reduce((t,p)=>t+p[0]/4,0)+ox,cy=Math.min(...wa.map(p=>p[1]))+oy+.18;(r?it:vo).push({k:'text',x:cx-.09*String(i+1).length,y:cy,s:String(i+1),g:7});x+=bw+.25;zh=Math.max(zh,bh)});schluss();
  const o=[],n=seiten.length;seiten.forEach((l,k)=>{const t=`Basalt: Säulen, Blatt ${k+1} von ${n}`;if(r)o.push({t:t+', Vorderseite',land:0,fest:1,fuss:'Vorderseite. Beidseitig drucken, über die lange Kante wenden.',items:vorn[k]},{t:t+', Rückseite',land:0,items:l});else o.push({t,land:0,items:[...vorn[k],...l]})});
  const z=Math.min(1,19/br),p=[];SA.forEach((s,i)=>{p.push({k:'cut',p:[...hex,hex[0]].map(q=>[(q[0]+s.x)*z+10.5,(q[1]+s.y)*z+14.6])},{k:'text',x:10.5+s.x*z-.1*String(i+1).length,y:14.6+s.y*z-.1,s:String(i+1),g:9,b:1})});p.push({k:'text',x:1,y:28.4,s:'Legeplan von vorn. Fang in der Mitte mit der 1 an und leg Ring für Ring nach außen.',g:10,b:1},{k:'text',x:1,y:27.9,s:'Die Nummer steht unten auf der Seite, die im Plan nach unten zeigt.',g:8.5});o.push({t:`Basalt: Legeplan, Maßstab ${Math.round(z*100)} %`,land:0,items:p,fest:1});return o},
 steps:[
 {n:'Eine Säule ausschneiden',s:8,t:'Schneide das erste Netz aus. Die Nummer unten auf der Seite sagt dir später, wo die Säule steht.',p:'Mit Nummer 1 anfangen, sie kommt in die Mitte.',cam:{az:-6,el:62},f(u,A){cut(A,mm.rand.map(L=>L.map(p=>[p[0]+ro[0],p[1]+ro[1],.06])),u);return{s:boden(falte(mm,0,(x,y,z)=>[x+ro[0],y+ro[1],z]))}},chk:[JA()]},
 {n:'Rillen',s:10,t:RILL,p:'Alle Linien sind rot. Du knickst also immer von dir weg.',cam:{az:-10,el:56},f(u,A){const P=boden(falte(mm,0,(x,y,z)=>[x+ro[0],y+ro[1],z]));score(A,mm,P,u,'s');return{s:P}},chk:[JA(),RILLT]},
 {n:'Zur Säule falten',s:9,t:'Knick die Wände zum Sechseck und kleb die lange Lasche fest. Dann klappst du den Deckel zu.',p:'Die kleinen Laschen oben halten den Deckel, die unteren kommen auf die Platte.',cam:{az:-32,el:34},f(u,A){const v=seg(u,.05,.5),t=seg(u,.55,.9),k=seg(u,.35,.6),P=falte(mm,i=>{const c=mm.F[i].g;return c=='v'||c=='s'?v:c=='t'?t:k});
   // aufrecht hinstellen: Wand 4 steht senkrecht, der Deckel klappt zu
   const f0=mm.F[1].v,A0=pt(P,f0+1),B0=pt(P,f0),C0=pt(P,f0+2),t1=un(sub(B0,A0)),d1=un(sub(C0,A0)),n1=X(d1,t1);A.hi=()=>.05;const q=seg(u,0,.35);return{s:boden(move(P,(x,y,z)=>{const p=sub([x,y,z],A0),u1=dot(p,t1),v1=dot(p,d1),w1=dot(p,n1),b=q*PI/2;return[u1-a/2,(-v1)*Co(b)-w1*S(b)*1-1,(-v1)*S(b)+w1*Co(b)]}))}},chk:[JA('Die erste dauert zehn Minuten, die zehnte noch drei.'),['Der Deckel fällt hinein','Kleb zuerst die beiden Laschen gegenüber dem Falz und lass sie kurz trocknen.']]},
 {n:'Von der Mitte nach außen',s:18,t:'Kleb Säule 1 in die Mitte der Platte. Dann folgt Ring für Ring nach dem Legeplan.',p:'Zeichne vorher eine waagerechte Linie auf die Platte. Daran richtest du die erste Reihe aus.',cam:{az:-24,el:42},f(u,A){return steht(i=>u>=1?1:nach(u,i,SA.length,0,.98))},chk:[JA(),['Es bleiben Lücken','Ein halber Millimeter ist gut, dann klemmt nichts. Werden sie größer, schieb die Säulen vor dem Trocknen zusammen.'],['Das Muster passt nicht zusammen','Eine Säule ist verdreht. Vergleich ihre Kanten mit den Nachbarn, bevor der Kleber fest ist.']]},
 {n:'Von vorn scannen',s:4,t:'Stell dich genau vor die Mitte. Erst dort schließen sich alle Stücke zum Code.',p:'Etwa 50 cm Abstand und weiches Licht von vorn.',cam:{az:0,el:89},f(u,A){return steht()},chk:[JA('Fertig. Wer mag, baut außen mit leeren Säulen weiter.'),['Die Kamera findet nichts','Geh einen Schritt zurück und halte sie ruhig auf die Mitte. Auch ein Schatten quer über dem Code kann stören.']]}]});stelle.basalt={SA,E,zr}}
globalThis.CODES={stelle,netz,falte};
})();
