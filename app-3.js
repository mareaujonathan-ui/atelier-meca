/* --- 2. Boutique de pièces (prix indicatifs relevés sur Oscaro.com, décembre 2026, arrondis ; e:1 = estimation) --- */
const SHOP={
 freins:[{n:'Paire de disques de frein AV',p:56,k:'req',d:'Disques avant, toujours par paire.'},{n:'Jeu de plaquettes AV',p:30,k:'req',d:'Les 4 plaquettes de l\'essieu avant.'},
  {n:'Jeu de plaquettes AR',p:30,e:1,k:'no',d:'Pour l\'essieu arrière.'},{n:'Kit de mâchoires AR',p:55,k:'no',d:'Freins à tambour arrière.'},
  {n:'Flexibles de frein AV',p:30,e:1,k:'opt',d:'Seulement s\'ils sont abîmés au contrôle.',why:'Seulement s\'ils sont abîmés : à proposer au client après contrôle.'},
  {n:'Filtre à huile',p:6,k:'no',d:'Pour la vidange.'},{n:'Liquide de refroidissement 5 L',p:16,k:'no',d:'Circuit de refroidissement.'}],
 vidange:[{n:'Huile moteur à la norme constructeur (quantité de la doc)',p:61,k:'req',d:'Norme et quantité : sur l\'OR et dans la doc.'},{n:'Filtre à huile',p:6,k:'req',d:'Changé à chaque vidange.'},{n:'Joint de bouchon de vidange',p:2,e:1,k:'req',d:'Neuf à chaque remontage.'},
  {n:'Filtre à gazole',p:25,e:1,k:'no',d:'Moteur diesel.',why:'La 208 de l\'atelier est un moteur essence PureTech : pas de filtre à gazole.'},{n:'Filtre à air',p:15,e:1,k:'opt',d:'Selon le plan d\'entretien.',why:'Selon le plan d\'entretien du véhicule : pas obligatoire pour une vidange.'},
  {n:'Liquide de frein 1 L',p:8,k:'no',d:'Circuit de freinage.'},{n:'Jeu de 3 bougies',p:30,e:1,k:'no',d:'Allumage.'}],
 batterie:[{n:'Batterie AGM Start & Stop aux caractéristiques d\'origine (Ah, A EN)',p:155,k:'req',d:'Même technologie et mêmes valeurs que l\'origine.'},
  {n:'Batterie plomb classique de même taille',p:95,k:'ko',d:'Moins chère.',why:'Sur un véhicule Start & Stop, il faut la même technologie (AGM ici) : une batterie classique ne tient pas les démarrages répétés.'},
  {n:'Alternateur',p:250,e:1,k:'no',d:'Charge la batterie.'},{n:'Démarreur',p:150,e:1,k:'no',d:'Lance le moteur.'},{n:'Graisse de protection des bornes',p:8,e:1,k:'opt',d:'Protège les bornes.',why:'Facultatif : petit plus pour protéger les bornes.'}],
 tambour:[{n:'Kit de mâchoires AR (essieu complet)',p:55,k:'req',d:'Les 2 roues de l\'essieu.'},
  {n:'Kit de ressorts et accessoires',p:12,k:'opt',d:'Selon l\'état.',why:'Selon l\'état des ressorts : souvent conseillé, pas obligatoire.'},{n:'Paire de cylindres de roue',p:30,e:1,k:'opt',d:'Si fuite ou grippage.',why:'Seulement si fuite ou grippage au contrôle.'},
  {n:'Paire de tambours AR',p:150,k:'opt',d:'Selon la mesure du diamètre.',why:'Seulement si le diamètre dépasse la cote maxi.'},
  {n:'Paire de disques AR',p:60,e:1,k:'no',d:'Freins à disque arrière.',why:'Cette 208 a des tambours à l\'arrière : pas de disques AR.'},{n:'Jeu de plaquettes AV',p:30,k:'no',d:'Essieu avant.'}],
 purge:[{n:'Liquide de frein DOT 4 (norme du bocal) 1 L',p:8,k:'req',d:'Norme indiquée sur le bouchon et dans la doc.'},
  {n:'Liquide DOT 5 silicone',p:25,e:1,k:'ko',d:'Silicone.',why:'Le DOT 5 silicone ne se mélange pas au DOT 4 : interdit sur ce circuit.'},
  {n:'Liquide de refroidissement 5 L',p:16,k:'no',d:'Refroidissement.'},{n:'Huile de boîte de vitesses',p:25,e:1,k:'no',d:'Boîte de vitesses.'},{n:'Lave-glace 5 L',p:5,e:1,k:'no',d:'Lave-glace.'}],
 distrib:[{n:'Kit de distribution (courroie + galet tendeur)',p:65,k:'req',d:'Courroie et galet(s) changés ensemble.'},
  {n:'Pompe à eau',p:30,k:'opt',d:'Souvent changée avec le kit.',why:'Souvent remplacée avec la courroie : à proposer selon la préconisation.'},{n:'Liquide de refroidissement 5 L',p:16,k:'opt',d:'Si la pompe à eau est changée.',why:'Nécessaire seulement si le circuit est vidangé (pompe à eau).'},
  {n:'Kit chaîne de distribution',p:120,e:1,k:'ko',d:'Chaîne.',why:'Le moteur TU a une courroie de distribution, pas une chaîne.'},
  {n:'Joint de culasse',p:40,e:1,k:'no',d:'Culasse.'},{n:'Jeu de 4 bougies',p:30,e:1,k:'no',d:'Allumage.'}]};
const SHOP_OR={
 freins:{v:'Peugeot 208 1.2 PureTech de l\'atelier',d:'Bruit de frottement métallique au freinage.',c:'Disques AV sous la cote mini, plaquettes AV usées jusqu\'au témoin. Flexibles AV en bon état.',t:'Remplacer les disques et les plaquettes de frein avant.'},
 vidange:{v:'Peugeot 208 1.2 PureTech (moteur essence) de l\'atelier',d:'Entretien périodique : le voyant de maintenance s\'est allumé.',c:'Plan d\'entretien : vidange moteur et filtre à huile. Filtre à air contrôlé : propre.',t:'Vidange moteur avec remplacement du filtre à huile. Huile : 0W-30 norme PSA B71 2312 (exemple), quantité selon la documentation.'},
 batterie:{v:'Peugeot 208 Start & Stop de l\'atelier',d:'Démarrage difficile le matin, le Stop & Start ne fonctionne plus.',c:'Test batterie : batterie à remplacer. Alternateur et démarreur contrôlés : bons.',t:'Remplacer la batterie. Batterie d\'origine : AGM, 70 Ah, 760 A (EN) (exemple).'},
 tambour:{v:'Peugeot 208 de l\'atelier (freins à tambour à l\'arrière)',d:'Frein à main qui tient mal.',c:'Garnitures des mâchoires AR usées. Ressorts, cylindres de roue et diamètre des tambours à contrôler pendant l\'intervention.',t:'Remplacer les mâchoires de frein arrière.'},
 purge:{v:'Peugeot 208 de l\'atelier',d:'Entretien périodique.',c:'Liquide de frein à remplacer selon la périodicité du constructeur. Norme indiquée sur le bouchon du bocal : DOT 4.',t:'Remplacer le liquide de frein et purger le circuit.'},
 distrib:{v:'Moteur TU3JP (206 / C3 de l\'atelier)',d:'Entretien périodique : kilométrage de remplacement de la distribution atteint.',c:'Moteur à courroie de distribution. Pompe à eau : à proposer selon la préconisation.',t:'Remplacer le kit de distribution.'}};
let shopOrd=[],shopSel=new Set(),shopDone=false,shopOK=0,shopRes='';
const SHOP_PEN=60; /* commande en urgence + véhicule immobilisé (fictif) */
function shopBudget(id){return Math.ceil(SHOP[id].filter(x=>x.k==='req').reduce((a,x)=>a+x.p,0)*1.4/5)*5}
const photoFond=src=>{const sh=$('shot');sh.onerror=()=>sh.hidden=true;sh.src=src;sh.hidden=false;sh.classList.add('orbit')};
function shop(){
  const L=SHOP[sc.id];if(!L){shopDone=true;return show()}
  shopSel=shopSel||new Set();const tot=[...shopSel].reduce((a,k)=>a+L[k].p,0),bud=shopBudget(sc.id);
  setState({w:1,up:0,hood:sc.id==='distrib'||sc.id==='vidange'||sc.id==='batterie'?1:0},'standG');$('shot').hidden=true;
  $('tag').textContent='Magasin de pièces';$('q').textContent='Commande les pièces de l\'intervention';
  const OR=SHOP_OR[sc.id];$('ctx').innerHTML=(OR?`<span class="orbox"><b>📋 Ordre de réparation</b><span><i>Véhicule :</i> ${esc(OR.v)}</span><span><i>Demande du client :</i> ${esc(OR.d)}</span><span><i>Constat :</i> ${esc(OR.c)}</span><span><i>Travail à faire :</i> <b>${esc(OR.t)}</b></span></span>`:'')
   +`Lis l'ordre de réparation et commande seulement les pièces nécessaires. Budget du devis : ${bud} €. Prix indicatifs relevés sur Oscaro.com en décembre 2026, arrondis (≈ : estimation). Une pièce oubliée = commande en urgence et voiture immobilisée.`;
  if(shopOrd.length!==L.length)shopOrd=L.map((x,k)=>k).sort(()=>Math.random()-.5);
  $('opts').innerHTML=shopOrd.map(k=>[L[k],k]).map(([x,k])=>`<button class="opt shopi${shopSel.has(k)?' on':''}" data-shop="${k}"><span>${shopSel.has(k)?'☑':'☐'} ${esc(x.n)}${level==='pro'?'':`<small>${esc(x.d)}</small>`}</span><b>${x.e?'≈ ':''}${x.p} €</b></button>`).join('')
   +`<p class="chip shopt${tot>bud?' over':''}">Panier : ${tot} € / budget ${bud} €</p><button class="next show" id="shopGo">Valider la commande</button>`;
  $('fb').className='fb';$('next').className='next';$('fhint').className='fb';$('hintW').innerHTML='';hud();
}
function shopValidate(){
  const L=SHOP[sc.id],bad=[],info=[];let lost=0;
  L.forEach((x,k)=>{const s=shopSel.has(k);
    if(x.k==='req'&&!s){bad.push(`Il manque : <b>${esc(x.n)}</b> (commande en urgence, voiture immobilisée : ${SHOP_PEN} €).`);lost+=SHOP_PEN}
    if((x.k==='no'||x.k==='ko')&&s){bad.push(`Inutile ici : <b>${esc(x.n)}</b>${x.why?' — '+esc(x.why):''} (${x.p} € perdus)`);lost+=x.p}
    if(x.k==='opt')info.push(`<b>${esc(x.n)}</b> : ${esc(x.why||x.d)}`)});
  const ok=!bad.length;shopOK=ok?1:0;cost+=lost;if(ok){pts+=10;fx('OK !',false);sound(false)}else{fx('COMMANDE !',true);sound(true)}
  shopRes=ok?'Commande parfaite':'Commande à revoir ('+lost+' € perdus)';
  $('opts').querySelectorAll('button').forEach(b=>b.disabled=true);$('shopGo')?.remove();
  const fb=$('fb');fb.className='fb show '+(ok?'good':'bad');
  fb.innerHTML=`<strong>${ok?'Bonne commande !':'Commande à revoir'}</strong>${bad.join('<br>')}${info.length?`<br><span class="small">À savoir : ${info.join(' · ')}</span>`:''}`;
  $('next').className='next show';$('next').textContent='Commencer l\'intervention →';shopDone=true;hud();
}

/* --- 3. Vue éclatée 3D : toucher les pièces dans le bon ordre --- */
const ECL={
 freins:{after:'Levage',title:'Dépose : roue, étrier, plaquettes, support, disque',cam:[0.55,0.3,1.25],tg:[0.02,0,0.05],parts:[
  {id:'roue',n:'Roue',need:[],dir:[0,0,1],d:0.9},{id:'etrier',n:'Étrier (vis de guide)',need:['roue'],dir:[0.9,0.4,0.5],d:0.45},
  {id:'pext',n:'Plaquette extérieure',need:['etrier'],dir:[1,0,0.5],d:0.35},{id:'pint',n:'Plaquette intérieure',need:['etrier'],dir:[1,0,-0.4],d:0.35},
  {id:'chape',n:'Support d\'étrier (chape)',need:['pext','pint'],dir:[1,-0.2,0],d:0.4},{id:'vis',n:'Vis de maintien du disque',need:['chape'],dir:[0,0,1],d:0.6},
  {id:'disque',n:'Disque',need:['chape','vis'],dir:[0,0,1],d:0.5}]},
 tambour:{after:'Démontage',title:'Roue et tambour déjà déposés : ressorts, câble, mâchoires',cam:[0.1,0.12,0.62],tg:[0,0,0],parts:[
  {id:'rappel',n:'Ressorts de rappel',need:[],dir:[0,0,1],d:0.5},{id:'maintien',n:'Ressorts de maintien (coupelles)',need:[],dir:[0,0,1],d:0.6},
  {id:'cable',n:'Câble de frein à main (sur le levier)',need:['maintien'],dir:[0.4,-1,0.3],d:0.4},{id:'mach',n:'Mâchoires et biellette',need:['rappel','cable'],dir:[0,0,1],d:0.45}]},
 distrib:{after:'Accès',title:'Accès à la distribution du moteur TU',cam:[1.05,0.45,1.5],tg:[0.22,0,0],parts:[
  {id:'roue',n:'Roue avant droite',need:[],dir:[1,0,0.2],d:0.7},{id:'pareboue',n:'Pare-boue',need:['roue'],dir:[1,-0.4,0.3],d:0.5},
  {id:'cacc',n:'Courroie d\'accessoires',need:['pareboue'],dir:[0,0,1],d:0.5},{id:'poulie',n:'Poulie d\'accessoires (vilebrequin)',need:['cacc'],dir:[0,0,1],d:0.6},
  {id:'support',n:'Support moteur (moteur soutenu)',need:[],dir:[0,1,0.2],d:0.5},{id:'csup',n:'Carter de distribution supérieur',need:['support'],dir:[0,0.5,1],d:0.5},
  {id:'cinf',n:'Carter de distribution inférieur',need:['poulie','csup'],dir:[0,-0.5,1],d:0.5}]}};
let E=null;
function eclBuild(id){
  const T=THREE,G=()=>new T.Group(),V=(x,y,z)=>new T.Vector3(x,y,z);
  const std=(c,m,r,o={})=>new T.MeshStandardMaterial({color:c,metalness:m,roughness:r,...o});
  const MAT={acier:()=>std(0xc2c6cb,0.95,0.3),disque:()=>std(0xa9abae,0.9,0.32),fonte:()=>std(0x6e6a66,0.6,0.75),rouille:()=>std(0x5a3f30,0.4,0.85),
    pneu:()=>std(0x1b1b1c,0,0.92),jante:()=>std(0xc9cdd2,0.95,0.22),garni:()=>std(0x4b4139,0.05,1),noir:()=>std(0x1f2023,0.1,0.55),
    caout:()=>std(0x141414,0,0.85),alu:()=>std(0xa7abb0,0.75,0.5),zinc:()=>std(0xd4cfa0,0.85,0.35),peint:()=>std(0x2d2f33,0.4,0.6),
    jaune:()=>std(0xd8c25a,0.7,0.35),laiton:()=>std(0xb89a5a,0.9,0.3)};
  const mesh=(g,m)=>new T.Mesh(g,m);
  /* tour (axe Y) ; on fait pivoter le groupe pour avoir l'axe Z */
  const lathe=(pts,m,seg=64)=>{const x=mesh(new T.LatheGeometry(pts.map(([r,y])=>new T.Vector2(r,y)),seg),m);x.material.side=T.DoubleSide;return x};
  const axZ=(...xs)=>{const g=G();xs.forEach(x=>g.add(x));g.rotation.x=Math.PI/2;const o=G();o.add(g);return o};
  const rbox=(w,h,d,m,b=0.004)=>{const s=new T.Shape();s.moveTo(-w/2+b,-h/2+b);s.lineTo(w/2-b,-h/2+b);s.lineTo(w/2-b,h/2-b);s.lineTo(-w/2+b,h/2-b);s.closePath();
    const g=new T.ExtrudeGeometry(s,{depth:Math.max(0.001,d-2*b),bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelSegments:2});g.translate(0,0,-(d-2*b)/2);return mesh(g,m)};
  const ext=(pts,depth,m,b=0.002,holes=[])=>{const s=new T.Shape(pts.map(([x,y])=>new T.Vector2(x,y)));holes.forEach(([x,y,r])=>{const h=new T.Path();h.absarc(x,y,r,0,Math.PI*2,true);s.holes.push(h)});
    const g=new T.ExtrudeGeometry(s,{depth:Math.max(0.001,depth-2*b),bevelEnabled:b>0,bevelThickness:b,bevelSize:b,bevelSegments:2,curveSegments:24});g.translate(0,0,-(depth-2*b)/2);return mesh(g,m)};
  const cylZ=(r,h,m,seg=40)=>{const x=mesh(new T.CylinderGeometry(r,r,h,seg),m);x.rotation.x=Math.PI/2;return x};
  const hex=(r,h,m)=>cylZ(r,h,m,6);
  const sector=(r1,r2,a1,a2,th,m,b=0.0015)=>{const s=[];const n=24;for(let k=0;k<=n;k++){const a=a1+(a2-a1)*k/n;s.push([Math.cos(a)*r2,Math.sin(a)*r2])}for(let k=n;k>=0;k--){const a=a1+(a2-a1)*k/n;s.push([Math.cos(a)*r1,Math.sin(a)*r1])}return ext(s,th,m,b)};
  const gearPts=(r,n,dep)=>{const p=[];for(let k=0;k<n;k++){const a=k/n*Math.PI*2,da=Math.PI*2/n;[[0,r-dep],[0.18,r],[0.5,r],[0.68,r-dep]].forEach(([f,rr])=>p.push([Math.cos(a+f*da)*rr,Math.sin(a+f*da)*rr]))}return p};
  const ressort=(x1,x2,y,z,rc,turns,m,rf=0.0014)=>{class H extends T.Curve{getPoint(t){const a=t*turns*Math.PI*2;return V(x1+(x2-x1)*t,y+Math.cos(a)*rc,z+Math.sin(a)*rc)}}
    return mesh(new T.TubeGeometry(new H(),turns*16,rf,6,false),m)};
  const tube=(pts,r,m,closed=false,sz=1)=>{const g=new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>V(...p)),closed,'catmullrom',0.15),closed?200:40,r,10,closed);if(sz!==1)g.scale(1,1,sz);return mesh(g,m)};
  const roue=()=>{ /* pneu + jante 5 branches + écrous, axe Y puis mis sur Z */
    const g=G();const tire=lathe([[0.19,-0.088],[0.255,-0.092],[0.285,-0.082],[0.299,-0.055],[0.302,0],[0.299,0.055],[0.285,0.082],[0.255,0.092],[0.19,0.088]],MAT.pneu(),80);g.add(tire);
    for(let k=-2;k<=2;k++){const t=mesh(new T.TorusGeometry(0.3025,0.003,6,80),std(0x0d0d0d,0,1));t.rotation.x=Math.PI/2;t.position.y=k*0.018;g.add(t)}
    const jm=MAT.jante();g.add(lathe([[0.188,-0.085],[0.192,-0.078],[0.182,-0.07],[0.178,0.03],[0.19,0.06],[0.194,0.07]],jm,64));
    const face=lathe([[0.06,0.05],[0.052,0.062],[0.03,0.064],[0,0.064]],jm,48);g.add(face);
    for(let k=0;k<5;k++){const a=k/5*Math.PI*2,s=mesh(new T.BoxGeometry(0.13,0.022,0.032),jm);s.position.set(Math.cos(a)*0.115,0.055,Math.sin(a)*0.115);s.rotation.y=-a;s.rotation.z=0.12;g.add(s)}
    for(let k=0;k<4;k++){const a=k/4*Math.PI*2+0.4,n=mesh(new T.CylinderGeometry(0.0095,0.0095,0.014,6),MAT.acier());n.position.set(Math.cos(a)*0.05,0.07,Math.sin(a)*0.05);g.add(n)}
    const cap=lathe([[0.02,0.064],[0.018,0.072],[0,0.074]],MAT.noir(),24);g.add(cap);return g};
  const P={},fixed=G();const add=(k,o,...xs)=>{const g=G();xs.forEach(x=>g.add(x));g.position.set(...o);P[k]=g;return g};
  if(id==='freins'){
    /* pivot + moyeu (fixes) */
    const pivot=ext([[-0.05,-0.16],[0.06,-0.17],[0.11,-0.08],[0.09,0.06],[0.05,0.17],[-0.04,0.16],[-0.09,0.05],[-0.08,-0.08]],0.04,MAT.fonte(),0.006);pivot.position.z=-0.06;fixed.add(pivot);
    const hub=axZ(lathe([[0.03,-0.03],[0.06,-0.03],[0.062,-0.005],[0.078,-0.002],[0.078,0.012],[0.035,0.014],[0.03,0.03]],MAT.rouille(),48));hub.position.z=0.0;fixed.add(hub);
    for(let k=0;k<4;k++){const a=k/4*Math.PI*2+0.4,s=cylZ(0.0065,0.09,MAT.zinc(),12);s.position.set(Math.cos(a)*0.05,Math.sin(a)*0.05,0.06);fixed.add(s)}
    /* disque ventilé */
    const dm=MAT.disque(),cm=MAT.fonte();const dg=G();
    [[-0.012,-0.005],[0.005,0.012]].forEach(([a,b])=>dg.add(lathe([[0.092,a],[0.145,a],[0.145,b],[0.092,b],[0.092,a]],dm,96)));
    for(let k=0;k<36;k++){const a=k/36*Math.PI*2,v=mesh(new T.BoxGeometry(0.05,0.01,0.004),cm);v.position.set(Math.cos(a)*0.118,0,Math.sin(a)*0.118);v.rotation.y=-a+0.25;dg.add(v)}
    dg.add(lathe([[0.093,0.004],[0.082,0.008],[0.079,0.042],[0.074,0.047],[0.032,0.047],[0.032,0.042]],cm,64));
    const disque=axZ(dg);P.disque=add('disque',[0,0,0.04],disque);
    add('vis',[0.03,-0.03,0.089],cylZ(0.0085,0.006,MAT.acier(),24),Object.assign(cylZ(0.004,0.007,MAT.noir(),6),{}));
    /* support d'étrier (chape) */
    const chm=MAT.peint();const ch=G();
    const base=rbox(0.03,0.24,0.025,chm,0.004);base.position.set(0.2,0,-0.008);ch.add(base);
    [-1,1].forEach(s=>{const a=rbox(0.026,0.022,0.1,chm,0.004);a.position.set(0.168,s*0.085,0.035);ch.add(a);const b2=rbox(0.03,0.03,0.02,chm,0.004);b2.position.set(0.19,s*0.085,-0.008);ch.add(b2);
      const bolt=hex(0.009,0.012,MAT.acier());bolt.position.set(0.2,s*0.1,-0.025);ch.add(bolt)});
    add('chape',[0,0,0],ch);
    /* plaquettes : support acier + garniture */
    const pad=(zb,zf,flip)=>{const g=G();const bp=sector(0.088,0.148,-0.5,0.5,0.005,MAT.acier());bp.position.z=zb;g.add(bp);const fr=sector(0.093,0.143,-0.44,0.44,0.01,MAT.garni());fr.position.z=zf;g.add(fr);
      const clip=rbox(0.008,0.02,0.012,MAT.acier(),0.001);clip.position.set(0.15,0.075,zb);g.add(clip);return g};
    add('pint',[0,0,0],pad(0.010,0.018));add('pext',[0,0,0],pad(0.07,0.062));
    /* étrier flottant en fonte (forme en C) */
    const sh=[[-0.032,0.098],[0.006,0.098],[0.006,0.152],[0.074,0.152],[0.074,0.108],[0.09,0.108],[0.09,0.186],[-0.032,0.186]];
    const s=new T.Shape(sh.map(([x,y])=>new T.Vector2(x,y)));const eg=new T.ExtrudeGeometry(s,{depth:0.12,bevelEnabled:true,bevelThickness:0.008,bevelSize:0.006,bevelSegments:3});eg.translate(0,0,-0.06);
    eg.applyMatrix4(new T.Matrix4().makeBasis(V(0,0,1),V(1,0,0),V(0,1,0)));const cal=mesh(eg,std(0x55585c,0.55,0.62));
    const pist=cylZ(0.03,0.03,std(0x6a6d71,0.6,0.6),40);pist.position.set(0.135,0,-0.045);const purge=cylZ(0.004,0.022,MAT.laiton(),8);purge.rotation.set(0,0,0);purge.position.set(0.17,0.03,-0.05);
    const purgeCap=mesh(new T.CylinderGeometry(0.0055,0.0055,0.008,12),std(0x1a5fb4,0,0.5));purgeCap.position.set(0.17,0.042,-0.05);
    const guides=[-1,1].map(s=>{const b=hex(0.0085,0.014,MAT.acier());b.position.set(0.2,s*0.055,-0.028);return b});
    const flex=tube([[0.16,0.02,-0.06],[0.18,0.06,-0.1],[0.22,0.12,-0.12]],0.0055,MAT.caout());
    add('etrier',[0,0,0],cal,pist,purge,purgeCap,...guides,flex);
    add('roue',[0,0,0.17],axZ(roue()));
  }else if(id==='tambour'){
    fixed.add(axZ(lathe([[0,-0.004],[0.15,-0.004],[0.162,0.006],[0.166,0.018],[0.17,0.02]],std(0x2b2d30,0.55,0.55),64)));
    const hub=axZ(lathe([[0.02,0],[0.045,0],[0.045,0.05],[0.02,0.05]],MAT.rouille(),40));fixed.add(hub);
    const cyl=mesh(new T.CylinderGeometry(0.016,0.016,0.075,24),MAT.alu());cyl.rotation.z=Math.PI/2;cyl.position.set(0,0.125,0.03);fixed.add(cyl);
    [-1,1].forEach(s=>{const b=mesh(new T.CylinderGeometry(0.012,0.016,0.012,16),MAT.caout());b.rotation.z=Math.PI/2;b.position.set(s*0.043,0.125,0.03);fixed.add(b)});
    const bl=mesh(new T.CylinderGeometry(0.004,0.004,0.02,8),MAT.laiton());bl.position.set(0.015,0.14,0.04);fixed.add(bl);
    const apui=rbox(0.05,0.025,0.03,MAT.fonte(),0.004);apui.position.set(0,-0.13,0.03);fixed.add(apui);
    const shoe=(a1,a2)=>{const g=G();const th=(a)=>a+Math.PI/2;
      const tbl=mesh(new T.CylinderGeometry(0.11,0.11,0.035,40,1,true,th(a1),a2-a1),std(0x8e9297,0.8,0.45,{side:T.DoubleSide}));tbl.rotation.x=Math.PI/2;tbl.position.z=0.03;g.add(tbl);
      const gl=mesh(new T.CylinderGeometry(0.119,0.119,0.033,40,1,true,th(a1+0.12),a2-a1-0.24),std(0x4b4139,0.05,1,{side:T.DoubleSide}));gl.rotation.x=Math.PI/2;gl.position.z=0.03;g.add(gl);
      const gl2=mesh(new T.CylinderGeometry(0.111,0.111,0.033,40,1,true,th(a1+0.12),a2-a1-0.24),std(0x4b4139,0.05,1,{side:T.DoubleSide}));gl2.rotation.x=Math.PI/2;gl2.position.z=0.03;g.add(gl2);
      const web=sector(0.075,0.11,a1,a2,0.004,std(0x8e9297,0.8,0.45),0.0008);web.position.z=0.03;g.add(web);return g};
    const bi=rbox(0.15,0.01,0.008,MAT.acier(),0.002);bi.position.set(0,0.085,0.036);const molette=ext(gearPts(0.011,14,0.003),0.006,MAT.laiton(),0);molette.rotation.y=Math.PI/2;molette.position.set(0.035,0.085,0.036);
    add('mach',[0,0,0],shoe(-1.25,1.25),shoe(Math.PI-1.25,Math.PI+1.25),bi,molette);
    const sm=std(0xc9b34a,0.75,0.35);add('rappel',[0,0,0],ressort(-0.075,0.075,0.1,0.034,0.0055,16,sm),ressort(-0.08,0.08,-0.112,0.034,0.0055,17,sm));
    const tige=x=>{const g=G();const p=cylZ(0.002,0.05,MAT.acier(),8);p.position.set(x,0,0.025);const c=G();c.add(lathe([[0.002,0],[0.012,0.002],[0.012,0.006]],MAT.zinc(),24));c.rotation.x=Math.PI/2;c.position.set(x,0,0.05);
      const r=ressort(0,0.016,0,0,0.007,5,MAT.acier(),0.0012);r.rotation.y=-Math.PI/2;r.position.set(x,0,0.035);g.add(p,c,r);return g};
    add('maintien',[0,0,0],tige(0.08),tige(-0.08));
    const lev=rbox(0.012,0.16,0.004,MAT.acier(),0.0015);lev.position.set(0.085,-0.02,0.042);
    add('cable',[0,0,0],tube([[0.088,-0.1,0.042],[0.12,-0.15,0.03],[0.2,-0.22,0.0],[0.28,-0.3,-0.05]],0.0035,std(0x222222,0.6,0.5)),lev,Object.assign(cylZ(0.006,0.01,MAT.acier(),12),{}));
    P.cable.children[2].position.set(0.088,-0.1,0.042);
  }else{
    const am=MAT.alu();
    const blk=rbox(0.62,0.5,0.4,am,0.015);blk.position.set(0,0,-0.22);fixed.add(blk);
    for(let k=0;k<6;k++){const n=rbox(0.012,0.46,0.02,am,0.003);n.position.set(-0.27+k*0.09,0,-0.015);fixed.add(n)}
    const cul=rbox(0.62,0.16,0.4,am,0.012);cul.position.set(0,0.33,-0.22);fixed.add(cul);
    const cc=rbox(0.6,0.08,0.36,MAT.noir(),0.02);cc.position.set(0,0.45,-0.22);fixed.add(cc);
    const tp=(r,n)=>{const g=G();const e=ext(gearPts(r,n,0.004),0.028,std(0x9a8a6a,0.85,0.4),0.001,[[0,0,r*0.25]]);g.add(e);const f=cylZ(r+0.004,0.003,MAT.acier(),48);f.position.z=0.016;g.add(f);return g};
    const aac=tp(0.068,42);aac.position.set(0.12,0.31,0.0);const vil=tp(0.034,21);vil.position.set(0,-0.16,0.0);
    const pe=G();pe.add(axZ(lathe([[0.015,-0.014],[0.045,-0.014],[0.045,0.014],[0.015,0.014]],MAT.acier(),48)));pe.position.set(-0.13,0.05,0.0);
    const gt=G();gt.add(axZ(lathe([[0.01,-0.015],[0.03,-0.015],[0.031,0],[0.03,0.015],[0.01,0.015]],std(0xe3e5e8,0.9,0.25),40)));const ecc=ext([[-0.03,-0.03],[0.03,-0.03],[0.04,0.02],[-0.02,0.04]],0.006,MAT.acier(),0.001);ecc.position.z=-0.02;gt.add(ecc);gt.position.set(0.12,0.1,0.0);
    fixed.add(aac,vil,pe,gt);
    fixed.add(tube([[0.12,0.382,0],[0.19,0.335,0],[0.15,0.13,0],[0.05,-0.12,0],[0,-0.198,0],[-0.04,-0.17,0],[-0.17,0.04,0],[-0.14,0.09,0],[0.04,0.35,0]],0.0045,MAT.caout(),true,3.2));
    const alt=G();alt.add(axZ(lathe([[0.05,-0.08],[0.055,-0.07],[0.055,0.03],[0.02,0.04]],MAT.alu(),40)));const ap=G();ap.add(axZ(lathe([[0.01,0.0],[0.027,0],[0.029,0.004],[0.027,0.008],[0.029,0.012],[0.027,0.016],[0.01,0.016]],MAT.acier(),40)));ap.position.z=0.12;alt.add(ap);alt.position.set(0.22,-0.02,0.0);fixed.add(alt);
    /* carters plastique noirs */
    const cm=std(0x18191b,0.05,0.7);
    const csup=ext([[-0.12,0.06],[0.2,0.06],[0.22,0.12],[0.21,0.33],[0.17,0.4],[0.07,0.41],[0.02,0.37],[-0.12,0.2]],0.035,cm,0.006);csup.position.z=0.045;
    [[0.0,0.1],[0.18,0.1],[0.12,0.39]].forEach(([x,y])=>{const v=hex(0.007,0.01,MAT.acier());v.position.set(x,y,0.07);csup.add(v)});
    const cinf=ext([[-0.11,-0.12],[-0.06,-0.23],[0.06,-0.23],[0.12,-0.12],[0.14,0.06],[-0.1,0.06]],0.035,cm,0.006);cinf.position.z=0.045;
    add('csup',[0,0,0],csup);add('cinf',[0,0,0],cinf);
    /* support moteur alu + silentbloc */
    const sup=ext([[-0.12,-0.03],[0.14,-0.03],[0.16,0.02],[0.12,0.05],[-0.1,0.05]],0.16,am,0.006,[[0.06,0.01,0.018]]);sup.rotation.x=Math.PI/2;sup.position.set(0.08,0.5,-0.1);
    const sil=cylZ(0.035,0.07,MAT.caout(),32);sil.rotation.x=0;sil.position.set(0.28,0.52,-0.1);add('support',[0,0,0],sup,sil);
    /* poulie d'accessoires (gorges poly-V) */
    const pv=[[0.012,-0.018]];for(let k=0;k<=8;k++)pv.push([k%2?0.066:0.07,-0.018+k*0.0045]);pv.push([0.012,0.018]);
    const poul=axZ(lathe(pv,std(0x3a3d41,0.7,0.45),64));add('poulie',[0,-0.16,0.1],poul);
    add('cacc',[0,0,0],tube([[0,-0.231,0.1],[0.07,-0.17,0.1],[0.232,-0.05,0.1],[0.25,-0.02,0.1],[0.22,0.01,0.1],[0.08,-0.08,0.1],[-0.06,-0.11,0.1],[-0.07,-0.18,0.1]],0.004,MAT.caout(),true,4));
    const rw=roue();rw.rotation.z=Math.PI/2;add('roue',[0.66,-0.25,0.05],rw);
    const pb=mesh(new T.CylinderGeometry(0.34,0.34,0.26,40,1,true,Math.PI*0.9,Math.PI*1.1),std(0x16171a,0.05,0.8,{side:T.DoubleSide}));pb.rotation.z=Math.PI/2;add('pareboue',[0.48,-0.25,0.05],pb);
  }
  return {P,fixed};
}
function eclStart(){
  const cfg=ECL[sc.id],T=THREE;E={cfg,removed:new Set(),err:0,done:false,ex:0,exT:0,yaw:0,pitch:0,anim:[],t:0};
  $('shot').hidden=true;
  const wrap=document.createElement('div');wrap.id='ecl';wrap.innerHTML=`<canvas aria-label="Vue éclatée 3D : touche les pièces dans l'ordre"></canvas><div class="eclbar"><button class="pb" id="eclEx">Éclater</button><span>Fais glisser pour tourner · touche une pièce</span></div>`;
  view.appendChild(wrap);const cv=wrap.querySelector('canvas');
  let r;try{r=new T.WebGLRenderer({canvas:cv,antialias:true})}catch(e){r=null}
  E.r=r;const s=new T.Scene();s.background=new T.Color(0x2a2d32);E.s=s;
  if(r){r.outputColorSpace=T.SRGBColorSpace;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.05;try{const pm=new T.PMREMGenerator(r);E.env=pm.fromScene(new RoomEnvironment(),0.04).texture;s.environment=E.env;pm.dispose()}catch(e){}}
  s.add(new T.AmbientLight(0xffffff,0.25));const dl=new T.DirectionalLight(0xffffff,1.4);dl.position.set(1,2,3);s.add(dl);const d2=new T.DirectionalLight(0xffe8cc,0.5);d2.position.set(-2,1,-1);s.add(d2);
  const cam=new T.PerspectiveCamera(42,1,0.02,20);E.cam=cam;const root=new T.Group();s.add(root);E.root=root;
  const {P,fixed}=eclBuild(sc.id);root.add(fixed);E.P=P;
  cfg.parts.forEach(p=>{const g=P[p.id];g.userData={id:p.id,base:g.position.clone(),dir:new T.Vector3(...p.dir).normalize(),d:p.d,off:0};g.traverse(o=>{if(o.isMesh){o.material=o.material.clone();o.userData.pid=p.id}});root.add(g)});
  const size=()=>{const w=wrap.clientWidth,h=wrap.clientHeight;if(r){r.setPixelRatio(Math.min(devicePixelRatio,2));r.setSize(w,h,false)}cam.aspect=w/h;cam.updateProjectionMatrix()};E.size=size;size();
  E.ro=new ResizeObserver(size);E.ro.observe(wrap);
  let down=null;const rc=new T.Raycaster(),v2=new T.Vector2();
  cv.addEventListener('pointerdown',e=>{down={x:e.clientX,y:e.clientY,yaw:E.yaw,pitch:E.pitch,m:0};cv.setPointerCapture(e.pointerId)});
  cv.addEventListener('pointermove',e=>{if(!down)return;const dx=e.clientX-down.x,dy=e.clientY-down.y;down.m=Math.max(down.m,Math.abs(dx)+Math.abs(dy));E.yaw=down.yaw+dx*0.008;E.pitch=Math.max(-0.9,Math.min(0.9,down.pitch+dy*0.006))});
  cv.addEventListener('pointerup',e=>{if(!down)return;const m=down.m;down=null;if(m>8)return;const b=cv.getBoundingClientRect();v2.set((e.clientX-b.left)/b.width*2-1,-(e.clientY-b.top)/b.height*2+1);rc.setFromCamera(v2,cam);
    const hit=rc.intersectObjects(root.children,true).find(h=>h.object.userData.pid&&!E.removed.has(h.object.userData.pid));if(hit)eclTake(hit.object.userData.pid)});
  wrap.querySelector('#eclEx').onclick=()=>{E.exT=E.exT?0:1;wrap.querySelector('#eclEx').textContent=E.exT?'Regrouper':'Éclater'};
  let last=performance.now();const tick=now=>{if(!E||E.wrap!==wrap)return;const dt=Math.min(0.05,(now-last)/1000);last=now;E.t+=dt;eclFrame(dt);E.raf=requestAnimationFrame(tick)};E.wrap=wrap;E.raf=requestAnimationFrame(tick);
  eclPanel();
}
function eclAvail(){return E.cfg.parts.filter(p=>!E.removed.has(p.id)&&p.need.every(n=>E.removed.has(n)))}
function eclFrame(dt){
  const T=THREE,cfg=E.cfg;E.ex+=(E.exT-E.ex)*Math.min(1,dt*4);
  const tg=new T.Vector3(...cfg.tg),c0=new T.Vector3(...cfg.cam).sub(tg);const r0=c0.length(),rad=r0*Math.max(1,1.15/E.cam.aspect);const yaw0=Math.atan2(c0.x,c0.z),pit0=Math.asin(c0.y/r0);
  const yw=yaw0+E.yaw,pt=Math.max(-1.3,Math.min(1.3,pit0+E.pitch));E.cam.position.set(tg.x+rad*Math.cos(pt)*Math.sin(yw),tg.y+rad*Math.sin(pt),tg.z+rad*Math.cos(pt)*Math.cos(yw));E.cam.lookAt(tg);
  const av=new Set(eclAvail().map(p=>p.id)),glow=(Math.sin(E.t*5)+1)/2;
  cfg.parts.forEach(p=>{const g=E.P[p.id],u=g.userData;if(u.gone)return;
    if(u.leaving){u.off+=dt*2.4;g.scale.setScalar(Math.max(0.01,1-(u.off-u.lv0)*0.9));if(u.off-u.lv0>1.1){u.gone=true;g.visible=false}}
    const o=(u.leaving?u.off:0)+E.ex*u.d*0.55;g.position.copy(u.base).addScaledVector(u.dir,o);
    const hi=level!=='pro'&&av.has(p.id)&&!u.leaving,bad=u.flash>0;if(bad)u.flash-=dt;
    g.traverse(m=>{if(m.isMesh&&m.material.emissive)m.material.emissive.setRGB(bad?0.7:hi?0.42*glow+0.04:0,bad?0.05:hi?0.3*glow+0.03:0,0)})});
  if(E.r)E.r.render(E.s,E.cam);
}
function eclTake(id){
  if(E.done)return;const p=E.cfg.parts.find(x=>x.id===id);if(!p||E.removed.has(id))return;
  const miss=p.need.filter(n=>!E.removed.has(n));const fb=$('fb');
  if(miss.length){E.err++;pts=Math.max(0,pts-3);E.P[id].userData.flash=0.6;sound(true);fx('BLOQUÉ !',true);
    const names=miss.map(n=>E.cfg.parts.find(x=>x.id===n).n.toLowerCase());
    fb.className='fb show bad';fb.innerHTML=`<strong>Bloqué : ${esc(p.n)}</strong>${level==='pro'?'Cette pièce ne peut pas encore sortir. Réfléchis à ce qui la tient.':'Il faut d\'abord déposer : '+esc(names.join(', '))+'.'}`;hud();return}
  E.removed.add(id);const u=E.P[id].userData;u.leaving=true;u.lv0=u.off=0;sound(false);
  fb.className='fb show good';fb.innerHTML=`<strong>Déposé : ${esc(p.n)}</strong>`;
  if(E.removed.size===E.cfg.parts.length){E.done=true;if(!E.err){pts+=10;firstTry++}fx('OK !',false);
    fb.innerHTML=`<strong>${E.err?'Dépose terminée':'Dépose parfaite !'}</strong>${E.err?`${E.err} erreur${E.err>1?'s':''} d'ordre : l'étape ne compte pas dans la note.`:'Tout est sorti dans le bon ordre.'} Ordre proposé pour le jeu : la méthode constructeur fait foi.`;
    $('next').className='next show';$('next').textContent=i===STEPS.length-1?'Voir le bilan →':'Étape suivante →'}
  eclPanel(true);hud();
}
function eclPanel(keepFb){
  $('opts').innerHTML=`<p class="eclh">${level==='pro'?'Mode Pro : aucune pièce n\'est surlignée.':'Les pièces qu\'on peut déposer maintenant clignotent en jaune.'} Tu peux aussi toucher les boutons :</p>`+E.cfg.parts.map(p=>`<button class="opt ecli${E.removed.has(p.id)?' right':''}" data-ecl="${p.id}"${E.removed.has(p.id)||E.done?' disabled':''}>${E.removed.has(p.id)?'✓ ':'Déposer : '}${esc(p.n)}</button>`).join('');
  if(!keepFb)$('fb').className='fb';
}
function eclStop(){instStop();if(!E)return;cancelAnimationFrame(E.raf);E.env?.dispose();E.ro?.disconnect();E.r?.dispose();E.s.traverse(o=>{o.geometry?.dispose();if(o.material)[].concat(o.material).forEach(m=>m.dispose())});E.wrap.remove();E=null}
function insertEcl(steps){const cfg=ECL[sc.id];if(!cfg||!renderer)return steps;const k=steps.findIndex(s=>!s.tech&&s.tag===cfg.after);if(k<0)return steps;
  const out=[...steps];out.splice(k+1,0,{eclate:true,tag:'Vue éclatée',q:'Dépose les pièces dans le bon ordre',ctx:cfg.title+'. Une pièce touchée trop tôt est bloquée : -3 points.',o:[],n:null});return out}

/* --- 4. Animations en coupe pour la techno (schémas simplifiés) --- */
const ANIM_MAP=[[/étrier flottant|ramène le piston/,'etrier'],[/circuits en X|tandem|circuit primaire/,'hydrau'],[/effet d'enroulement|inconvénient du frein à tambour/,'tambour'],
 [/ordre l'huile circule|voyant d'huile/,'lubri'],[/6 éléments|12,15 V|10,6 V/,'batterie'],[/deux fois moins vite|21 dents/,'moteur'],[/interférence/,'interf'],
 [/pompe à eau avec|courroie qui paraît/,'courroie'],[/vitesse double|distance d'arrêt/,'energie']];
const animKey=q=>(ANIM_MAP.find(([re])=>re.test(q))||[])[1];
const ANIM_T={etrier:'Étrier flottant en coupe',hydrau:'Maître-cylindre tandem et circuits en X',tambour:'Frein à tambour : effet d\'enroulement',lubri:'Circuit de lubrification',batterie:'Batterie 12 V : 6 éléments en série',
 moteur:'Cycle 4 temps et distribution',interf:'Moteur à interférence : courroie cassée',courroie:'Distribution par courroie',energie:'Vitesse, énergie et distance d\'arrêt'};
let AN=null;
function animOpen(key){
  modal(`<div class="wh"><b>▶ ${ANIM_T[key]}</b><button class="x" data-x>Fermer</button></div><canvas id="anCv" width="640" height="400" style="width:100%;height:auto;border-radius:10px;background:#101215"></canvas><p class="ctx" id="anCap"></p><p class="note">Animation simplifiée pour comprendre le principe. Les valeurs du véhicule sont dans la documentation constructeur.</p>`);
  const cv=$('anCv'),g=cv.getContext('2d');const t0=performance.now();cancelAnimationFrame(AN);
  const fr=()=>{if(!cv.isConnected||$('modal').hidden)return;const t=(performance.now()-t0)/1000;g.clearRect(0,0,640,400);g.save();const cap=ANIMS[key](g,t);g.restore();const c=$('anCap');if(c&&c.textContent!==cap)c.textContent=cap;AN=requestAnimationFrame(fr)};fr();
}
const OR='#f0892b',TX='#e9e6e1',MU='#9aa0a8',RD='#e04a3a',BL='#4aa3e0',GN='#4cbb6c';
function lbl(g,t,x,y,c=TX,s=15,al='left'){g.fillStyle=c;g.font=`600 ${s}px Poppins,Arial,sans-serif`;g.textAlign=al;g.textBaseline='middle';g.fillText(t,x,y)}
function arr(g,x1,y1,x2,y2,c=OR,w=3){g.strokeStyle=g.fillStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();const a=Math.atan2(y2-y1,x2-x1);g.beginPath();g.moveTo(x2,y2);g.lineTo(x2-10*Math.cos(a-0.45),y2-10*Math.sin(a-0.45));g.lineTo(x2-10*Math.cos(a+0.45),y2-10*Math.sin(a+0.45));g.fill()}
const ease=x=>x<0?0:x>1?1:x*x*(3-2*x);
const ANIMS={
 etrier(g,t){const c=t%6,a=c<1.5?ease(c/1.5):c<3.5?1:ease(1-(c-3.5)/1.5),gp=14*(1-a),cs=gp,ps=-gp;g.translate(60,0);
  /* disque */
  g.fillStyle='#9a9ea3';g.fillRect(308,60,24,280);g.fillStyle='#6e6a66';g.fillRect(316,60,8,280);lbl(g,'Disque',320,358,MU,14,'center');
  /* étrier (se décale de cs) */
  g.save();g.translate(cs,0);g.fillStyle='#5a5d61';
  g.fillRect(120,60,90,280);g.fillRect(120,38,290,24);g.fillRect(372,60,38,90);g.fillRect(372,250,38,90);
  g.fillStyle='#202226';g.fillRect(150,118,62,164);/* alésage */
  /* plaquette extérieure (tenue par l'étrier) */
  g.fillStyle='#b8bdc4';g.fillRect(364,110,8,180);g.fillStyle='#5f4a3a';g.fillRect(346,118,18,164);
  /* joints carrés */
  g.restore();
  /* liquide */
  g.fillStyle=`rgba(224,74,58,${0.35+0.55*a})`;g.fillRect(150+cs,122,(222+ps)-(150+cs),156);
  /* piston + plaquette intérieure (se décalent de ps) */
  g.save();g.translate(ps,0);g.fillStyle='#c9ced4';g.fillRect(222,122,64,156);g.fillStyle='#e3e6ea';g.fillRect(222,122,64,10);
  g.fillStyle='#b8bdc4';g.fillRect(286,110,8,180);g.fillStyle='#5f4a3a';g.fillRect(294,118,18,164);g.restore();
  [[118],[282]].forEach(([y])=>{g.save();g.translate(200+cs,y);g.transform(1,0,0.7*a*(y<200?-1:1),1,0,0);g.fillStyle=OR;g.fillRect(-6,y<200?-8:0,12,8);g.restore()});
  lbl(g,'Étrier',165+cs,26,TX,14,'center');lbl(g,'Piston',254+ps,300,TX,13,'center');lbl(g,'Joint',200+cs,100,OR,12,'center');
  lbl(g,'Plaquette int.',262+ps,88,TX,12,'center');lbl(g,'Plaquette ext.',400+cs,88,TX,12,'center');lbl(g,'Liquide',175+cs,300,RD,12,'center');
  if(c<1.6){arr(g,250,200,280,200,'#111',4);arr(g,450,20,420,20,OR);lbl(g,"l'étrier coulisse",456,20,OR,13)}
  else if(c>=3.5){arr(g,250+ps,330,220+ps,330,GN);lbl(g,'le joint ramène le piston',180,385,GN,12)}
  return c<3.5?'Freinage : le liquide pousse le piston et la plaquette intérieure contre le disque. Par réaction, l\'étrier coulisse et ramène la plaquette extérieure contre l\'autre face.':'Relâché : le joint carré, déformé pendant le freinage, reprend sa forme et ramène le piston. Les plaquettes se décollent légèrement.'},
 hydrau(g,t){const c=t%10,leak=c>5,p=ease((c%5)/1.2);
  g.strokeStyle='#3a3f46';g.lineWidth=3;g.strokeRect(220,40,200,330);lbl(g,'AVANT',320,25,MU,13,'center');
  const W={avg:[200,100],avd:[440,100],arg:[200,320],ard:[440,320]};
  const mc=[300,80];g.fillStyle='#5b6068';g.fillRect(270,70,100,30);g.fillStyle=OR;g.fillRect(272,72,46,26);g.fillStyle=BL;g.fillRect(322,72,46,26);lbl(g,'Maître-cylindre tandem',320,58,TX,13,'center');
  const line=(pts,col,on)=>{g.strokeStyle=on?col:'#555';g.lineWidth=5;g.setLineDash(on?[14,10]:[]);g.lineDashOffset=-t*40;g.beginPath();pts.forEach((q,k)=>k?g.lineTo(...q):g.moveTo(...q));g.stroke();g.setLineDash([])};
  line([[295,100],[295,130],[230,130],W.avg],OR,!leak);line([[295,100],[295,200],[410,280],W.ard],OR,!leak);
  line([[345,100],[345,140],[410,140],W.avd],BL,true);line([[345,100],[345,210],[230,280],W.arg],BL,true);
  Object.entries(W).forEach(([k,[x,y]])=>{const on=(k==='avd'||k==='arg')||!leak;g.fillStyle=on&&p>0.5?(k==='avd'||k==='arg'?BL:OR):'#2a2e34';g.strokeStyle='#888';g.lineWidth=2;g.beginPath();g.roundRect(x-22,y-35,44,70,8);g.fill();g.stroke();lbl(g,k.toUpperCase().replace('AV','AV ').replace('AR','AR '),x,y+50,TX,12,'center')});
  if(leak){g.fillStyle=OR;for(let k=0;k<3;k++){const y=150+((t*60+k*25)%60);g.beginPath();g.arc(262,y,4,0,7);g.fill()}lbl(g,'Fuite circuit 1',262,230,RD,13,'center')}
  lbl(g,'Circuit 1',40,360,OR,14);lbl(g,'Circuit 2',520,360,BL,14);
  return leak?'Fuite sur le circuit 1 : le circuit 2 freine encore une roue avant et la roue arrière opposée. Le véhicule freine moins, mais reste équilibré.':'Le maître-cylindre tandem alimente deux circuits indépendants, montés en X : AV gauche + AR droite, et AV droite + AR gauche.'},
 tambour(g,t){const c=t%6,a=c<1.5?ease(c/1.5):c<4?1:ease(1-(c-4)/1.5),cx=320,cy=200;
  g.strokeStyle='#8a8f96';g.lineWidth=18;g.beginPath();g.arc(cx,cy,150,0,7);g.stroke();
  const rot=t*1.2;g.strokeStyle=MU;g.lineWidth=2;for(let k=0;k<8;k++){const an=rot+k*Math.PI/4;g.beginPath();g.moveTo(cx+Math.cos(an)*158,cy+Math.sin(an)*158);g.lineTo(cx+Math.cos(an)*143,cy+Math.sin(an)*143);g.stroke()}
  arr(g,cx+105,cy-150,cx+150,cy-120,MU,2);lbl(g,'sens de rotation',cx+120,cy-170,MU,12);
  const sh=(s)=>{const o=a*7;g.save();g.translate(s*o,0);g.strokeStyle='#5f4430';g.lineWidth=14;g.beginPath();const st=s<0?Math.PI*0.62:-Math.PI*0.38,en=s<0?Math.PI*1.38:Math.PI*0.38;g.arc(cx,cy,128,st,en);g.stroke();g.strokeStyle='#b8bdc4';g.lineWidth=8;g.beginPath();g.arc(cx,cy,116,st,en);g.stroke();g.restore()};sh(-1);sh(1);
  g.fillStyle='#9aa0a8';g.fillRect(cx-40,cy-125,80,22);g.fillStyle=RD;g.fillRect(cx-12,cy-122,24,16);lbl(g,'Cylindre de roue',cx,cy-90,TX,13,'center');
  g.strokeStyle='#d6c23a';g.lineWidth=3;g.beginPath();for(let k=0;k<=12;k++){g.lineTo(cx-50+k*100/12,cy-70+(k%2?6:-6))}g.stroke();lbl(g,'Ressort de rappel',cx,cy-52,'#d6c23a',12,'center');
  g.fillStyle='#5b6068';g.fillRect(cx-25,cy+110,50,20);lbl(g,'Point d\'appui',cx,cy+145,MU,12,'center');
  if(a>0.5){arr(g,cx+95,cy-10,cx+140,cy-10,OR,6);arr(g,cx+85,cy+50,cx+125,cy+68,OR,6);arr(g,cx-100,cy-10,cx-125,cy-10,OR,3);arr(g,cx-90,cy+50,cx-112,cy+60,OR,3);
   lbl(g,'Mâchoire comprimée',cx+165,cy+105,OR,13);lbl(g,'(appuie plus fort)',cx+165,cy+122,OR,12);lbl(g,'Mâchoire tendue',cx-290,cy+105,TX,13)}
  return a>0.5?'Le cylindre de roue écarte les mâchoires. Le tambour qui tourne entraîne la mâchoire comprimée et la plaque plus fort : c\'est l\'effet d\'enroulement (auto-serrage).':'Au repos, les ressorts de rappel ramènent les mâchoires. Inconvénient du tambour : il évacue mal la chaleur.'},
 lubri(g,t){const N=[['Carter d\'huile',90,330],['Crépine',90,240],['Pompe à huile',90,150],['Filtre à huile',250,90],['Rampe principale',420,90],['Paliers (vilebrequin, bielles)',510,200],['Arbre à cames',530,300]];
  const path=[[90,330],[90,240],[90,150],[250,90],[420,90],[510,200],[530,300],[330,350],[90,330]];
  g.strokeStyle='#3a3f46';g.lineWidth=10;g.lineJoin='round';g.beginPath();path.forEach((q,k)=>k?g.lineTo(...q):g.moveTo(...q));g.stroke();
  const L=[];let tot=0;for(let k=1;k<path.length;k++){const d=Math.hypot(path[k][0]-path[k-1][0],path[k][1]-path[k-1][1]);L.push(d);tot+=d}
  for(let n=0;n<26;n++){let s=((t*90+n*tot/26)%tot),k=0;while(s>L[k]){s-=L[k];k++}const f=s/L[k],x=path[k][0]+(path[k+1][0]-path[k][0])*f,y=path[k][1]+(path[k+1][1]-path[k][1])*f;g.fillStyle=k>=6?'#a8772e':'#e8b44a';g.beginPath();g.arc(x,y,5,0,7);g.fill()}
  N.forEach(([n,x,y],k)=>{g.fillStyle='#2a2e34';g.strokeStyle=OR;g.lineWidth=2;g.font='600 13px Poppins,Arial,sans-serif';const w=g.measureText((k+1)+'. '+n).width+22;g.beginPath();g.roundRect(x-w/2,y-17,w,34,8);g.fill();g.stroke();lbl(g,(k+1)+'. '+n,x,y,TX,13,'center')});
  g.fillStyle='#d6c23a';g.beginPath();g.arc(420,55,9,0,7);g.fill();lbl(g,'Manocontact → voyant',435,55,'#d6c23a',12);lbl(g,'retour par gravité',330,370,MU,12,'center');
  return 'La pompe aspire l\'huile du carter par la crépine, l\'envoie dans le filtre puis dans la rampe principale vers les paliers et l\'arbre à cames. L\'huile retombe ensuite au carter. Le manocontact sur la rampe allume le voyant si la pression est trop faible.'},
 batterie(g,t){const n=Math.min(6,Math.floor((t%9)/1.1)+1),full=(t%9)>7;
  for(let k=0;k<6;k++){const x=55+k*92,on=k<n;g.fillStyle=on?'#3c5a46':'#2a2e34';g.strokeStyle=on?GN:'#444';g.lineWidth=2;g.beginPath();g.roundRect(x,130,78,120,8);g.fill();g.stroke();
   for(let j=0;j<5;j++){g.fillStyle=j%2?'#7a7f86':'#8a5a3a';g.fillRect(x+10+j*13,145,8,90)}lbl(g,'≈ 2,1 V',x+39,270,on?GN:MU,14,'center');
   if(k<5){g.strokeStyle=on&&k+1<n?OR:'#555';g.lineWidth=5;g.beginPath();g.moveTo(x+70,125);g.lineTo(x+100,125);g.stroke()}}
  lbl(g,'−',50,110,BL,28,'center');lbl(g,'+',602,110,RD,28,'center');
  lbl(g,`${n} élément${n>1?'s':''} en série : ≈ ${(n*2.1).toFixed(1).replace('.',',')} V`,320,320,full?GN:TX,20,'center');
  return '6 éléments d\'environ 2,1 V montés en série : environ 12,6 V pour une batterie chargée au repos. Une tension plus basse au repos indique une batterie déchargée (ou un élément défectueux).'},
 moteur(g,t){return moteurAnim(g,t,false)},
 interf(g,t){return moteurAnim(g,t,true)},
 courroie(g,t){const P=[[320,90,60,'Arbre à cames',0.5],[320,320,30,'Vilebrequin',1],[190,220,34,'Pompe à eau',0.88],[440,210,24,'Galet tendeur',1.25]];
  const tp=[[320,30],[380,90],[464,210],[350,320],[320,350],[290,320],[156,220],[260,90]];g.strokeStyle='#111';g.lineWidth=12;g.lineJoin='round';g.beginPath();tp.forEach((q,k)=>k?g.lineTo(...q):g.moveTo(...q));g.closePath();g.stroke();
  g.strokeStyle='#444';g.lineWidth=2;g.setLineDash([4,6]);g.lineDashOffset=-t*60;g.stroke();g.setLineDash([]);
  P.forEach(([x,y,r,n,sp])=>{const an=t*2*sp;g.fillStyle='#8f7a55';g.beginPath();g.arc(x,y,r,0,7);g.fill();g.fillStyle='#2a2e34';g.beginPath();g.arc(x,y,r*0.35,0,7);g.fill();g.fillStyle=OR;g.beginPath();g.arc(x+Math.cos(an)*r*0.7,y+Math.sin(an)*r*0.7,5,0,7);g.fill();lbl(g,n,x+(x>400?r+12:x<250?-r-12:r+12),y,TX,13,x<250?'right':'left')});
  const tv=Math.floor(t*2/(2*Math.PI));lbl(g,`Vilebrequin : ${tv} tours · Arbre à cames : ${Math.floor(tv/2)} tours`,320,385,OR,14,'center');
  return 'La courroie synchronise le vilebrequin et l\'arbre à cames (2 tours pour 1 tour). Le galet tendeur règle la tension. Exemple de montage : ici la pompe à eau tourne avec la courroie. Une courroie vieillit même si elle paraît bonne : on la change au kilométrage ou à l\'âge du plan d\'entretien.'},
 energie(g,t){const c=t%8,f=ease(c/5);
  const row=(y,v,col,lab)=>{const reac=60*v,frein=60*v*v,tot=reac+frein,x0=40;g.fillStyle='#2a2e34';g.fillRect(x0,y+28,560,6);
   g.fillStyle=MU;g.fillRect(x0,y+28,reac,6);g.fillStyle=col;g.fillRect(x0+reac,y+28,frein,6);
   const pos=x0+tot*f;g.fillStyle=col;g.beginPath();g.roundRect(pos-34,y-2,40,24,6);g.fill();lbl(g,lab,x0,y-16,TX,14);
   lbl(g,'réaction',x0+reac/2,y+48,MU,11,'center');lbl(g,'freinage ×'+(v*v),x0+reac+frein/2,y+48,col,12,'center');
   g.fillStyle=col;g.fillRect(x0+430+0,y+80-0,0,0)};
  row(80,1,BL,'Vitesse V');row(220,2,RD,'Vitesse 2V');
  lbl(g,'Énergie à dissiper : ½ m v²',320,330,TX,15,'center');g.fillStyle=BL;g.fillRect(200,350,30,20);g.fillStyle=RD;g.fillRect(250,350,120,20);lbl(g,'×1',215,385,BL,12,'center');lbl(g,'×4',310,385,RD,12,'center');
  return 'Distance d\'arrêt = distance de réaction + distance de freinage. Quand la vitesse double, la distance de réaction double et l\'énergie (½ m v²), donc la distance de freinage, est multipliée par 4.'}
};
function moteurAnim(g,t,casse){
  const cyc=t*1.4,broke=casse&&cyc>4*Math.PI;let crank=cyc,cam=broke?Math.min(cyc,4*Math.PI)/2+0.0:cyc/2;
  if(broke)cam=Math.PI*0.25+2*Math.PI;
  const cx=200,cy=290,R=40,Lr=110,py=cy-(R*Math.cos(crank)+Math.sqrt(Lr*Lr-(R*Math.sin(crank))**2));
  g.fillStyle='#2a2e34';g.fillRect(140,80,120,230);g.fillStyle='#1b1d20';g.fillRect(150,90,100,220);
  const deg=((crank*180/Math.PI)%720+720)%720;
  const lift=(c0,w)=>{let d=((cam*360/Math.PI)%720+720)%720-c0;if(d<0)d+=720;return d<w?Math.sin(d/w*Math.PI):0};
  const li=broke?0.8:lift(0,200),le=broke?0:lift(520,200);
  const vv=(x,l,col)=>{const y=90+l*34;g.strokeStyle=col;g.lineWidth=5;g.beginPath();g.moveTo(x,40);g.lineTo(x,y);g.stroke();g.fillStyle=col;g.fillRect(x-20,y,40,7)};vv(178,li,BL);vv(222,le,RD);
  const hit=broke&&py<90+0.8*34+12;
  g.fillStyle=hit?RD:'#c9ced4';g.fillRect(152,py,96,60);g.strokeStyle='#9aa0a8';g.lineWidth=8;const kx=cx+R*Math.sin(crank),ky=cy-R*Math.cos(crank);g.beginPath();g.moveTo(cx,py+40);g.lineTo(kx,ky);g.stroke();
  g.strokeStyle='#5b6068';g.lineWidth=3;g.beginPath();g.arc(cx,cy,R+8,0,7);g.stroke();g.fillStyle=OR;g.beginPath();g.arc(kx,ky,7,0,7);g.fill();
  const ph=['Admission','Compression','Combustion-détente','Échappement'][Math.floor(deg/180)];
  /* pignons 21 / 42 dents */
  const gear=(x,y,r,n,an,lab)=>{g.save();g.translate(x,y);g.rotate(an);g.fillStyle='#8f7a55';g.beginPath();for(let k=0;k<n*2;k++){const rr=k%2?r:r+6,a=k*Math.PI/n;g.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}g.fill();g.fillStyle=OR;g.beginPath();g.arc(r*0.6,0,6,0,7);g.fill();g.restore();lbl(g,lab,x+r+14,y,TX,13,'left')};
  gear(400,110,56,42,cam,'Arbre à cames : 42 dents');gear(400,300,28,21,crank,'Vilebrequin : 21 dents');
  g.strokeStyle=broke?'#555':'#111';g.lineWidth=6;g.setLineDash(broke?[10,18]:[]);g.beginPath();g.moveTo(344,110);g.lineTo(372,300);g.moveTo(456,110);g.lineTo(428,300);g.stroke();g.setLineDash([]);
  lbl(g,broke?'Courroie cassée !':ph,200,25,broke?RD:OR,18,'center');lbl(g,'Admission',150,60,BL,12,'right');lbl(g,'Échappement',250,60,RD,12,'left');
  if(hit){lbl(g,'CLAC ! Piston contre soupape',200,360,RD,16,'center')}
  else lbl(g,`Vilebrequin ${(crank/(2*Math.PI)).toFixed(1).replace('.',',')} tr · Arbre à cames ${(cam/(2*Math.PI)).toFixed(1).replace('.',',')} tr`,200,370,MU,12,'center');
  return casse?(broke?'La courroie a cassé : l\'arbre à cames s\'arrête avec une soupape ouverte, mais le vilebrequin continue sur sa lancée. Sur un moteur à interférence, le piston frappe la soupape : soupapes tordues, piston abîmé.':'Moteur à interférence : en fonctionnement normal, la soupape ouverte et le piston en haut ne se rencontrent jamais, grâce à la distribution.')
   :'Un cycle 4 temps = 2 tours de vilebrequin. Chaque soupape s\'ouvre une seule fois par cycle : l\'arbre à cames fait 1 tour quand le vilebrequin en fait 2. Le pignon d\'arbre à cames a donc 2 fois plus de dents (21 → 42).'}

/* ===================== MISSION : CONTRÔLES AVEC LES OUTILS DE MESURE ===================== */
let CTV={};
const f2=x=>x.toFixed(2).replace('.',',');
const CTRL=[
{tag:"Préparation",v:'close',s:{w:0,up:1},q:"Avant de mesurer l'épaisseur du disque avec le palmer…",ctx:"Roue avant déposée, disque accessible. Palmer à disque sur la servante.",o:[
 {t:"Je nettoie les touches du palmer et je vérifie son zéro, touches fermées",r:'ok',e:"Un palmer sale ou mal réglé donne une mesure fausse."},
 {t:"Je mesure directement, il est neuf",r:'meh',e:"Même neuf, on contrôle le zéro avant de mesurer."},
 {t:"Je serre la molette à fond pour être sûr de toucher",r:'ko',e:"Trop serrer fausse la mesure et abîme le palmer : on utilise le cliquet (friction).",c:60,fx:"FAUX !"}]},
{tag:"Mesure au palmer",inst:'palmer',v:'close',s:{w:0,up:1},gen(){
  const below=Math.random()<.5,mm=Math.round((below?19.4+Math.random()*0.55:20.05+Math.random()*1.6)*100)/100;CTV.ep=mm;
  const half=Math.round((mm%1>=.5?mm-.5:mm+.5)*100)/100,cent=Math.round((mm+(Math.random()<.5?.1:-.1))*100)/100;
  return {q:"Tourne le cliquet du palmer, puis lis la mesure.",ctx:"Lecture : millimètres et demi-millimètres sur la douille, centièmes sur le tambour (50 graduations = 0,50 mm).",
   o:[{t:f2(mm)+" mm",r:'ok',e:"Douille (mm + demi-mm) + tambour (centièmes) = "+f2(mm)+" mm."},
      {t:f2(half)+" mm",r:'ko',e:"Erreur de demi-millimètre : regarde bien si le trait du demi-millimètre (sous la ligne) est découvert.",c:0,fx:"FAUX !"},
      {t:f2(cent)+" mm",r:'ko',e:"Erreur de lecture sur le tambour : compte les graduations face à la ligne de référence.",c:0,fx:"FAUX !"}]}}},
{tag:"Méthode",v:'close',s:{w:0,up:1},q:"Combien de mesures fais-tu sur le disque ?",ctx:"Une première mesure est faite.",o:[
 {t:"Plusieurs mesures réparties sur la piste (au moins 3), je garde la plus faible",r:'ok',e:"L'usure n'est pas toujours régulière : la valeur la plus faible décide."},
 {t:"Une seule mesure suffit",r:'meh',e:"Une seule mesure peut tomber sur une zone moins usée."},
 {t:"Je mesure sur la lèvre extérieure du disque",r:'ko',e:"La lèvre n'est pas frottée par la plaquette : la mesure se fait sur la piste.",c:0,fx:"FAUX !"}]},
{tag:"Décision",v:'close',s:{w:0,up:1},gen(){const ep=CTV.ep,ok=ep>=20;
  return {q:"Épaisseur mini (gravée MIN TH et dans la doc) : 20,00 mm. Mesure la plus faible : "+f2(ep)+" mm. Conclusion ?",ctx:"Valeur mini identique à celle de l'ordinateur atelier (à confirmer dans ServiceBox).",
   o:[{t:"Disque conforme : je le garde",r:ok?'ok':'ko',e:ok?"La mesure est au-dessus de la cote mini.":"Sous la cote mini, le disque est interdit : il chauffe et casse plus facilement.",c:ok?0:300,fx:"DANGER !"},
      {t:"Remplacement des deux disques et des plaquettes de l'essieu",r:ok?'meh':'ok',e:ok?"Le disque est encore au-dessus de la cote mini : remplacement pas obligatoire (à surveiller selon l'usure).":"Sous la cote mini : on change les disques par paire avec leurs plaquettes."},
      {t:"Je fais rectifier le disque",r:'ko',e:"Rectifier enlève encore de la matière : sous ou près de la cote mini, c'est interdit.",c:150,fx:"FAUX !"}]}}},
{tag:"Comparateur",v:'close',s:{w:0,up:1},q:"Comment installes-tu le comparateur pour mesurer le voile ?",ctx:"Comparateur à cadran et support magnétique.",o:[
 {t:"Sur un support magnétique fixe, touche perpendiculaire à la piste, avec un peu de précharge, puis mise à zéro",r:'ok',e:"Le support doit être fixe et la touche bien perpendiculaire pour une mesure juste."},
 {t:"Je le tiens à la main contre le disque",r:'ko',e:"La main bouge : la mesure ne veut rien dire.",c:0,fx:"FAUX !"},
 {t:"Touche en biais, sans précharge",r:'meh',e:"Sans précharge, l'aiguille ne suit pas le disque quand il s'éloigne."}]},
{tag:"Mesure du voile",inst:'comp',v:'close',s:{w:0,up:1},gen(){
  const mn=-Math.round(Math.random()*3)/100,mx=Math.round((2+Math.random()*7))/100;CTV.mn=mn;CTV.mx=mx;const vo=Math.round((mx-mn)*100)/100;CTV.vo=vo;
  const w1=mx,w2=Math.round((mx+mn)*100)/100;
  return {q:"Fais tourner le disque d'un tour et lis le mini et le maxi de l'aiguille. Quel est le voile ?",ctx:"1 graduation = 0,01 mm. Le zéro a été fait au départ.",
   o:[{t:f2(vo)+" mm",r:'ok',e:"Voile = maxi − mini = "+f2(mx)+" − ("+f2(mn)+") = "+f2(vo)+" mm."},
      {t:f2(w1)+" mm",r:'ko',e:"Tu n'as gardé que le maxi : le voile est l'écart entre le maxi et le mini.",c:0,fx:"FAUX !"},
      ...(Math.abs(w2-vo)>0.001&&Math.abs(w2-w1)>0.001?[{t:f2(Math.abs(w2))+" mm",r:'ko',e:"Le voile n'est pas une somme : c'est l'écart entre le maxi et le mini.",c:0,fx:"FAUX !"}]:[{t:f2(vo+0.1)+" mm",r:'ko',e:"Erreur de lecture : 1 graduation = 0,01 mm.",c:0,fx:"FAUX !"}])]}}},
{tag:"Décision",v:'close',s:{w:0,up:1},gen(){const ok=CTV.vo<=0.05;
  return {q:"Voile mesuré : "+f2(CTV.vo)+" mm. Voile maxi : 0,05 mm (valeur d'exemple pour le jeu, la vraie est dans la doc constructeur). Conclusion ?",ctx:"Disque vérifié sur toute sa circonférence.",
   o:[{t:"Voile dans la tolérance : rien à faire",r:ok?'ok':'ko',e:ok?"Le voile est sous la valeur maxi.":"Voile hors tolérance : vibrations dans la pédale et le volant au freinage.",c:ok?0:120,fx:"ÇA VIBRE !"},
      {t:"Je contrôle la propreté du moyeu et je remonte ; si le voile reste trop grand, je remplace les disques par paire",r:ok?'meh':'ok',e:ok?"Pas nécessaire ici, le voile est dans la tolérance.":"Une saleté ou de la rouille sur le moyeu peut créer du voile : on vérifie avant de remplacer."},
      {t:"Je serre plus fort les vis de roue pour redresser le disque",r:'ko',e:"Le serrage se fait au couple : trop serrer peut déformer le disque.",c:80,fx:"FAUX !"}]}}},
{tag:"Liquide de frein",v:'hood',s:{up:0,hood:1},q:"Où et comment contrôles-tu le liquide avec le crayon testeur ?",ctx:"Crayon testeur de liquide de frein (mesure l'eau contenue dans le liquide).",o:[
 {t:"Dans le bocal, après avoir nettoyé autour du bouchon, pointe dans le liquide",r:'ok',e:"On évite de faire tomber de la saleté dans le circuit."},
 {t:"Sur une goutte posée sur la carrosserie",r:'ko',e:"Le liquide de frein attaque la peinture.",c:90,fx:"PEINTURE !"},
 {t:"Je goûte le liquide pour voir s'il est bon",r:'ko',e:"Le liquide de frein est toxique.",c:0,fx:"DANGER !"}]},
{tag:"Crayon testeur",inst:'crayon',v:'hood',s:{up:0,hood:1},gen(){const lv=[0,1,2,3,4][Math.floor(Math.random()*5)];CTV.lv=lv;
  const L=['moins de 1 %','1 %','2 %','3 %','4 % et plus'];
  return {q:"Trempe le crayon dans le bocal. Combien d'eau contient le liquide ?",ctx:"Les voyants s'allument selon la quantité d'eau dans le liquide.",
   o:[{t:L[lv],r:'ok',e:"Le dernier voyant allumé indique "+L[lv]+"."},
      {t:L[(lv+2)%5],r:'ko',e:"Lis le dernier voyant allumé.",c:0,fx:"FAUX !"},
      {t:L[(lv+4)%5],r:'ko',e:"Lis le dernier voyant allumé.",c:0,fx:"FAUX !"}]}}},
{tag:"Décision",v:'hood',s:{up:0,hood:1},gen(){const lv=CTV.lv,bad=lv>=3,warn=lv===2;
  return {q:"Eau dans le liquide : "+['moins de 1 %','1 %','2 %','3 %','4 % et plus'][lv]+". Que décides-tu ?",ctx:"Seuils d'un testeur courant (exemple) : vert = bon, orange = à prévoir, rouge à partir de 3 % = à remplacer. Suis la notice de ton testeur.",
   o:[{t:"Liquide bon : rien à faire",r:bad?'ko':warn?'meh':'ok',e:bad?"Avec autant d'eau, le liquide bout plus vite : risque de pédale qui s'enfonce en freinage appuyé.":warn?"Encore utilisable, mais le remplacement est à prévoir bientôt.":"Peu d'eau : liquide en bon état.",c:bad?200:0,fx:"DANGER !"},
      {t:"Je propose au client le remplacement du liquide (purge complète)",r:bad?'ok':warn?'ok':'meh',e:bad?"À partir de 3 %, on remplace le liquide.":warn?"Bon réflexe : on prévient le client que le remplacement est à prévoir.":"Pas nécessaire tout de suite : le liquide est bon."},
      {t:"Je rajoute juste un peu de liquide neuf",r:'ko',e:"Rajouter du neuf n'enlève pas l'eau déjà présente.",c:0,fx:"FAUX !"}]}}},
{tag:"Compte rendu",v:'standG',s:{w:1,up:0},q:"Que notes-tu sur l'ordre de réparation ?",ctx:"Les trois contrôles sont terminés.",o:[
 {t:"Chaque valeur mesurée, la valeur mini ou maxi de la doc, et la conclusion",r:'ok',e:"Le client et l'atelier savent exactement ce qui a été mesuré et décidé."},
 {t:"Juste « freins OK »",r:'meh',e:"Sans les valeurs, impossible de justifier ou de suivre l'usure."},
 {t:"Rien, c'était seulement un contrôle",r:'ko',e:"Un contrôle sans trace écrite ne sert à rien au client ni à l'atelier.",c:0,fx:"OUBLI !"}]}
];

/* ---------- Instruments de mesure (dessin 2D animé) ---------- */
let IN=null;
function instStop(){if(!IN)return;cancelAnimationFrame(IN.raf);IN.wrap.remove();IN=null}
function instStart(kind){
  instStop();const wrap=document.createElement('div');wrap.id='inst';
  const lab={palmer:'Tourner le cliquet',comp:'Faire tourner le disque',crayon:'Tremper le crayon'}[kind];
  wrap.innerHTML=`<canvas width="700" height="760"></canvas><div class="eclbar"><button class="pb" id="instGo">${lab}</button><span>${kind==='palmer'?'Loupe sur les graduations en haut à droite':kind==='comp'?'Regarde bien le mini et le maxi de l\'aiguille':'Pointe dans le liquide du bocal'}</span></div>`;
  view.appendChild(wrap);const cv=wrap.querySelector('canvas'),g=cv.getContext('2d');
  IN={wrap,kind,t0:null,go:false,raf:0};
  wrap.querySelector('#instGo').onclick=()=>{if(!IN.go){IN.go=true;IN.t0=performance.now();sound(false)}};
  const fr=now=>{if(!IN||IN.wrap!==wrap)return;const t=IN.go?(now-IN.t0)/1000:0;g.clearRect(0,0,700,760);g.save();INST[kind](g,t,IN.go);g.restore();IN.raf=requestAnimationFrame(fr)};IN.raf=requestAnimationFrame(fr);
}
const INST={
 palmer(g,t,go){
  g.fillStyle='#24272c';g.fillRect(0,0,700,760);
  const target=CTV.ep||20,open=25,val=go?Math.max(target,open-(open-target)*ease(Math.min(1,t/2.2))):open,done=go&&t>2.2;
  /* loupe sur les graduations (en haut, grande) */
  g.save();g.translate(14,20);g.scale(1.2,1.2);
  const X=0,Y=0,W=560,H=210;g.fillStyle='#f4f1ea';g.beginPath();g.roundRect(X,Y,W,H,14);g.fill();g.strokeStyle=OR;g.lineWidth=3;g.stroke();
  lbl(g,'🔍 Loupe',X+12,Y+18,'#5b6068',14);
  const px=18,base=Math.floor(val*2+1e-9)/2,frac=val-base,edge=X+340;
  g.strokeStyle='#1d2024';g.lineWidth=2;g.beginPath();g.moveTo(X+16,Y+112);g.lineTo(edge,Y+112);g.stroke();
  for(let k=0;k<=40;k++){const v=base-k*0.5,x=edge-k*px-frac*2*px;if(x<X+16)break;const whole=Math.abs(v-Math.round(v))<1e-6;
    g.beginPath();if(whole){g.moveTo(x,Y+112);g.lineTo(x,Y+86);g.stroke();if(Math.round(v)%5===0)lbl(g,String(Math.round(v)),x,Y+72,'#1d2024',17,'center')}else{g.moveTo(x,Y+112);g.lineTo(x,Y+130);g.stroke()}}
  g.fillStyle='#d9d3c4';g.fillRect(edge,Y+30,190,170);g.strokeStyle='#1d2024';g.strokeRect(edge,Y+30,190,170);
  const c=frac*100;
  for(let k=-9;k<=9;k++){const d=((Math.round(c)+k)%50+50)%50,y=Y+112-(k-(c-Math.round(c)))*10;if(y<Y+34||y>Y+196)continue;
