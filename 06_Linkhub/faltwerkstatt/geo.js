// Faltgeometrie. Einheit Zentimeter, z zeigt nach oben, die bedruckte Seite liegt oben.
const PI=Math.PI, clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), lerp=(a,b,t)=>a+(b-a)*t,
  ease=t=>{t=clamp(t);return t*t*(3-2*t)}, seg=(u,a,b)=>ease((u-a)/(b-a));

/* ---------- Stern: Ziehharmonika, zum Ring geschlossen, flach gedrückt ---------- */
const STAR={
  big:{P:40,p:1.38,W:7.2,cut:2.7,R0:3.6,rb:.45},
  small:{P:28,p:.98,W:3.9,cut:1.6,R0:1.6,rb:.3}
};
const ROWS=5;
function starMesh(o){               // jede Fläche hat eigene Punkte; dazu die abgeschnittenen Ecken
  const pts=[],tri=[],uv=[],cr=[],bit=[];
  for(let i=0;i<o.P;i++){
    const b=pts.length;
    for(let r=0;r<=ROWS;r++)for(let s=0;s<2;s++){const c=i+s,v=r/ROWS*(c%2?o.W-o.cut:o.W);pts.push([i,c,v]);uv.push(c*o.p,v)}
    for(let r=0;r<ROWS;r++){const a=b+2*r;tri.push([a,a+1,a+3],[a,a+3,a+2]);
      if(i<o.P-1)cr.push([a+1,a+3,(i+1)%2?1:-1,i+1]);if(i>0)cr.push([a,a+2,i%2?1:-1,i])}
    const k=pts.length,odd=i%2?i:i+1,ev=i%2?i+1:i;
    pts.push([i,ev,o.W],[i,odd,o.W],[i,odd,o.W-o.cut]);uv.push(ev*o.p,o.W,odd*o.p,o.W,odd*o.p,o.W-o.cut);
    bit.push(i%2?[k,k+1,k+2]:[k,k+2,k+1]);
  }
  return{pts,tri,uv,cr,bit};
}
// wave 0..1 faltet die Harmonika, bend 0..1 schließt den Ring, tilt 0..1 drückt ihn flach
function starPose(o,m,{wave=0,bend=0,tilt=0,gap=0,rho=0,fly=0}){
  const b0=Math.acos(PI*o.R0/(o.P/2*o.p)),X=[0],Z=[];let dir=1;
  const beta=i=>b0*seg(wave*(o.P+9)-i,0,9);
  for(let i=0;i<o.P;i++)X.push(X[i]+o.p*Math.cos(beta(i)));
  const mid=X[o.P]/2,A=c=>o.p*Math.sin((beta(Math.min(c,o.P-1))+beta(Math.max(c-1,0)))/2)/2;
  // Höhe als fortlaufende Kette, damit die Länge exakt bleibt
  let z=[0];for(let i=0;i<o.P;i++)z.push(z[i]+(i%2?-1:1)*o.p*Math.sin(beta(i)));
  const al=bend*2*PI/o.P,th=tilt*PI/2,rb0=bend>1e-4?o.R0/bend:0,cr=Math.cos(rho),sr=Math.sin(rho),out=new Float32Array(m.pts.length*3);
  m.pts.forEach(([i,c,v],n)=>{
    let x,h,y=v+(fly&&n%(2*ROWS+5)>=2*ROWS+2?fly:0);
    if(bend<=1e-4){x=X[c]-mid;h=z[c]}
    else{
      const r=lerp(rb0,o.rb,tilt)+v*Math.sin(th),q=1-Math.cos(al),C=Math.cos(th),S=Math.sin(th);
      const a=Math.sqrt(Math.max(0,(o.p*o.p-2*r*r*q)/(4-2*C*C*q))),e=c%2?-1:1,R=r+e*a*C,psi=(c-o.P/2)*al;
      x=R*Math.sin(psi);h=lerp(rb0,0,tilt)-R*Math.cos(psi)+(bend<1?0:0);y=v*C-e*a*S;
      h+=lerp(o.p*Math.sin(b0)/2,0,bend);
    }
    if(i>=o.P/2)x+=gap/2;else x-=gap/2;
    // rho kippt das Teil aus der Tischebene auf
    out[3*n]=x;out[3*n+1]=(y-o.W/2*(1-ease(rho/(PI/2))))*cr-h*sr;out[3*n+2]=y*sr+h*cr;
  });
  return out;
}

/* ---------- Drehlicht: Kresling-Muster mit wechselnder Richtung ---------- */
const TW={n:8,rows:4,b:3.2,h:3.9};
{const f=(PI/6),d=2*PI/TW.n;TW.K=Math.sin(f+d/2)/Math.sin(d/2);TW.s=TW.b*(TW.K-1)/2;TW.a2=TW.s*TW.s+TW.h*TW.h}
function twistMesh(){
  const pts=[],tri=[],uv=[],cr=[],N=TW.n,id=(i,j)=>j*(N+1)+i;
  for(let j=0;j<=TW.rows;j++)for(let i=0;i<=N;i++){pts.push([i,j]);uv.push(i*TW.b+(j%2?TW.s:0),j*TW.h)}
  for(let j=0;j<=TW.rows;j++){pts.push([N+.3,j]);uv.push((N+.3)*TW.b+(j%2?TW.s:0),j*TW.h)}
  const fl=j=>(N+1)*(TW.rows+1)+j;
  for(let j=0;j<TW.rows;j++){
    for(let i=0;i<N;i++){
      if(j%2==0)tri.push([id(i,j),id(i+1,j),id(i+1,j+1)],[id(i,j),id(i+1,j+1),id(i,j+1)]);
      else tri.push([id(i,j),id(i+1,j),id(i,j+1)],[id(i+1,j),id(i+1,j+1),id(i,j+1)]);
    }
    tri.push([id(N,j),fl(j),fl(j+1)],[id(N,j),fl(j+1),id(N,j+1)]);
  }
  for(let j=1;j<TW.rows;j++)for(let i=0;i<N;i++)cr.push([id(i,j),id(i+1,j),0,'h'+j]);
  for(let j=0;j<TW.rows;j++)for(let i=0;i<=N;i++){if(i)cr.push([id(i,j),id(i,j+1),0,'a'+j+'_'+i]);
    if(i<N)cr.push(j%2?[id(i+1,j),id(i,j+1),0,'c'+j+'_'+i]:[id(i,j),id(i+1,j+1),0,'c'+j+'_'+i])}
  return{pts,tri,uv,cr,bit:[]};
}
// d = Knick je Kante (0..45 Grad). Für jeden Wert gibt es eine exakte, dehnungsfreie Lage.
function twistPose(m,{d=0,stand=0,fold=[0,0,0]}){
  const out=new Float32Array(m.pts.length*3),D=Math.max(d,2e-3),R=TW.b/(2*Math.sin(D/2)),
    phi=Math.asin(TW.K*Math.sin(D/2))-D/2,H=Math.sqrt(TW.a2-4*R*R*Math.sin(phi/2)**2),mid=TW.n/2,rot=stand*PI/2,c=Math.cos(rot),s=Math.sin(rot),Y=H*TW.rows/2;
  const f=stand,at=(i,j)=>{const t=(i-mid)*D+(j%2?phi:0)-phi/2;return[R*Math.sin(t),R-R*Math.cos(t)]};
  m.pts.forEach(([i,j],n)=>{
    let x,z,y=j*H;
    if(i>TW.n){const a=at(TW.n,j),b=at(TW.n+1,j),k=.3*(1-seg(d,.68,.78));x=lerp(a[0],b[0],k);z=lerp(a[1],b[1],k);const q=.45*seg(d,.6,.78),l=Math.hypot(x,R-z)||1;x-=x/l*q;z+=(R-z)/l*q}
    else[x,z]=at(i,j);
    fold.forEach((w,k)=>{if(!w)return;const y0=(k+1)*H;if(j>k+1){const dy=y-y0,dz=z;y=y0+dy*Math.cos(w)-dz*Math.sin(w);z=dy*Math.sin(w)+dz*Math.cos(w)}});
    y-=Y;z-=R*seg(stand,0,1);
    out[3*n]=x;out[3*n+1]=y*c-z*s;out[3*n+2]=y*s+z*c+Y*s;
  });
  return out;
}

/* ---------- Sattel: Frames aus der Papiersimulation ---------- */
function hyparMesh(){return{pts:HYPAR.V.map((v,i)=>[i]),tri:HYPAR.F,uv:HYPAR.V.flatMap(v=>v),cr:HYPAR.C.map(([a,b,s,k])=>[a,b,s,k<0?'d'+(HYPAR.V[b][0]*HYPAR.V[b][1]>0||HYPAR.V[a][0]*HYPAR.V[a][1]>0?0:1):'r'+k]),bit:[]}}
function hyparFrame(t){              // t in Frames, weich dazwischen
  const F=HYPAR.fr,i=clamp(Math.floor(t),0,F.length-1),j=Math.min(i+1,F.length-1),k=clamp(t-i),o=new Float32Array(F[0].length);
  for(let n=0;n<o.length;n++)o[n]=lerp(F[i][n],F[j][n],k);return o}
function hyparFlat(d0,d1){           // Falten über die beiden Diagonalen
  const o=new Float32Array(HYPAR.V.length*3),q=Math.SQRT1_2;
  HYPAR.V.forEach(([x,y],i)=>{let z=0;
    let u=(x+y)*q,v=(y-x)*q;if(v>0){z=v*Math.sin(d0);v*=Math.cos(d0)}x=(u-v)*q;y=(u+v)*q;
    u=(x+y)*q;v=(y-x)*q;if(u>0){z=u*Math.sin(d1);u*=Math.cos(d1)}
    o[3*i]=(u-v)*q;o[3*i+1]=(u+v)*q;o[3*i+2]=z});
  return o}
function settle(P,t){                // legt den Sattel auf drei Ecken ab
  const n=P.length/3,g=i=>[P[3*i],P[3*i+1],P[3*i+2]],A=g(n-3),B=g(n-1),C=g(n-4);
  let d=B.map((x,i)=>x-A[i]);const l=Math.hypot(...d);d=d.map(x=>x/l);
  const w=C.map((x,i)=>x-A[i]),k=w[0]*d[0]+w[1]*d[1]+w[2]*d[2],p=w.map((x,i)=>x-k*d[i]),h=Math.hypot(p[0],p[1]);
  let om=Math.atan2(p[2],h)*t;const cx=d[1]*p[2]-d[2]*p[1],cy=d[2]*p[0]-d[0]*p[2],cz=d[0]*p[1]-d[1]*p[0];if(cz>0)om=-om;
  const c=Math.cos(om),s=Math.sin(om),o=new Float32Array(P.length);let min=1e9,mx=0,my=0;
  for(let i=0;i<n;i++){const v=g(i).map((x,j)=>x-A[j]),dt=v[0]*d[0]+v[1]*d[1]+v[2]*d[2],
    X=[d[1]*v[2]-d[2]*v[1],d[2]*v[0]-d[0]*v[2],d[0]*v[1]-d[1]*v[0]];
    for(let j=0;j<3;j++)o[3*i+j]=v[j]*c+X[j]*s+d[j]*dt*(1-c)+A[j];min=Math.min(min,o[3*i+2]);mx+=o[3*i]/n;my+=o[3*i+1]/n}
  for(let i=0;i<n;i++){o[3*i]-=mx*t;o[3*i+1]-=my*t;o[3*i+2]-=min}
  return o}

function dihedral(m,P,a,b){          // Vorzeichen: + Berg, - Tal (von der bedruckten Seite)
  const t=m.tri.filter(f=>f.includes(a)&&f.includes(b));if(t.length<2)return 0;
  const g=i=>[P[3*i],P[3*i+1],P[3*i+2]],S=(u,v)=>u.map((x,i)=>x-v[i]),X=(u,v)=>[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],D=(u,v)=>u[0]*v[0]+u[1]*v[1]+u[2]*v[2];
  let f=t.find(f=>f[(f.indexOf(a)+1)%3]==b),o=t.find(x=>x!=f),r=f.find(x=>x!=a&&x!=b),s=o.find(x=>x!=a&&x!=b),e=S(g(b),g(a)),n1=X(e,S(g(r),g(a))),n2=X(S(g(s),g(a)),e);
  return Math.atan2(D(X(n1,n2),e)/Math.hypot(...e),D(n1,n2))}
if(typeof module!='undefined')module.exports={STAR,TW,starMesh,starPose,twistMesh,twistPose,hyparMesh,hyparFrame,hyparFlat,settle,dihedral};
