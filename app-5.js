    hud:[$('title').textContent,'Étape '+$('hStep').textContent,'Points '+$('hPts').textContent,'Casse '+$('hCost').textContent,'Joker '+$('hLives').textContent]};
}
function vrBuild(){
  VR.dirty=false;const S=vrRead();
  if(VR.ui){VR.scene.remove(VR.ui);vrDispose(VR.ui)}
  const ui=new THREE.Group();VR.ui=ui;VR.items=[];
  /* panneau image (photo de l'étape ou atelier 3D) */
  const imgMat=new THREE.MeshBasicMaterial({color:0xffffff});
  if(S.img){let t=VR.tex[S.img];if(!t){t=new THREE.TextureLoader().load(S.img);t.colorSpace=THREE.SRGBColorSpace;t.keep=true;VR.tex[S.img]=t}imgMat.map=t}
  else{if(!VR.rt){VR.rt=new THREE.WebGLRenderTarget(1024,768);VR.rt.texture.colorSpace=THREE.SRGBColorSpace;VR.rt.texture.keep=true}imgMat.map=VR.rt.texture}
  VR.imgLive=!S.img;
  const imgM=new THREE.Mesh(new THREE.PlaneGeometry(1.25,S.img?1.25:0.94),imgMat);imgM.position.set(-0.85,1.62,-2.05);imgM.rotation.y=0.32;ui.add(imgM);
  /* barre d'état */
  {const c=vrCanvas(1024,130),x=c.getContext('2d');x.fillStyle='rgba(15,17,19,.92)';x.fillRect(0,0,1024,130);x.fillStyle='#f0892b';x.fillRect(0,124,1024,6);
   x.font='bold 40px Poppins,Arial,sans-serif';x.fillStyle='#fff';x.textBaseline='middle';x.fillText(S.hud[0],20,36);x.font='bold 32px Poppins,Arial,sans-serif';x.fillStyle='#f0b27a';x.fillText(S.hud.slice(1).join('    '),20,92);
   const m=vrPlane(1.25,0.159,c);m.position.set(-0.85,2.39,-2.05);m.rotation.y=0.32;ui.add(m)}
  /* panneau texte */
  {const c=vrCanvas(1024,640),x=c.getContext('2d');x.fillStyle='rgba(29,32,36,.96)';x.fillRect(0,0,1024,640);x.fillStyle='#f0892b';x.fillRect(0,0,10,640);
   x.textBaseline='top';x.fillStyle='#fff';const lines=S.text.split('\n').map(s=>s.trim()).filter(Boolean);let y=26;
   lines.forEach((l,k)=>{if(y>600)return;const big=l[0]==='#';if(big)l=l.slice(1);const tag=k===0&&!big&&l.length<60;
     x.font=(big?'bold 46px ':tag?'bold 28px ':'34px ')+'Poppins,Arial,sans-serif';x.fillStyle=/^(Casse|Pas le bon|Pas la bonne)/.test(l)?'#ff7b6b':/^(Bon geste|Bonne réponse)/.test(l)?'#6fdc95':tag?'#f0892b':big?'#fff':'#d6d9de';
     y=vrWrap(x,l,32,y,960,big?54:tag?36:42,big?4:5)+8});
   const m=vrPlane(1.5,0.9375,c);m.position.set(0.62,1.95,-2.15);m.rotation.y=-0.12;ui.add(m)}
  /* boutons */
  const btns=[...S.btns.map(b=>({el:b,label:(b.classList.contains('card')?(b.querySelector('b')?.textContent||''):b.textContent).replace(/\s+/g,' ').trim()})),{exit:true,label:'Quitter la VR'}];
  const per=10,pages=Math.ceil((btns.length-1)/per)||1;if(VR.page>=pages)VR.page=0;
  let list=btns.slice(0,-1).slice(VR.page*per,VR.page*per+per);if(pages>1)list.push({more:true,label:`Suite (${VR.page+1}/${pages})`});list.push(btns[btns.length-1]);
  const two=list.length>5,bw=two?0.73:1.5,bh=0.13;
  list.forEach((b,k)=>{const col=two?k%2:0,row=two?Math.floor(k/2):k;
    const el=b.el,cls=el?el.className:'';const dis=el&&el.disabled;
    const bg=/\bright\b/.test(cls)?'#1f8a4c':/\bwrong\b/.test(cls)?'#8f2a22':/\bon\b/.test(cls)?'#f0892b':b.exit?'#3a2422':b.more?'#33373d':'#2a2e34';
    const c=vrCanvas(two?512:1024,96),x=c.getContext('2d');x.fillStyle=bg;x.fillRect(0,0,c.width,96);x.strokeStyle=dis?'#444':'#f0892b';x.lineWidth=4;x.strokeRect(2,2,c.width-4,92);
    x.fillStyle=dis?'#8a8f96':'#fff';x.font='bold '+(two?(b.label.length>34?24:28):(b.label.length>60?32:38))+'px Poppins,Arial,sans-serif';x.textBaseline='middle';x.textAlign='center';
    let s=b.label;while(x.measureText(s).width>c.width-30&&s.length>4)s=s.slice(0,-2);if(s!==b.label)s=s.replace(/.$/,'…');x.fillText(s,c.width/2,48);
    const m=vrPlane(bw,bh,c);m.position.set(0.62+(two?(col?0.385:-0.385):0),1.38-row*(bh+0.03),-2.12);m.rotation.y=-0.12;m.userData={b,dis};ui.add(m);if(!dis)VR.items.push(m)});
  VR.scene.add(ui);
  if(VR.yaw0!==null)ui.rotation.y=VR.yaw0;
}
function vrClick(m){if(!m)return;const b=m.userData.b;sound(false);
  if(b.exit)return vrExit();if(b.more){VR.page++;VR.dirty=true;return}
  VR.page=0;b.el.click();VR.dirty=true}
function vrSetupScene(){
  const s=new THREE.Scene();s.background=new THREE.Color(0x15171a);VR.scene=s;
  const floor=new THREE.Mesh(new THREE.CircleGeometry(6,48),new THREE.MeshBasicMaterial({color:0x1d2024}));floor.rotation.x=-Math.PI/2;s.add(floor);
  const grid=new THREE.GridHelper(12,24,0x3a3f46,0x2a2e34);grid.position.y=0.002;s.add(grid);
  const strip=new THREE.Mesh(new THREE.TorusGeometry(4,0.02,6,64),new THREE.MeshBasicMaterial({color:0xf0892b}));strip.rotation.x=Math.PI/2;strip.position.y=0.01;s.add(strip);
  VR.bg=s.background;
}
function vrRaycast(origin,dir){const rc=new THREE.Raycaster(origin,dir);const h=rc.intersectObjects(VR.items,false);return h.length?h[0].object:null}
function vrHover(m,dt,allowDwell){
  if(m!==VR.hover){if(VR.hover)VR.hover.scale.setScalar(1);VR.hover=m;VR.dwell=0;if(m)m.scale.setScalar(1.05)}
  if(m&&allowDwell){VR.dwell+=dt;if(VR.dwell>=VR_DWELL){VR.dwell=0;const t=m;VR.hover=null;t.scale.setScalar(1);vrClick(t)}}
  if(VR.ring){const p=allowDwell&&m?Math.min(VR.dwell/VR_DWELL,1):0;VR.ring.geometry.dispose();VR.ring.geometry=new THREE.RingGeometry(0.018,0.026,32,1,Math.PI/2,-Math.PI*2*Math.max(p,0.0001));VR.ring.visible=p>0}
}
function vrLiveImage(){if(!VR.imgLive||!VR.rt)return;const old=camera.aspect;camera.aspect=4/3;camera.updateProjectionMatrix();
  VR.r.setRenderTarget(VR.rt);VR.r.render(scene,camera);VR.r.setRenderTarget(null);camera.aspect=old;camera.updateProjectionMatrix()}
function vrFlash(dt){const f=$('flash');if(f&&f.classList.contains('on')&&!VR.flashSeen){VR.flashSeen=true;VR.flash=0.9;VR.flashBad=f.classList.contains('bad')}
  if(f&&!f.classList.contains('on'))VR.flashSeen=false;
  if(VR.flash>0){VR.flash-=dt;const k=Math.max(VR.flash,0)/0.9;VR.scene.background=new THREE.Color(0x15171a).lerp(new THREE.Color(VR.flashBad?0x8a1a12:0x1f6a3c),k*0.8)}else VR.scene.background=VR.bg}
let vrObs=null;
function vrWatch(){vrObs=new MutationObserver(()=>VR.dirty=true);
  [panel,$('shot'),$('flash'),document.querySelector('header')].forEach(n=>n&&vrObs.observe(n,{subtree:true,childList:true,attributes:true,characterData:true}));
  vrObs.observe(document.body,{childList:true});const m=$('modal');if(m)vrObs.observe(m,{subtree:true,childList:true,attributes:true})}
function vrStartCommon(){
  if(!savePlayer())return false;
  VR.on=true;VR.page=0;VR.yaw0=null;vrSetupScene();
  const c=document.createElement('div');c.id='vrLayer';c.style.cssText='position:fixed;inset:0;z-index:9999;background:#000;touch-action:none';document.body.appendChild(c);VR.layer=c;
  VR.r=new THREE.WebGLRenderer({antialias:true});VR.r.setPixelRatio(Math.min(devicePixelRatio,2));VR.r.outputColorSpace=THREE.SRGBColorSpace;c.appendChild(VR.r.domElement);
  VR.r.domElement.style.cssText='width:100%;height:100%;display:block';vrWatch();vrBuild();return true;
}
function vrExit(){
  if(!VR.on)return;VR.on=false;
  if(VR.session){const s=VR.session;VR.session=null;s.end().catch(()=>{})}
  window.removeEventListener('deviceorientation',vrOrient);
  try{if(document.fullscreenElement)document.exitFullscreen()}catch(e){}
  try{screen.orientation.unlock()}catch(e){}
  if(vrObs)vrObs.disconnect();
  if(VR.r){VR.r.setAnimationLoop(null);VR.r.dispose()}if(VR.ui)vrDispose(VR.ui);VR.ui=null;
  if(VR.layer)VR.layer.remove();VR.layer=null;VR.r=null;VR.rt=null;VR.tex={};
}
/* ---- Support téléphone (écran coupé en deux) ---- */
const vrZee=new THREE.Vector3(0,0,1),vrQ1=new THREE.Quaternion(-Math.sqrt(.5),0,0,Math.sqrt(.5)),vrEul=new THREE.Euler();
let vrOri=null;
function vrOrient(e){if(e.alpha==null)return;vrOri={a:e.alpha,b:e.beta,g:e.gamma}}
function vrOriQuat(o){const d=Math.PI/180,sa=((screen.orientation&&screen.orientation.angle)||window.orientation||0)*d;
  vrEul.set(o.b*d,o.a*d,-o.g*d,'YXZ');const q=new THREE.Quaternion().setFromEuler(vrEul);q.multiply(vrQ1);q.multiply(new THREE.Quaternion().setFromAxisAngle(vrZee,-sa));return q}
async function vrCardboard(){
  try{if(typeof DeviceOrientationEvent!=='undefined'&&DeviceOrientationEvent.requestPermission)await DeviceOrientationEvent.requestPermission()}catch(e){}
  if(!vrStartCommon())return;VR.mode='card';
  try{await VR.layer.requestFullscreen({navigationUI:'hide'})}catch(e){}
  try{await screen.orientation.lock('landscape')}catch(e){}
  window.addEventListener('deviceorientation',vrOrient);
  const head=new THREE.Object3D();head.position.set(0,1.6,0);VR.scene.add(head);VR.head=head;
  VR.camL=new THREE.PerspectiveCamera(80,1,0.05,50);VR.camR=VR.camL.clone();VR.camL.position.x=-0.032;VR.camR.position.x=0.032;head.add(VR.camL,VR.camR);
  const dot=new THREE.Mesh(new THREE.CircleGeometry(0.008,16),new THREE.MeshBasicMaterial({color:0xffffff,depthTest:false}));dot.position.z=-1.2;dot.renderOrder=10;head.add(dot);
  VR.ring=new THREE.Mesh(new THREE.RingGeometry(0.018,0.026,32),new THREE.MeshBasicMaterial({color:0xf0892b,depthTest:false,side:THREE.DoubleSide}));VR.ring.position.z=-1.19;VR.ring.renderOrder=11;head.add(VR.ring);
  /* toucher l'écran = valider ; glisser (sans capteur) = tourner la tête */
  let yawM=0,pitchM=0,down=null,moved=false;const el=VR.r.domElement;
  el.addEventListener('pointerdown',e=>{down={x:e.clientX,y:e.clientY};moved=false});
  el.addEventListener('pointermove',e=>{if(!down||vrOri)return;const dx=e.clientX-down.x,dy=e.clientY-down.y;if(Math.abs(dx)+Math.abs(dy)>4)moved=true;yawM-=dx*0.004;pitchM=Math.max(-1.2,Math.min(1.2,pitchM-dy*0.004));down={x:e.clientX,y:e.clientY}});
  el.addEventListener('pointerup',()=>{if(!moved&&VR.hover)vrClick(VR.hover);down=null});
  document.addEventListener('fullscreenchange',function fc(){if(!document.fullscreenElement&&VR.on&&VR.mode==='card'){document.removeEventListener('fullscreenchange',fc);vrExit()}});
  let last=performance.now();const dir=new THREE.Vector3(),pos=new THREE.Vector3();
  VR.r.setAnimationLoop(()=>{const now=performance.now(),dt=Math.min((now-last)/1000,0.1);last=now;if(!VR.on)return;
    if(vrOri){VR.q.copy(vrOriQuat(vrOri));if(VR.yaw0===null){const e=new THREE.Euler().setFromQuaternion(VR.q,'YXZ');VR.yaw0=e.y;if(VR.ui)VR.ui.rotation.y=VR.yaw0}head.quaternion.copy(VR.q)}
    else{if(VR.yaw0===null){VR.yaw0=0}head.quaternion.setFromEuler(new THREE.Euler(pitchM,yawM,0,'YXZ'))}
    if(VR.dirty)vrBuild();vrFlash(dt);vrLiveImage();
    head.getWorldPosition(pos);dir.set(0,0,-1).applyQuaternion(head.quaternion);vrHover(vrRaycast(pos,dir),dt,true);
    const w=VR.r.domElement.clientWidth,h=VR.r.domElement.clientHeight;VR.r.setSize(w,h,false);
    [VR.camL,VR.camR].forEach(c=>{c.aspect=(w/2)/h;c.updateProjectionMatrix()});
    VR.r.setScissorTest(true);
    VR.r.setViewport(0,0,w/2,h);VR.r.setScissor(0,0,w/2,h);VR.r.render(VR.scene,VR.camL);
    VR.r.setViewport(w/2,0,w/2,h);VR.r.setScissor(w/2,0,w/2,h);VR.r.render(VR.scene,VR.camR);
    VR.r.setScissorTest(false)});
}
/* ---- Casque VR (WebXR) ---- */
async function vrHeadset(){
  let session;try{session=await navigator.xr.requestSession('immersive-vr',{optionalFeatures:['local-floor']})}catch(e){return alertVR('Le casque n\'a pas pu démarrer la VR.')}
  if(!vrStartCommon()){session.end();return}VR.mode='xr';VR.session=session;VR.yaw0=0;
  VR.r.xr.enabled=true;try{VR.r.xr.setReferenceSpaceType('local-floor')}catch(e){}
  await VR.r.xr.setSession(session);session.addEventListener('end',()=>{VR.session=null;vrExit()});
  const xrCam=VR.r.xr.getCamera();
  VR.ctrls=[0,1].map(n=>{const c=VR.r.xr.getController(n);const line=new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(),new THREE.Vector3(0,0,-3)]),new THREE.LineBasicMaterial({color:0xf0892b}));c.add(line);
    c.addEventListener('select',()=>{const m=vrCtrlHit(c);if(m)vrClick(m)});VR.scene.add(c);return c});
  /* regard au centre pour les casques sans manette */
  const head=new THREE.Object3D();VR.scene.add(head);
  VR.ring=new THREE.Mesh(new THREE.RingGeometry(0.018,0.026,32),new THREE.MeshBasicMaterial({color:0xf0892b,depthTest:false,side:THREE.DoubleSide}));VR.ring.renderOrder=11;VR.scene.add(VR.ring);
  let last=performance.now();const dir=new THREE.Vector3(),pos=new THREE.Vector3();
  VR.r.setAnimationLoop(()=>{const now=performance.now(),dt=Math.min((now-last)/1000,0.1);last=now;if(!VR.on)return;
    if(VR.dirty)vrBuild();vrFlash(dt);
    const pointers=[...session.inputSources].some(s=>s.targetRayMode==='tracked-pointer');
    let hit=null;
    if(pointers){for(const c of VR.ctrls){hit=vrCtrlHit(c);if(hit)break}VR.ring.visible=false}
    else{xrCam.getWorldPosition(pos);dir.set(0,0,-1).applyQuaternion(xrCam.getWorldQuaternion(new THREE.Quaternion()));hit=vrRaycast(pos,dir);VR.ring.position.copy(pos).addScaledVector(dir,1.2);VR.ring.quaternion.copy(xrCam.getWorldQuaternion(new THREE.Quaternion()))}
    vrHover(hit,dt,!pointers);
    VR.r.render(VR.scene,camera)});
}
function vrCtrlHit(c){const m=new THREE.Matrix4().extractRotation(c.matrixWorld);const o=new THREE.Vector3().setFromMatrixPosition(c.matrixWorld);const d=new THREE.Vector3(0,0,-1).applyMatrix4(m);return vrRaycast(o,d)}
function alertVR(t){const p=$('vrMsg');if(p)p.textContent=t}
let vrXR=false;
if(navigator.xr&&navigator.xr.isSessionSupported){navigator.xr.isSessionSupported('immersive-vr').then(ok=>{vrXR=ok;if(menuMode&&!sc)menu()}).catch(()=>{})}
$('bVR').addEventListener('click',()=>{if(VR.on)return;
  if($('pFirst')&&(!$('pFirst').value.trim()||!$('pLast').value.trim())){savePlayer();alertVR('Écris ton prénom et ton nom avant de mettre le casque.');panel.scrollIntoView({block:'start'});return}
  const phone=matchMedia('(pointer:coarse)').matches&&Math.min(screen.width,screen.height)<600;
  if(vrXR&&!phone)vrHeadset();else vrCardboard()});
panel.addEventListener('click',e=>{
  if(e.target.closest('#vrCard')){if(VR.on)return;if(!$('pFirst')?.value.trim()||!$('pLast')?.value.trim()){alertVR('Écris ton prénom et ton nom avant de mettre le casque.');return}vrCardboard()}
  if(e.target.closest('#vrXR')){if(VR.on)return;if(!$('pFirst')?.value.trim()||!$('pLast')?.value.trim()){alertVR('Écris ton prénom et ton nom avant de mettre le casque.');return}vrHeadset()}
});

level=store.get('atelier-level')||'apprenti';tfp=store.get('atelier-tfp')===true;
panel.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='tfpCode')tfpTry()});
menu();
}

