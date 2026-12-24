// Unwiederholt: eine einzige Kachelform (Spectre), die jede Fläche ohne regelmäßige Wiederholung füllt.
// Zentimeter. RAND ist der Dachrand des Steins, UMRISS die volle Rasterform, PLAN Winkel und Lage der ersten 71 Kacheln.
(()=>{
const D=PI/180,{move,rx,rz,tr,chain,ears}=W,{pt,JA,cut,score,RILL,INK}=FW;
const RAND=[[5.86506,1.63494],[8.38619,1.63494],[9.59676,3.7317],[7.5,4.94226],[5.31664,3.6817],[4.05607,5.86506],[-0.88619,5.86506],[-2.09676,3.7683],[0.05,2.52887],[0.05,0.05],[2.52887,0.05],[3.7683,-2.09676],[5.86506,-0.88619]],
 UMRISS=[[0.0,0.0],[2.5,0.0],[3.75,-2.16506],[5.9150599999999995,-0.9150600000000001],[5.9150599999999995,1.58494],[8.41506,1.58494],[9.66506,3.75],[7.5,5.0],[5.3349400000000005,3.75],[4.0849400000000005,5.9150599999999995],[1.58494,5.9150599999999995],[-0.9150600000000001,5.9150599999999995],[-2.16506,3.75],[0.0,2.5]],
 PLAN=[[60,0.0,0.0],[60,-4.3301,4.3301],[300,-2.7452,14.5753],[0,3.75,2.1651],[0,2.1651,-3.75],[330,-4.3301,-4.3301],[0,5.3349,8.0801],[300,-10.2452,-1.5849],[0,-13.9952,0.5801],[90,-4.9103,10.8253],[0,-6.4952,16.7404],[180,-10.8253,12.4103],[300,-16.1603,-3.1699],[180,-2.1651,-8.0801],[240,1.5849,-5.9151],[300,5.9151,-5.9151],[120,9.0849,17.7452],[30,10.6699,11.8301],[120,-8.6603,16.1603],[240,15.0,11.8301],[60,-17.7452,-1.5849],[30,-20.4904,-7.5],[300,15.0,16.1603],[240,5.9151,-10.2452],[0,-5.3349,-19.9103],[120,-14.5753,14.5753],[60,13.4151,17.7452],[60,-22.0753,2.7452],[0,-4.9103,22.6554],[60,-8.6603,20.4904],[60,9.0849,22.0753],[120,-22.0753,-1.5849],[240,-16.1603,-7.5],[240,-11.8301,-11.8301],[0,-25.8253,-11.25],[120,-20.4904,12.9904],[60,4.7548,26.4054],[270,-11.25,-18.3253],[60,14.5753,-18.9054],[300,-7.5,-23.6603],[300,-1.5849,-22.0753],[300,4.3301,-20.4904],[180,-1.7404,34.4856],[0,17.1651,19.9103],[300,20.9151,17.7452],[330,10.2452,-23.2356],[240,-30.7356,11.4054],[120,-13.4151,-22.0753],[180,-9.6651,-24.2404],[0,16.7404,-22.6554],[0,18.3253,-16.7404],[150,-26.4054,15.7356],[90,4.1747,32.9006],[0,-28.5705,19.4856],[300,6.3397,36.6506],[60,-32.3205,17.3205],[120,0.4247,38.2356],[120,-5.4904,36.6506],[0,2.5897,38.8157],[180,-32.9006,15.1554],[180,12.4103,-26.9856],[240,16.1603,-24.8205],[180,-34.4856,9.2404],[240,-7.5,-27.9904],[180,-11.25,-30.1554],[300,20.4904,-24.8205],[240,20.4904,-29.1506],[60,0.4247,42.5657],[0,4.1747,44.7308],[120,-36.6506,17.3205],[60,-36.6506,21.6506]];
const SP=[5,2.375],H=3.4,RH=.6,LW=.6;            // Spitze, Höhe der Spitze, Höhe des Randes, Laschenbreite
const add=(a,b,t=1)=>a.map((x,i)=>x+b[i]*t),sub=(a,b)=>a.map((x,i)=>x-b[i]),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),len=a=>Math.hypot(...a),un=a=>a.map(x=>x/len(a)),X=(u,v)=>[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];
const rot=(v,k,a)=>{const c=Math.cos(a),s=Math.sin(a),q=X(k,v),d=dot(k,v)*(1-c);return v.map((x,i)=>x*c+q[i]*s+k[i]*d)};

/* ----- Netz: Fächer um die Spitze, an jeder Randkante ein Streifen und eine Klebelasche ----- */
function stein(){
  const n=RAND.length,A3=[...SP,H],r3=RAND.map(p=>sub([...p,RH],A3)),r=r3.map(len),d3=r3.map(un),j=i=>(i+1)%n;
  const an=r3.map((_,i)=>Math.acos(dot(d3[i],d3[j(i)]))),nn=r3.map((_,i)=>un(X(d3[i],d3[j(i)])));
  const de=nn.map((q,i)=>{const p=nn[(i+n-1)%n];return Math.atan2(dot(X(p,q),d3[i]),dot(p,q))});      // Knick am Grat i, + ist Tal
  const th=[0];an.forEach(a=>th.push(th[th.length-1]+a));const R=i=>r[i%n];
  const V0=th.map((t,i)=>[R(i)*Math.cos(t),R(i)*Math.sin(t)]);
  // Drehung, bei der das Netz am flachsten liegt
  let bw=9e9,ba=0;for(let g=0;g<180;g+=2){const y=V0.map(p=>p[0]*Math.sin(g*D)+p[1]*Math.cos(g*D)),h=Math.max(...y)-Math.min(...y);if(h<bw){bw=h;ba=g*D}}
  const dir=t=>[Math.cos(t+ba),Math.sin(t+ba)],V=th.map((t,i)=>dir(t).map(x=>x*R(i)));
  const wi=(a,b,c)=>{const u=sub(a,b),v=sub(c,b);return Math.acos(clamp(dot(u,v)/len(u)/len(v),-1,1))};
  const innen=RAND.map((p,i)=>{const a=RAND[(i+n-1)%n],b=RAND[j(i)],c=(p[0]-a[0])*(b[1]-p[1])-(p[1]-a[1])*(b[0]-p[0]),w=wi(a,p,b);return c>0?w:2*PI-w});
  const U=[],T=[],C=[],F=[],vert=(p,f)=>{U.push(p);F.push(f);return U.length-1};   // F: [Tafelart, Kante, lokale Lage]
  const strips=[],out=[[0,0]];
  for(let i=0;i<n;i++){const a=vert([0,0],['f',i,0,0]),b=vert(V[i],['f',i,r[i],0]),c=vert(V[i+1],['f',i,R(i+1),1]);T.push([a,b,c]);if(i)C.push([a,b,de[i]>0?-1:1,i])}
  for(let i=0;i<n;i++){const e=sub(V[i+1],V[i]),l=len(e),t=un(e),o=[t[1],-t[0]];
    const kn=k=>k==0||k==n?0:Math.max(0,1/Math.tan((2*PI-wi(V[k-1],V[k],[0,0])-wi([0,0],V[k],V[k+1]))/2));  // Gehrung, wo sich Streifen im Netz berühren würden
    const la=k=>{const w=innen[k%n];return w<PI?LW/Math.tan(w/2):.06},s0=kn(i),s1=kn(i+1),p=(s,h)=>add(add(V[i],t,s),o,h),g=.02;
    const q=[[s0*RH+g,RH],[l-s1*RH-g,RH],[l-Math.max(s1*(RH+LW),la(i+1))-g,RH+LW],[Math.max(s0*(RH+LW),la(i))+g,RH+LW]];
    const v=[vert(V[i],['s',i,0,0]),vert(V[i+1],['s',i,l,0]),vert(p(...q[1]),['s',i,...q[1]]),vert(p(...q[0]),['s',i,...q[0]])];
    const w=[vert(p(...q[0]),['w',i,...q[0]]),vert(p(...q[1]),['w',i,...q[1]]),vert(p(...q[2]),['w',i,...q[2]]),vert(p(...q[3]),['w',i,...q[3]])];
    T.push([v[0],v[2],v[1]],[v[0],v[3],v[2]],[w[0],w[2],w[1]],[w[0],w[3],w[2]]);C.push([v[0],v[1],1,20+i],[w[0],w[1],1,40+i]);
    out.push(V[i],p(...q[0]),p(...q[3]),p(...q[2]),p(...q[1]));strips.push({l})}
  const gz=2*PI-th[n]-1.6*D,g=[[.5,0],[r[0]*.94,0],[r[0]*.84,gz],[1.1,gz]],v=g.map(([q,a])=>vert(dir(th[n]+a).map(x=>x*q),['g',0,q,a]));T.push([v[0],v[1],v[2]],[v[0],v[2],v[3]]);C.push([v[0],v[1],de[0]>0?-1:1,60]);
  out.push(V[n],...g.slice(1).map(([q,a])=>dir(th[n]+a).map(x=>x*q)),dir(th[n]).map(x=>x*.5),[0,0]);
  return{U,T,C,F,n,an,de,r,V,strips,out,ba}}
// f[i] Anteil des Grats i, s Rand, w Laschen, k Nahtlasche; exakt dehnungsfrei. Endlage = Druckmodell.
function lage(m,f,s=0,w=0){
  const n=m.n,d=[[Math.cos(m.ba),Math.sin(m.ba),0]],N=[[0,0,1]];
  for(let i=0;i<n;i++){d.push(rot(d[i],N[i],m.an[i]));if(i<n-1)N.push(rot(N[i],d[i+1],m.de[i+1]*f(i+1)))}
  const rr=i=>m.r[i%n];let a=[0,0,0];for(let i=0;i<n;i++)a=add(a,N[i],rr(i)*rr(i+1)*Math.sin(m.an[i]));a=un(a);
  const ax=X(a,[0,0,1]),sa=len(ax),up=v=>sa<1e-9?v:rot(v,ax.map(x=>x/sa),Math.atan2(sa,a[2]));
  let c=0,z=0;for(let i=0;i<n;i++){const p=up(d[i]).map(x=>x*rr(i)),q=sub(RAND[i],SP);c+=p[0]*q[0]+p[1]*q[1];z+=p[0]*q[1]-p[1]*q[0]}
  const g=Math.atan2(z,c),all=v=>rot(up(v),[0,0,1],g),dd=d.map(all),NN=N.map(all),P=new Float32Array(3*m.U.length);
  const kn=NN.map((q,i)=>{const p=dd[i].map(x=>x*rr(i)),e=un(sub(dd[i+1].map(x=>x*rr(i+1)),p)),o=X(e,q);return{p,e,o,q}});
  const ziel=ZN;let mn=1e9;
  m.F.forEach(([k,i,x,y],v)=>{let p;
    if(k=='f')p=dd[i+y].map(t=>t*x);else if(k=='g'){const h=rot(NN[n-1],dd[n],m.de[0]*f(0));p=add(rot(dd[n],h,y).map(t=>t*x),h,-.03*f(0))}
    else{const e=kn[i],a1=ziel[i]*s,o=rot(e.o,e.e,-a1);if(k=='s')p=add(add(e.p,e.e,x),o,y);else{const o2=rot(o,e.e,-PI/2*w);p=add(add(add(e.p,e.e,x),o,RH),o2,y-RH)}}
    P[3*v]=p[0]+SP[0];P[3*v+1]=p[1]+SP[1];P[3*v+2]=p[2];mn=Math.min(mn,p[2])});
  for(let i=2;i<P.length;i+=3)P[i]-=mn;return P}
const m=stein(),n=m.n,eins=()=>1;
const ZN=RAND.map((p,i)=>{const a=[...p,RH],b=[...RAND[(i+1)%n],RH],c=[...SP,H],e=un(sub(b,a)),q=un(X(sub(a,c),sub(b,c))),o=X(e,q);return Math.atan2(dot(X([0,0,-1],o),e),dot(o,[0,0,-1]))});
const fertig=lage(m,eins,1,1),karte={U:UMRISS,T:ears(UMRISS),C:[],out:[...UMRISS,UMRISS[0]]},kP=(z=0)=>{const o=new Float32Array(3*UMRISS.length);UMRISS.forEach((p,i)=>{o[3*i]=p[0];o[3*i+1]=p[1];o[3*i+2]=z});return o};
const mitte=[-5,-2.4],hier=P=>move(P,tr(...mitte,0)),ring=z=>karte.out.map(p=>[p[0]+mitte[0],p[1]+mitte[1],z]);
const leg=(P,i,z=0)=>{const[a,x,y]=PLAN[i];return move(P,chain(rz(a*D),tr(x,y,z)))};
const sh=(p,x,y)=>p.map(q=>[q[0]+x,q[1]+y]),gs=(i,p)=>{const[a,x,y]=PLAN[i],c=Math.cos(a*D),s=Math.sin(a*D);return[c*p[0]-s*p[1]+x,s*p[0]+c*p[1]+y]};
const flach=lage(m,()=>0),FO=.82,parts={b:m,k:karte},farben={b:['#fffdf8','#efe6d8'],k:['#e7dccb','#d9ccb8']};for(let i=0;i<9;i++){parts['t'+i]={...m,C:[]};farben['t'+i]=['#ddd2c1','#cbbda8']}
OBJ.push({id:'grat',name:'Unwiederholt: Grat',bg:'#c9a48f',teil:'12 Falten je Kachel',farben,goal:'Ein Wandrelief aus lauter gleichen Kacheln, dessen Muster sich nie regelmäßig wiederholt. Eine reicht zum Anfangen, neun wirken schon als Bild, und du kannst immer weiterbauen.',
 mat:['1 Blatt A4 für zwei Kacheln, 160 bis 200 g, matt','Fester Karton für die Bodenkarten','Lineal, leerer Kugelschreiber, Klebestift oder Bastelkleber','Ablösbare Klebepads für die Wand'],parts,
 vorlage:()=>{const bb=[0,1].map(k=>[Math.min(...m.out.map(p=>p[k])),Math.max(...m.out.map(p=>p[k]))]),wd=bb[0][1]-bb[0][0],ht=bb[1][1]-bb[1][0],x=(21-wd)/2-bb[0][0],netz=[],kart=[],plan=[];
  [1.75,1.75+ht+.5].forEach(y0=>{const y=y0-bb[1][0];netz.push({k:'cut',p:sh(m.out,x,y)},...m.C.map(([a,b,s])=>({k:s>0?'berg':'tal',p:sh([m.U[a],m.U[b]],x,y)})))});
  [1.9,10.6,19.3].forEach(y0=>{const x1=(21-11.83)/2+2.165,y1=y0+2.165;kart.push({k:'cut',p:sh(karte.out,x1,y1)},{k:'hilf',p:sh([...RAND,RAND[0]],x1,y1)},{k:'punkt',p:sh([SP],x1,y1)},{k:'text',x:x1+SP[0]+.25,y:y1+SP[1]-.1,s:'Spitze',g:7})});
  const q=.25,all=PLAN.flatMap((_,i)=>UMRISS.map(p=>gs(i,p))),b=[0,1].map(k=>[Math.min(...all.map(p=>p[k])),Math.max(...all.map(p=>p[k]))]),ox=10.5-(b[0][0]+b[0][1])/2*q,oy=14.4-(b[1][0]+b[1][1])/2*q,z=p=>[p[0]*q+ox,p[1]*q+oy];
  for(let i=70;i>=0;i--){plan.push({k:i<9?'cut':'hilf',p:karte.out.map(p=>z(gs(i,p)))});const c=z(gs(i,[3.6,2.6])),s=z(gs(i,SP));plan.push({k:'punkt',p:[s]},{k:'text',x:c[0]-.09*String(i+1).length,y:c[1]-.1,s:String(i+1),g:7,b:i<9})}
  plan.push({k:'text',x:1,y:28.6,s:'Reihenfolge der ersten 71 Kacheln, Maßstab 1 : 4',g:11,b:1},{k:'text',x:1,y:28.05,s:'Fett umrandet: die ersten neun. Der kleine Kreis zeigt, wo die Spitze der Kachel sitzt.',g:8.5});
  return[{t:'Unwiederholt, Grat: zwei Kacheln',land:0,items:netz},{t:'Unwiederholt: Bodenkarten auf Karton',land:0,items:kart,fest:1},{t:'Unwiederholt: Legeplan',land:0,items:plan,fest:1}]},
 steps:[
 {n:'Ausschneiden',s:10,t:'Schneide das Netz aus. Schneide auch den schmalen Schlitz bis zur Mitte ein und trenne die kleinen Randstreifen an den Ecken voneinander.',p:'Zwei Netze passen auf ein Blatt. Beginne trotzdem mit einem.',cam:{az:-6,el:62},f(u,A){const o=pt(flach,0),L=m.out.map((p,i)=>p);const a=flach,q=(p)=>{const c=Math.cos(WG),s=Math.sin(WG);return[c*p[0]-s*p[1]+o[0],s*p[0]+c*p[1]+o[1],.06]};cut(A,[L.map(q).map(p=>[p[0]+mitte[0],p[1]+mitte[1],p[2]])],u);return{b:hier(a)}},chk:[JA(),['Eine Randecke ist abgerissen','Kleb sie mit einem Streifen Klebefilm auf der Innenseite wieder an. Später sieht man davon nichts.']]},
 {n:'Rillen',s:11,t:RILL,p:'Erst die langen Linien zur Mitte, dann die kurzen am Rand.',cam:{az:-10,el:54},f(u,A){const P=hier(flach);score(A,m,P,u,'b');return{b:P}},chk:[JA('Rot wird später ein Grat, Blau eine Rinne.')]},
 {n:'Grate und Rinnen',count:12,t:'Alle zwölf Linien laufen zur Mitte. Du gehst einmal im Kreis herum und knickst jede in ihre Richtung.',ft:k=>m.de[k]<0?'Rote Linie: Die Kante zeigt nach oben, zu dir. Von der Mitte nach außen streichen.':'Blaue Linie: Die Kante zeigt nach unten, zum Tisch. Von der Mitte nach außen streichen.',p:'Knick jede Falte kräftig und lass sie dann halb offen stehen.',cam:{az:-20,el:44},
  f(k,A,bad){const c=Math.ceil(k-1e-4),B=RIN,P=hier(lage(m,i=>bad&&i==B?-.8:i<=(bad?12:k)?FO:FO*ease(k-i+1)));A.hi=(p,g)=>bad?(g==B?.22:.05):g==c&&k<12?.17:.05;if(!bad&&c>0&&k<12){const v=3*c+1,e=pt(P,v),a=pt(P,0),t=seg(k-c+1,.3,1);A.finger(0,[lerp(a[0],e[0],.25+.6*t),lerp(a[1],e[1],.25+.6*t),lerp(a[2],e[2],.25+.6*t)+.15],[0,-.4,.9])}return{b:P}},
  chk:[JA('Es sind viel mehr rote als blaue. Nur in den Innenecken liegt eine Rinne.'),['Eine Rinne steht hoch','Hier ist eine blaue Linie zum Grat geworden, dick markiert. Drück nur diese eine nach unten durch.','rinne'],['Die Spitze reißt ein','In der Mitte treffen sich alle Linien. Ein winziges Loch ist normal und fällt an der Wand nicht auf.']]},
 {n:'Spitze schließen',s:7,t:'Streich Kleber auf die schmale Lasche am Schlitz. Schieb sie von unten unter die Nachbarfläche und halte sie kurz fest.',p:'Jetzt springt das Dach in seine Form.',cam:{az:-140,el:44},f(u,A){const q=lerp(FO,1,seg(u,.1,.9)),P=hier(lage(m,()=>q));A.hi=(p,g)=>g==60?.14:.05;if(u<1){const a=pt(P,1),b=pt(P,m.U.length-3);A.finger(0,[a[0],a[1],a[2]+.35],[.3,.7,.8]);A.finger(1,[b[0],b[1],b[2]+.35],[-.3,-.7,.8])}return{b:P}},chk:[JA(),['Es bleibt ein Spalt','Eine Falte ist noch zu flach. Geh alle zwölf noch einmal durch und knick sie etwas weiter, dann schließt der Schlitz von selbst.']]},
 {n:'Rand umlegen',s:8,t:'Knick alle Randstreifen senkrecht nach unten und danach die kleinen Laschen nach innen.',p:'Der Rand ist 6 mm hoch. Er hebt die Kachel von der Wand ab und macht den Schatten.',cam:{az:-24,el:34},f(u,A){const P=hier(lage(m,eins,seg(u,.05,.5),seg(u,.55,.95)));A.hi=(p,g)=>g>=20&&g<60?.09:.035;return{b:P}},chk:[JA(),['In den Innenecken bleibt eine kleine Lücke','Das ist Absicht. Sonst würden sich die Streifen im Netz überlappen. An der Wand sitzt dort die Nachbarkachel.']]},
 {n:'Bodenkarte',s:7,t:'Schneide die Bodenkarte aus Karton aus. Kleb die Kachel genau auf die gepunktete Linie, die Spitze über dem kleinen Kreis.',p:'Ringsum bleibt ein halber Millimeter Karton frei. So liegen später alle Karten dicht an dicht. Wer druckt, nimmt statt der Karte die gedruckte Wandplatte.',cam:{az:-20,el:46},f(u,A){const z=5*(1-seg(u,.3,.95));if(u<.3)cut(A,[ring(.05)],u/.3*.86);return{k:hier(kP()),b:move(fertig,tr(...mitte,z+.03))}},chk:[JA('Deine erste Kachel ist fertig.'),['Die Kachel passt nur verdreht darauf','Dann ist das Netz seitenverkehrt gefaltet. Die Linien der Übungsvorlage liegen außen, bei der Vorlage für schönes Papier innen.']]},
 {n:'Weiterlegen',count:8,wort:'Kachel',t:'Leg die erste Kachel hin. Jede weitere ist genau dieselbe, nur gedreht. Der Legeplan zeigt dir, wie herum.',ft:k=>`Kachel ${k+1}: Dreh sie, bis die Spitze sitzt wie im Legeplan, und schieb sie Kante an Kante.`,p:'Bleib beim Legeplan. Frei nach Gefühl gerät man irgendwann in eine Sackgasse.',cam:{az:-12,el:58},f(k,A){const r={};for(let i=0;i<9;i++){const t=i?clamp(k-i+1):1;if(t<=0){r['t'+i]=leg(fertig,i);A.alpha={...(A.alpha||{}),['t'+i]:0};continue}r['t'+i]=leg(fertig,i,7*(1-ease(t)));A.alpha={...(A.alpha||{}),['t'+i]:clamp(t*3)}}return r},chk:[JA('Neun Kacheln sind ein fertiges Bild. Der Plan geht bis 71 weiter.'),['Eine Kachel will nicht passen','Fast immer ist sie falsch gedreht. Es gibt zwölf mögliche Lagen, probier sie der Reihe nach durch.']]},
 {n:'Ins Licht hängen',s:12,t:'Häng die Karten mit ablösbaren Pads an eine Wand, die Licht von der Seite bekommt. Dann schau zu, wie die Schatten wandern.',p:'Am stärksten wirkt ein Fenster oder eine Lampe seitlich daneben, nicht gegenüber.',cam:{az:0,el:72},f(u,A){const a=lerp(200,-20,u)*D;A.glow([1.5+17*Math.cos(a),2+15*Math.sin(a),6.5],.92);A.gk={rest:0};const r={};for(let i=0;i<9;i++)r['t'+i]=leg(fertig,i);return r},chk:[JA('Fertig. Und wenn du magst, geht es mit Kachel zehn weiter.'),['Man sieht kaum Schatten','Das Licht kommt zu gerade von vorn. Stell eine Lampe seitlich an die Wand.']]}]});
const RIN=m.de.findIndex((x,i)=>i>1&&x>0);
const WG=(()=>{const a=pt(flach,0),b=pt(flach,1);return Math.atan2(b[1]-a[1],b[0]-a[0])-Math.atan2(m.U[1][1],m.U[1][0])})();
globalThis.GRAT={m,lage,fertig,RAND,SP,PLAN,UMRISS,karte,kP,leg,gs,ring,mitte,sh};
})();

// Partner „First“: ein gerader Dachfirst, zwei ruhige Flächen. Dach und Wand sind getrennte Teile.
(()=>{
const D=PI/180,{move,rz,tr,chain,ears}=W,{pt,JA,cut,score,RILL,INK}=FW,{RAND,SP,PLAN,UMRISS,karte,kP,leg,gs,ring,mitte,sh,fertig:grat}=GRAT;
const N=[.63268343,.77441054],P0=4.0017415,P1=9.019,HF=2.4,HU=.6,LO=.6;                 // Normale zum First, seine Lage, Höhen, Lasche
const pp=p=>p[0]*N[0]+p[1]*N[1],hoch=p=>{const q=pp(p);return q<=P0?HU+(HF-HU)*q/P0:HF-(HF-HU)*(q-P0)/(P1-P0)};
/* Rand mit den beiden Firstenden als zusätzlichen Ecken */
const R=[],n0=RAND.length;RAND.forEach((a,i)=>{const b=RAND[(i+1)%n0],qa=pp(a)-P0,qb=pp(b)-P0;R.push([...a]);if(qa*qb<-1e-9){const t=qa/(qa-qb);if(t>.02&&t<.98)R.push([lerp(a[0],b[0],t),lerp(a[1],b[1],t)])}});
R.forEach(p=>{if(Math.abs(pp(p)-P0)<.06){const d=P0-pp(p);p.f=1}});
const n=R.length,ix=i=>(i+n)%n,enden=R.map((p,i)=>p.f||Math.abs(pp(p)-P0)<1e-6?i:-1).filter(i=>i>=0);
const Z=R.map(p=>p.f?HF:hoch(p)),len=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
/* Dach: jede Hälfte eben ausgelegt, der First ist die Faltlinie */
const s1=Math.atan((HF-HU)/P0),s2=Math.atan((HF-HU)/(P1-P0)),T0=[N[1],-N[0]];
const loc=p=>[p[0]*T0[0]+p[1]*T0[1],pp(p)-P0];                                        // [längs, quer]
const dach=(()=>{const[a,b]=enden,A=[],B=[];for(let i=a;;i=ix(i+1)){A.push(i);if(i==b)break}for(let i=b;;i=ix(i+1)){B.push(i);if(i==a)break}
  const U=[],F=[],T=[],Q=[A,B].map(L=>{const L0=L.map(i=>loc(R[i])),v=Math.min(...L0.map(q=>q[1]))<-1?-1:1,c=Math.cos(v<0?s1:s2),k=U.length;L0.forEach(q=>{const y=Math.abs(q[1])<.07?0:q[1]/c;U.push([q[0],y]);F.push(v)});ears(U.slice(k)).forEach(t=>T.push(t.map(i=>i+k)));return{k,L,v}});
  const C=[[Q[0].k,Q[0].k+A.length-1,1,1]],out=[...A.slice(0,-1).map((_,j)=>U[Q[0].k+j]),...B.map((_,j)=>U[Q[1].k+j])];return{U,T,C,F,out}})();
function dachP(k,z=0){const o=new Float32Array(3*dach.U.length);dach.U.forEach(([x,y],i)=>{const a=(dach.F[i]<0?s1:s2)*k,q=y*Math.cos(a)+P0,w=-Math.abs(y)*Math.sin(a);o[3*i]=x*T0[0]+q*N[0];o[3*i+1]=x*T0[1]+q*N[1];o[3*i+2]=HF*k+w+z});
  if(k<1){let mn=1e9;for(let i=2;i<o.length;i+=3)mn=Math.min(mn,o[i]);for(let i=2;i<o.length;i+=3)o[i]+=z-mn}return o}
/* Wand: zwei Zickzackstreifen, oben und unten Laschen nach innen */
const inn=.03,Ri=(()=>{const L=R.map((p,i)=>{const a=R[ix(i-1)],b=R[ix(i+1)],e=[p[0]-a[0],p[1]-a[1]],f=[b[0]-p[0],b[1]-p[1]],le=Math.hypot(...e),lf=Math.hypot(...f),m=[-e[1]/le,e[0]/le],k=[-f[1]/lf,f[0]/lf],c=1+m[0]*k[0]+m[1]*k[1];return[p[0]+inn*(m[0]+k[0])/c,p[1]+inn*(m[1]+k[1])/c]});return L})();
const kn=R.map((p,i)=>{const a=R[ix(i-1)],b=R[ix(i+1)],e=[p[0]-a[0],p[1]-a[1]],f=[b[0]-p[0],b[1]-p[1]];return Math.atan2(e[0]*f[1]-e[1]*f[0],e[0]*f[0]+e[1]*f[1])}); // + ist Außenecke
// Trennstellen: an zwei Außenecken, möglichst gleich lange Streifen
const lg=i=>len(Ri[ix(i)],Ri[ix(i+1)]),ganz=R.reduce((s,_,i)=>s+lg(i),0);let best=[9e9];for(let a=0;a<n;a++)for(let b=a+2;b<n;b++){if(kn[a]<.2||kn[b]<.2)continue;let l=0;for(let i=a;i<b;i++)l+=lg(i);const m=Math.max(l,ganz-l)+(R[a].f||R[b].f?1:0);if(m<best[0])best=[m,a,b]}
const teil=(a,b)=>{const K=[];for(let i=a;ix(i)!=ix(b)||i==a;i++)K.push(ix(i));const U=[],T=[],F=[],C=[],out=[],unten=[],oben=[],m=K.length,v=(p,f)=>{U.push(p);F.push(f);return U.length-1};let s=0;
  const la=(i,h)=>{const w=PI-kn[i];return w<PI-.05?h/Math.tan(w/2):w>PI+.05?.05:.02};
  K.forEach((i,k)=>{const j=ix(i+1),l=lg(i),z0=Z[i]-inn,z1=Z[j]-inn;
    const A=v([s,0],['w',k,0,0]),B=v([s+l,0],['w',k,l,0]),Cc=v([s+l,z1],['w',k,l,z1]),Dd=v([s,z0],['w',k,0,z0]);T.push([A,B,Cc],[A,Cc,Dd]);
    const u0=la(i,LO)+.03,u1=la(j,LO)+.03,q=[v([s,0],['u',k,0,0]),v([s+l,0],['u',k,l,0]),v([s+l-u1,-LO],['u',k,l-u1,LO]),v([s+u0,-LO],['u',k,u0,LO])];T.push([q[0],q[2],q[1]],[q[0],q[3],q[2]]);
    const g=Math.atan2(z1-z0,l),L=Math.hypot(l,z1-z0),up=(x,y)=>[s+x*Math.cos(g)-y*Math.sin(g),z0+x*Math.sin(g)+y*Math.cos(g)],o0=la(i,LO)+.12,o1=la(j,LO)+.12,t=[v([s,z0],['o',k,0,0]),v([s+l,z1],['o',k,L,0]),v(up(L-o1,LO),['o',k,L-o1,LO]),v(up(o0,LO),['o',k,o0,LO])];T.push([t[0],t[1],t[2]],[t[0],t[2],t[3]]);
    if(k&&Math.abs(kn[i])>.02)C.push([A,Dd,kn[i]>0?1:-1,k]);C.push([q[0],q[1],1,40+k],[t[0],t[1],1,60+k]);unten.push(U[q[0]],U[q[3]],U[q[2]]);oben.push(U[t[0]],U[t[3]],U[t[2]]);s+=l});
  // Klebelasche am Ende, sie liegt innen hinter dem nächsten Streifen
  const zE=Z[ix(b)]-inn,e=[v([s,.12],['e',m-1,0,.12]),v([s,zE-.12],['e',m-1,0,zE-.12]),v([s+.6,Math.max(.3,zE-.32)],['e',m-1,.6,Math.max(.3,zE-.32)]),v([s+.6,.2],['e',m-1,.6,.2])];T.push([e[0],e[3],e[2]],[e[0],e[2],e[1]]);C.push([e[0],e[1],1,m]);
  out.push(...unten,[s,0],U[e[0]],U[e[3]],U[e[2]],U[e[1]],[s,zE],...oben.slice().reverse(),[0,0]);
  return{U,T:T,C,F,K,m,l:s,out,a:ix(a),b:ix(b)}};
const wA=teil(best[1],best[2]),wB=teil(best[2],best[1]+n);
// k(i): Anteil der Ecke i, q: untere, o: obere Laschen, exakte Kette; bei k=1 steht der Streifen genau am Rand
function wandP(w,k,q=0,o=0,steh=1){const c0=[],d=[];let p=[0,0],a=0;for(let i=0;i<w.m;i++){if(i)a+=kn[w.K[i]]*k(i);d.push(a);c0.push(p);const l=lg(w.K[i]);p=[p[0]+l*Math.cos(a),p[1]+l*Math.sin(a)]}
  const A=Ri[w.a],B=Ri[w.b],w1=Math.atan2(B[1]-A[1],B[0]-A[0]),w0=Math.atan2(p[1],p[0]),g=w1-w0,cg=Math.cos(g),sg=Math.sin(g),mx=(A[0]+B[0])/2,my=(A[1]+B[1])/2,P=new Float32Array(3*w.U.length);let mn=1e9;
  w.F.forEach(([f,i,x,y],v)=>{const t=[Math.cos(d[i]),Math.sin(d[i]),0],inn2=[-t[1],t[0],0],b=[...c0[i],0];let r;
    const an=(o3,u,h)=>o3.map((z,j)=>z+t[j]*u*1+h[j]);
    if(f=='w')r=an(b,x,[0,0,y]);else if(f=='u'){const e=q*PI/2;r=an(b,x,[inn2[0]*y*Math.sin(e),inn2[1]*y*Math.sin(e),-y*Math.cos(e)])}
    else if(f=='e'){const e=kn[w.b]*k(w.m);const l=lg(w.K[i]),tt=[Math.cos(d[i]+e),Math.sin(d[i]+e)];r=[b[0]+t[0]*l+tt[0]*x+inn2[0]*.02,b[1]+t[1]*l+tt[1]*x+inn2[1]*.02,y]}
    else{const z0=Z[w.K[i]]-inn,z1=Z[ix(w.K[i]+1)]-inn,l=lg(w.K[i]),L=Math.hypot(l,z1-z0),e=[t[0]*l/L,t[1]*l/L,(z1-z0)/L],up=[-t[0]*(z1-z0)/L,-t[1]*(z1-z0)/L,l/L],ziel=ZO[w.K[i]]*o;const h=up.map((z,j)=>z*Math.cos(ziel)+inn2[j]*Math.sin(ziel));r=[0,1,2].map(j=>b[j]+(j==2?z0:0)+e[j]*x+h[j]*y)}
    const X=(r[0]-p[0]/2),Y=(r[1]-p[1]/2);P[3*v]=mx+X*cg-Y*sg;P[3*v+1]=my+X*sg+Y*cg;P[3*v+2]=r[2];mn=Math.min(mn,r[2])});
  if(steh<1){for(let i=0;i<P.length;i+=3){}}
  for(let i=2;i<P.length;i+=3)P[i]-=mn;return P}
// Winkel der oberen Laschen: sie liegen am Ende genau unter dem Dach
const ZO=R.map((a,i)=>{const b=R[ix(i+1)],l=len(a,b),t=[(b[0]-a[0])/l,(b[1]-a[1])/l],inn2=[-t[1],t[0]],m=[(a[0]+b[0])/2,(a[1]+b[1])/2],sl=pp(m)<P0?[N[0]*(HF-HU)/P0,N[1]*(HF-HU)/P0]:[-N[0]*(HF-HU)/(P1-P0),-N[1]*(HF-HU)/(P1-P0)],q=sl[0]*t[0]+sl[1]*t[1],L=Math.hypot(1,q),e=[t[0]/L,t[1]/L,q/L],up=[-t[0]*q/L,-t[1]*q/L,1/L],nn=[-sl[0],-sl[1],1],na=up[0]*nn[0]+up[1]*nn[1]+up[2]*nn[2],nb=inn2[0]*nn[0]+inn2[1]*nn[1];return Math.atan2(na,-nb)});
const eins=()=>1,hier=P=>move(P,tr(...mitte,0)),wfa=wandP(wA,eins,1,1),wfb=wandP(wB,eins,1,1),df=dachP(1);
const liegen=(w,x,y)=>{const o=new Float32Array(3*w.U.length);w.U.forEach((p,i)=>{o[3*i]=p[0]+x-w.l/2;o[3*i+1]=p[1]+y;o[3*i+2]=0});return o};
const dU=dach.U,dx=(Math.min(...dU.map(p=>p[0]))+Math.max(...dU.map(p=>p[0])))/2,dy=Math.min(...dU.map(p=>p[1]));
const dflach=(x,y)=>{const o=new Float32Array(3*dU.length);dU.forEach((p,i)=>{o[3*i]=p[0]-dx+x;o[3*i+1]=p[1]-dy+y;o[3*i+2]=0});return o};
// ein fertiger First als ein Teil, für das Legen
const stein={U:[...dach.U,...wA.U,...wB.U],T:[...dach.T,...wA.T.map(t=>t.map(i=>i+dU.length)),...wB.T.map(t=>t.map(i=>i+dU.length+wA.U.length))],C:[]},sf=new Float32Array([...df,...wfa,...wfb]);
const PAAR=new Set([2,6,7,8,10,18,22,34,35,36,37,38,42,46,52,53]);
const F1=['#ead6b3','#d6bf98'],FX=['#d9bf96','#c4a87c'],GX=['#ddd2c1','#cbbda8'],parts={d:dach,a:wA,b:wB,k:karte},farben={d:F1,a:F1,b:F1,k:['#e7dccb','#d9ccb8']};
for(let i=0;i<9;i++){const p=PAAR.has(i+1);parts['t'+i]=p?stein:{...GRAT.m,C:[]};farben['t'+i]=p?FX:GX}
const duo=(i,z=0)=>leg(PAAR.has(i+1)?sf:grat,i,z);
const alle=(A,z)=>{const y0=6.2;return{d:dflach(0,-5.2),a:liegen(wA,0,5.6),b:liegen(wB,0,9.8)}};
OBJ.push({id:'first',name:'Unwiederholt: First',bg:'#c9a48f',teil:'1 Dachfalz, 2 Wandstreifen',farben,goal:'Der Partner zu Grat. Wo Grat funkelt, bleibt First ruhig: ein gerader Dachfirst und zwei große Flächen. Erst nebeneinander kommen beide richtig zur Geltung.',
 mat:['1 Blatt A4 je Kachel, 160 bis 200 g, matt, gern einen Ton wärmer als Grat','Karton für die Bodenkarten','Lineal, leerer Kugelschreiber, Bastelkleber','Für das erste Bild: fünf Grat und vier First'],parts,
 vorlage:()=>{const it=[],set=(m,x,y)=>{it.push({k:'cut',p:sh(m.out,x,y)},...m.C.map(([a,b,s])=>({k:s>0?'berg':'tal',p:sh([m.U[a],m.U[b]],x,y)})))};
  const bx=m=>[0,1].map(k=>[Math.min(...m.out.map(p=>p[k])),Math.max(...m.out.map(p=>p[k]))]);let y=1.9;[wB,wA].forEach(m=>{const b=bx(m);set(m,10.5-(b[0][0]+b[0][1])/2,y-b[1][0]);y+=b[1][1]-b[1][0]+.7});const b=bx({out:[...dach.out]});it.push({k:'cut',p:sh([...dach.out,dach.out[0]],10.5-(b[0][0]+b[0][1])/2,y+.4-b[1][0])},...dach.C.map(([p,q])=>({k:'berg',p:sh([dU[p],dU[q]],10.5-(b[0][0]+b[0][1])/2,y+.4-b[1][0])})));
  const kart=[];[1.9,10.6,19.3].forEach(y0=>{const x1=(21-11.83)/2+2.165,y1=y0+2.165;kart.push({k:'cut',p:sh(karte.out,x1,y1)},{k:'hilf',p:sh([...RAND,RAND[0]],x1,y1)},{k:'hilf',p:sh([R[enden[0]],R[enden[1]]],x1,y1)},{k:'text',x:x1+2.6,y:y1+3.6,s:'First',g:7})});
  const q=.25,plan=[],al=PLAN.flatMap((_,i)=>UMRISS.map(p=>gs(i,p))),bb=[0,1].map(k=>[Math.min(...al.map(p=>p[k])),Math.max(...al.map(p=>p[k]))]),ox=10.5-(bb[0][0]+bb[0][1])/2*q,oy=14.2-(bb[1][0]+bb[1][1])/2*q,z=p=>[p[0]*q+ox,p[1]*q+oy];
  for(let i=70;i>=0;i--){const f=PAAR.has(i+1);plan.push({k:i<9?'cut':'hilf',p:karte.out.map(p=>z(gs(i,p)))});if(f)plan.push({k:'berg',p:[R[enden[0]],R[enden[1]]].map(p=>z(gs(i,p)))});else plan.push({k:'punkt',p:[z(gs(i,SP))]});const c=z(gs(i,f?[2.2,1.9]:[3.6,2.6]));plan.push({k:'text',x:c[0]-.09*String(i+1).length,y:c[1]-.1,s:String(i+1),g:7,b:i<9})}
  plan.push({k:'text',x:1,y:28.6,s:'Legeplan für das Duo: 55 Grat, 16 First, Maßstab 1 : 4',g:11,b:1},{k:'text',x:1,y:28.05,s:'Rote Linie: hier liegt First, die Linie zeigt seinen Dachfirst. Kreis: hier liegt Grat, der Kreis zeigt seine Spitze.',g:8.5},{k:'text',x:1,y:27.6,s:'Fett umrandet: die ersten neun, fünf Grat und vier First.',g:8.5});
  return[{t:'Unwiederholt, First: eine Kachel',land:0,items:it},{t:'Unwiederholt: Bodenkarten für First',land:0,items:kart,fest:1},{t:'Unwiederholt: Legeplan für das Duo',land:0,items:plan,fest:1}]},
 steps:[
 {n:'Ausschneiden',s:10,t:'Schneide das Dach und die beiden Wandstreifen aus. Zwischen den kleinen Laschen schneidest du spitze Kerben heraus.',p:'Das Dach ist groß und einfach. Sorgfalt brauchen nur die Streifen.',cam:{az:-4,el:64},f(u,A){const r=alle();cut(A,[[...dach.out,dach.out[0]].map(p=>[p[0]-dx,p[1]-dy-5.2,.06]),...[[wA,5.6],[wB,9.8]].map(([w,y])=>w.out.map(p=>[p[0]-w.l/2,p[1]+y,.06]))],u);return r},chk:[JA(),['Eine Lasche ist abgeschnitten','Nicht schlimm, solange es nicht mehrere nebeneinander sind. Die anderen halten.']]},
 {n:'Rillen',s:11,t:RILL,p:'Auf dem Dach ist es nur eine einzige Linie.',cam:{az:-8,el:58},f(u,A){const r=alle(),t=u*3,k=Math.min(2,Math.floor(t)),K=['d','a','b'][k],M=[dach,wA,wB][k];score(A,M,r[K],Math.min(1,t-k),K);const h=A.hi;A.hi=(p,g)=>['d','a','b'].indexOf(p)<k?.13:h(p,g);return r},chk:[JA()]},
 {n:'Der First',s:5,t:'Knick das Dach an der langen Linie zu einem flachen Giebel. Die Kante zeigt zu dir.',p:'Kräftig falzen und dann wieder weit öffnen. Das Dach ist flacher, als man denkt.',cam:{az:-30,el:30},f(u,A){const k=1.9*seg(u,.05,.5)-.9*seg(u,.6,.95),P=hier(dachP(k));A.hi=()=>.1;if(u<1){const[a,b]=[0,dach.C[0][1]].map(i=>pt(P,i)),t=.25+.5*seg(u,.1,.9),e=a.map((x,i)=>lerp(x,b[i],t));A.finger(0,[e[0],e[1],e[2]+.2],[0,-.3,.95])}return{d:P}},chk:[JA(),['Der First läuft schief','Falte an der gerillten Linie, nicht Kante auf Kante. Die beiden Hälften sind verschieden groß.']]},
 {n:'Wand im Zickzack',count:wA.m-1,wort:'Ecke',t:'Nimm den ersten Streifen. Knick ihn an jeder senkrechten Linie, so entsteht der Umriss der Kachel.',ft:k=>kn[wA.K[k]]>0?'Rote Linie: Die Kante zeigt nach außen, zu dir.':'Blaue Linie: Die Kante zeigt nach innen, von dir weg.',p:'Der zweite Streifen geht genauso.',cam:{az:-24,el:40},f(k,A){const c=Math.ceil(k-1e-4),P=hier(wandP(wA,i=>i>=wA.m?0:i<=k?1:ease(k-i+1)));A.hi=(p,g)=>g==c&&c>0&&k<wA.m-1?.15:.045;return{a:P}},chk:[JA('Halte den Streifen über die Bodenkarte. Er sollte der gepunkteten Linie folgen.'),['Der Streifen läuft davon','Eine Ecke ist in die falsche Richtung geknickt. Vergleich die Farben der Reihe nach.']]},
 {n:'Laschen umlegen',s:7,t:'Knick bei beiden Streifen alle Laschen oben und unten nach innen.',p:'Die oberen Laschen tragen später das Dach.',cam:{az:-24,el:36},f(u,A){const q=seg(u,.05,.5),o=seg(u,.5,.95),g=1.6;A.hi=(p,c)=>c>=40?.08:.035;return{a:move(wandP(wA,i=>i>=wA.m?.6:1,q,o),tr(mitte[0]-g*GA[0],mitte[1]-g*GA[1],0)),b:move(wandP(wB,i=>i>=wB.m?.6:1,q,o),tr(mitte[0]+g*GA[0],mitte[1]+g*GA[1],0))}},chk:[JA()]},
 {n:'Auf die Bodenkarte',s:9,t:'Kleb die beiden Streifen aneinander und den Rahmen auf die gepunktete Linie der Bodenkarte.',p:'Zuerst eine lange Seite ankleben, dann der Linie Ecke für Ecke folgen. Wer druckt, nimmt die gedruckte Wandplatte.',cam:{az:-24,el:42},f(u,A){const g=1.6*(1-seg(u,.05,.45)),z=4*(1-seg(u,.5,.95));A.hi=()=>.03;if(u<.3)cut(A,[ring(.05)],u/.3*.86);return{k:hier(kP()),a:move(wfa,tr(mitte[0]-g*GA[0],mitte[1]-g*GA[1],z+.03)),b:move(wfb,tr(mitte[0]+g*GA[0],mitte[1]+g*GA[1],z+.03))}},chk:[JA(),['Der Rahmen schließt sich nicht','Meist ist eine Ecke zu weich geknickt. Zieh sie auf der Karte an die Linie und halte sie kurz fest.']]},
 {n:'Dach aufsetzen',s:7,t:'Streich Kleber auf die oberen Laschen und leg das Dach auf. Der First liegt über den beiden höchsten Stellen der Wand.',p:'Erst nur am First andrücken, dann beide Flächen nach außen glatt streichen.',cam:{az:-26,el:34},f(u,A){const z=5*(1-seg(u,.05,.8));A.hi=()=>.03;return{k:hier(kP()),a:move(wfa,tr(...mitte,.03)),b:move(wfb,tr(...mitte,.03)),d:move(df,tr(...mitte,z+.05))}},chk:[JA('Dein erster First ist fertig.'),['Das Dach passt nicht auf den Rahmen','Dreh es einmal um 180 Grad. Die größere Fläche gehört auf die Seite mit der langen flachen Wand.'],['Die Fläche beult sich','Der Kleber war zu nass. Leg ein Buch auf und lass alles in Ruhe trocknen.']]},
 {n:'Im Duo legen',count:8,wort:'Kachel',t:'Jetzt kommen beide zusammen. Beginne mit einem Grat und leg nach dem Legeplan weiter.',ft:k=>`Kachel ${k+1} ist ein ${PAAR.has(k+1)?'First. Seine Kante folgt der roten Linie im Plan':'Grat. Seine Spitze sitzt auf dem Kreis im Plan'}.`,p:'Fünf Grat und vier First ergeben das erste Bild. Später werden die First seltener und wirken wie ruhige Inseln.',cam:{az:-12,el:58},f(k,A){const r={};for(let i=0;i<9;i++){const t=i?clamp(k-i+1):1;r['t'+i]=duo(i,t<=0?0:7*(1-ease(t)));A.alpha={...(A.alpha||{}),['t'+i]:clamp(t*3)}}return r},chk:[JA('Der Plan geht bis 71 weiter: 55 Grat und 16 First.'),['Es sieht unruhig aus','Zwei Töne derselben Farbfamilie wirken am ruhigsten, zum Beispiel Cremeweiß und Sand.']]},
 {n:'Ins Licht hängen',s:12,t:'Häng das Duo an eine Wand mit Licht von der Seite. Die Grate glitzern, die Flächen kippen langsam von hell nach dunkel.',cam:{az:0,el:72},f(u,A){const a=lerp(200,-20,u)*D;A.glow([1.5+17*Math.cos(a),2+15*Math.sin(a),6.5],.92);A.gk={rest:0};const r={};for(let i=0;i<9;i++)r['t'+i]=duo(i);return r},chk:[JA('Fertig. Mit jeder weiteren Kachel wächst das Bild.')]}]});
const GA=(()=>{const c=w=>w.K.reduce((s,i)=>[s[0]+R[i][0]/w.m,s[1]+R[i][1]/w.m],[0,0]),a=c(wA),b=c(wB),d=[b[0]-a[0],b[1]-a[1]],l=Math.hypot(...d);return d.map(x=>x/l)})();
globalThis.FIRST={dach,wA,wB,dachP,wandP,wfa,wfb,df,R,Ri,Z,enden,kn,PAAR,stein,sf,duo};
})();
