{
const $=i=>document.getElementById(i),still=matchMedia('(prefers-reduced-motion:reduce)').matches,V=(x,y,z)=>new THREE.Vector3(x,y,z),D=PI/180;
let done={};try{done=JSON.parse(localStorage.getItem('faltwerkstatt')||'{}')}catch(e){}
const save=()=>{try{localStorage.setItem('faltwerkstatt',JSON.stringify(done))}catch(e){}};
/* ---------- Galerie ---------- */
const LV=[['Zum Weiterbauen','Ein Wandrelief, das mit jeder Kachel wächst. Grat und First gehören zusammen.','grat first'],['Codes fürs Zuhause','Schön anzusehen und nützlich. Jedes Stück trägt deinen eigenen QR-Code.','codebluete codeaufbruch codestadt codestrudel codewoge codebasalt'],['Erstes Erfolgserlebnis','Kleine Ungenauigkeiten sieht man am Ende nicht.','palmblatt tropfen schwarm ballons stern mantas ginkgo falter'],['Ruhige Hände','Runden, kleben und geschwungen falten.','federn magnolie duenen seerose dahlie sukkulenten regatta tannen'],['Licht und Tiefe','Schneiden, schichten und zum Leuchten bringen.','kokon winterdorf canyon nebelwald'],['Architektur aus einem Blatt','Schneiden, falten, aufklappen. Ganz ohne Kleber.','lamellen arkaden rundbau kathedrale'],['Kunststücke','Viele Falten arbeiten zusammen.','qualle drehlicht sattel faltmeer plissee']];
function gal(){$('gal').innerHTML=LV.map(([a,b,l])=>`<div class="lv"><h2>${a}</h2><span>${b}</span></div><div class="st" style="--n:${({5:5,6:3,7:5})[l.split(' ').length]||4}">${l.split(' ').map(i=>OBJ.find(o=>o.id==i)).map(o=>`<button data-o="${o.id}"><div class="im"><img src="${o.id}.jpg" alt="" loading="lazy"></div><b>${o.name}</b><span>${o.teil}</span>${done[o.id]=='x'?'<i>Geschafft</i>':done[o.id]>0?`<i>Schritt ${done[o.id]}</i>`:''}</button>`).join('')}</div>`).join('')}
/* ---------- Bühne ---------- */
const view=$('view');let R=null;try{R=new THREE.WebGLRenderer({antialias:true})}catch(e){}
const S=new THREE.Scene(),C=new THREE.PerspectiveCamera(26,1,1,600);C.up.set(0,0,1);
const sun=new THREE.DirectionalLight('#fff',2.2),hemi=new THREE.HemisphereLight('#fff','#fff',1.45);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.06;sun.shadow.radius=4;const fil=new THREE.DirectionalLight('#fff',.75);fil.position.set(8,-30,12);S.add(sun,sun.target,hemi,fil);
const floor=new THREE.Mesh(new THREE.PlaneGeometry(900,900),new THREE.ShadowMaterial({opacity:.22}));floor.receiveShadow=true;floor.position.z=-.08;S.add(floor);
const lamp=new THREE.PointLight('#ffb45e',0,60,1.2);S.add(lamp);
if(R){R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;view.prepend(R.domElement)}
const RED=new THREE.Color('#d42c17'),BLU=new THREE.Color('#1c49c9'),box=new THREE.BoxGeometry(1,1,1),M4=new THREE.Matrix4(),QQ=new THREE.Quaternion(),EX=V(1,0,0),EY=V(0,1,0),EZ=V(0,0,1);
const seg3=(im,i,a,b,h)=>{const A=V(...a),B=V(...b),d=B.clone().sub(A),l=d.length()||1e-6;QQ.setFromUnitVectors(EX,d.multiplyScalar(1/l));M4.compose(A.add(B).multiplyScalar(.5),QQ,V(l+h*.3,h,h));im.setMatrixAt(i,M4)};
function sheet(m,fb=['#fffdf8','#fbe3d6']){const n=3*m.T.length,g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(3*n),3));g.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(3*n),3));
  const mt=(c,s)=>new THREE.MeshStandardMaterial({color:c,side:s,roughness:.92,transparent:true,shadowSide:THREE.DoubleSide}),G=new THREE.Group(),a=new THREE.Mesh(g,mt(fb[0],THREE.FrontSide)),b=new THREE.Mesh(g,mt(fb[1],THREE.BackSide));a.castShadow=true;a.receiveShadow=b.receiveShadow=true;
  const gl=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:'#ff9a3c',transparent:true,opacity:0,side:2,blending:THREE.AdditiveBlending,depthWrite:false}));
  const ln=new THREE.InstancedMesh(box,new THREE.MeshBasicMaterial({transparent:true}),Math.max(1,m.C.length));[a,b,gl,ln].forEach(o=>{o.frustumCulled=false;G.add(o)});S.add(G);
  return{G,set(P,w,mono,al,glow){const p=g.attributes.position.array,q=g.attributes.normal.array;m.T.forEach((t,i)=>{const[a,b,c]=t.map(v=>3*v),u=[P[b]-P[a],P[b+1]-P[a+1],P[b+2]-P[a+2]],v=[P[c]-P[a],P[c+1]-P[a+1],P[c+2]-P[a+2]];let x=u[1]*v[2]-u[2]*v[1],y=u[2]*v[0]-u[0]*v[2],z=u[0]*v[1]-u[1]*v[0];const l=Math.hypot(x,y,z)||1;[a,b,c].forEach((s,j)=>{const o=9*i+3*j;p[o]=P[s];p[o+1]=P[s+1];p[o+2]=P[s+2];q[o]=x/l;q[o+1]=y/l;q[o+2]=z/l})});
      g.attributes.position.needsUpdate=g.attributes.normal.needsUpdate=true;
      m.C.forEach((c,i)=>{const s=3*c[0],e=3*c[1];seg3(ln,i,[P[s],P[s+1],P[s+2]],[P[e],P[e+1],P[e+2]],w(c[3]));ln.setColorAt(i,(mono&&c[4]?c[4]:c[2])>0?RED:BLU)});ln.visible=m.C.length>0;ln.instanceMatrix.needsUpdate=true;if(ln.instanceColor)ln.instanceColor.needsUpdate=true;
      a.material.opacity=b.material.opacity=ln.material.opacity=al;a.castShadow=al>.5;gl.visible=glow>0;gl.material.opacity=.42*glow},free(){S.remove(G);g.dispose();ln.dispose();[a,b,gl,ln].forEach(o=>o.material.dispose())}}}
/* Werkzeug */
const teal=new THREE.MeshStandardMaterial({color:'#2f7f86',roughness:.6}),ink=new THREE.MeshStandardMaterial({color:'#2b1418',roughness:.6}),steel=new THREE.MeshStandardMaterial({color:'#c9d0d4',roughness:.3,metalness:.4}),arM=new THREE.MeshBasicMaterial({color:'#2b1418'});
const mk=(...ms)=>{const g=new THREE.Group();g.add(...ms);g.visible=false;S.add(g);ms.forEach(m=>m.castShadow=true);return g},cap=(r,l)=>new THREE.Mesh(new THREE.CapsuleGeometry(r,l,8,20),teal);
const F=Array.from({length:6},()=>{const c=cap(.6,3.2);c.rotation.x=PI/2;c.position.z=2.2;return mk(c)}),AR=Array.from({length:6},()=>{const s=new THREE.Mesh(new THREE.CylinderGeometry(.16,.16,1.5,16),arM),h=new THREE.Mesh(new THREE.ConeGeometry(.5,.95,24),arM);s.position.y=-1.2;return mk(s,h)});
const H=(()=>{const p=new THREE.Mesh(new THREE.SphereGeometry(1,32,20),teal);p.scale.set(2.1,2.3,.6);const o=[p];[[-1.45,3.3,.16,2.2],[-.5,3.9,.05,2.8],[.48,3.7,-.05,2.6],[1.38,3,-.17,1.9]].forEach(([x,y,r,l])=>{const f=cap(.46,l);f.position.set(x,y-.4,0);f.rotation.z=r;o.push(f)});const t=cap(.5,1.9);t.position.set(2.5,.5,0);t.rotation.z=-.85;const w=cap(1.35,3);w.scale.z=.55;w.position.y=-3.2;o.push(t,w);return mk(...o)})();
const tool=(tip,hd)=>{const a=new THREE.Mesh(new THREE.ConeGeometry(.26,1.5,4),tip),b=new THREE.Mesh(new THREE.CylinderGeometry(.34,.34,5.5,18),hd);a.rotation.x=-PI/2;a.position.z=.75;b.rotation.x=PI/2;b.position.z=4.2;const g=mk(a,b);g.rotation.set(-.45,.5,0);return g},BL=tool(steel,ink),PE=tool(steel,teal);
const RO=Array.from({length:14},()=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(1,1,1,20),new THREE.MeshStandardMaterial({roughness:.7}));m.castShadow=true;m.visible=false;S.add(m);return m});
const plane=(c,w)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshStandardMaterial({color:c,transparent:true,roughness:.95}));m.receiveShadow=true;m.visible=false;m.position.z=w;S.add(m);return m},SH=plane('#efe4da',-.05),CA=plane('#fff',-.02);
const DI=new THREE.Mesh(new THREE.CylinderGeometry(1,1,.06,48),new THREE.MeshStandardMaterial({color:'#fffdf8'}));DI.rotation.x=PI/2;DI.castShadow=true;S.add(DI);
const NL=4000,LN=new THREE.InstancedMesh(box,new THREE.MeshBasicMaterial(),NL);LN.frustumCulled=false;S.add(LN);let nl=0,nr=0,na=0;const col=new THREE.Color();
const A={finger(i,p,d){const f=F[i];f.visible=true;f.position.set(...p);f.quaternion.setFromUnitVectors(EZ,V(...d).normalize())},arrow(p,d){const a=AR[na++];if(!a)return;a.visible=true;a.position.set(...p);a.quaternion.setFromUnitVectors(EY,V(...d).normalize())},
  blade(p){BL.visible=true;BL.position.set(...p)},pen(p){PE.visible=true;PE.position.set(...p)},hand(p){H.visible=true;H.position.set(...p)},
  line(L,c,w){col.set(c);for(let i=1;i<L.length&&nl<NL;i++){seg3(LN,nl,L[i-1],L[i],w);LN.setColorAt(nl++,col)}},
  rod(a,b,r,c){const m=RO[nr++];if(!m)return;const p=V(...a),q=V(...b),d=q.clone().sub(p),l=d.length();m.visible=true;m.material.color.set(c);m.position.copy(p.add(q).multiplyScalar(.5));m.quaternion.setFromUnitVectors(EY,d.normalize());m.scale.set(r,l,r)},
  sheet(w,h,o,x,y){SH.visible=o>.01;SH.scale.set(w,h,1);SH.position.set(x,y,-.05);SH.material.opacity=o},card(w,h,c){CA.visible=true;CA.scale.set(w,h,1);CA.material.color.set(c)},disc(r,z,on){DI.visible=on;DI.scale.set(r,1,r);DI.position.z=z},glow(p,k){lamp.position.set(...p);lamp.intensity=40*k;A.g=k}};
/* ---------- Zustand ---------- */
const st={o:null,s:0,u:0,k:0,to:0,play:false,bad:null,az:0,el:0,zoom:1,auto:false};let dirty=true,sh={},fit=null,from=null,bl=1;
const step=()=>st.o&&st.s?st.o.steps[st.s-1]:null;
function clear(){[...F,...AR,...RO,H,BL,PE,SH,CA,DI].forEach(x=>x.visible=false);nl=nr=na=0;A.hi=null;A.alpha=null;A.g=0;A.gk=null;lamp.intensity=0}
function frame(u){clear();const s=step(),bad=st.bad&&st.bad.f;return s.f(u,A,bad||undefined)}
// Bildausschnitt: alle Lagen des Schritts passen hinein
function fitting(){const s=step(),N=s.count||1,az=s.cam.az*D,el=s.cam.el*D,ax=[Math.cos(az),Math.sin(az),0],up=[-Math.sin(az)*Math.sin(el),Math.cos(az)*Math.sin(el),Math.cos(el)],bb=[9e9,-9e9,9e9,-9e9],c=[9e9,-9e9,9e9,-9e9,9e9,-9e9];
  [0,.25,.5,.75,1].forEach(q=>{const r=frame(q*N);for(const k in r)for(let i=0;i<r[k].length;i+=3){const p=[r[k][i],r[k][i+1],r[k][i+2]];for(let j=0;j<3;j++){c[2*j]=Math.min(c[2*j],p[j]);c[2*j+1]=Math.max(c[2*j+1],p[j])}const x=p[0]*ax[0]+p[1]*ax[1],y=p[0]*up[0]+p[1]*up[1]+p[2]*up[2];bb[0]=Math.min(bb[0],x);bb[1]=Math.max(bb[1],x);bb[2]=Math.min(bb[2],y);bb[3]=Math.max(bb[3],y)}});
  const cx=(bb[0]+bb[1])/2,cy=(bb[2]+bb[3])/2;return{az:s.cam.az,el:s.cam.el,t:[ax[0]*cx+up[0]*cy,ax[1]*cx+up[1]*cy,up[2]*cy],w:(bb[1]-bb[0])/2+2.2,h:(bb[3]-bb[2])/2+2.4}}
function render(){
  if(!st.o)return;if(!st.s){return}
  const s=step(),r=frame(s.count?st.k:st.u),o=st.o;for(const k in sh){sh[k].G.visible=!!r[k];if(r[k])sh[k].set(r[k],c=>A.hi?A.hi(k,c):.06,s.mono,A.alpha&&A.alpha[k]!=null?A.alpha[k]:1,(A.g||0)*(A.gk?A.gk[k]??A.gk.rest:1))}
  LN.count=nl;LN.visible=nl>0;LN.instanceMatrix.needsUpdate=true;if(LN.instanceColor)LN.instanceColor.needsUpdate=true;
  const g=A.g||0;$('key').style.color=$('rs').style.color=g>.5?'#fff':'';const bg=new THREE.Color(o.bg).multiplyScalar(lerp(1,.12,g));S.background=bg;hemi.intensity=lerp(1.45,.3,g);sun.intensity=lerp(1.9,.25,g);fil.intensity=.75*(1-.9*g);floor.material.opacity=lerp(.22,.1,g);
  const e=ease(bl),a=from||fit,m=(k)=>lerp(a[k],fit[k],e),t=[0,1,2].map(i=>lerp(a.t[i],fit.t[i],e)),Wd=view.clientWidth,Hd=view.clientHeight,az=(m('az')+st.az)*D,el=clamp(m('el')+st.el,-8,89)*D,tf=Math.tan(13*D),as=Wd/Hd,d=Math.max(m('h')/tf,m('w')/tf/as)*1.12*st.zoom;
  C.aspect=as;C.position.set(t[0]+Math.sin(az)*Math.cos(el)*d,t[1]-Math.cos(az)*Math.cos(el)*d,t[2]+Math.sin(el)*d);C.lookAt(...t);C.near=d*.15;C.far=d*4+100;C.updateProjectionMatrix();
  const q=Math.max(m('w'),m('h'))+4;sun.target.position.set(...t);sun.position.set(t[0]-17,t[1]-9,t[2]+32);const c=sun.shadow.camera;if(c.right!=q){c.left=c.bottom=-q;c.right=c.top=q;c.near=2;c.far=90;c.updateProjectionMatrix()}
  floor.visible=!(s.frei||o.id=='qualle'&&st.s>6);if(R)R.render(S,C)}
function ui(){
  const o=st.o;$('home').hidden=!!o;$('work').hidden=!o;if(!o){gal();document.title='Faltwerkstatt';return}
  const s=step(),N=o.steps.length;$('work').style.setProperty('--bg',o.bg);
  $('pic').hidden=!!s;if(!s){$('pic').src=o.id+'.jpg';$('pic').alt=o.name}$('key').hidden=$('rs').hidden=!s;if(R)R.domElement.style.display=s?'':'none';
  $('dots').innerHTML=[{n:'Ziel'},...o.steps].map((x,i)=>`<button id="d${i}" data-s="${i}" aria-label="${i?'Schritt '+i+': ':''}${x.n}" ${i==st.s?'aria-current="step"':''} class="${i<st.s?'on':i==st.s?'now':''}"><i></i></button>`).join('');
  $('nr').textContent=s?`Schritt ${st.s} von ${N}`:o.teil;$('ti').textContent=s?s.n:o.name;
  $('goal').style.display=s?'none':'grid';$('qrf').hidden=!o.qr;if(o.qr&&!s)qrUi();$('ctl').style.display=s?'grid':'none';$('chk').hidden=!s;$('mat').hidden=!!s;
  if(!s){$('tx').textContent=o.goal;$('tip').textContent='';$('mat').innerHTML=o.mat.map(x=>`<li>${x}</li>`).join('');return}
  const k=Math.min(s.count||0,st.to),fin=s.count?st.to>=s.count:st.u>=1;
  $('tx').textContent=s.count&&k?(fin&&st.k>=k?'Halt. Vergleiche in Ruhe, bevor es weitergeht.':s.ft(k)):s.t;$('tip').textContent=s.p||'';if(s.count&&k)$('nr').textContent+=`, ${k} von ${s.count}`;
  $('scr').style.display=s.count?'none':'';$('scr').value=st.u*1000;$('alt').style.display=s.count?'':'none';$('alt').disabled=fin;
  $('main').textContent=st.bad&&st.bad.f?'Zurück zum richtigen Bild':s.count?(fin?'Von vorn':(k?'Nächste ':'Erste ')+(s.wort||'Falte')):st.play?'Anhalten':fin?'Noch einmal zeigen':st.u>0?'Weiter':'Zeig mir den Griff';
  $('next').textContent=st.s==N?'Geschafft':'Weiter';$('cb').innerHTML=s.chk.map((c,i)=>`<button id="c${i}" data-c="${i}" aria-pressed="${st.bad&&st.bad.i==i}">${c[0]}</button>`).join('');
  $('hilfe').hidden=!st.bad;$('hilfe').textContent=st.bad?s.chk[st.bad.i][1]:'';dirty=true}
function go(n,u){const o=st.o;from=st.s&&n&&fit?fit:null;st.s=clamp(n,0,o.steps.length);st.u=u||0;st.k=st.to=0;st.bad=null;st.auto=false;st.az=st.el=0;st.zoom=1;st.play=false;
  if(st.s){fit=fitting();bl=from&&!still?0:1;if(!from)from=fit;st.play=!still&&!step().count;if(still&&!step().count)st.u=1;if(done[o.id]!='x'){done[o.id]=st.s;save()}}ui();size();$('pan').scrollTop=0}
function open(id){const o=OBJ.find(x=>x.id==id);for(const k in sh)sh[k].free();sh={};fit=from=null;st.o=o||null;if(o){if(o.neu){try{o.neu()}catch(e){QRC.s.txt='Hallo';QRC.s.k='text';o.neu()}}for(const k in o.parts)sh[k]=sheet(o.parts[k],o.farben&&o.farben[k]);go(0)}else ui();scrollTo(0,0)}
const nav=id=>{if(location.hash.slice(1)!=id){try{history.pushState(null,'',id?'#'+id:location.pathname+location.search)}catch(e){location.hash=id}}open(id)};
$('gal').onclick=e=>{const b=e.target.closest('button');if(b)nav(b.dataset.o)};$('back').onclick=()=>nav('');
$('los').onclick=()=>{const d=done[st.o.id];go(1)};$('prev').onclick=()=>go(st.s-1);$('next').onclick=()=>{if(st.s==st.o.steps.length){done[st.o.id]='x';save();nav('')}else go(st.s+1)};
$('dots').onclick=e=>{const b=e.target.closest('button');if(b)go(+b.dataset.s)};
$('main').onclick=()=>{const s=step();if(st.bad&&st.bad.f){st.bad=null}else{st.bad=null;if(s.count){if(st.to>=s.count){st.k=st.to=0}else{st.k=st.to;st.to++;if(still)st.k=st.to}st.auto=false}else if(still)st.u=st.u>=1?.34:Math.min(1,st.u+.33);else if(st.u>=1){st.u=0;st.play=true}else st.play=!st.play}ui()};
$('alt').onclick=()=>{st.bad=null;st.auto=true;st.to=step().count;if(still)st.k=st.to;ui()};
$('scr').oninput=e=>{st.u=e.target.value/1000;st.play=false;st.bad=null;ui()};
$('cb').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.c,s=step();st.bad=st.bad&&st.bad.i==i?null:{i,f:s.chk[i][2]};st.play=false;if(!s.count)st.u=1;else st.k=st.to;ui();$('c'+i).focus({preventScroll:true});if(st.bad)$('hilfe').scrollIntoView({block:'nearest'})};
$('rs').onclick=()=>{st.az=st.el=0;st.zoom=1;dirty=true};
/* Eigener Code */
const QF={wlan:['ssid','psw'],link:['url'],text:['txt']};
function qrUi(){const q=QRC.s;document.querySelectorAll('#qk button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k==q.k));for(const k in QF)QF[k].forEach(i=>{$('q-'+i).parentElement.hidden=k!=q.k;if(document.activeElement!=$('q-'+i))$('q-'+i).value=q[i]})}
function qrNeu(){const o=st.o;let ok=true;try{o.neu()}catch(e){ok=false}$('qm').textContent=ok?(QRC.s.bsp?'Noch Beispieldaten. Trag deine eigenen ein, bevor du druckst.':'Dein Code steckt jetzt im 3D-Bild und in der Vorlage.')+' Die Eingaben bleiben auf diesem Gerät und werden nicht gespeichert.':'Das ist zu viel Text für einen gut lesbaren Code. Kürz ihn etwas, zum Beispiel mit einem kürzeren Link.';$('pdf0').disabled=$('pdf1').disabled=$('los').disabled=!ok;if(ok&&sh.c){sh.c.free();sh.c=sheet(o.parts.c,o.farben.c)}}
$('qk').onclick=e=>{const b=e.target.closest('button');if(b){QRC.s.k=b.dataset.k;qrUi();qrNeu()}};
Object.values(QF).flat().forEach(i=>$('q-'+i).addEventListener('input',e=>{QRC.s[i]=e.target.value;QRC.s.bsp=false;qrNeu()}));
/* Vorlage speichern */
let dl=null;const saveP=async r=>{const n=st.o.id+(r?'-rueckseite':'')+'.pdf';if(!dl){$('msg').textContent='Speichern geht in dieser Ansicht nicht. Öffne die Seite in Claude oder nutz das mitgelieferte PDF-Paket.';return}try{await dl.save({filename:n,data:new Blob([Uint8Array.from(VORLAGE.pdf(st.o.id,r),c=>c.charCodeAt(0))],{type:'application/pdf'})});$('msg').textContent='Gespeichert. Beim Drucken 100 % einstellen und das 5-cm-Maß nachmessen.'}catch(e){$('msg').textContent='Nicht gespeichert. Tippe noch einmal, wenn du die Vorlage brauchst.'}};
$('pdf0').onclick=()=>saveP(false);$('pdf1').onclick=()=>saveP(true);dl={save({filename:n,data:b}){const a=document.createElement('a'),u=URL.createObjectURL(b);a.href=u;a.download=n;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),6e4);return Promise.resolve()}};
/* Drehen, Zoomen, Tasten */
const T=new Map();let pd=0;view.onpointerdown=e=>{if(!st.s||e.target.closest('button'))return;view.setPointerCapture(e.pointerId);T.set(e.pointerId,[e.clientX,e.clientY]);pd=0};
view.onpointermove=e=>{const p=T.get(e.pointerId);if(!p)return;if(T.size==1){st.az-=(e.clientX-p[0])*.4;st.el+=(e.clientY-p[1])*.3}T.set(e.pointerId,[e.clientX,e.clientY]);if(T.size==2){const[a,b]=[...T.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pd)st.zoom=clamp(st.zoom*pd/d,.35,1.8);pd=d}dirty=true};
view.onpointerup=view.onpointercancel=e=>{T.delete(e.pointerId);pd=0};view.addEventListener('wheel',e=>{if(!st.s)return;e.preventDefault();st.zoom=clamp(st.zoom*Math.exp(e.deltaY*.001),.35,1.8);dirty=true},{passive:false});
addEventListener('keydown',e=>{if(!st.o||e.target.id=='scr')return;if(e.key=='ArrowRight'&&st.s<st.o.steps.length)go(st.s+1);if(e.key=='ArrowLeft'&&st.s)go(st.s-1);if(e.key=='Escape')nav('')});
function size(){if(R&&view.clientWidth){R.setPixelRatio(Math.min(devicePixelRatio,2));R.setSize(view.clientWidth,view.clientHeight)}dirty=true}const ro=new ResizeObserver(size);ro.observe(view);
let last=0;function loop(t){const dt=Math.min(.05,(t-last)/1000);last=t;const s=step();
  if(s){if(bl<1){bl=Math.min(1,bl+dt/.8);dirty=true}if(s.count&&st.k<st.to){st.k=Math.min(st.to,st.k+dt*(st.auto?s.count/7:.62));dirty=true;if(st.k>=st.to)ui()}if(st.play&&st.u<1&&bl>=1){st.u=Math.min(1,st.u+dt/s.s);$('scr').value=st.u*1000;dirty=true;if(st.u>=1){st.play=false;ui()}}}
  if(dirty){dirty=false;render()}requestAnimationFrame(loop)}
const hash=()=>open(OBJ.some(o=>'#'+o.id==location.hash)?location.hash.slice(1):'');addEventListener('popstate',hash);addEventListener('hashchange',()=>{if((st.o?st.o.id:'')!=location.hash.slice(1))hash()});
hash();if(window.TEST)window.TT={st,open,go,ui,render,set:()=>bl=1};else requestAnimationFrame(loop);
}
