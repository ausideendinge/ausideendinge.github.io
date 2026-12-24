// Papiergeometrie der neuen Faltstücke. Zentimeter, z zeigt nach oben. Jedes Teil:
// U flache Lage, T Dreiecke, C Falze [a,b,Vorzeichen(+ Berg, - Tal),Gruppe]. Vorlage und 3D-Bild nutzen dieselben Zahlen.
if(typeof require!='undefined'&&typeof STAR=='undefined'){Object.assign(globalThis,require('./geo.js'));globalThis.SCHIRM=require('./schirm.js');globalThis.PI=Math.PI;globalThis.clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));globalThis.lerp=(a,b,t)=>a+(b-a)*t;globalThis.ease=t=>{t=clamp(t);return t*t*(3-2*t)};globalThis.seg=(u,a,b)=>ease((u-a)/(b-a))}
const W=(()=>{
const D=PI/180,S=Math.sin,Co=Math.cos;
const map=(m,f)=>{const o=new Float32Array(3*m.U.length);m.U.forEach((q,i)=>{const r=f(q[0],q[1],i);o[3*i]=r[0];o[3*i+1]=r[1];o[3*i+2]=r[2]});return o};
const move=(P,f)=>{const o=new Float32Array(P.length);for(let i=0;i<P.length;i+=3){const r=f(P[i],P[i+1],P[i+2]);o[i]=r[0];o[i+1]=r[1];o[i+2]=r[2]}return o};
const rx=a=>(x,y,z)=>[x,y*Co(a)-z*S(a),y*S(a)+z*Co(a)],ry=a=>(x,y,z)=>[x*Co(a)+z*S(a),y,z*Co(a)-x*S(a)],rz=a=>(x,y,z)=>[x*Co(a)-y*S(a),x*S(a)+y*Co(a),z],tr=(a,b,c)=>(x,y,z)=>[x+a,y+b,z+c];
const chain=(...f)=>(x,y,z)=>f.reduce((p,g)=>g(...p),[x,y,z]);
const ground=P=>{let m=1e9;for(let i=2;i<P.length;i+=3)m=Math.min(m,P[i]);return move(P,tr(0,0,-m))};

/* ----- Ziehharmonika und Fächer ----- */
function acc(Lb,Lt,p,rows=8){
  const N=Lb.length-1,id=(c,r)=>c*(rows+1)+r,U=[],T=[],C=[];
  for(let c=0;c<=N;c++)for(let r=0;r<=rows;r++)U.push([c*p,lerp(Lb[c],Lt[c],r/rows)]);
  for(let c=0;c<N;c++)for(let r=0;r<rows;r++)T.push([id(c,r),id(c+1,r),id(c+1,r+1)],[id(c,r),id(c+1,r+1),id(c,r+1)]);
  for(let c=1;c<N;c++)for(let r=0;r<rows;r++)C.push([id(c,r),id(c,r+1),c%2?1:-1,c]);
  const out=[...Lb.map((y,c)=>[c*p,y]),...Lt.map((y,c)=>[c*p,y]).reverse()];out.push(out[0]);
  return{U,T,C,N,p,rows,Lb,Lt,out}}
function strip(m,k,b=62*D,bad){       // k fertige Falten, b Knickwinkel; liefert auch X,Z der Falze
  if(bad=='flach')b*=.42;const X=[0],Z=[0];
  for(let i=0;i<m.N;i++){let a=(i%2?-1:1)*b*ease(i?k-i+1:k);if(bad=='zurueck'){const e=40*D;a=i<9?(i%2?-e:e):i%2?3*e:5*e}
    X.push(X[i]+m.p*Co(a));Z.push(Z[i]+m.p*S(a))}
  const mid=(X[0]+X[m.N])/2,mn=Math.min(...Z),x=X.map(v=>v-mid),z=Z.map(v=>v-mn);
  return{P:map(m,(a,v,i)=>{const c=Math.floor(i/(m.rows+1));return[x[c],v,z[c]]}),X:x,Z:z}}
function fanAngles(m,q,r0,al,mx){const L=m.Lt.map((t,c)=>Math.max(Math.abs(t),Math.abs(m.Lb[c]))),a=[];for(let c=0;c<m.N;c++)a.push(q*Math.min(mx,al*2*Math.asin(Math.min(.99,m.p/(2*(r0+Math.max(L[c],L[c+1])))))));const s=[0];a.forEach(x=>s.push(s[s.length-1]+x));const h=s[m.N]/2;return{a,psi:s.map(x=>x-h)}}
function fan(m,{q=1,e=.03,r0=.35,al=.93,mx=.3,up=0}){ // q Öffnung, e Abstand der Lagen im Paket, up Flügel anheben
  const{a,psi}=fanAngles(m,q,r0,al,mx);
  return map(m,(x0,v,i)=>{const c=Math.floor(i/(m.rows+1)),R=r0+Math.abs(v),s=v<0?-1:1,A=[];if(c>0)A.push(a[c-1]);if(c<m.N)A.push(a[c]);
    const h=A.reduce((t,w)=>t+Math.sqrt(Math.max(0,m.p**2-(2*R*S(w/2)+e)**2)),0)/A.length/2,z=(c%2?1:-1)*h,y=R*Co(psi[c]);
    return[R*S(psi[c])+(c-m.N/2)*e,s*y*Co(up),z+y*S(up)]})}

/* ----- Dünen: jede Falte ist derselbe Bogen ----- */
function dunes(){
  const W0=17,ph=38*D,rows=15,n=110,x=[],F=[],u=[0];
  for(let i=0;i<=600;i++){const t=i/600*W0;x.push(t);F.push(S(ph)*(2.35*S(2*PI*t/W0*1.1-.7)+.52*S(2*PI*t/W0*2.3+.6)))}
  for(let i=1;i<=600;i++)u.push(u[i-1]+Math.hypot(x[i]-x[i-1],(F[i]-F[i-1])/Math.tan(ph)));
  const g=[],G=[];let k=0;for(let i=0;i<=n;i++){const t=i/n*u[600];while(k<599&&u[k+1]<t)k++;const w=(t-u[k])/(u[k+1]-u[k]);g.push(t);G.push(lerp(F[k],F[k+1],w))}
  const l=[],s=[0];for(let r=0;r<rows;r++){l.push((.62+.9*S(PI*(r+.5)/rows)**1.5)/Co(ph));s.push(s[r]+l[r])}
  const id=(r,i)=>r*(n+1)+i,U=[],T=[],C=[],mn=Math.min(...G);
  for(let r=0;r<=rows;r++)for(let i=0;i<=n;i++)U.push([g[i],s[r]+G[i]-mn]);
  for(let r=0;r<rows;r++)for(let i=0;i<n;i++)T.push([id(r,i),id(r,i+1),id(r+1,i+1)],[id(r,i),id(r+1,i+1),id(r+1,i)]);
  for(let r=1;r<rows;r++)for(let i=0;i<n;i++)C.push([id(r,i),id(r,i+1),r%2?1:-1,r]);
  const row=r=>U.slice(id(r,0),id(r,n)+1),out=[...row(0),...row(rows).slice().reverse()];out.push(out[0]);
  return{U,T,C,n,rows,G,g,l,out,row,ph0:ph}}
function dunePose(m,ph){const X=[0],n=m.n;for(let i=1;i<=n;i++){const a=m.g[i]-m.g[i-1],b=(m.G[i]-m.G[i-1])/Math.tan(ph);X.push(X[i-1]+Math.sqrt(Math.max(0,a*a-b*b)))}
  const Y=[0],Z=[0];for(let r=0;r<m.rows;r++){Y.push(Y[r]+m.l[r]*S(ph));Z.push(Z[r]+(r%2?-1:1)*m.l[r]*Co(ph))}
  return map(m,(a,b,i)=>{const r=Math.floor(i/(n+1)),c=i%(n+1);return[X[c]-X[n]/2,Y[r]-Y[m.rows]/2+m.G[c]/S(ph),Z[r]]})}

/* ----- Aufklappbilder: Blatt aus Streifen, jeder Streifen ist eine Treppe ----- */
function ears(p){                     // Dreiecke aus einem einfachen Vieleck
  const ar=p.reduce((s,a,i)=>{const b=p[(i+1)%p.length];return s+a[0]*b[1]-b[0]*a[1]},0),I=p.map((_,i)=>i);if(ar<0)I.reverse();const T=[],x=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
  let g=0;while(I.length>3&&g++<2000){let ok=false;for(let i=0;i<I.length;i++){const a=I[(i+I.length-1)%I.length],b=I[i],c=I[(i+1)%I.length];if(x(p[a],p[b],p[c])<=1e-9)continue;
    if(I.some(j=>j!=a&&j!=b&&j!=c&&x(p[a],p[b],p[j])>=-1e-9&&x(p[b],p[c],p[j])>=-1e-9&&x(p[c],p[a],p[j])>=-1e-9))continue;T.push([a,b,c]);I.splice(i,1);ok=true;break}
    if(!ok){I.splice(0,1)}}
  T.push([...I]);return T}
const arch=(cx,w,z0,h,n=12)=>{const r=w/2,o=[[cx-r,z0]];for(let i=0;i<=n;i++)o.push([cx-r*Co(PI*i/n),z0+h-r+r*S(PI*i/n)]);o.push([cx+r,z0]);return o};
const gotisch=(cx,w,z0,h,n=9)=>{const q=Math.min(1.08*w,h*.7),L=[];for(let i=0;i<=n;i++)L.push([cx-w/2+w*(1-Co(PI/3*i/n)),z0+h-q+q*S(PI/3*i/n)/.8660254]);return[[cx-w/2,z0],...L,...L.slice(0,-1).reverse().map(([x,z])=>[2*cx-x,z]),[cx+w/2,z0]]};
function pop(strips,DD,H,bogen=arch){
  const U=[],Q=[],T=[],C=[],arcs=[],x00=strips[0][0],v=(x,y,z)=>{U.push([x-x00,DD-y+z]);Q.push([x-(x00+strips[strips.length-1][1])/2,y,z]);return U.length-1};
  const poly=(P,y)=>{const b=P.map(([x,z])=>v(x,y,z));ears(P).forEach(t=>T.push(t.map(i=>b[i])))};
  strips.forEach(([x0,x1,P,ho])=>{
    for(let i=0;i<P.length-1;i++){const[ya,za]=P[i],[yb,zb]=P[i+1];
      if(Math.abs(ya-yb)<1e-9){
        const hs=ho.filter(h=>Math.abs(h[0]-ya)<1e-6&&za-1e-6<=h[3]&&h[3]<zb);
        const one=(h,l,r,bo,to)=>{const[,cx,w,z0,hh]=h,A=bogen(cx,w,z0,hh);if(z0>bo+1e-6)poly([[l,bo],[r,bo],[r,z0],[l,z0]],ya);poly([[l,z0],...A,[r,z0],[r,to],[l,to]],ya);arcs.push(A.map(([x,z])=>v(x,ya,z)))};
        if(!hs.length)poly([[x0,za],[x1,za],[x1,zb],[x0,zb]],ya);
        else if(hs.length>1&&hs[0][1]==hs[1][1]){hs.sort((a,b)=>a[3]-b[3]);const z=[za,...hs.slice(0,-1).map(a=>a[3]+a[4]+.4),zb];hs.forEach((h,k)=>one(h,x0,x1,z[k],z[k+1]))}
        else{hs.sort((a,b)=>a[1]-b[1]);const x=[x0,...hs.slice(0,-1).map((a,k)=>(a[1]+hs[k+1][1])/2),x1];hs.forEach((h,k)=>one(h,x[k],x[k+1],za,zb))}
      }else{const b=[v(x0,ya,za),v(x1,ya,za),v(x1,yb,zb),v(x0,yb,zb)];T.push([b[0],b[1],b[2]],[b[0],b[2],b[3]])}
      if(i){const[y,z]=P[i],sg=Math.abs(P[i-1][0]-y)<1e-9?1:-1;   // erst hoch, dann nach hinten: Berg
        let cutx=[x0];if(sg<0)ho.filter(h=>Math.abs(h[0]-y)<1e-6&&Math.abs(h[3]-z)<1e-6).sort((a,b)=>a[1]-b[1]).forEach(h=>cutx.push(h[1]-h[2]/2,h[1]+h[2]/2));cutx.push(x1);
        for(let k=0;k<cutx.length;k+=2)C.push([v(cutx[k],y,z),v(cutx[k+1],y,z),sg,DD-y+z])}
    }});
  const at=(P,s)=>{let a=0;for(let i=0;i<P.length-1;i++){const l=Math.abs(P[i][0]-P[i+1][0])+Math.abs(P[i][1]-P[i+1][1]);if(s<=a+l+1e-9){const t=clamp((s-a)/l);return[lerp(P[i][0],P[i+1][0],t),lerp(P[i][1],P[i+1][1],t)]}a+=l}return P[P.length-1]};
  const brk=P=>{let a=0;return[0,...P.slice(1).map((q,i)=>a+=Math.abs(P[i][0]-q[0])+Math.abs(P[i][1]-q[1]))]},lines=[];
  for(let i=0;i<strips.length-1;i++){const A=strips[i][2],B=strips[i+1][2],x=strips[i][1],s=[...new Set([...brk(A),...brk(B)].map(t=>+t.toFixed(5)))].sort((a,b)=>a-b);let cur=null;
    for(let k=0;k<s.length-1;k++){if(s[k+1]-s[k]<1e-4)continue;const m=(s[k]+s[k+1])/2,a=at(A,m),b=at(B,m);if(Math.hypot(a[0]-b[0],a[1]-b[1])<1e-4){cur=null;continue}
      const p=at(A,s[k]),q=at(A,s[k+1]);if(!cur)lines.push(cur=[v(x,...p)]);cur.push(v(x,...q))}}
  return{U,T,C,Q,arcs,lines,DD,H,wid:strips[strips.length-1][1]-x00,strips}}
const popPose=(m,th)=>{const c=Co(th),s=S(th),o=new Float32Array(3*m.Q.length);m.Q.forEach(([x,y,z],i)=>{o[3*i]=x;o[3*i+1]=-y+z*c;o[3*i+2]=z*s});return o};
const st=(d,h,...p)=>[[d,0],...p,[0,h]],box=(d,h,a,b)=>st(d,h,[a,0],[a,b],[0,b]);
function arkaden(){const d=10,h=15,s=[];let y=7.6,z=0;for(let i=0;i<9;i++){s.push([y,z],[y,z+.8]);z=+(z+.8).toFixed(4);y=+(y-.8).toFixed(4)}s.push([0,z]);
  return pop([[-9.4,-8.6,st(d,h,[0,0]),[]],[-8.6,-5.6,box(d,h,3.2,3.6),[[3.2,-7.1,1.7,0,2.7]]],
  [-5.6,-1.6,st(d,h,[5,0],[5,8.2],[2.2,8.2],[2.2,11.6],[0,11.6]),[[5,-3.6,2.3,0,6.3],[2.2,-4.4,.9,9,1.8],[2.2,-2.8,.9,9,1.8]]],
  [-1.6,1.8,st(d,h,...s),[[0,.1,1.7,7.2,3.4]]],
  [1.8,6,st(d,h,[6.4,0],[6.4,3.2],[3.4,3.2],[3.4,6.6],[0,6.6]),[[6.4,2.9,1.2,0,2.3],[6.4,4.9,1.2,0,2.3],[3.4,3.9,1.9,3.2,2.5]]],
  [6,8.2,box(d,h,2.2,9.6),[[2.2,7.1,.8,1.2,1.8],[2.2,7.1,.8,4,1.8],[2.2,7.1,.8,6.8,1.8]]],[8.2,9.4,st(d,h,[0,0]),[]]],d,h)}
function rundbau(){const d=10,h=14,R=[8.2,6.3,4.3,2.4],hh=[3.2,2.9,2.6,2.2],n=14,w=16.4/n,s=[[-9.4,-8.2,st(d,h,[0,0]),[]]];
  for(let i=0;i<n;i++){const x0=-8.2+i*w,m=x0+w/2,P=[],ho=[];let z=0;R.forEach((r,k)=>{if(Math.abs(m)<r){const y=+(Math.sqrt(r*r-m*m)*.98).toFixed(3);P.push([y,z],[y,z+hh[k]]);ho.push([y,m,.56,z,hh[k]*.74]);z=+(z+hh[k]).toFixed(4)}});P.push([0,z]);s.push([x0,x0+w,st(d,h,...P),ho])}
  s.push([8.2,9.4,st(d,h,[0,0]),[]]);return pop(s,d,h)}
function lamellen(){const d=10,h=14,w=.5,s=[[-9.2,-8,st(d,h,[0,0]),[]]];
  for(let i=0;i<32;i++){const u=(i+.5)/32,a=.7+6.6*S(PI*u)**1.3*(.62+.38*S(2*PI*u+.5)),b=1+9.6*S(PI*u**1.35)**1.2;s.push([-8+i*w,-7.5+i*w,box(d,h,+a.toFixed(3),+b.toFixed(3)),[]])}
  s.push([8,9.2,st(d,h,[0,0]),[]]);return pop(s,d,h)}

/* ----- Magnolie: Blütenblatt und Staubfäden ----- */
function petal(L,w,nv=22,na=14){const U=[],T=[],hw=v=>w*Math.max(.03,(.24*(1-v)**2+S(PI*v**1.3)**.72));
  for(let j=0;j<=nv;j++)for(let i=0;i<=na;i++)U.push([hw(j/nv)*(2*i/na-1),j/nv*L]);
  for(let j=0;j<nv;j++)for(let i=0;i<na;i++){const a=j*(na+1)+i;T.push([a,a+1,a+na+2],[a,a+na+2,a+na+1])}
  const o=[];for(let j=0;j<=nv;j++)o.push(U[j*(na+1)]);for(let j=nv;j>=0;j--)o.push(U[j*(na+1)+na]);o.push(o[0]);return{U,T,C:[],L,w,out:o}}
const petalPose=(m,k,f)=>map(m,(s,v)=>f(...(k<.004?[s,0,v]:[S(s*k)/k,(1-Co(s*k))/k,v])));   // k Krümmung, Mulde nach +y, v nach oben
function fringe(){const L=14,h=2.4,n=112,U=[],T=[],cuts=[];for(let i=0;i<=n;i++)U.push([i/n*L,0],[i/n*L,.8],[i/n*L,h]);for(let i=0;i<n;i++)for(let j=0;j<2;j++){const a=3*i+j;T.push([a,a+3,a+4],[a,a+4,a+1])}for(let i=2;i<n;i+=2)cuts.push([3*i+1,3*i+2]);return{U,T,C:[],L,h,n,cuts,out:[[0,0],[L,0],[L,h],[0,h],[0,0]]}}
function fringePose(m,q){const X=[0],Y=[0];let a=0,r=.13;for(let i=0;i<m.n;i++){const l=m.L/m.n,on=i/m.n<q;if(on){a-=l/r/2}X.push(X[i]+l*Co(a));Y.push(Y[i]+l*S(a));if(on){a-=l/r/2;r+=.022*l/r/(2*PI)}}
  return{X,Y,P:map(m,(x,y,i)=>{const c=Math.floor(i/3);return[X[c],Y[c],y]})}}

/* ----- Feder: gefaltet durch beide Lagen schneiden ----- */
function feder(L=23,w=3.8,nb=46){const m=.42,wid=t=>w*Math.max(0,S(PI*Math.min(1,.05+t*.95)**.8))**.55*(1-.35*t)*(.2+.8*ease(t/.2)),U=[],B=[],T=[],cuts=[],n=6,ang=i=>(38+22*i/nb)*D;
  const e=(i,q)=>[q,L*i/nb+(q-m)/Math.tan(ang(i))];
  for(const sd of[1,-1]){const a0=U.length;for(let i=0;i<=nb;i++){U.push([0,L*i/nb],[sd*m,L*i/nb]);B.push([0,sd],[0,sd])}for(let i=0;i<nb;i++){const a=a0+2*i,t=[[a,a+1,a+3],[a,a+3,a+2]];t.forEach(f=>T.push(sd>0?f:[f[0],f[2],f[1]]))}
    for(let i=0;i<nb;i++){const b=U.length,l0=Math.max(m+.02,wid(i/nb)),l1=Math.max(m+.02,wid((i+1)/nb));for(let j=0;j<=n;j++){const p=e(i,lerp(m,l0,j/n)),q=e(i+1,lerp(m,l1,j/n));U.push([sd*p[0],p[1]],[sd*q[0],q[1]]);B.push([i+1,sd],[i+1,sd])}
      for(let j=0;j<n;j++){const a=b+2*j,t=[[a,a+2,a+3],[a,a+3,a+1]];t.forEach(f=>T.push(sd>0?f:[f[0],f[2],f[1]]))}if(i)cuts.push([b,b+2*n,sd])}}
  const o=[];for(let i=0;i<=nb;i++)o.push(e(i,Math.max(m+.02,wid(i/nb))));const C=[];for(let i=0;i<nb;i++)C.push([2*i,2*i+2,1,1]);
  return{U,T,C,B,cuts,nb,L,m,edge:o,cutU:i=>[e(i,m),e(i,Math.max(m+.02,wid(i/nb)))]}}
const rnd=i=>{const x=S(i*127.1+11.7)*43758.5;return x-Math.floor(x)};
function federPose(m,al,ar,cv=0,lo=0){ // al, ar: Winkel der linken und rechten Hälfte gegen den Tisch
  return map(m,(q,y,i)=>{const[b,sd]=m.B[i],k=b?cv*(.8+.4*rnd(b*3+sd))+lo*(rnd(b*7+sd)<.16?.09:0):0,a=Math.abs(q),x=k>.001?S(k*a)/k:a,h=k>.001?(1-Co(k*a))/k:0,w=sd>0?ar:al;return[sd*(x*Co(w)+h*S(w)),y-m.L/2,x*S(w)-h*Co(w)]})}

/* ----- Qualle ----- */
const Q=SCHIRM;
function schirm(half){const n=20,o=half*20,J=Q.J,U=[],T=[],C=[],id=(c,j)=>c*(J+1)+j;
  for(let c=0;c<=n;c++)for(let j=0;j<=J;j++)U.push([c*Q.p,Q.vv[(c+o)%2][j]]);
  for(let c=0;c<n;c++)for(let j=0;j<J;j++)T.push([id(c,j),id(c+1,j),id(c+1,j+1)],[id(c,j),id(c+1,j+1),id(c,j+1)]);
  for(let c=1;c<n;c++)for(let j=0;j<J;j++)C.push([id(c,j),id(c,j+1),(c%2?1:-1)*(j<Q.r1?1:-1),c,c%2?1:-1]);
  for(let c=0;c<n;c++)C.push([id(c,Q.r1),id(c+1,Q.r1),-1,'z']);
  const row=j=>Array.from({length:n+1},(_,c)=>U[id(c,j)]);return{U,T,C,n,o,J,p:Q.p,N:n,rows:J,row,out:[...row(0),...row(J).reverse(),U[0]]}}
function schirmLinear(m,b){const am=Q.p/2*S(b),th=2*Math.atan(am/Q.de),X=Q.p*Co(b),mid=20;
  return map(m,(a,v,i)=>{const c=Math.floor(i/(m.J+1))+m.o,s=c%2,sg=s?1:-1,k=Q.vv[s][Q.r1],x=(c-mid)*X;return v<=k+1e-6?[x,v,sg*am]:[x,k+(v-k)*Co(th),sg*am+(v-k)*S(th)]})}
function schirmRing(m,t){             // t 0..1 vom Band zum Ring
  const f=clamp(t)*Q.fr.length,i=Math.floor(f);if(f<1e-3)return schirmLinear(m,Q.b0);
  const get=k=>k?Q.fr[k-1]:null,k0=Math.max(1,i),k1=Math.min(Q.fr.length,Math.max(1,i+1)),w=i<1?0:f-i,A=get(k0),B=get(k1),tt=i<1?1/Q.fr.length:t,al=tt*2*PI/Q.N,x0=(1-tt)*Q.p*Co(Q.b0)+tt*.15,R0=x0/(2*S(al/2));
  return map(m,(a,v,n)=>{const c=Math.floor(n/(m.J+1))+m.o,j=n%(m.J+1),s=c%2,r=R0+lerp(A[s][j][0],B[s][j][0],w),z=lerp(A[s][j][1],B[s][j][1],w),ps=(c-20)*al;return[r*S(ps),r*Co(ps)-R0,z]})}
function schirmPack(m,fo){             // zusammengeschobenes Paket, oberer Teil um die schräge Linie geknickt
  const L=Math.hypot(2*Q.de,Q.p),ax=[0,2*Q.de/L,Q.p/L],c=Co(fo),s=S(fo);
  return map(m,(a,v,i)=>{const k=Math.floor(i/(m.J+1)),j=i%(m.J+1),sg=(k+m.o)%2?1:-1,x=(k-10)*.05;let p=[0,v-Q.v1,sg*Q.p/2];if(j>Q.r1){const d=p[1]*ax[1]+p[2]*ax[2],X=[ax[1]*p[2]-ax[2]*p[1],0,0];p=p.map((q,n)=>q*c+X[n]*s+ax[n]*d*(1-c))}return[p[0]+x,p[1]+Q.v1,p[2]+Q.p/2]})}
function band(L=26,w=.7,n=130){const U=[],T=[];for(let i=0;i<=n;i++){const h=lerp(w,.3,i/n)/2;U.push([i/n*L,-h],[i/n*L,h])}for(let i=0;i<n;i++){const a=2*i;T.push([a,a+2,a+3],[a,a+3,a+1])}return{U,T,C:[],L,n,w}}
const bandPose=(m,r,sl,f)=>map(m,(s,h)=>{const a=(s*Co(sl)+h*S(sl))/r;return f(r*(Co(a)-1),r*S(a),-s*S(sl)+h*Co(sl))});

/* ----- vorhandene Stücke einpassen ----- */
const old=m=>({U:Array.from({length:m.uv.length/2},(_,i)=>[m.uv[2*i],m.uv[2*i+1]]),T:m.tri,C:m.cr.map(c=>[...c]),m});
function signs(p,P){p.C.forEach(c=>{const a=dihedral({tri:p.T},P,c[0],c[1]);c[2]=a>=0?1:-1});return p}

/* ----- Maße ----- */
const palmL=[];for(let c=0;c<=20;c++){const x=Math.abs(c-10)/10;palmL.push(9.5+9.1*(1-x**1.7)-(c%2?2:0))}
const wingL=[];for(let c=0;c<=12;c++){const x=1-c/12;wingL.push(4.2+7.4*(1-x)**1.15-(c%2?.7:0))}
function koerper(){                   // Vogelkörper, Umriss als weiche Linie
  const spl=(q,n=10)=>{const r=[];for(let i=0;i<q.length-1;i++){const g=k=>q[clamp(i+k,0,q.length-1)],[a,b,c,d]=[g(-1),g(0),g(1),g(2)];for(let j=0;j<n;j++){const t=j/n;r.push([0,1].map(k=>.5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t*t+(3*b[k]-a[k]-3*c[k]+d[k])*t**3)))}}r.push(q[q.length-1]);return r};
  const o=[...spl([[9.2,.9],[7,1.75],[5.4,2.15],[2,1.7],[-3,.75],[-7,.55]]),[-14,2.6],[-10.2,.25],[-13.4,-1.5],...spl([[-7,-.35],[-3,-.95],[2,-1.35],[5,-.75],[7,.35],[9.2,.9]]).slice(0,-1)];
  return{U:o,T:ears(o),C:[],out:[...o,o[0]],slot:[1.6,.45,1.25],loch:[1.9,1.38]}}
return{gotisch,ears,earsX:ears,D,map,move,rx,ry,rz,tr,chain,ground,acc,strip,fan,fanAngles,dunes,dunePose,pop,popPose,arkaden,rundbau,lamellen,petal,petalPose,fringe,fringePose,feder,federPose,schirm,schirmLinear,schirmRing,schirmPack,band,bandPose,old,signs,palmL,wingL,koerper,arch}
})();
if(typeof module!='undefined')module.exports=W;
