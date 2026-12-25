const calG=new THREE.Group();asm.add(calG);
const calBody=rbox(0.16,0.075,0.09,M(0x56595d,{m:.55,r:.6}),0.018);calG.add(calBody);
{const pis=cyl(0.028,0.03,M(0x6a6d71,{m:.6,r:.55}),32);pis.position.set(0,0,-0.055);calG.add(pis);const bl=new THREE.Mesh(new THREE.CylinderGeometry(0.005,0.005,0.03,10),M(0xb89a5a,{m:.9,r:.3}));bl.position.set(-0.05,0.045,-0.02);calG.add(bl)}
const calBolt=cyl(0.012,0.02,M(0xdddddd,{m:.9}),12);calBolt.position.set(0.05,0.01,0.05);calG.add(calBolt);
const bracket=box(0.17,0.03,0.05,M(0x2a2a2a));bracket.position.set(0.08*1,0.1,0.0);asm.add(bracket);bracket.rotation.z=-0.7;bracket.position.set(0.082,0.072,0.0);
const hook=cyl(0.004,0.3,M(0xd0d0d0,{m:.9}),8);hook.rotation.x=0;hook.position.set(0.32,0.17,0.12);asm.add(hook);
const hose=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0.02,0.3,-0.05),new THREE.Vector3(0.15,0.2,0.05),new THREE.Vector3(0.3,0.03,0.12)]),20,0.008,8),M(0x111111,{r:.8}));asm.add(hose);

const wheel=new THREE.Group();wheel.position.z=0.1;asm.add(wheel);
const tire=toZ(lath([[0.19,-0.088],[0.255,-0.092],[0.285,-0.082],[0.299,-0.055],[0.302,0],[0.299,0.055],[0.285,0.082],[0.255,0.092],[0.19,0.088]],M(0x1b1b1c,{r:.92,m:0}),80));wheel.add(tire);
{const gm=M(0x0d0d0d,{r:1,m:0});for(let k=-2;k<=2;k++){const t=new THREE.Mesh(new THREE.TorusGeometry(0.3025,0.003,6,80),gm);t.position.z=k*0.018;wheel.add(t)}}
const jm=M(0xc9cdd2,{m:.95,r:.22});const rim=toZ(lath([[0.188,-0.085],[0.192,-0.078],[0.182,-0.07],[0.178,0.03],[0.19,0.06],[0.194,0.07]],jm,64));wheel.add(rim);
wheel.add(toZ(lath([[0.06,0.05],[0.052,0.062],[0.03,0.064],[0,0.064]],jm,48)));
for(let k=0;k<5;k++){const a=k/5*Math.PI*2,sp=box(0.13,0.032,0.022,jm);sp.position.set(Math.cos(a)*0.115,Math.sin(a)*0.115,0.055);sp.rotation.z=a;wheel.add(sp)}
const capW=cyl(0.02,0.012,M(0x1f2023,{m:.3,r:.5}),24);capW.position.z=0.07;wheel.add(capW);
for(let k=0;k<4;k++){const a=k*Math.PI/2+.4,n=cyl(0.011,0.025,M(0xe0e0e0,{m:.95}),6);n.position.set(0.05*Math.cos(a),0.05*Math.sin(a),0.075);wheel.add(n)}

/* compartiment moteur, capot, carter, filtre, récupérateur, batterie */
const bay=new THREE.Group();car.add(bay);
const eng=box(0.75,0.12,0.95,M(0x3a3d42,{m:.4}));eng.position.set(1.0,1.06,-1.95);bay.add(eng);
const oilCap=cyl(0.03,0.04,M(0xf2c21b),24);oilCap.rotation.x=0;oilCap.position.set(0.85,1.14,-1.8);bay.add(oilCap);
const dip=new THREE.Mesh(new THREE.TorusGeometry(0.022,0.007,8,20),M(0xff7a1a));dip.position.set(1.2,1.15,-1.62);bay.add(dip);
const cool=box(0.14,0.12,0.12,M(0xe8e8e0,{r:.3,x:{transparent:true,opacity:.85}}));cool.position.set(1.45,1.08,-2.35);bay.add(cool);
function makeBat(){const g=new THREE.Group();
  const bb=rbox(0.26,0.19,0.17,M(0x1a1a1a,{r:.55,m:.05}),0.012);bb.position.y=0.095;g.add(bb);
  const p=cyl(0.016,0.03,M(0xd9261c),16);p.rotation.x=0;p.position.set(0.09,0.2,0);g.add(p);
  const n=cyl(0.016,0.03,M(0x111111),16);n.rotation.x=0;n.position.set(-0.09,0.2,0);g.add(n);
  const l=box(0.2,0.005,0.1,M(0x2d5fa8));l.position.y=0.192;g.add(l);g.userData.lbl=l;return g}
const batG=makeBat();car.add(batG);const batLbl=batG.userData.lbl;
const oldBat=makeBat();oldBat.position.set(0.9,0,-0.45);oldBat.rotation.y=0.4;scene.add(oldBat);
const hoodPiv=new THREE.Group();hoodPiv.position.set(0.45,1.0,-1.95);car.add(hoodPiv);
const lid=box(1.25,0.03,1.6,bodyMat);lid.position.set(0.625,0.015,0);hoodPiv.add(lid);
const pan=box(0.5,0.12,0.42,M(0x6a6e75,{m:.6}));pan.position.set(1.1,0.2,-1.95);car.add(pan);
const plug=cyl(0.018,0.03,M(0xcfd3d6,{m:.9}),6);plug.rotation.x=0;plug.position.set(1.1,0.13,-1.95);car.add(plug);
const filt=cyl(0.045,0.11,M(0x2d5fa8,{r:.4,m:.3}),24);filt.rotation.x=0;filt.position.set(0.85,0.2,-1.55);car.add(filt);
const stream=cyl(0.007,1,M(0x5a3a10,{r:.2,x:{transparent:true,opacity:.9}}),10);stream.rotation.x=0;car.add(stream);
const puddle=new THREE.Mesh(new THREE.CircleGeometry(0.35,32),M(0x2a1a08,{r:.05,m:.3}));puddle.rotation.x=-Math.PI/2;puddle.position.set(1.1,0.004,-1.95);scene.add(puddle);
const rec=new THREE.Group();scene.add(rec);
const recM=M(0xf2c21b,{r:.5});
const recCol=cyl(0.05,1.3,M(0x444444,{m:.5}),16);recCol.rotation.x=0;recCol.position.y=0.65;rec.add(recCol);
const recTank=cyl(0.2,0.35,recM,24);recTank.rotation.x=0;recTank.position.y=0.25;rec.add(recTank);
const funnel=new THREE.Mesh(new THREE.CylinderGeometry(0.26,0.06,0.18,32,1,true),M(0xf2c21b,{x:{side:THREE.DoubleSide}}));funnel.position.y=1.42;rec.add(funnel);

/* mains gantées attachées à la caméra */
const hands=new THREE.Group();camera.add(hands);
function glove(side){const g=new THREE.Group();const gm=M(0x1e1f21,{r:.85,m:0});const palm=rbox(0.078,0.028,0.092,gm,0.012);g.add(palm);
  for(let f=0;f<4;f++){const fi=new THREE.Mesh(new THREE.CapsuleGeometry(0.0085,0.045,4,10),gm);fi.rotation.x=Math.PI/2-0.25;fi.position.set(-0.027+f*0.018,0,-0.075);g.add(fi)}
  const th=new THREE.Mesh(new THREE.CapsuleGeometry(0.009,0.035,4,10),gm);th.rotation.set(Math.PI/2,0,0.6*side);th.position.set(0.045*side,0,-0.025);g.add(th);
  const cuff=rbox(0.084,0.034,0.06,M(0xe8681c,{r:.7,m:0}),0.012);cuff.position.z=0.07;g.add(cuff);
  g.position.set(0.19*side,-0.2,-0.34);g.scale.setScalar(.85);g.rotation.set(0.35,-0.25*side,0.1*side);return g}
const hL=glove(-1),hR=glove(1);hands.add(hL,hR);

/* étincelles / gouttes */
const sparks=[];const spGeo=new THREE.SphereGeometry(0.006,6,6);
for(let k=0;k<70;k++){const m=new THREE.Mesh(spGeo,new THREE.MeshBasicMaterial({color:0xffa030}));m.visible=false;scene.add(m);sparks.push({m,v:new THREE.Vector3(),life:0})}
function burst(color,n=60,spread=1){const c=camTT.clone();
  sparks.slice(0,n).forEach(s=>{s.m.material.color.set(color);s.m.position.copy(c).add(new THREE.Vector3((Math.random()-.5)*.1,(Math.random()-.2)*.1,0));s.v.set((Math.random()-.5)*2*spread,Math.random()*1.8*spread,Math.random()*1.4);s.life=0.9+Math.random()*.5;s.m.visible=true})}

/* contours BD sur les pièces principales */
[body,cabin,tire,rim,disc,hat,calBody,hub,pan,filt,lid,eng,recTank,top,...crates].forEach(m=>ol(m,m===tire?1.03:1.04));
[batG,oldBat].forEach(g=>ol(g.children[0],1.05));
scene.traverse(o=>{if(o.isMesh&&o.material===OUT)return});
/* état de la scène */
let carY=0,carYT=0,shake=0,yaw=0,pitch=0,hoodTarget=0,menuMode=true;
const camP=new THREE.Vector3(...VIEWS.crouch.p),camT=new THREE.Vector3(...VIEWS.crouch.t),camPT=camP.clone(),camTT=camT.clone();
const HEIGHTS={0:0,1:0.93,2:1.65};
function setState(s0,v){
  const s={w:1,up:0,cal:'on',disc:'old',hood:0,plug:'in',rec:'away',filt:'old',bat:'in',...s0};
  carYT=HEIGHTS[s.up]??0;
  wheel.visible=!!s.w;
  discG.visible=s.disc!=='none';hub.material=s.disc==='none'?rust:M(0x555a60,{m:.6});
  discMat.color.set(s.disc==='old'?0x7d5a43:0xc4cad0);discMat.roughness=s.disc==='old'?.85:.25;
  grooves.visible=s.disc==='old';oil.visible=s.disc==='oily';
  const hang=s.cal==='hang';
  if(hang){calG.position.set(0.32,-0.01,0.12);calG.rotation.set(0,0,0)}else{calG.position.set(0.085,0.1,0.045);calG.rotation.set(0,0,-0.7)}
  hook.visible=hang;
  hoodTarget=s.hood?1.15:0;bay.visible=!!s.hood;
  plug.visible=s.plug==='in';filt.visible=s.filt!=='off';filt.material.color.set(s.filt==='new'?0x2d5fa8:0x4a3a2a);
  if(s.rec==='under')rec.position.set(1.1,0,-1.95);else if(s.rec==='full')rec.position.set(1.0,0,-0.5);else rec.position.set(-1.2,0,0.9);
  const out=s.plug==='out';stream.visible=out;puddle.visible=out&&s.rec!=='under';
  const bottom=s.rec==='under'?1.5:0;const len=Math.max(0.05,(0.12+carYT)-bottom);stream.scale.y=len;stream.position.set(1.1,0.12-len/2,-1.95);
  batG.position.set(1.35,1.0,-1.45);batG.visible=s.bat!=='out'&&!!s.hood;oldBat.visible=s.bat!=='in';
  batLbl.material.color.set(s.bat==='new'?0x1f8a4c:0x2d5fa8);
  baladeuse.intensity=(v==='below'||v==='filter')?2.2:0;
  const V=VIEWS[v]||VIEWS.stand;
  camPT.set(...V.p);camTT.set(...V.t);yaw=0;pitch=0;
}

/* toucher pour regarder autour */
let drag=null;
view.addEventListener('pointerdown',e=>{if(e.target.closest('#inst,#ecl'))return;drag={x:e.clientX,y:e.clientY,yaw,pitch};view.setPointerCapture(e.pointerId);$('hint').style.display='none'});
view.addEventListener('pointermove',e=>{if(!drag)return;yaw=Math.max(-1,Math.min(1,drag.yaw+(e.clientX-drag.x)*0.005));pitch=Math.max(-0.6,Math.min(0.6,drag.pitch+(e.clientY-drag.y)*0.004))});
const endDrag=()=>drag=null;view.addEventListener('pointerup',endDrag);view.addEventListener('pointercancel',endDrag);

function resize(){const w=view.clientWidth,h=view.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}
const ro=new ResizeObserver(resize);

const clock=new THREE.Clock();
function loop(){
  const dt=Math.min(clock.getDelta(),0.05),t=clock.elapsedTime;
  carY+=(carYT-carY)*Math.min(1,dt*2.2);car.position.y=carY;
  armMat.color.set(carYT?0xd9261c:0x9a2a22);
  camP.lerp(camPT,Math.min(1,dt*2.5));camT.lerp(camTT,Math.min(1,dt*2.5));
  hoodPiv.rotation.z+=(hoodTarget-hoodPiv.rotation.z)*Math.min(1,dt*3);
  if(menuMode){const a=Math.sin(t*0.12)*1.0;camPT.set(Math.sin(a)*3,1.9,Math.cos(a)*3-1.95)}
  camera.position.copy(camP);
  camera.position.y+=Math.sin(t*1.6)*0.004;
  camera.lookAt(camT);camera.rotateY(-yaw);camera.rotateX(-pitch);
  if(shake>0){shake-=dt;const a=shake*0.06;camera.position.x+=(Math.random()-.5)*a;camera.position.y+=(Math.random()-.5)*a;camera.rotateZ((Math.random()-.5)*a)}
  hands.position.y=Math.sin(t*1.6)*0.004;
  sparks.forEach(s=>{if(s.life<=0)return;s.life-=dt;s.v.y-=4*dt;s.m.position.addScaledVector(s.v,dt);if(s.m.position.y<0.01){s.m.position.y=0.01;s.v.y*=-0.3}if(s.life<=0)s.m.visible=false});
  renderer.render(scene,camera);requestAnimationFrame(loop);
}
if(renderer){renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.0;renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  try{const pm=new THREE.PMREMGenerator(renderer);scene.environment=pm.fromScene(new RoomEnvironment(),0.04).texture;pm.dispose()}catch(e){}
  scene.traverse(o=>{if(o.isMesh&&o!==floor&&!(o.material&&o.material.isMeshBasicMaterial)){o.castShadow=true;o.receiveShadow=true}});
}
if(renderer){renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.outputColorSpace=THREE.SRGBColorSpace;view.prepend(renderer.domElement);$('load').remove();ro.observe(view);resize();loop()}

/* ---------- Jeu ---------- */
let sc=null,STEPS=[],i=0,pts=0,cost=0,lives=3,maxLives=3,firstTry=0,tried=false,audio,level='apprenti';
const store={get:k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const panel=$('panel');
function hud(){
  $('hStep').textContent=sc?`${Math.min(i+1,STEPS.length)}/${STEPS.length}`:'–';
  $('hPts').textContent=pts;$('hCost').textContent=cost.toLocaleString('fr-FR')+' €';
  $('hLives').textContent='♥'.repeat(Math.max(0,lives))+'♡'.repeat(Math.max(0,maxLives-lives));
  const bar=$('bar');if(bar)bar.style.width=(sc?i/STEPS.length*100:0)+'%';
}
function menu(){
  eclStop();menuMode=true;sc=null;{const sh=$('shot');sh.onerror=()=>sh.hidden=true;sh.src='./accueil.jpg';sh.hidden=false;sh.classList.add('orbit')}pts=0;cost=0;lives=maxLives=level==='pro'?1:3;
  setState({w:1,up:0},'menu');$('title').textContent='Atelier méca';
  panel.innerHTML=`<div class="tag">Filière mécanique auto</div><h2>Choisis ta mission</h2>${xpCard()}
   <button class="quizb" id="bQuiz"><b>🎯 Quiz techno</b><span>Parcours de ${QZ.length} étapes · 5 questions par étape</span></button>
   <p class="ctx">Tu vois l'atelier à travers les yeux du mécano. À chaque étape, choisis le bon geste. Une erreur grave casse quelque chose et coûte de l'argent au garage.</p>
   <div class="lvl" role="group" aria-label="Niveau">
     <button class="lv${level==='apprenti'?' on':''}" data-l="apprenti">Débutant · 3 jokers</button>
     <button class="lv${level==='pro'?' on':''}" data-l="pro">Pro · 1 joker, servante et ordinateur</button>
   </div>
   <div class="who"><label>Prénom<input id="pFirst" maxlength="20" autocomplete="given-name" value="${esc(player.first||'')}"></label>
     <label>Nom<input id="pLast" maxlength="25" autocomplete="family-name" value="${esc(player.last||'')}"></label></div>
   <button class="pb" id="bRank">Classement des joueurs</button>
   ${VR&&!VR.on?`<div class="vrbox"><b>🥽 Mode VR</b><span>Écris ton prénom et ton nom (et ton code TFP si tu en as un), touche « Mode VR » en haut, puis mets le téléphone à l'horizontale dans le support. Vise un bouton avec la tête et garde-le au centre 1,5 s, ou touche l'écran.</span>
     ${vrXR?'<div class="probar"><button class="pb" id="vrCard">Support téléphone</button><button class="pb" id="vrXR">Casque VR (manettes)</button></div>':''}<p class="note" id="vrMsg"></p></div>`:''}
   ${tfp?`<p class="ctx" style="margin:10px 0 4px"><b>Espace TFP MA : choisis ton bloc</b> <button class="lnk" id="tfpOut">quitter</button></p>
   <div class="lvl blocs" role="group" aria-label="Bloc">${[0,1,2,3,4].map(k=>`<button class="lv${blocF===k?' on':''}" data-b="${k}">${k?'Bloc '+k:'Tous'}</button>`).join('')}</div>
   ${blocF?`<p class="note" style="margin:2px 0 8px">Bloc ${blocF} : ${BLOCS[blocF]}</p>`:''}
   ${blocF&&!SCEN.some(s=>s.bloc===blocF)?`<p class="ctx">Pas encore de mission pour ce bloc. ${blocF===3||blocF===1?'Le niveau « pannes sur véhicule » (diagnostic) arrivera ici.':''}</p>`:''}`
   :tfpAsk?`<div class="who" style="margin-top:10px"><label>Code TFP MA<input id="tfpCode" maxlength="20" autocomplete="off" autocapitalize="characters"></label><button class="pb" id="tfpOk" style="align-self:end">Valider</button></div>${tfpErr?`<p class="ctx" style="color:#ff6b5a">${tfpErr}</p>`:''}`
   :`<button class="lnk" id="tfpIn" style="margin:8px 0">Apprenti TFP MA ? Entre ton code</button>`}
   <div class="cards">${SCEN.map((s,n)=>{if(tfp&&blocF&&s.bloc!==blocF)return '';const b=store.get('atelier-best-'+s.id+'-'+level);return `<button class="card" data-s="${s.id}"><i>Mission n°${n+1}${tfp?` · Bloc ${s.bloc} TFP MA`:''}</i><b>${s.name}</b><span>${s.desc}</span>${tfp?`<span class="comp">Compétence : ${s.comp}</span>`:''}<em>${s.steps.length} étapes${b?` · meilleur score : ${b.note}/20`:''}</em></button>`}).join('')}</div>
   <p class="note">Version 16 du jeu. Le meilleur score est enregistré sur ce téléphone, par niveau.${tfp?' Blocs : intitulés officiels du référentiel TFP Mécanicien automobile (RNCP40840) ; le classement des missions par bloc est une proposition du formateur.':''}</p>`;
  hud();
}

/* Questions de technologie glissées toutes les 4 étapes, tirées au hasard à chaque partie */
const TECH={
 freins:[
  {q:"Comment un étrier flottant serre-t-il les deux plaquettes avec un seul piston ?",o:[
   {t:"Le piston pousse la plaquette intérieure, l'étrier coulisse et ramène la plaquette extérieure",r:'ok',e:"Par réaction, l'étrier glisse sur ses colonnettes et plaque la plaquette extérieure contre le disque."},
   {t:"Un deuxième piston caché pousse la plaquette extérieure",r:'meh',e:"Non : il n'y a qu'un piston. C'est le coulissement de l'étrier qui serre la plaquette extérieure."},
   {t:"Le disque se déplace vers la plaquette extérieure",r:'meh',e:"Non : le disque ne bouge pas. C'est l'étrier qui coulisse sur ses colonnettes."}]},
  {q:"Quel élément ramène le piston d'étrier au repos ?",o:[
   {t:"Le joint d'étanchéité du piston, qui se déforme puis reprend sa forme",r:'ok',e:"Le joint à section carrée se déforme au freinage et ramène le piston en reprenant sa forme."},
   {t:"Un ressort placé derrière le piston",r:'meh',e:"Non : c'est le joint d'étanchéité du piston qui le ramène."},
   {t:"La pression du liquide qui s'inverse",r:'meh',e:"Non : c'est le joint du piston qui le ramène en reprenant sa forme."}]},
  {q:"Un disque porte « MIN TH 22 mm ». Tu mesures 21,6 mm. Que fais-tu ?",o:[
   {t:"Je remplace les deux disques et les plaquettes de l'essieu",r:'ok',e:"21,6 mm est sous la cote mini : disques et plaquettes se changent par essieu complet."},
   {t:"Je remplace seulement ce disque",r:'meh',e:"Non : on remplace toujours les deux disques et les plaquettes du même essieu."},
   {t:"Je le garde, 0,4 mm ce n'est rien",r:'ko',c:300,fx:'DANGER',e:"Hors cote = remplacement obligatoire : c'est un organe de sécurité."}]},
  {q:"Quand la vitesse double, l'énergie que les freins doivent dissiper est…",o:[
   {t:"Multipliée par 4",r:'ok',e:"L'énergie cinétique dépend du carré de la vitesse : 2 × 2 = 4."},
   {t:"Multipliée par 2",r:'meh',e:"Non : elle dépend du carré de la vitesse, donc × 4."},
   {t:"La même",r:'meh',e:"Non : plus on va vite, plus il y a d'énergie à transformer en chaleur (× 4 quand la vitesse double)."}]},
  {q:"Pourquoi le montage des circuits en X est-il plus sûr en cas de fuite ?",o:[
   {t:"Chaque circuit freine une roue avant : on garde environ la moitié du freinage et la voiture reste stable",r:'ok',e:"En X, chaque circuit freine une roue avant et la roue arrière opposée."},
   {t:"Il n'y a plus jamais de fuite",r:'meh',e:"Non : une fuite reste possible, mais un circuit continue de freiner."},
   {t:"Les deux circuits freinent seulement l'avant",r:'meh',e:"Non : chaque circuit freine une roue avant et la roue arrière opposée."}]},
  {q:"La distance d'arrêt, c'est…",o:[
   {t:"La distance de réaction + la distance de freinage",r:'ok',e:"Pendant le temps de réaction, la voiture avance sans freiner, puis vient la distance de freinage."},
   {t:"Seulement la distance de freinage",r:'meh',e:"Non : il faut ajouter la distance parcourue pendant le temps de réaction."},
   {t:"La distance de freinage moins la distance de réaction",r:'meh',e:"Non : les deux distances s'additionnent."}]}],
 vidange:[
  {q:"Sur une huile « 5W-30 », que veulent dire 5W et 30 ?",o:[
   {t:"5W : fluidité à froid ; 30 : viscosité à chaud",r:'ok',e:"W comme winter : le chiffre avant le W concerne le froid, celui d'après le chaud."},
   {t:"5W : 5 litres ; 30 : 30 000 km",r:'meh',e:"Non : ce sont des indices de viscosité, à froid puis à chaud."},
   {t:"5W : viscosité à chaud ; 30 : viscosité à froid",r:'meh',e:"C'est l'inverse : 5W pour le froid, 30 pour le chaud."}]},
  {q:"Que signifie la catégorie ACEA C sur un bidon d'huile ?",o:[
   {t:"Huile à faible teneur en cendres, compatible catalyseur et filtre à particules",r:'ok',e:"Les huiles C protègent les systèmes de dépollution."},
   {t:"Huile réservée aux voitures de course",r:'meh',e:"Non : C = faible teneur en cendres, pour catalyseur et FAP."},
   {t:"Huile pour boîte de vitesses",r:'meh',e:"Non : c'est une huile moteur à faible teneur en cendres."}]},
  {q:"Dans quel ordre l'huile circule-t-elle ?",o:[
   {t:"Carter → crépine → pompe → filtre → paliers → culasse",r:'ok',e:"Puis l'huile retourne au carter par gravité."},
   {t:"Carter → filtre → crépine → culasse → pompe",r:'meh',e:"Non : la crépine est avant la pompe, le filtre juste après la pompe."},
   {t:"Pompe → carter → culasse → crépine → filtre",r:'meh',e:"Non : carter → crépine → pompe → filtre → paliers → culasse."}]},
  {q:"Le voyant d'huile s'allume au ralenti, moteur chaud, niveau correct. Que contrôles-tu en premier ?",o:[
   {t:"La pression avec un manomètre à la place du manocontact",r:'ok',e:"On vérifie d'abord si le manque de pression est réel ou si c'est un défaut électrique."},
   {t:"Je change la pompe à huile directement",r:'meh',e:"Non : on mesure d'abord la pression pour confirmer la panne."},
   {t:"Je rajoute de l'huile",r:'meh',e:"Non : le niveau est correct. On mesure la pression au manomètre."}]},
  {q:"Quels sont les rôles de l'huile moteur ?",o:[
   {t:"Lubrifier, refroidir, nettoyer, protéger, étancher et amortir",r:'ok',e:"Le film d'huile sépare les pièces et a plusieurs autres rôles."},
   {t:"Seulement lubrifier",r:'meh',e:"Pas seulement : elle refroidit, nettoie, protège, étanche et amortit aussi."},
   {t:"Refroidir le liquide de refroidissement",r:'meh',e:"Non : elle lubrifie, refroidit, nettoie, protège, étanche et amortit."}]},
  {q:"Que fais-tu de l'huile usagée ?",o:[
   {t:"C'est un déchet dangereux : filière agréée uniquement",r:'ok',e:"Elle va dans le récupérateur puis vers une filière agréée."},
   {t:"Je la verse dans l'évier avec beaucoup d'eau",r:'ko',c:1500,fx:'AMENDE',e:"Interdit : l'huile usagée est un déchet dangereux."},
   {t:"Je la mets avec les ordures ménagères",r:'ko',c:1500,fx:'AMENDE',e:"Interdit : filière agréée uniquement."}]}],
 batterie:[
  {q:"Pourquoi une batterie 12 V comporte-t-elle 6 éléments ?",o:[
   {t:"Chaque élément donne environ 2,1 V : 6 en série donnent 12,6 V",r:'ok',e:"6 × 2,1 V = 12,6 V batterie chargée."},
   {t:"Chaque élément donne 12 V",r:'meh',e:"Non : un élément au plomb donne environ 2,1 V."},
   {t:"Pour pouvoir en changer un seul quand il est usé",r:'meh',e:"Non : c'est pour obtenir 12 V avec 6 éléments d'environ 2,1 V en série."}]},
  {q:"Sur l'étiquette, que veut dire « 680 A EN » ?",o:[
   {t:"Le courant de démarrage à froid (à −18 °C)",r:'ok',e:"Les Ah donnent la capacité, les A EN le courant de démarrage à froid."},
   {t:"La capacité de la batterie",r:'meh',e:"Non : la capacité est en Ah. A EN = courant de démarrage à froid."},
   {t:"La tension maximale",r:'meh',e:"Non : la tension est en volts. A EN = courant de démarrage à froid."}]},
  {q:"Une batterie au repos mesure 12,15 V. Que fais-tu ?",o:[
   {t:"Elle est chargée à environ 50 % : je la recharge avant tout test",r:'ok',e:"12,6 V = chargée ; sous 12,4 V, il faut la recharger."},
   {t:"Elle est pleine, je continue",r:'meh',e:"Non : pleine, c'est environ 12,6 V. À 12,15 V elle est à moitié."},
   {t:"Elle est morte, je la jette",r:'meh',e:"Pas forcément : on la recharge d'abord, puis on la teste."}]},
  {q:"Pourquoi débrancher la borne − en premier ?",o:[
   {t:"Si la clé touche la masse en desserrant le +, il n'y a pas de court-circuit",r:'ok',e:"En commençant par le −, le circuit de masse est déjà coupé."},
   {t:"Parce que la borne − est plus facile à atteindre",r:'meh',e:"Non : c'est une question de sécurité contre le court-circuit."},
   {t:"Peu importe l'ordre",r:'ko',c:250,fx:'ÉTINCELLE',e:"Si la clé touche la masse sur le +, c'est le court-circuit."}]},
  {q:"Le Stop & Start ne marche plus depuis le changement de batterie. Cause la plus probable ?",o:[
   {t:"La nouvelle batterie n'a pas été déclarée à la valise",r:'ok',e:"Le calculateur se base encore sur les données de l'ancienne batterie."},
   {t:"La batterie est montée à l'envers",r:'meh',e:"Peu probable : la cause habituelle est l'oubli de la déclaration à la valise."},
   {t:"Le démarreur est mort",r:'meh',e:"Non : il faut d'abord déclarer la batterie à la valise."}]},
  {q:"Après une charge complète, une batterie mesure 10,6 V au repos. Conclusion ?",o:[
   {t:"Un élément est probablement en court-circuit : batterie à remplacer",r:'ok',e:"Il manque environ 2 V, soit un élément."},
   {t:"Elle est simplement froide",r:'meh',e:"Non : il manque environ 2 V, un élément est en court-circuit."},
   {t:"Il faut la recharger encore une fois",r:'meh',e:"Elle vient d'être chargée : il manque un élément, elle est à remplacer."}]}],
 tambour:[
  {q:"Qu'est-ce que l'effet d'enroulement d'un frein à tambour ?",o:[
   {t:"Le tambour entraîne le segment primaire, qui s'arc-boute et freine plus fort",r:'ok',e:"Le segment secondaire, lui, est repoussé et freine moins."},
   {t:"Le câble de frein à main s'enroule autour du tambour",r:'meh',e:"Non : c'est le segment primaire entraîné par le tambour qui freine plus fort."},
   {t:"Les deux segments freinent exactement pareil",r:'meh',e:"Non : le primaire freine plus que le secondaire."}]},
  {q:"Citer un inconvénient du frein à tambour.",o:[
   {t:"Il évacue mal la chaleur",r:'ok',e:"Il est aussi lourd et moins progressif. On le garde à l'arrière des petits véhicules : il coûte moins cher et intègre le frein de stationnement."},
   {t:"Il ne peut pas servir de frein de stationnement",r:'meh',e:"Au contraire : il intègre facilement le frein de stationnement."},
   {t:"Il coûte plus cher qu'un frein à disque",r:'meh',e:"Non : il est moins cher, c'est pour ça qu'on le trouve encore."}]},
  {q:"Pourquoi réduit-on la pression de freinage des roues arrière ?",o:[
   {t:"Au freinage, la charge passe à l'avant : les roues arrière délestées se bloqueraient",r:'ok',e:"Une roue arrière bloquée, c'est le risque de tête-à-queue."},
   {t:"Pour que les garnitures arrière durent plus longtemps",r:'meh',e:"Non : c'est pour éviter le blocage des roues arrière délestées."},
   {t:"Parce que les tambours sont plus fragiles",r:'meh',e:"Non : c'est le report de charge vers l'avant qui allège l'arrière."}]},
  {q:"Quelle qualité doit avoir une garniture de frein ?",o:[
   {t:"Un coefficient de frottement stable, même quand elle chauffe",r:'ok',e:"Elle doit aussi résister à l'usure, ne pas abîmer la piste, ne pas faire de bruit et récupérer vite après mouillage."},
   {t:"Être la plus dure possible pour ne jamais s'user",r:'meh',e:"Non : elle doit surtout avoir un frottement stable, sans abîmer la piste."},
   {t:"Être lubrifiée pour ne pas faire de bruit",r:'ko',c:150,fx:'GLISSE',e:"Jamais de graisse sur une garniture : elle ne freinerait plus."}]}],
 distrib:[
  {q:"Pourquoi l'arbre à cames tourne-t-il deux fois moins vite que le vilebrequin ?",o:[
   {t:"Une soupape s'ouvre une fois par cycle, et un cycle dure 2 tours de vilebrequin",r:'ok',e:"Rapport 1/2 : le pignon d'arbre à cames a deux fois plus de dents que celui du vilebrequin."},
   {t:"Pour que le moteur fasse moins de bruit",r:'meh',e:"Non : c'est lié au cycle à 4 temps, qui dure 2 tours de vilebrequin."},
   {t:"Il tourne à la même vitesse",r:'meh',e:"Non : rapport 1/2, il tourne deux fois moins vite."}]},
  {q:"Le pignon de vilebrequin a 21 dents. Combien en a le pignon d'arbre à cames ?",o:[
   {t:"42 dents",r:'ok',e:"Un tour d'arbre à cames pour deux tours moteur : deux fois plus de dents."},
   {t:"21 dents",r:'meh',e:"Non : il tournerait à la même vitesse que le vilebrequin. Il en faut 42."},
   {t:"10 dents",r:'meh',e:"Non : il tournerait deux fois plus vite. Il en faut 42."}]},
  {q:"Qu'est-ce qu'un moteur « à interférence » ?",o:[
   {t:"Un moteur où soupapes ouvertes et piston au PMH occupent la même zone",r:'ok',e:"Si la distribution se décale ou casse, les pistons frappent les soupapes."},
   {t:"Un moteur qui fait des parasites radio",r:'meh',e:"Non : soupapes et pistons peuvent se toucher si la distribution se décale."},
   {t:"Un moteur avec deux arbres à cames",r:'meh',e:"Non : c'est le risque de contact entre soupapes et pistons."}]},
  {q:"Pourquoi change-t-on souvent la pompe à eau avec la courroie ?",o:[
   {t:"Elle est entraînée par la courroie : une fuite ou un roulement HS détruirait la courroie neuve",r:'ok',e:"Et la main-d'œuvre est commune aux deux opérations."},
   {t:"Parce qu'elle refroidit la courroie",r:'meh',e:"Non : c'est parce qu'elle est entraînée par la courroie."},
   {t:"Ce n'est jamais utile",r:'meh',e:"Si : quand elle est entraînée par la courroie, on la change avec le kit."}]},
  {q:"Pourquoi remplacer une courroie qui paraît encore bonne ?",o:[
   {t:"Le caoutchouc vieillit : on la change au kilométrage ou à l'âge prévu par le constructeur",r:'ok',e:"Même belle à l'œil, une courroie trop vieille peut casser."},
   {t:"Pour faire du chiffre",r:'meh',e:"Non : le caoutchouc vieillit, la casse peut détruire le moteur."},
   {t:"On ne la change que quand elle est cassée",r:'ko',c:2500,fx:"CLAC !",e:"Trop tard : sur un moteur à interférence, la casse détruit soupapes et pistons."}]}],
 purge:[
  {q:"Pourquoi le liquide de frein doit-il être remplacé régulièrement ?",o:[
   {t:"Il absorbe l'humidité : il peut bouillir au freinage",r:'ok',e:"Son point d'ébullition baisse et il perd ses qualités anticorrosion : pédale molle, perte d'efficacité."},
   {t:"Il s'évapore dans le bocal",r:'meh',e:"Non : il absorbe l'eau, son point d'ébullition baisse."},
   {t:"Il change de couleur, c'est juste esthétique",r:'meh',e:"Non : c'est une question de sécurité, il absorbe l'humidité."}]},
  {q:"Pourquoi faut-il purger après une intervention sur le circuit ?",o:[
   {t:"L'air dans le circuit rend la pédale molle",r:'ok',e:"L'air se comprime : la pédale s'enfonce sans bien freiner."},
   {t:"Pour nettoyer les étriers",r:'meh',e:"Non : on purge pour chasser l'air, qui rend la pédale molle."},
   {t:"Pour faire baisser le niveau du bocal",r:'meh',e:"Non : on chasse l'air du circuit."}]},
  {q:"À quoi sert un maître-cylindre tandem ?",o:[
   {t:"À alimenter deux circuits avec la même pression",r:'ok',e:"Si un circuit fuit, l'autre continue de freiner."},
   {t:"À doubler la pression sur les roues avant",r:'meh',e:"Non : il alimente deux circuits avec la même pression."},
   {t:"À remplacer le servofrein",r:'meh',e:"Non : le servofrein assiste, le tandem alimente deux circuits."}]},
  {q:"Au maître-cylindre tandem, le circuit primaire fuit. Que se passe-t-il ?",o:[
   {t:"Seul le circuit secondaire freine, avec une course de pédale plus longue",r:'ok',e:"Le piston primaire vient en appui sur le piston secondaire."},
   {t:"Plus aucune roue ne freine",r:'meh',e:"Non : le circuit secondaire freine encore."},
   {t:"Rien ne change",r:'meh',e:"Non : on perd un circuit et la course de pédale s'allonge."}]},
  {q:"L'orifice de compensation du maître-cylindre est bouché. Conséquence ?",o:[
   {t:"La pression ne retombe plus : les freins restent serrés et chauffent",r:'ok',e:"Au repos, cet orifice relie la chambre au réservoir pour laisser repartir le liquide."},
   {t:"La pédale devient molle",r:'meh',e:"Non : la pression ne retombe plus, les freins restent serrés."},
   {t:"Le bocal déborde",r:'meh',e:"Non : les freins restent serrés et chauffent."}]},
  {q:"Pédale de frein très dure, moteur tournant. Que suspectes-tu ?",o:[
   {t:"Le servofrein ou sa source de dépression",r:'ok',e:"Durite percée ou débranchée, clapet anti-retour, pompe à vide ou membrane percée."},
   {t:"De l'air dans le circuit",r:'meh',e:"Non : l'air rend la pédale molle, pas dure."},
   {t:"Des plaquettes neuves",r:'meh',e:"Non : une pédale dure moteur tournant vient de l'assistance."}]}]
};
function withTech(id,steps){const bank=[...(TECH[id]||[])].sort(()=>Math.random()-.5),out=[];let k=0;
  steps.forEach((st,j)=>{out.push({...st,n:j+1});if((j+1)%4===0&&j<steps.length-1&&k<bank.length){const t=bank[k++];out.push({...t,tag:'TECHNO',tech:true,n:null,ctx:'Question de technologie.',o:t.o})}});
  return out}
function start(id){
  eclStop();sc=SCEN.find(s=>s.id===id);CTV={};STEPS=insertEcl(withTech(sc.id,sc.steps)).map(st=>{if(st.gen)st={...st,...st.gen()};return {...st,o:[...st.o].sort(()=>Math.random()-.5)}});
  i=0;pts=0;cost=0;firstTry=0;hintsUsed=0;shopSel=new Set();shopOrd=[];shopOK=0;shopRes='';shopDone=!SHOP[sc.id];STEPS.started=shopDone;lives=maxLives=level==='pro'?1:3;menuMode=false;inHand=null;docTab=0;
  $('title').textContent=sc.name;
  panel.innerHTML=`${tfp?`<p class="chip blocchip">Bloc ${sc.bloc} TFP MA · ${esc(sc.comp)}</p>`:''}<div class="bar"><i id="bar"></i></div><div class="tag" id="tag"></div><h2 id="q"></h2><p class="ctx" id="ctx"></p>
   ${level==='pro'?`<div class="probar"><button class="pb" id="bServ">Servante d'outils</button><button class="pb" id="bOrdi">Ordinateur atelier</button></div><p class="chip" id="inhand">Aucun outil en main</p>`:''}
   <div id="hintW"></div><div class="opts" id="opts"></div><div class="fb" id="fhint"></div><div class="fb" id="fb"></div><button class="next" id="next">Étape suivante →</button>
   <button class="back" id="back">← Menu des missions</button>
   <p class="note">Version 16 du jeu. Coûts de casse fictifs, pour le jeu. Couples de serrage, quantités et références : toujours dans la documentation constructeur. ${sc.id==='distrib'?"Moteur : TU3JP de l'atelier (C3 / 206).":"Véhicule : Peugeot 208 de l'atelier."}</p>`;
  shopDone?show():shop();
}
function show(){
  eclStop();const st=STEPS[i];tried=false;helped=false;$('fhint').className='fb';$('hintW').innerHTML='';
  if(st.eclate){phase='ecl';$('shot').hidden=true;setState({w:0,up:1},'close');$('tag').textContent=`Étape ${i+1} — ${st.tag}`;$('q').textContent=st.q;$('ctx').textContent=st.ctx;
    $('fb').className='fb';$('next').className='next';eclStart();hud();return}if(!st.tech)setState(st.s,st.v);
  if(!st.tech&&!st.img&&IMGS[sc.id]&&IMGS[sc.id].includes(st.n))st.img=`./${sc.id}-${String(st.n).padStart(2,'0')}.jpg`;
  const shot=$('shot');if(!st.tech){shot.classList.remove('orbit');shot.onerror=()=>shot.hidden=true;if(st.img){shot.src=st.img;shot.hidden=false;shot.style.animation='none';void shot.offsetWidth;shot.style.animation=''}else shot.hidden=true;}
  if(!st.tech&&st.v==='bench')setBench(st.bench||['Ø266×12','Ø283×26 V','Ø266×22 V'],sc.id==='freins'?'DISQUE':sc.id==='vidange'?'HUILE':'BATTERIE');
  P=level==='pro'&&!st.tech?(PRO[sc.id]||{})[st.n]||{}:{};
  if(P.val&&!P.vo)P.vo=[...P.val.o].sort(()=>Math.random()-.5);
  $('tag').textContent=st.tech?'Question de techno':`Étape ${i+1} — ${st.tag}`;$('q').textContent=P.pq||st.q;$('ctx').textContent=P.pctx||st.ctx;
  phase=P.tool&&inHand!==P.tool?'tool':'choice';toolChip();
  renderOpts();if(st.inst)instStart(st.inst);
  $('fb').className='fb';$('next').className='next';hud();
  if(window.scrollY>0)panel.scrollIntoView({block:'start'});
}
/* ===== MODE PRO : servante d'outils + ordinateur atelier ===== */
const TOOLS=[
 ['Tiroir 1 — Clés',[['croix','Clé démonte-roue en croix'],['choc','Clé à choc pneumatique'],['dynamo','Clé dynamométrique'],['cliquet','Cliquet + douilles'],['oeil','Clé à œil / douille 6 pans'],['plate10','Clé plate de 10'],['molette','Clé à molette'],['filtre','Clé à filtre à huile']]],
 ['Tiroir 2 — Mesure et outils spécifiques',[['palmer','Palmer à disque'],['comparateur','Comparateur à cadran + support magnétique'],['testeur','Crayon testeur de liquide de frein'],['reglet','Réglet'],['repousse','Repousse-piston'],['multimetre','Multimètre'],['crochet',"Crochet d'étrier"],['pinceress','Pince à ressorts de frein'],['purgeur','Appareil de purge'],['tuyau','Tuyau transparent + flacon'],['piges','Piges de calage moteur']]],
 ['Tiroir 3 — Frappe et produits',[['maillet','Maillet'],['marteau','Marteau'],['tournevis','Tournevis plat'],['pince','Pince multiprise'],['brosse','Brosse métallique'],['nettoyant','Nettoyant frein'],['degrippant','Dégrippant'],['pate','Pâte spéciale freins'],['graisse','Graisse']]],
 ['Tiroir 4 — Protection',[['epi','Gants + lunettes'],['housse',"Housse d'aile"]]]
];
const TOOLNAME=Object.fromEntries(TOOLS.flatMap(d=>d[1]));
/* Par mission et par numéro d'étape : outil à prendre, question remplacée, valeur à trouver dans l'ordinateur */
const PRO={
 controle:{2:{tool:'palmer'},6:{tool:'comparateur'},9:{tool:'testeur'}},
 freins:{
  1:{tool:'croix'},
  3:{tool:'palmer',val:{q:"Tu mesures 19,6 mm sur la piste. Cherche la cote mini dans l'ordinateur : que décides-tu ?",o:[
    {t:"Je remplace le disque",r:'ok',e:"19,6 mm est sous l'épaisseur mini de la doc (20 mm) : remplacement obligatoire."},
    {t:"Je le garde, il reste de l'épaisseur",r:'ko',c:0,fx:'DANGER !',e:"Sous la cote mini, le disque chauffe trop et peut se fissurer."}]}},
  4:{tool:'cliquet'},
  6:{tool:'maillet'},
  7:{tool:'brosse'},
  8:{pq:"Quel disque prends-tu ? Cherche la référence dans l'ordinateur.",pctx:"Trois cartons sur l'établi."},
  10:{tool:'nettoyant'},
  11:{tool:'repousse'},
  12:{tool:'pate'},
  13:{tool:'dynamo',val:{q:"Quel couple règles-tu sur la clé pour les vis de guidage ? (voir l'ordinateur)",o:[
    {t:"30 N·m",r:'ok',e:"Valeur de la doc pour les vis de guidage."},
    {t:"105 N·m",r:'ko',c:240,fx:'CRAC !',e:"C'est le couple du support d'étrier (chape) : la vis de guidage casse ou arrache son filetage."},
    {t:"8 N·m",r:'ko',c:300,fx:'DANGER !',e:"Beaucoup trop faible : la vis se desserre en roulant."}]}},
  14:{tool:'dynamo',val:{q:"Quel couple règles-tu pour les écrous de roue ? (voir l'ordinateur)",o:[
    {t:"100 N·m",r:'ok',e:"Valeur de la doc pour les roues."},
    {t:"250 N·m",r:'ko',c:130,fx:'CRAC !',e:"Goujons étirés, ils peuvent casser."},
    {t:"40 N·m",r:'ko',c:500,fx:'DANGER !',e:"La roue peut se desserrer en roulant."}]}}
 },
 vidange:{
  2:{pq:"Quelle huile prends-tu ? Cherche la préconisation dans l'ordinateur.",pctx:"Trois bidons sur l'établi."},
  4:{tool:'oeil'},
  6:{tool:'dynamo'},
  7:{tool:'filtre'},
  10:{val:{q:"Quelle quantité verses-tu, filtre compris ? (voir l'ordinateur)",o:[
    {t:"3,5 litres",r:'ok',e:"Capacité de la doc, puis ajustage à la jauge."},
    {t:"5,0 litres",r:'ko',c:700,fx:'FUMÉE !',e:"Beaucoup trop d'huile pour ce petit 3 cylindres."},
    {t:"2,0 litres",r:'ko',c:1500,fx:'BOUM !',e:"Pas assez d'huile : lubrification insuffisante."}]}}
 },
 tambour:{
  2:{tool:'maillet'},
  4:{tool:'nettoyant'},
  5:{tool:'pinceress'}
 },
 distrib:{
  4:{tool:'cliquet'},
  5:{tool:'piges'},
  10:{tool:'dynamo'}
 },
 purge:{
  3:{tool:'purgeur'},
  5:{tool:'oeil'},
  6:{tool:'tuyau'}
 },
 batterie:{
  2:{tool:'epi'},
  3:{tool:'plate10'},
  6:{pq:"Quelle batterie prends-tu ? Cherche la batterie d'origine dans l'ordinateur.",pctx:"Trois batteries sur l'établi."},
  9:{tool:'plate10'}
 }
};
/* Ordinateur atelier : valeurs d'EXEMPLE pour le jeu */
/* Ordinateur atelier : Peugeot 208 FJ-254-ZL de l'atelier.
   Statut de chaque valeur : A = fichiers de l'atelier ; W = trouvée sur internet (catalogues pièces, guides), à confirmer sur ServiceBox ; S = à relever sur ServiceBox */
const VEH="Peugeot 208 FJ-254-ZL · 1.2 PureTech 110 EB2ADT (HNP) · BVA6 Stop & Start · VIN VF3CCHNPNKT077925";
const DOC={
 controle:{tabs:[['Contrôles freins',[['Épaisseur mini du disque','20 mm','W'],['Voile maxi du disque','à relever (0,05 mm dans le jeu : exemple)','S'],['Liquide de frein','DOT 4','W'],['Eau dans le liquide','selon la notice du testeur','A']]]]},
 freins:{tabs:[
  ['Freins avant',[['Type de disque','Ventilé','W'],['Dimensions disque neuf','Ø 266 × 22 mm','W'],['Épaisseur mini du disque','20 mm','W'],['Épaisseur mini garniture plaquette','à relever','S'],['Liquide de frein','DOT 4','W']]],
  ['Couples de serrage',[['Vis de guidage étrier','30 N·m','W'],["Vis de support d'étrier (chape)",'105 N·m','W'],['Vis de roue','100 N·m','W'],['Vis de maintien du disque','10 N·m','W']]]]},
 vidange:{tabs:[
  ['Lubrification',[['Huile préconisée','0W-30 — norme PSA B71 2312','W'],['Capacité avec filtre','3,5 L','W'],['Contenance du filtre','0,5 L','W']]],
  ['Couples de serrage',[['Bouchon de vidange','à relever','S'],['Filtre à huile','à relever (indication du filtre ou ServiceBox)','S']]]]},
 tambour:{tabs:[
  ['Freins arrière',[['Type','Tambour, rattrapage d\'usure automatique','W'],['Diamètre intérieur maxi du tambour','à relever','S'],['Épaisseur mini des garnitures','à relever','S']]],
  ['Frein à main',[['Méthode de réglage','à relever (nombre de crans)','S']]]]},
 distrib:{tabs:[
  ['Distribution',[['Moteur','TU3JP 1.4 essence (KFV / KFW)','A'],['Entraînement','Courroie crantée','A'],['Piges de calage','à relever (vilebrequin et arbre à cames)','S'],['Périodicité de remplacement','à relever (plan d\'entretien)','S']]],
  ['Couples de serrage',[['Vis du galet tendeur','à relever','S'],['Vis de poulie de vilebrequin','à relever (vis neuve, couple + angle selon doc)','S'],['Support moteur','à relever','S']]]]},
 purge:{tabs:[
  ['Liquide de frein',[['Norme','DOT 4','W'],['Ordre de purge des roues','à relever','S'],['Purge du bloc ABS','À la valise si de l\'air est entré dans le bloc','W']]],
  ['Couples de serrage',[['Vis de purge','à relever','S']]]]},
 batterie:{tabs:[
  ['Batterie',[['Tension','12 V','A'],['Capacité','70 Ah','W'],['Courant de démarrage (EN)','760 A','W'],['Technologie','AGM (Stop & Start)','W'],['Après remplacement','Déclarer la batterie à l\'outil de diagnostic','W']]],
  ['Couples de serrage',[['Cosses de batterie','à relever','S'],['Bride de maintien','à relever','S']]]]}
};

const VEH_TU="Moteur TU3JP 1.4 essence de l'atelier · Citroën C3 DZ-638-XJ (KFV) / Peugeot 206 DL-792-JJ (KFW)";
let phase='choice',P={},inHand=null,docTab=0;
function modal(html){let m=$('modal');if(!m){m=document.createElement('div');m.id='modal';m.className='modal';document.body.appendChild(m);m.addEventListener('click',onModal)}m.innerHTML=`<div class="win" role="dialog" aria-modal="true">${html}</div>`;m.hidden=false;m.querySelector('button')?.focus()}
function closeModal(){const m=$('modal');if(m)m.hidden=true}
function servante(msg=''){
  modal(`<div class="wh"><b>Servante d'outils</b><button class="x" data-x>Fermer</button></div>
   ${msg?`<div class="fb show bad">${msg}</div>`:''}
   ${inHand?`<p class="ctx">En main : <b>${TOOLNAME[inHand]}</b></p>`:''}
   ${TOOLS.map((d,n)=>`<details class="drawer"${n===0?' open':''}><summary>${d[0]}</summary><div class="tg">${d[1].map(([id,name])=>`<button class="tool" data-t="${id}">${name}</button>`).join('')}</div></details>`).join('')}`);
}
function ordi(){
  const D=DOC[sc.id],ST={A:'Fichier atelier',W:'À confirmer ServiceBox',S:'À relever ServiceBox'};
  modal(`<div class="wh"><b>Ordinateur atelier</b><button class="x" data-x>Fermer</button></div>
   <div class="pc"><div class="pcveh">Documentation technique · ${sc.id==='distrib'?VEH_TU:VEH}</div>
   <div class="pctabs">${D.tabs.map((t,n)=>`<button class="pct${n===docTab?' on':''}" data-d="${n}">${t[0]}</button>`).join('')}</div>
   <table>${D.tabs[docTab][1].map(r=>`<tr><td>${r[0]}</td><td><b>${r[1]}</b><br><small class="st st${r[2]}">${ST[r[2]]}</small></td></tr>`).join('')}</table>
   <p class="pcnote">Pour le jeu. Les valeurs « à confirmer » viennent de catalogues de pièces et de guides trouvés sur internet : à vérifier sur ServiceBox avec le VIN avant de s'en servir en atelier.</p></div>`);
}
function onModal(e){
  if(e.target.id==='modal'||e.target.closest('[data-x]'))return closeModal();
  const d=e.target.closest('[data-d]');if(d){docTab=+d.dataset.d;return ordi()}
  const t=e.target.closest('[data-t]');if(t)return takeTool(t.dataset.t);
}
function takeTool(id){
  if(phase!=='tool'){inHand=id;closeModal();return toolChip()}
  if(id===P.tool){inHand=id;phase='choice';closeModal();sound(false);toolChip();renderOpts();return}
  tried=true;pts=Math.max(0,pts-3);hud();sound(true);
  servante(`<strong>Pas le bon outil</strong>« ${TOOLNAME[id]} » ne convient pas pour ce geste. Remets-le dans la servante et choisis-en un autre.`);
}
function toolChip(){const c=$('inhand');if(c)c.textContent=inHand?`Outil en main : ${TOOLNAME[inHand]}`:'Aucun outil en main'}

/* ===== CLASSEMENT ===== */
let player=store.get('atelier-player2')||{first:'',last:''},rkM='freins',rkL='apprenti';
const SCORE_URL=(window.ATELIER_CONFIG&&window.ATELIER_CONFIG.scoreUrl)||'';
function savePlayer(silent){
  const f=$('pFirst'),l=$('pLast');if(!f)return true;
  player={first:f.value.trim().slice(0,20),last:l.value.trim().slice(0,25)};store.set('atelier-player2',player);
  if(silent)return true;
  for(const el of [f,l]){el.classList.toggle('err',!el.value.trim())}
  if(!player.first){f.focus();return false}
  if(!player.last){l.focus();return false}
  return true;
}
function sendScore(d){
  d.date=new Date().toLocaleDateString('fr-FR');
  const loc=store.get('atelier-scores')||[];loc.push(d);store.set('atelier-scores',loc.slice(-200));
  if(SCORE_URL)try{fetch(SCORE_URL,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain'},body:JSON.stringify(d)})}catch(e){}
}
async function loadScores(){
  if(SCORE_URL){try{const r=await fetch(SCORE_URL+(SCORE_URL.includes('?')?'&':'?')+'t='+Date.now());const j=await r.json();if(Array.isArray(j))return{list:j,shared:true}}catch(e){}}
  return{list:store.get('atelier-scores')||[],shared:false};
}
async function ranking(){
  menuMode=true;$('title').textContent='Classement';{const sh=$('shot');sh.src='./accueil.jpg';sh.hidden=false;sh.classList.add('orbit')}
  panel.innerHTML=`<div class="tag">Classement des joueurs</div><h2>Qui est le meilleur mécano ?</h2><p class="ctx">Chargement…</p>`;
  const {list,shared}=await loadScores();
  const best={};
  list.filter(d=>d.mission===rkM&&d.niveau===rkL&&(d.nom||d.prenom)).forEach(d=>{const k=((d.prenom||'')+'|'+(d.nom||'')).toLowerCase();const b=best[k];const sc=(+d.note)*1e6+(+d.points)*1e3-(+d.casse);if(!b||sc>b.sc)best[k]={...d,sc}});
  const rows=Object.values(best).sort((a,b)=>b.sc-a.sc).slice(0,50);
  panel.innerHTML=`<div class="tag">Classement des joueurs</div><h2>Qui est le meilleur mécano ?</h2>
   <div class="lvl">${SCEN.map(s=>`<button class="lv${s.id===rkM?' on':''}" data-rm="${s.id}">${({freins:'Disques',vidange:'Vidange',batterie:'Batterie',tambour:'Tambours',purge:'Purge',distrib:'Distribution',controle:'Contrôles'})[s.id]}</button>`).join('')}</div>
   <div class="lvl"><button class="lv${rkL==='apprenti'?' on':''}" data-rl="apprenti">Débutant</button><button class="lv${rkL==='pro'?' on':''}" data-rl="pro">Pro</button></div>
   ${rows.length?`<table class="rank"><thead><tr><th>#</th><th>Joueur</th><th>Note</th><th>Casse</th></tr></thead><tbody>${rows.map((d,k)=>`<tr${d.prenom===player.first&&d.nom===player.last?' class="me"':''}><td>${k+1}</td><td><b>${esc(d.prenom||'')} ${esc(d.nom||'')}</b><br><small>${esc(d.date||'')}</small></td><td><b>${esc(d.note)}/20</b><br><small>${esc(d.points)} pts</small></td><td>${(+d.casse).toLocaleString('fr-FR')} €</td></tr>`).join('')}</tbody></table>`:'<p class="ctx">Pas encore de score pour cette mission et ce niveau.</p>'}
   <p class="note">${shared?'Classement partagé : meilleur score de chaque joueur.':'Classement de ce téléphone seulement (le classement partagé n\'est pas encore branché).'}</p>
   <button class="lnk" id="rkReset" style="margin:6px 0">${rkResetAsk?'Confirmer : effacer tous les scores de ce téléphone':'Effacer mes scores sur ce téléphone'}</button>
   <button class="back" id="back">← Menu des missions</button>`;
}
let rkResetAsk=false;
function resetLocal(){if(!rkResetAsk){rkResetAsk=true;return ranking()}rkResetAsk=false;
  try{Object.keys(localStorage).filter(k=>k.startsWith('atelier-best-')||k==='atelier-scores').forEach(k=>localStorage.removeItem(k))}catch(e){}ranking()}
function sound(bad){
  try{audio=audio||new AudioContext();const t=audio.currentTime;
    if(bad){const n=audio.createBufferSource(),b=audio.createBuffer(1,audio.sampleRate*.5,audio.sampleRate),d=b.getChannelData(0);for(let j=0;j<d.length;j++)d[j]=(Math.random()*2-1)*(1-j/d.length)**2;n.buffer=b;const f=audio.createBiquadFilter();f.type='lowpass';f.frequency.value=900;n.connect(f).connect(audio.destination);n.start(t)}
    else{[660,880].forEach((fq,k)=>{const o=audio.createOscillator(),gn=audio.createGain();o.frequency.value=fq;gn.gain.setValueAtTime(.15,t+k*.1);gn.gain.exponentialRampToValueAtTime(.001,t+k*.1+.25);o.connect(gn).connect(audio.destination);o.start(t+k*.1);o.stop(t+k*.1+.3)})}
  }catch(e){}
  try{navigator.vibrate&&navigator.vibrate(bad?[120,60,200]:30)}catch(e){}
}
function fx(txt,bad){
  const f=$('flash');f.className='flash';void f.offsetWidth;f.className='flash on '+(bad?'bad':'good');$('flashTxt').textContent=txt;
  if(bad){shake=0.6;
    if(/SPLASH|PSCHHH|GLISSE|PLIC|POLLUTION/.test(txt))burst(0x8a5a14,60,0.8);
    else if(/FLAMMES/.test(txt))burst(0xff4a10,70,0.6);
    else if(/ZAP/.test(txt))burst(0x9fd8ff,70,1.2);
    else if(/FUMÉE/.test(txt))burst(0xbbbbbb,60,0.4);
    else if(/CRAC|BOUM|SCRITCH|VOIL|AÏE/.test(txt))burst(0xffa030,60,1);
  }
}
function renderOpts(){
  const st=STEPS[i];
  if(phase==='tool'){const hw0=$('hintW');if(hw0)hw0.innerHTML='';$('opts').innerHTML=`<div class="need"><p>Avant ce geste, prends le bon outil.</p><button class="pb" id="bServ2">Ouvrir la servante</button></div>`;return}
  const list=phase==='val'?P.vo:st.o;
  const hw=$('hintW');if(hw)hw.innerHTML=helped?'':hintBtn();
  $('opts').innerHTML=(phase==='val'?`<p class="vq">${P.val.q}</p>`:'')+list.map((o,k)=>`<button class="opt" data-k="${k}">${o.t}</button>`).join('');
}
function pick(k){
  const st=STEPS[i],list=phase==='val'?P.vo:st.o,o=list[k],btn=$('opts').querySelectorAll('.opt')[k],fb=$('fb');
  if(o.r==='ok'&&phase==='choice'&&P.val){
    fb.className='fb show good';fb.innerHTML=`<strong>Bon geste !</strong>${o.e}`;sound(false);
    phase='val';renderOpts();return;
  }
  if(o.r==='ok'){
    if(!tried){pts+=helped?5:10;firstTry+=helped?0.5:1}$('bHint')?.remove();
    $('opts').querySelectorAll('.opt').forEach(b=>b.disabled=true);btn.classList.add('right');
    fb.className='fb show good';fb.innerHTML=`<strong>${st.tech?'Bonne réponse !':'Bon geste !'}</strong>${o.e}${st.tech&&animKey(st.q)?`<button class="pb anb" data-anim="${animKey(st.q)}">▶ Voir l'animation en coupe</button>`:''}`;
    fx('OK !',false);sound(false);$('next').className='next show';
    $('next').textContent=i===STEPS.length-1?'Voir le bilan →':'Étape suivante →';
  }else{
    tried=true;btn.disabled=true;btn.classList.add('wrong');cost+=o.c||0;
    if(o.r==='ko'){lives--;fx(o.fx||'CRAC !',true);sound(true)}else{pts=Math.max(0,pts-3)}
    fb.className='fb show bad';fb.innerHTML=`<strong>${o.r==='ko'?'Casse'+(o.c?` : ${o.c.toLocaleString('fr-FR')} € pour le garage`:''):st.tech?'Pas la bonne réponse':'Pas le bon geste'}</strong>${o.e} Choisis une autre solution.`;
    hud();if(lives<=0)return setTimeout(()=>end(true),1400);
  }
  hud();
}
function end(fired){
  eclStop();const nb=STEPS.length+(SHOP[sc.id]?1:0),note=Math.round((firstTry+shopOK)/nb*20);
  if(!fired){const key='atelier-best-'+sc.id+'-'+level,b=store.get(key);if(!b||note>b.note)store.set(key,{note,cost})}
  sendScore({prenom:player.first,nom:player.last,mission:sc.id,niveau:level,note:fired?0:note,points:pts,casse:cost,termine:!fired});
  menuMode=false;$('shot').hidden=true;setState({w:1,up:0},'standG');const xpG=fired?0:Math.max(0,pts);
  panel.innerHTML=`${xpG?xpCard():''}<div class="tag">${esc(sc.name)} · niveau ${level==='pro'?'Pro':'Débutant'}</div>
   <h2>${fired?'Le patron te convoque : trop de casse !':'Note : '+note+' / 20'}</h2>
   ${tfp?`<p class="ctx">Bloc ${sc.bloc} du TFP MA : <b>${esc(BLOCS[sc.bloc])}</b><br>Compétence travaillée : ${esc(sc.comp)}</p>`:''}
   <p class="ctx">${SHOP[sc.id]?`Magasin : <b>${esc(shopRes||'non fait')}</b><br>`:''}Bons gestes du premier coup : <b>${(firstTry+shopOK).toLocaleString('fr-FR')} / ${nb}</b>${hintsUsed?` (${hintsUsed} aide${hintsUsed>1?'s':''} du formateur)`:''}<br>Points : <b>${pts}</b><br>Coût des casses pour le garage : <b>${cost.toLocaleString('fr-FR')} €</b></p>
   <p class="ctx">${fired?'Tu as perdu tous tes jokers avant la fin. Relis les explications et recommence !':cost===0?'Aucune casse : le client repart en sécurité et le patron est content.':'Chaque euro de casse, c\'est le garage qui le paie. Recommence pour faire mieux !'}</p>
   ${xpG?`<p class="ctx">XP gagnés : <b>+${xpG} XP</b></p>`:''}
   <button class="next show" id="again">Recommencer cette intervention</button>
   <button class="pb" id="bRank">Voir le classement</button>
   <button class="back" id="back">← Menu des missions</button>`;
  i=STEPS.length;hud();
  if(xpG)setTimeout(()=>xpAdd(xpG),300);
}
panel.addEventListener('click',e=>{
  if(e.target.closest('#bServ,#bServ2'))return servante();
  if(e.target.closest('#bOrdi'))return ordi();
  if(e.target.closest('#bHint'))return askHint();
  const sh=e.target.closest('[data-shop]');if(sh&&!sh.disabled){const k=+sh.dataset.shop;shopSel.has(k)?shopSel.delete(k):shopSel.add(k);return shop()}
  if(e.target.closest('#shopGo'))return shopValidate();
  const ec=e.target.closest('[data-ecl]');if(ec&&!ec.disabled)return eclTake(ec.dataset.ecl);
  const an=e.target.closest('[data-anim]');if(an)return animOpen(an.dataset.anim);
  if(e.target.closest('#bQuiz'))return qzMap();
  const qa=e.target.closest('[data-qa]');if(qa&&!qa.disabled)return qzPick(+qa.dataset.qa);
  const qz=e.target.closest('[data-qz]');if(qz&&!qz.disabled)return qzStart(+qz.dataset.qz);
  if(e.target.closest('#qzNext')){if(QS.n<4){QS.n++;return qzQ()}return qzEnd()}
  if(e.target.closest('#qzMapB'))return qzMap();
  const o=e.target.closest('.opt');if(o&&!o.disabled)return pick(+o.dataset.k);
  const c=e.target.closest('.card');if(c){if(!savePlayer())return;return start(c.dataset.s)}
  if(e.target.closest('#bRank')){savePlayer(true);return ranking()}
  const rf=e.target.closest('[data-rm],[data-rl]');if(rf){if(rf.dataset.rm)rkM=rf.dataset.rm;if(rf.dataset.rl)rkL=rf.dataset.rl;return ranking()}
  if(e.target.closest('#rkReset'))return resetLocal();
  if(e.target.closest('#tfpIn')){tfpAsk=true;tfpErr='';menu();setTimeout(()=>$('tfpCode')?.focus(),50);return}
  if(e.target.closest('#tfpOk'))return tfpTry();
  if(e.target.closest('#tfpOut')){tfp=false;blocF=0;store.set('atelier-tfp',false);return menu()}
  const bb=e.target.closest('[data-b]');if(bb){blocF=+bb.dataset.b;return menu()}
  const l=e.target.closest('.lv');if(l){level=l.dataset.l;store.set('atelier-level',level);return menu()}
  if(e.target.closest('#next')&&!STEPS.started){STEPS.started=true;return show()}
  if(e.target.closest('#next')){i++;return i<STEPS.length?show():end(false)}
  if(e.target.closest('#again'))return start(sc.id);
  if(e.target.closest('#back'))return menu();
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
try{if('serviceWorker' in navigator&&location.hostname.endsWith('github.io')){let rl=false;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(rl)return;rl=true;location.reload()});navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{r.update();document.addEventListener('visibilitychange',()=>{if(!document.hidden)r.update()})})}}catch(e){}

/* ===================== FORMATEUR, BOUTIQUE, VUE ÉCLATÉE, ANIMATIONS ===================== */
/* --- 1. Le formateur (aide si besoin) --- */
const HINT_TAG=[
 [/^(Sécurité|EPI)$/,"Sécurité d'abord : la tienne, celle des collègues, puis celle du véhicule."],
 [/^Préparation$/,"Pense à ce qui est plus facile et plus sûr à faire avant de lever ou de démonter."],
 [/^Levage$/,"Le constructeur indique où lever : cherche les points prévus pour ça."],
 [/^Contrôle$/,"Un contrôle, ça se mesure et ça se compare à une valeur de la doc. Et si quelque chose cloche, on cherche la cause."],
 [/^(Contrôle final|Restitution|Fin|Remise en service|Fin de purge)$/,"Avant de rendre la voiture, demande-toi : est-ce que tout fonctionne et est-ce que c'est sûr pour le client ?"],
 [/^(Pièces|Produit|Kit neuf|Disque neuf)$/,"On prend ce qu'indiquent l'OR et la doc constructeur, pas « à peu près »."],
 [/^(Remontage|Roue|Bouchon|Tension|Cosses|Filtre)$/,"Serrage, joint, tension : tout se fait avec la méthode et les valeurs du constructeur."],
 [/^(Environnement|Déchets|Récupération|Incident)$/,"Chaque produit a sa filière de récupération à l'atelier, et certains produits attaquent la peinture."],
 [/^(Débranchement|Branchement|Outillage)$/,"Pense au court-circuit : la clé qui touche la carrosserie, c'est la masse."],
 [/^(Calage|Piges)$/,"Le calage se fait sur les repères et avec les piges de la méthode, jamais « à l'œil »."],
 [/^Documentation$/,"Les valeurs ne s'inventent pas : elles viennent de la doc."],
 [/^Ordre$/,"Pense à la longueur des canalisations depuis le maître-cylindre."],
 [/.*/,"Prends le geste qui ne force rien et qui ne crée pas un nouveau problème. Dans le doute : la méthode constructeur."]];
const HINT_MAX_PRO=2;let hintsUsed=0,helped=false;
const FORMA_SVG=`<svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true"><circle cx="24" cy="24" r="23" fill="#2a2e34" stroke="#f0892b" stroke-width="2"/><circle cx="24" cy="19" r="8" fill="#e0b48f"/><path d="M15 16c1-6 17-6 18 0l-2 1c-3-3-11-3-14 0z" fill="#3b2a1e"/><path d="M10 40c2-9 26-9 28 0" fill="#5b6068"/><path d="M19 32l5 5 5-5" fill="none" stroke="#f0892b" stroke-width="3"/></svg>`;
function hintBtn(){const st=STEPS[i];if(st.eclate||phase!=='choice')return '';
  const left=level==='pro'?HINT_MAX_PRO-hintsUsed:9;
  return `<button class="hintb" id="bHint"${left<=0?' disabled':''}>${FORMA_SVG}<span><b>Demander au formateur</b><small>${level==='pro'?`Aides restantes : ${Math.max(0,left)} · `:''}l'étape ne rapporte alors que la moitié des points</small></span></button>`}
function askHint(){
  const st=STEPS[i];if(helped||phase!=='choice')return;if(level==='pro'&&hintsUsed>=HINT_MAX_PRO)return;
  helped=true;hintsUsed++;
  const txt=st.tech?"Reprends ton cours de techno : élimine d'abord ce qui ne tient pas debout.":HINT_TAG.find(([re])=>re.test(st.tag))[1];
  const btns=[...$('opts').querySelectorAll('.opt')],wrong=btns.map((b,k)=>({b,o:st.o[k]})).filter(x=>x.o.r!=='ok'&&!x.b.disabled);
  let barre='';if(wrong.length>1){const w=wrong.find(x=>x.o.r==='ko')||wrong[0];w.b.disabled=true;w.b.classList.add('barre');barre=' Et j\'ai barré une réponse qui ne va pas.'}
  const h=$('fhint');h.className='fb show hint';h.innerHTML=`<strong>${FORMA_SVG} Jonathan, ton formateur :</strong>« ${txt} »${barre}`;
  const hb=$('bHint');if(hb)hb.remove();
}

