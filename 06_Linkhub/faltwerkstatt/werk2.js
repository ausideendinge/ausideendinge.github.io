// Papiergeometrie der zweiten Sammlung. Gleiche Regeln wie werk.js: U flach, T Dreiecke, C Falze.
const W2=(()=>{
const D=PI/180,S=Math.sin,Co=Math.cos,{map,move,rx,ry,rz,tr,chain,ground,arch}=W;
// n gleiche Teile als ein Netz; poseN(i) liefert die Lage des i-ten Teils
const rep=(m,n)=>{const k=m.U.length,U=[],T=[],C=[];for(let i=0;i<n;i++){m.U.forEach(u=>U.push(u));m.T.forEach(t=>T.push(t.map(v=>v+i*k)));m.C.forEach(c=>C.push([c[0]+i*k,c[1]+i*k,...c.slice(2)]))}return{U,T,C,n,eins:m}};
const repP=(m,f)=>{const k=3*m.eins.U.length,o=new Float32Array(k*m.n);for(let i=0;i<m.n;i++)o.set(f(i),i*k);return o};
const weg=(m,p=[0,0,0])=>{const o=new Float32Array(3*m.U.length);for(let i=0;i<o.length;i++)o[i]=p[i%3];return o};
// ebene Form, auch mit Öffnungen
function flach(o,h=[],C=[]){const v=p=>p.map(q=>new THREE.Vector2(q[0],q[1])),cc=p=>p.reduce((s,a,i)=>{const b=p[(i+1)%p.length];return s+a[0]*b[1]-b[0]*a[1]},0)>0,O=cc(o)?o:[...o].reverse(),Hh=h.map(p=>cc(p)?[...p].reverse():p),T=THREE.ShapeUtils.triangulateShape(v(O),Hh.map(v)),U=[...O,...Hh.flat()].map(q=>[q[0],q[1]]);
  return{U,T:T.map(t=>{const[a,b,c]=t.map(i=>U[i]);return(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])>0?t:[t[0],t[2],t[1]]}),C,out:[...O,O[0]],hol:Hh.map(p=>[...p,p[0]])}}
// Blatt mit beliebiger halber Breite hw(v), quer unterteilt
function blatt(L,hw,nv=22,na=12){const U=[],T=[];for(let j=0;j<=nv;j++)for(let i=0;i<=na;i++)U.push([hw(j/nv)*(2*i/na-1),j/nv*L]);for(let j=0;j<nv;j++)for(let i=0;i<na;i++){const a=j*(na+1)+i;T.push([a,a+1,a+na+2],[a,a+na+2,a+na+1])}
  const o=[];for(let j=0;j<=nv;j++)o.push(U[j*(na+1)]);for(let j=nv;j>=0;j--)o.push(U[j*(na+1)+na]);o.push(o[0]);return{U,T,C:[],L,out:o}}
const spitz=(L,w,vm,pw)=>blatt(L,v=>Math.max(w*S(PI*v**(Math.log(.5)/Math.log(vm)))**pw,.32*w*(1-v)**3,.015));
// gefaltetes Rechteck mit Zickzacklinien (Miura, Plissee): vv[s][j] Höhe der Linie j auf geradem/ungeradem Falz
function zick(N,p,vv,o=0){const J=vv[0].length-1,id=(c,j)=>c*(J+1)+j,U=[],T=[],C=[];for(let c=0;c<=N;c++)for(let j=0;j<=J;j++)U.push([c*p,vv[(c+o)%2][j]]);
  for(let c=0;c<N;c++)for(let j=0;j<J;j++)T.push([id(c,j),id(c+1,j),id(c+1,j+1)],[id(c,j),id(c+1,j+1),id(c,j+1)]);
  for(let c=1;c<N;c++)for(let j=0;j<J;j++)C.push([id(c,j),id(c,j+1),1,c,c%2?1:-1]);for(let j=1;j<J;j++)for(let c=0;c<N;c++)C.push([id(c,j),id(c+1,j),1,'z'+j]);
  const r=j=>Array.from({length:N+1},(_,c)=>U[id(c,j)]);return{U,T,C,N,p,rows:J,J,o,vv,out:[...r(0),...r(J).reverse(),U[0]],Lb:Array.from({length:N+1},(_,c)=>vv[(c+o)%2][0]),Lt:Array.from({length:N+1},(_,c)=>vv[(c+o)%2][J])}}
// Paket mit abwechselnd geknickten schrägen Linien; fi Winkel an Linie j
function paket(m,fi){const M=[],J=m.J,o=m.o||0;const pts=[0,1].map(s=>m.vv[s].map(v=>[0,v,s?m.p/2:-m.p/2]));
  for(let j=1;j<J;j++){const a=pts[0][j],b=pts[1][j],L=Math.hypot(b[1]-a[1],b[2]-a[2]),ax=[0,(b[1]-a[1])/L,(b[2]-a[2])/L],f=fi(j),c=Co(f),s=S(f);if(Math.abs(f)<1e-4)continue;const A=[...a];
    for(const q of[0,1])for(let k=j+1;k<=J;k++){const p=pts[q][k].map((x,i)=>x-A[i]),d=p[0]*ax[0]+p[1]*ax[1]+p[2]*ax[2],X=[ax[1]*p[2]-ax[2]*p[1],ax[2]*p[0]-ax[0]*p[2],ax[0]*p[1]-ax[1]*p[0]];pts[q][k]=p.map((x,i)=>x*c+X[i]*s+ax[i]*d*(1-c)+A[i])}}
  return map(m,(x,y,i)=>{const c=Math.floor(i/(J+1)),q=pts[(c+o)%2][i%(J+1)];return[q[0]+(c-m.N/2)*.045,q[1],q[2]]})}
// Miura: starr faltbar, th 0 flach, 90° ganz zu
function miuraNetz(){const N=11,J=12,a=2.02,b=1.9,g=62*D,v0=b*Co(g);const m=zick(N,b*S(g),[0,1].map(s=>Array.from({length:J+1},(_,j)=>j*a+(s?v0:0))));return{...m,a,b,g}}
function miura(m,th){const t=Math.tan(m.g),q=Math.sqrt(1+Co(th)**2*t*t),sx=m.b*Co(th)*t/q,v=m.b/q,ly=m.a*Math.sqrt(1-(S(th)*S(m.g))**2),h=m.a*S(th)*S(m.g);return map(m,(x,y,i)=>{const c=Math.floor(i/(m.J+1)),j=i%(m.J+1);return[(c-m.N/2)*sx,(j-m.J/2)*ly+(c%2?v:0),j%2?h:0]})}
// Plissee: gerades Band und Ring
function plGerade(m,b,mid=20){const Q=LAGEN.plissee,am=Q.p/2*S(b),th=2*Math.atan(am/Q.de),R=[[],[]];let c=[0,0],fl=1;[0,1].forEach(q=>R[q].push([0,(q?1:-1)*am]));
  for(let j=0;j<Q.J;j++){const a=j%2?th:0,d=[Co(a),S(a)],n=[-S(a),Co(a)],e=[c[0]+Q.h*d[0],c[1]+Q.h*d[1]];[0,1].forEach(q=>{const o=j+1<Q.J?(q?Q.de:-Q.de):0,s=(q?1:-1)*fl*am;R[q].push([e[0]+o*d[0]+s*n[0],e[1]+o*d[1]+s*n[1]])});c=e;fl=-fl}
  const l=Math.hypot(...c),u=[c[0]/l,c[1]/l],X=Q.p*Co(b);return map(m,(x,y,i)=>{const k=Math.floor(i/(m.J+1)),q=R[(k+m.o)%2][i%(m.J+1)];return[(k+m.off-mid)*X,q[0]*u[0]+q[1]*u[1],-q[0]*u[1]+q[1]*u[0]]})}
function plRing(m,t){const Q=LAGEN.plissee,f=clamp(t)*Q.fr.length;if(f<.02)return plGerade(m,Q.b0);const i=Math.floor(f),k0=Math.max(1,i),k1=Math.min(Q.fr.length,Math.max(1,i+1)),w=i<1?0:f-i,A=Q.fr[k0-1],B=Q.fr[k1-1],al=(i<1?1/Q.fr.length:t)*2*PI/Q.N,R0=Q.p*Co(Q.b0)/(2*S(al/2));
  return map(m,(x,y,n)=>{const c=Math.floor(n/(m.J+1)),q=(c+m.o)%2,j=n%(m.J+1),z=lerp(A[q][j][0],B[q][j][0],w),r=R0+lerp(A[q][j][1],B[q][j][1],w),a=(c+m.off-20)*al;return[r*S(a),z,r*Co(a)-R0]})}
// plissierter Kegel aus einem Streifen: t 0 gerade, 1 geschlossen; th Neigung (90° flach)
function kegel(m,{t=1,th=46*D,r0=.3,x0=.42,s=1}){const N=m.n,al=Math.max(1e-3,t)*2*PI/N,x=lerp(x0,2*r0*S(al/2),t),R0=x/(2*S(al/2)),ca=Co(al),amp=v=>{let lo=0,hi=m.p;const r=R0+v*S(th);for(let i=0;i<26;i++){const a=(lo+hi)/2,r1=r-a*Co(th),r2=r+a*Co(th),d=r1*r1+r2*r2-2*r1*r2*ca+(2*a*S(th))**2;d<m.p*m.p?lo=a:hi=a}return(lo+hi)/2},M={};
  return map(m,(px,v,i)=>{const c=Math.floor(i/(m.rows+1))+(m.off||0),k=v.toFixed(3),a=(M[k]??=amp(v))*(c%2?1:-1),r=R0+v*S(th)+a*Co(th),q=(c-N/2)*al;return[s*r*S(q),s*(r*Co(q)-R0*(1-t)-0*t),s*(-v*Co(th)+a*S(th))]})}
// Kegeltüte aus einem Kreissektor: q 0 flach, 1 geschlossen; Spitze im Ursprung, Achse x
function tuete(L,rm){const sl=Math.hypot(L,rm),Th=2*PI*rm/sl,K=28,R=5,U=[],T=[],B=[];const ro=f=>sl*(.8+.2*((1+Co(f))/2)**1.6);
  for(let i=0;i<=K;i++)for(let j=0;j<=R;j++){const a=(i/K-.5)*Th,r=ro(a/Th*2*PI)*(.06+.94*j/R);U.push([r*Co(a),r*S(a)]);B.push([r,a])}
  for(let i=0;i<K;i++)for(let j=0;j<R;j++){const a=i*(R+1)+j;T.push([a,a+1,a+R+2],[a,a+R+2,a+R+1])}
  const o=[];for(let j=0;j<=R;j++)o.push(U[j]);for(let i=1;i<=K;i++)o.push(U[i*(R+1)+R]);const e=U[K*(R+1)+R],n=[-S(Th/2),Co(Th/2)],w=Math.min(.55,rm*.6);o.push([e[0]*.93+n[0]*w,e[1]*.93+n[1]*w]);o.push([U[K*(R+1)][0]*3+n[0]*w*.6,U[K*(R+1)][1]*3+n[1]*w*.6]);o.push(U[K*(R+1)]);o.push(o[0]);
  return{U,T,C:[],B,Th,sl,L,rm,out:o,lasche:[U[K*(R+1)],e]}}
const tuP=(m,q,f=(x,y,z)=>[x,y,z])=>{const ph=lerp(m.Th,2*PI,q),sg=Math.min(1,m.Th/ph),cg=Math.sqrt(Math.max(0,1-sg*sg));return map(m,(x,y,i)=>{const[r,a]=m.B[i],w=a*ph/m.Th;if(q<1e-4)return f(x,y,0);const X=r*sg*Co(w),Y=r*sg*S(w),Z=r*cg;return f(...(()=>{const c=sg,s=cg;return[X*c+Z*s,Y,-X*s*1+Z*c]})())})}; // Mantellinie w=0 bleibt auf der x-Achse
// Streifen, der sich zu einer Kurve biegt: kr(s) Krümmung, von der Mitte aus
function streifen(L,w,n=120){const U=[],T=[];for(let i=0;i<=n;i++)U.push([i/n*L,-w/2],[i/n*L,w/2]);for(let i=0;i<n;i++){const a=2*i;T.push([a,a+2,a+3],[a,a+3,a+1])}return{U,T,C:[],L,w,n,out:[[0,-w/2],[L,-w/2],[L,w/2],[0,w/2],[0,-w/2]]}}
function biege(m,kr,q){const X=[],Z=[],h=m.n/2,d=m.L/m.n;X[h]=Z[h]=0;for(const s of[1,-1]){let a=0,x=0,z=0;for(let i=1;i<=h;i++){const k=kr(m.L/2+(i-.5)*d)*q*d;a+=k/2;x+=d*Co(a);z+=d*S(a);a+=k/2;X[h+s*i]=s*x;Z[h+s*i]=z}}return{X,Z}}
// Kasten eines Hauses: vier Wände in einer Reihe, Falze senkrecht
const giebel=(w,h,g,st)=>{if(!st)return[[w,h],[w/2,h+g],[0,h]];const o=[[w,h]],n=4;for(let i=0;i<n;i++)o.push([w-w/2*i/n,h+g*(i+1)/n],[w-w/2*(i+1)/n,h+g*(i+1)/n]);const r=o.slice(1);r.pop();return[...o.slice(0,1),...r.map(p=>p),...[...r].reverse().map(([x,y])=>[w-x,y]),[0,h]]};
function haus({w,d,h,g,win,st}){const x=[0,w,w+d,2*w+d,2*w+2*d],Ut=[],T=[],B=[],hol=[],top=[];
  for(let k=0;k<4;k++){const ww=k%2?d:w,X=x[k],H=[],o=k%2?[[0,0],[ww,0],[ww,h],[0,h]]:[[0,0],[ww,0],...giebel(ww,h,g,st)];const rows=Math.floor((h-1.4)/2.6);
    if(k!=2)for(let r=0;r<rows;r++){const n=k?2:win;for(let i=0;i<n;i++){const cx=ww*(i+.5)/n;if(!r&&!k&&i==Math.floor(n/2))H.push(arch(cx,Math.min(1.2,ww/n*.6),.5,1.9,8));else H.push(arch(cx,Math.min(.95,ww/n*.55),1.2+r*2.6,1.55,8))}}
    if(!k){const c=[];for(let i=0;i<18;i++)c.push([ww/2+.5*Co(i*PI/9),h+g*.33+.5*S(i*PI/9)]);H.push(c)}
    const f=flach(o,H),b=Ut.length;f.U.forEach(q=>{Ut.push([q[0]+X,q[1]]);B.push([k,q[0]])});f.T.forEach(t=>T.push(t.map(v=>v+b)));f.hol.forEach(p=>hol.push(p.map(q=>[q[0]+X,q[1]])));
    top.push(...o.slice(2).reverse().map(q=>[q[0]+X,q[1]]))}
  const C=[],b=Ut.length;for(let k=1;k<4;k++){Ut.push([x[k],0],[x[k],h]);B.push([k,0],[k,0]);C.push([b+2*k-2,b+2*k-1,1,'w'+k])}
  const la=.6,out=[[0,0],[x[4],0],[x[4]+la,.3],[x[4]+la,h-.3],[x[4],h],...top.filter((p,i,a)=>!i||Math.hypot(p[0]-a[i-1][0],p[1]-a[i-1][1])>1e-6).reverse(),[0,0]];
  return{U:Ut,T,C,B,hol,out,w,d,h,g,x,la,st}}
function hausP(m,a){const L=[m.w,m.d,m.w,m.d],O=[[0,0]],A=[0];for(let k=0;k<4;k++){const q=A[k];O.push([O[k][0]+L[k]*Co(q),O[k][1]+L[k]*S(q)]);A.push(q+a[Math.min(k,2)])}
  return map(m,(x,y,i)=>{const[k,t]=m.B[i];return[O[k][0]+t*Co(A[k])-m.w/2,O[k][1]+t*S(A[k])-m.d/2,y]})}  // Wände stehen, Blick von außen auf Wand 0
const dachNetz=m=>{const e=m.st?0:.4,sl=Math.hypot(m.w/2,m.g)*(m.st?.98:1)+(m.st?0:.45),b=m.d+2*e-(m.st?.1:0);return{U:[[-sl,0],[0,0],[sl,0],[-sl,b],[0,b],[sl,b]],T:[[0,1,4],[0,4,3],[1,2,5],[1,5,4]],C:[[1,4,1,1]],sl,b,out:[[-sl,0],[sl,0],[sl,b],[-sl,b],[-sl,0]]}};
const dachP=(r,m,q,dz)=>{const a=q*Math.atan2(m.g,m.w/2);return map(r,(x,y)=>[x*Co(a),y-r.b/2,m.h+m.g+.06-Math.abs(x)*S(a)+dz])};
return{D,rep,repP,weg,flach,blatt,spitz,zick,paket,miuraNetz,miura,plGerade,plRing,kegel,tuete,tuP,streifen,biege,haus,hausP,dachNetz,dachP}
})();
if(typeof module!='undefined')module.exports=W2;
