    const L=d%5===0?32:16;g.beginPath();g.moveTo(edge,y);g.lineTo(edge+L,y);g.stroke();if(d%5===0)lbl(g,String(d),edge+40,y,'#1d2024',16)}
  g.strokeStyle=RD;g.lineWidth=2;g.beginPath();g.moveTo(edge-6,Y+112);g.lineTo(edge+190,Y+112);g.stroke();
  lbl(g,'mm',X+18,Y+54,'#5b6068',13);lbl(g,'½ mm',X+18,Y+150,'#5b6068',13);lbl(g,'centièmes',edge+110,Y+44,'#5b6068',13,'center');
  g.restore();
  /* vue d'ensemble : disque + palmer (en bas) */
  g.save();g.translate(80,330);
  g.fillStyle='#8a8f96';g.fillRect(40,90,70,230);g.fillStyle='#6e6a66';g.fillRect(58,90,34,230);lbl(g,'Disque',75,338,MU,16,'center');
  const gap=(val-target)*6;
  g.strokeStyle='#c9ced4';g.lineWidth=16;g.beginPath();g.moveTo(30,180);g.lineTo(30,50);g.lineTo(260,50);g.lineTo(260,150);g.stroke();
  g.fillStyle='#d8dde2';g.fillRect(14,180,16,30);g.fillRect(110+gap,180,26,30);
  g.fillStyle='#b8bdc4';g.fillRect(136+gap,188,150,14);
  g.fillStyle='#9aa0a8';g.fillRect(286,172,90,46);g.fillStyle='#c9ced4';g.fillRect(376,166,70,58);g.fillStyle='#e04a3a';g.fillRect(446,178,26,34);lbl(g,'Cliquet',459,240,MU,15,'center');
  g.restore();
  lbl(g,done?'Contact : lis la mesure dans la loupe.':go?'Le palmer se ferme…':'Touche « Tourner le cliquet ».',350,725,done?GN:TX,22,'center')},
 comp(g,t,go){
  g.fillStyle='#24272c';g.fillRect(0,0,700,760);
  const mn=CTV.mn??0,mx=CTV.mx??0.05,ph=go?t*1.1:0,v=go?(mn+mx)/2+(mx-mn)/2*Math.sin(ph-Math.PI/2):0;
  /* cadran (en haut, grand) */
  const cx=350,cy=255,R=225;g.fillStyle='#f4f1ea';g.beginPath();g.arc(cx,cy,R,0,7);g.fill();g.strokeStyle='#c9ced4';g.lineWidth=14;g.stroke();
  for(let k=0;k<100;k++){const a=-Math.PI/2+k/100*Math.PI*2,L=k%10===0?28:k%5===0?18:10;g.strokeStyle='#1d2024';g.lineWidth=k%10===0?3:1.4;g.beginPath();g.moveTo(cx+Math.cos(a)*(R-8),cy+Math.sin(a)*(R-8));g.lineTo(cx+Math.cos(a)*(R-8-L),cy+Math.sin(a)*(R-8-L));g.stroke();
    if(k%10===0){const lab=k<=50?k:100-k;lbl(g,String(lab),cx+Math.cos(a)*(R-60),cy+Math.sin(a)*(R-60),'#1d2024',22,'center')}}
  lbl(g,'1 graduation = 0,01 mm',cx,cy+80,'#5b6068',17,'center');lbl(g,'−',cx-60,cy-130,'#5b6068',30,'center');lbl(g,'+',cx+60,cy-130,'#5b6068',30,'center');
  const a=-Math.PI/2+v*Math.PI*2;g.strokeStyle=RD;g.lineWidth=5;g.beginPath();g.moveTo(cx-Math.cos(a)*30,cy-Math.sin(a)*30);g.lineTo(cx+Math.cos(a)*(R-36),cy+Math.sin(a)*(R-36));g.stroke();
  g.fillStyle='#1d2024';g.beginPath();g.arc(cx,cy,12,0,7);g.fill();
  /* disque qui tourne + support (en bas) */
  g.fillStyle='#8a8f96';g.beginPath();g.arc(170,600,95,0,7);g.fill();g.fillStyle='#6e6a66';g.beginPath();g.arc(170,600,45,0,7);g.fill();
  g.strokeStyle=OR;g.lineWidth=4;g.beginPath();g.arc(170+Math.cos(ph)*70,600+Math.sin(ph)*70,7,0,7);g.stroke();
  g.fillStyle='#3a3f46';g.fillRect(380,640,120,36);g.fillStyle='#9aa0a8';g.fillRect(430,540,12,100);g.fillRect(250,540,192,10);g.fillStyle='#c9ced4';g.fillRect(232,541,22,8);
  lbl(g,'Disque',170,712,MU,16,'center');lbl(g,'Support magnétique',440,700,MU,16,'center');
  lbl(g,go?'Regarde jusqu\'où va l\'aiguille côté − et côté +.':'Zéro fait. Touche « Faire tourner le disque ».',350,742,TX,20,'center')},
 crayon(g,t,go){
  g.fillStyle='#24272c';g.fillRect(0,0,700,760);
  const L=['< 1 %','1 %','2 %','3 %','4 %'],C=['#4cbb6c','#e8c33a','#e8c33a','#e04a3a','#e04a3a'],lv=CTV.lv??0,on=go&&t>1.6;
  const X=250,Y=30;g.fillStyle='#1b1d20';g.beginPath();g.roundRect(X,Y,420,390,18);g.fill();lbl(g,'Crayon testeur',X+210,Y+36,TX,24,'center');
  L.forEach((l,k)=>{const y=Y+100+k*60,lit=on&&k<=lv;g.fillStyle=lit?C[k]:'#3a3f46';g.beginPath();g.arc(X+90,y,20,0,7);g.fill();if(lit){g.fillStyle=C[k]+'55';g.beginPath();g.arc(X+90,y,34,0,7);g.fill()}lbl(g,l,X+140,y,lit?TX:MU,24)});
  g.fillStyle='rgba(230,225,200,.35)';g.beginPath();g.roundRect(40,430,240,250,18);g.fill();g.strokeStyle='#c9ced4';g.lineWidth=3;g.stroke();
  g.fillStyle='rgba(214,180,90,.75)';g.fillRect(44,520,232,156);lbl(g,'Bocal de liquide de frein',160,705,MU,17,'center');
  const dip=go?Math.min(1,t/0.8):0;g.fillStyle='#2d2f33';g.beginPath();g.roundRect(134,180+dip*230,52,220,14);g.fill();g.fillStyle='#c9ced4';g.fillRect(156,400+dip*230,8,50);
  lbl(g,on?'Lis le dernier voyant allumé.':go?'Mesure en cours…':'Touche « Tremper le crayon ».',480,560,on?GN:TX,22,'center')}
};

/* ===================== PARCOURS QUIZ (48 étapes × 5 questions) ===================== */
/* chaque question : [énoncé, bonne réponse, faux 1, faux 2, faux 3, explication] */
const QZ_THEMES=[['Moteur et auxiliaires',1,17],['Freinage',18,21],['Liaison au sol',22,26],['Transmission',27,31],['Électricité',32,37],['Climatisation',38,47],['Aides à la conduite',48,48]];
const QZ=[
['Le moteur thermique',[
 ["Quelle transformation d'énergie réalise le moteur thermique ?","Chimique en mécanique, par la chaleur","Électrique en mécanique","Mécanique en chimique","Thermique en électrique","Le carburant brûle : la chaleur produite est transformée en énergie mécanique."],
 ["Quel est l'ordre de grandeur du rendement d'un moteur thermique ?","25 à 45 %","60 à 75 %","80 à 95 %","5 à 10 %","La plus grande partie de l'énergie du carburant part en chaleur."],
 ["Comment calcule-t-on le rapport volumétrique ρ ?","(V + Vc) / Vc","V / (V + Vc)","V × Vc","Vc / V","V = cylindrée unitaire, Vc = volume de la chambre de combustion."],
 ["Un cylindre fait 400 cm³ et sa chambre 40 cm³. Rapport volumétrique ?","11:1","10:1","9:1","12:1","ρ = (400 + 40) / 40 = 11."],
 ["1 ch correspond à environ…","0,736 kW","1,36 kW","0,5 kW","7,36 kW","Pour passer des kW aux ch, on divise par 0,736."]]],
['Le cycle à quatre temps',[
 ["Combien de tours de vilebrequin pour un cycle 4 temps ?","2 tours (720°)","1 tour (360°)","4 tours","1/2 tour","Un cycle = 4 temps = 2 tours de vilebrequin = 720°."],
 ["Pendant la compression…","Les soupapes sont fermées et le piston monte","La soupape d'admission est ouverte et le piston descend","La soupape d'échappement est ouverte et le piston monte","Les soupapes sont fermées et le piston descend","Compression : tout est fermé, le piston monte."],
 ["Comment calcule-t-on l'angle de croisement ?","AOA + RFE","AOE + RFA","AOA + RFA","RFE − AOA","Le croisement est la période où les deux soupapes sont ouvertes ensemble."],
 ["Que provoque une avance à l'allumage trop grande ?","Du cliquetis","Une fumée bleue","Une baisse de pression d'huile","Une surcharge de la batterie","L'avance compense la durée de la combustion ; trop d'avance fait cliqueter."],
 ["Sur un 4 cylindres, un temps moteur a lieu tous les…","180°","90°","360°","720°","720° divisés par 4 cylindres = 180°."]]],
['Bloc-cylindres et équipage mobile',[
 ["Que retient le joint de culasse ?","Les gaz, l'eau et l'huile","Seulement les gaz","Seulement l'huile","Le carburant","Le joint assure l'étanchéité des gaz, de l'eau et de l'huile."],
 ["Comment serre-t-on une culasse ?","En spirale, par paliers, au couple puis à l'angle","D'un bout à l'autre, au maximum","En croix, sans clé dynamométrique","Au hasard, à l'angle seulement","Et avec des vis neuves si le constructeur l'impose."],
 ["Combien de segments porte généralement un piston ?","3 (coupe-feu, étanchéité, racleur)","1","2","5","Trois segments : coupe-feu, étanchéité et racleur."],
 ["Quel est l'ordre d'allumage courant d'un 4 cylindres en ligne ?","1-3-4-2","1-2-3-4","1-4-2-3","4-3-2-1","Les manetons 1-4 et 2-3 sont à 180° : ordre 1-3-4-2."],
 ["Quel appareil indique par où s'échappe la fuite d'un cylindre ?","Le fuitomètre","Le compressiomètre","Le multimètre","Le régloscope","On écoute l'origine de la fuite : échappement, admission, carter…"]]],
['La distribution',[
 ["Par rapport au vilebrequin, l'arbre à cames tourne…","2 fois moins vite","À la même vitesse","2 fois plus vite","4 fois moins vite","r = Z menant / Z menée = 1/2."],
 ["Que provoque un jeu aux soupapes trop faible ?","La soupape peut brûler","Un bruit de claquement","Un mauvais remplissage seulement","Rien de grave","Jeu trop grand : bruit et mauvais remplissage."],
 ["Comment calcule-t-on la cale neuve ?","Cale actuelle + (jeu mesuré − jeu prescrit)","Cale actuelle − (jeu mesuré − jeu prescrit)","Jeu mesuré × 2","Jeu prescrit + cale actuelle","Si le jeu est trop grand, on monte une cale plus épaisse."],
 ["Après une intervention sur la distribution, avant de démarrer :","2 tours à la main puis contrôle des repères","On démarre pour vérifier","1/2 tour au démarreur","On contrôle seulement la tension","Sur un moteur à interférence, une erreur de calage détruit soupapes et pistons."],
 ["De quoi dépend le bon fonctionnement d'un déphaseur d'arbre à cames ?","De l'état de l'huile","Du liquide de refroidissement","De la courroie d'accessoires","Du liquide de frein","Le déphaseur hydraulique est commandé par une électrovanne et fonctionne avec l'huile moteur."]]],
['La lubrification',[
 ["Dans une huile 5W-30, que signifie 5W ?","La fluidité à froid","La viscosité à chaud","La teneur en cendres","Le nombre de vidanges","5W = fluidité à froid ; 30 = viscosité à chaud."],
 ["Dans quel ordre l'huile circule-t-elle ?","Carter, crépine, pompe, filtre, galerie principale","Carter, filtre, crépine, pompe, galerie","Pompe, carter, filtre, crépine, galerie","Galerie, filtre, pompe, crépine, carter","Puis paliers, culasse, turbo, et retour au carter."],
 ["Le voyant rouge de pression d'huile s'allume en roulant :","Arrêt immédiat du moteur","Rouler doucement jusqu'au garage","Rajouter du liquide de refroidissement","Attendre la prochaine vidange","Sans pression d'huile, le moteur se détruit très vite."],
 ["Les huiles ACEA C sont prévues pour…","Les moteurs avec catalyseur et FAP","Les moteurs anciens sans dépollution","Les boîtes de vitesses","Les moteurs 2 temps","Elles ont une faible teneur en cendres."],
 ["Que devient l'huile usagée ?","Elle part dans une filière agréée","Elle va à l'égout","Elle est jetée avec les ordures","Elle sert pour l'appoint","C'est un déchet dangereux."]]],
['Le refroidissement',[
 ["À quelle température travaille un moteur chaud ?","90 à 100 °C","50 à 60 °C","130 à 150 °C","200 °C","Le circuit maintient le moteur vers 90 à 100 °C."],
 ["Thermostat fermé, le liquide circule…","Dans la boucle courte, sans le radiateur","Dans le radiateur seulement","Nulle part","Dans le chauffage seulement","La boucle courte permet une montée en température rapide."],
 ["Pourquoi le circuit est-il sous pression ?","Pour que le liquide ne boue pas avant 120 à 130 °C","Pour faire tourner la pompe à eau","Pour refroidir l'huile","Pour remplir le vase","Le bouchon est taré à 1,0-1,5 bar."],
 ["Un thermostat bloqué ouvert provoque…","Un moteur qui reste trop froid","Une surchauffe","Une fuite d'huile","Une pression d'huile trop forte","Le liquide passe toujours par le radiateur."],
 ["Peut-on ouvrir le bouchon d'un circuit chaud ?","Non, jamais","Oui, s'il est sous pression","Oui, moteur tournant","Oui, en ajoutant de l'eau froide","Risque de brûlure grave : on attend que le circuit refroidisse."]]],
["Admission d'air et échappement",[
 ["Dans quel ordre l'air traverse-t-il l'admission ?","Filtre, débitmètre, papillon, collecteur","Débitmètre, filtre, collecteur, papillon","Papillon, filtre, débitmètre, collecteur","Collecteur, papillon, filtre, débitmètre","Puis l'air entre dans les cylindres."],
 ["Que mesure le débitmètre à film chaud ?","Le débit massique d'air","La pression du collecteur","La température d'échappement","La richesse","Le capteur MAP, lui, mesure la pression du collecteur."],
 ["Une prise d'air après le débitmètre donne…","Un mélange pauvre et un ralenti instable","Un mélange riche et de la fumée noire","Une surchauffe du catalyseur","Rien du tout","Cet air n'est pas mesuré : le mélange s'appauvrit."],
 ["Fumée bleue à l'échappement :","Le moteur brûle de l'huile","Trop de carburant","Liquide de refroidissement","Moteur froid","Noire = carburant ; blanche épaisse = liquide de refroidissement."],
 ["Le catalyseur est efficace…","Vers λ = 1 et au-dessus de 300 °C","Seulement moteur froid","Avec un mélange très riche","À toutes les températures","Il lui faut un mélange équilibré et de la chaleur."]]],
['La suralimentation',[
 ["La turbine du turbo est entraînée par…","Les gaz d'échappement","La courroie d'accessoires","Un moteur électrique","Le vilebrequin","Turbine et compresseur sont sur le même arbre."],
 ["Qu'est-ce que la wastegate ?","Une soupape de décharge qui limite la pression","Un filtre à air","Une vanne EGR","Un capteur de pression","Elle laisse passer une partie des gaz à côté de la turbine."],
 ["Rôle de l'échangeur (intercooler) ?","Refroidir l'air comprimé pour le rendre plus dense","Réchauffer l'air","Refroidir l'huile du turbo","Filtrer l'air","Un air plus froid est plus dense et limite le cliquetis."],
 ["Un turbo est détruit. Avant d'en monter un neuf…","On cherche la cause","On le remplace directement","On augmente la pression","On supprime l'échangeur","Manque d'huile, corps étranger ou fuite d'air : sinon le neuf casse aussi."],
 ["Comment est lubrifié le turbo ?","Par l'huile moteur","Il est graissé à vie","Par le liquide de refroidissement seul","Par le carburant","Il faut amorcer le graissage au remontage."]]],
['Alimentation essence',[
 ["Mélange stœchiométrique en essence :","14,7 kg d'air pour 1 kg d'essence","1 kg d'air pour 14,7 kg d'essence","10 kg d'air pour 1 kg","20 kg d'air pour 1 kg","C'est λ = 1."],
 ["λ < 1 signifie…","Mélange riche","Mélange pauvre","Mélange parfait","Moteur arrêté","λ > 1 : mélange pauvre."],
 ["En décélération, l'injection est…","Coupée","Enrichie","Maintenue à λ = 1","Doublée","Riche au démarrage à froid et à pleine charge, coupée en décélération."],
 ["Pression en injection directe essence ?","100 à plus de 300 bar","3 à 5 bar","1 600 bar","1 bar","Le mélange se fait dans le cylindre."],
 ["Une correction de richesse à long terme élevée révèle…","Un défaut durable","Un moteur neuf","Une batterie faible","Un pneu sous-gonflé","Entrée d'air, pression de carburant ou injecteur."]]],
["L'allumage",[
 ["La bobine d'allumage est…","Un transformateur","Un condensateur","Une résistance","Un relais","La coupure du primaire induit une haute tension au secondaire."],
 ["Tension au secondaire de la bobine ?","20 000 à 40 000 V","12 V","230 V","1 000 V","U2 ≈ U1 × N2 / N1."],
 ["Écartement des électrodes de bougie (ordre de grandeur) ?","0,7 à 1,1 mm","3 à 5 mm","0,1 mm","2 cm","Respecter la référence imposée."],
 ["Quand le régime augmente, l'avance…","Augmente","Diminue","Reste fixe","S'annule","Plus de charge = moins d'avance."],
 ["Un cylindre a des ratés. Premier test simple ?","Permuter les bobines","Changer le calculateur","Remplacer le catalyseur","Vidanger le moteur","Si le raté suit la bobine, elle est en cause."]]],
['Alimentation diesel',[
 ["Comment s'enflamme le gazole ?","Par auto-inflammation dans l'air comprimé","Par une bougie d'allumage","Par une bobine","Par la bougie de préchauffage à chaque cycle","Le diesel n'a pas de bougie d'allumage."],
 ["Comment se règle le couple d'un diesel ?","Par la quantité de gazole","Par un papillon","Par l'avance à l'allumage","Par la bougie","Il n'y a pas de papillon de réglage."],
 ["Pression d'un common rail ?","De 250 bar au ralenti à plus de 1 600 bar","3 bar","50 bar maxi","10 000 bar au ralenti","La pression est régulée à partir du capteur de pression de rampe."],
 ["Après remplacement d'un injecteur…","On saisit son code pour le bon cylindre","Rien à faire","On remet la batterie à zéro","On change tous les injecteurs","Sinon : ratés et fumées."],
 ["Recherche d'une fuite haute pression :","Jamais à la main","À la main moteur tournant","Avec un chiffon sur le doigt","En approchant l'oreille","Un jet haute pression peut blesser gravement."]]],
['Le GPL carburant',[
 ["Le GPL est composé de…","Propane et butane","Méthane","Éthanol","Hydrogène","Il est stocké liquide sous quelques bar."],
 ["Remplissage maximal d'un réservoir GPL ?","80 %","100 %","50 %","95 %","Il faut garder de la place pour la dilatation."],
 ["Comment chercher une fuite de GPL ?","Produit moussant ou détecteur","Avec un briquet","À l'odeur seulement","En chauffant le réservoir","Jamais à la flamme."],
 ["Où s'accumule le GPL en cas de fuite ?","Dans les points bas","Au plafond","Nulle part","Dans le moteur","Il est plus lourd que l'air."],
 ["Un véhicule GPL démarre…","À l'essence, puis passe au GPL","Directement au GPL","Au gazole","À l'électrique","Le passage se fait quand le détendeur est chaud."]]],
['Carburants et E85',[
 ["Taux d'éthanol dans l'E85 ?","65 à 85 % selon la saison","Toujours 100 %","10 %","5 %","L'E10 contient jusqu'à 10 % d'éthanol."],
 ["Énergie par litre de l'E85 par rapport à l'essence ?","Plus faible (environ −30 %)","Plus élevée","Identique","Double","La consommation en volume augmente."],
 ["Conséquence sur l'injection ?","Injection plus longue","Injection plus courte","Aucun changement","Injection coupée","Il faut plus de carburant pour la même énergie."],
 ["L'éthanol est hygroscopique : il…","Absorbe l'eau","Gèle facilement","S'enflamme seul","Ne se mélange pas à l'essence","Le filtre à carburant se change régulièrement."],
 ["De l'E85 dans un véhicule non compatible ?","Jamais","Oui, sans risque","Oui, l'hiver","Oui, à moitié plein","Seul un boîtier de conversion homologué le permet."]]],
['Hybrides et électriques',[
 ["Le Stop & Start correspond à…","Une micro-hybridation","Une hybridation complète","Un véhicule rechargeable","Un véhicule électrique","Puis viennent légère (48 V), complète, rechargeable."],
 ["L'onduleur transforme…","Le courant continu en alternatif","L'alternatif en continu","La haute tension en 12 V","La chaleur en électricité","Il alimente la machine électrique."],
 ["Énergie d'une batterie (kWh) = …","Tension × capacité","Tension ÷ capacité","Puissance ÷ temps","Intensité × résistance","SOC = jauge ; SOH = santé de la batterie."],
 ["Au-delà de quelle tension continue parle-t-on de haute tension ?","60 V","12 V","1 000 V","230 V","L'habilitation est alors obligatoire."],
 ["La recharge rapide DC se fait…","Par la borne (Combo CCS2)","Par le chargeur embarqué","Par la batterie 12 V","Par l'alternateur","En AC, c'est le chargeur embarqué qui travaille."]]],
['La dépollution',[
 ["Les NOx se forment…","Lors d'une combustion très chaude avec excès d'oxygène","Lors d'une combustion incomplète","Moteur froid seulement","Par évaporation du carburant","CO et HC viennent d'une combustion incomplète."],
 ["Le catalyseur trois voies…","Oxyde CO et HC et réduit les NOx","Filtre les particules","Injecte de l'AdBlue","Recycle les gaz","Seulement si λ ≈ 1 et à chaud."],
 ["Rôle du SCR avec AdBlue ?","Réduire les NOx","Brûler les suies","Réduire le CO","Refroidir l'échappement","Le FAP, lui, retient les particules."],
 ["Voyant moteur qui clignote ?","Ratés dangereux pour le catalyseur","Simple rappel d'entretien","Défaut sans gravité","Batterie faible","Voyant fixe = défaut antipollution."],
 ["Supprimer un dispositif antipollution, c'est…","Un délit","Autorisé hors autoroute","Conseillé pour la puissance","Sans conséquence","C'est interdit par la loi."]]],
['Contrôles et diagnostic moteur',[
 ["Un cylindre est à 8,6 bar (les autres 12,5). Avec un peu d'huile, il remonte à 11,9 bar. Cause probable ?","Segments ou cylindre usés","Soupape d'échappement qui fuit","Bougie usée","Injecteur bouché","L'huile comble le jeu des segments : la pression remonte."],
 ["Au fuitomètre, l'air sort par le pot d'échappement :","Soupape d'échappement","Soupape d'admission","Segments","Joint de culasse","La soupape d'échappement ne ferme pas."],
 ["Que mesure le test de compression relative ?","Le courant du démarreur pendant l'entraînement","La tension de charge","La pression d'huile","La dépression d'admission","Un cylindre qui comprime mal donne un pic de courant plus faible."],
 ["Ralenti instable, correction de richesse +22 %. Le mélange est…","Pauvre","Riche","Parfait","Coupé","Le calculateur enrichit au maximum pour compenser."],
 ["Hypothèse la plus probable dans ce cas ?","Une prise d'air après le débitmètre","Un injecteur qui fuit","Un catalyseur bouché","Une bougie neuve","Durite, joint de collecteur, reniflard, servofrein…"]]],
['Capteurs et actionneurs',[
 ["Cible à 60 dents, moteur à 2 400 tr/min : fréquence du signal ?","2 400 Hz","40 Hz","144 000 Hz","60 Hz","60 × 2 400 / 60 = 2 400 Hz."],
 ["Sonde CTN : quand le moteur chauffe, sa résistance…","Diminue","Augmente","Ne change pas","Devient infinie","La tension du signal baisse donc aussi."],
 ["Électrovanne à 100 Hz, créneau de 6 ms : RCO ?","60 %","6 %","16 %","100 %","Période = 10 ms ; 6 / 10 = 60 %."],
 ["Batterie débranchée, on lit 120 Ω entre CAN H et CAN L :","Une des deux résistances de 120 Ω n'est plus reliée","Le réseau est normal","Les deux fils sont en court-circuit","Le calculateur moteur est HS","Un réseau sain donne 60 Ω (deux 120 Ω en parallèle)."],
 ["Pourquoi un capteur d'arbre à cames ?","Pour connaître la phase du cycle","Pour mesurer le régime","Pour mesurer la température","Pour régler le jeu aux soupapes","Au PMH, le piston peut être en fin de compression ou d'échappement."]]],
['Principes du freinage',[
 ["Quand la vitesse double, l'énergie à dissiper…","Est multipliée par 4","Double","Reste la même","Est multipliée par 8","E = ½ m v²."],
 ["Le frein transforme l'énergie cinétique en…","Chaleur, par frottement","Électricité","Pression","Énergie chimique","Disques et garnitures doivent supporter et évacuer cette chaleur."],
 ["Distance d'arrêt = …","Distance de réaction + distance de freinage","Distance de freinage seulement","Distance de réaction × 2","Vitesse × temps","Le temps de réaction compte aussi."],
 ["Les trois parties du système de freinage ?","Commande, transmission hydraulique, récepteurs","Moteur, boîte, roues","Pédale, batterie, alternateur","Disque, pneu, jante","La commande est la pédale, les récepteurs sont les étriers et cylindres."],
 ["Rôle des deux circuits indépendants (en X ou en I) ?","Garder un frein de secours si un circuit fuit","Freiner deux fois plus fort","Alimenter l'ABS","Commander le frein à main","Le véhicule freine encore avec l'autre circuit."]]],
['Freins à disque et à tambour',[
 ["Étrier flottant : comment la plaquette extérieure est-elle serrée ?","L'étrier coulisse par réaction sur ses colonnettes","Par un deuxième piston","Par un ressort","Par le disque","Le piston pousse la plaquette intérieure, l'étrier ramène l'extérieure."],
 ["Qu'est-ce qui ramène le piston d'étrier au repos ?","Le joint de piston qui reprend sa forme","Un ressort de rappel","Le liquide de frein","La plaquette","Le joint à section carrée se déforme puis revient."],
 ["Disque marqué MIN TH 22 mm, mesuré à 21,6 mm :","Remplacer les deux disques et les plaquettes","Le rectifier","Le garder jusqu'à la révision","Changer seulement ce disque","Il est sous la cote mini : on change l'essieu."],
 ["Effet d'enroulement : le segment primaire…","S'arc-boute et freine plus fort","Freine moins","Ne freine pas","Est repoussé","Le tambour en rotation l'entraîne vers son appui."],
 ["Pourquoi trouve-t-on encore des tambours à l'arrière des petites voitures ?","Coût faible et frein de stationnement intégré","Ils évacuent mieux la chaleur","Ils sont plus légers","Ils sont plus progressifs","Ils chauffent et sont plus lourds, mais restent économiques."]]],
['Commande hydraulique',[
 ["Formule de la pression hydraulique ?","p = F ÷ S","p = F × S","p = S ÷ F","p = U × I","Pression = force divisée par surface."],
 ["Le maître-cylindre tandem…","Alimente deux circuits avec la même pression","Alimente un seul circuit","Double la pression d'un circuit","Remplace le servofrein","Deux circuits indépendants, même pression."],
 ["Pourquoi remplacer le liquide de frein régulièrement ?","Il absorbe l'eau","Il s'évapore","Il devient trop épais","Il attaque les disques","L'eau fait baisser son point d'ébullition."],
 ["Pédale de frein molle :","De l'air dans le circuit : il faut purger","Plaquettes neuves","Servofrein trop fort","Disques trop épais","L'air se comprime, le liquide non."],
 ["Qu'est-ce qui amplifie l'effort du conducteur ?","La pédale, l'hydraulique et le servofrein","Seulement le servofrein","Seulement les plaquettes","L'ABS","Levier, rapport de surfaces et assistance."]]],
['Frein de stationnement et aides',[
 ["Frein de stationnement électrique : avant de changer les plaquettes AR…","Passer en mode maintenance","Débrancher l'ABS","Serrer le frein à fond","Rien de spécial","Sinon on peut abîmer le moteur d'étrier."],
 ["But de l'ABS ?","Éviter le blocage des roues pour garder la direction","Raccourcir toujours le freinage","Freiner à la place du conducteur","Remplacer le frein à main","Une roue bloquée ne guide plus le véhicule."],
 ["Signal d'un capteur de roue passif ?","Alternatif","Carré","Continu","Aucun signal","Le capteur actif, lui, donne un signal carré."],
 ["Signal d'un capteur de roue actif ?","Carré","Alternatif","Continu fixe","Aucun","Il est alimenté par le calculateur."],
 ["REF, ASR, ESP et AFU utilisent…","Les mêmes capteurs et groupe hydraulique que l'ABS","Chacun un circuit séparé","Le frein à main","Le servofrein seulement","Ce sont des fonctions ajoutées à l'ABS."]]],
['Pneumatiques et roues',[
 ["Dans 205/55 R16 91 V, que veut dire 55 ?","La série (hauteur du flanc en % de la largeur)","La largeur en mm","Le diamètre en pouces","L'indice de vitesse","205 = largeur en mm."],
 ["Dans 205/55 R16 91 V, 16 correspond…","Au diamètre de jante en pouces","À la largeur","À l'indice de charge","À la pression","R = structure radiale."],
 ["Profondeur minimale légale des sculptures ?","1,6 mm","3 mm","0,5 mm","1 cm","En dessous, le pneu est interdit."],
 ["La pression des pneus se règle…","À froid","À chaud","Peu importe","Roue déposée","À chaud, la pression augmente."],
 ["Comment serre-t-on les roues ?","En étoile, à la clé dynamométrique, roue au sol","À la visseuse au maximum","En étoile, roue en l'air","Une vis sur deux","Au couple du constructeur."]]],
['La suspension',[
 ["Formule d'un ressort ?","F = k × x","F = m × v","F = p × S","F = U × I","k = raideur, x = écrasement."],
 ["Les ressorts se remplacent…","Par paire, à l'identique","Un seul suffit","Par quatre obligatoirement","Par un ressort plus dur","Pour garder le véhicule équilibré."],
 ["Un silentbloc se serre…","Véhicule sur ses roues","Roues pendantes","Moteur tournant","Sans couple","Il se déforme sans glisser : sinon il est précontraint."],
 ["Claquements fréquents dans le train avant :","Biellettes de barre stabilisatrice","Pneus neufs","Disques de frein","Bougies","La barre stabilisatrice limite le roulis."],
 ["Dépose d'un ressort de jambe de force :","Compresseur de ressort obligatoire","À la main","Au marteau","Avec un cric","Le ressort comprimé est très dangereux."]]],
["L'amortissement",[
 ["Rôle de l'amortisseur ?","Freiner les oscillations","Porter le véhicule","Régler la hauteur","Diriger les roues","C'est le ressort qui porte le véhicule."],
 ["L'amortisseur freine davantage…","En détente","En compression","Pareil dans les deux sens","À l'arrêt","Son effort dépend de la vitesse de la tige."],
 ["Un amortisseur monotube contient…","Un piston séparateur et du gaz haute pression","Un clapet de fond et du gaz basse pression","Seulement de l'air","Un ressort interne","Le bitube, lui, a un clapet de fond."],
 ["Le banc d'amortisseurs compare…","La gauche et la droite d'un essieu","L'avant et l'arrière","Le neuf et l'ancien","Les pneus","Un écart trop grand impose le remplacement."],
 ["Les amortisseurs se remplacent…","Par essieu","Un par un","Toujours les quatre","Jamais","Pour garder un comportement équilibré."]]],
['La direction',[
 ["En virage, la roue intérieure…","Braque plus que l'extérieure","Braque moins","Braque pareil","Ne braque pas","C'est l'épure de Jeantaud."],
 ["Le pignon de crémaillère transforme…","La rotation du volant en translation","La translation en rotation","Le couple en vitesse","L'hydraulique en électricité","La crémaillère pousse les biellettes."],
 ["Rapport de démultiplication de direction ?","14 à 18","1 à 2","50 à 60","100","Angle volant ÷ angle roue."],
 ["La direction assistée électrique utilise…","Un capteur de couple et un moteur électrique","Une pompe et un vérin","Un câble","Le servofrein","L'hydraulique, elle, utilise une valve rotative et un vérin."],
 ["Après une intervention sur la direction :","Initialiser le capteur d'angle","Remplacer l'airbag","Purger les freins","Changer le volant","Et pour l'airbag : batterie débranchée et temps d'attente."]]],
['Géométrie des trains',[
 ["Avant toute mesure de géométrie :","Pressions, pneus, jeux et hauteur de caisse","Rien, on mesure directement","Le niveau d'huile","La batterie","Sinon la mesure est fausse."],
 ["Angle inclus I = …","Carrossage + pivot","Chasse + pivot","Parallélisme + chasse","Carrossage − chasse","Il révèle un pivot déformé."],
 ["La chasse donne…","La stabilité en ligne droite et le rappel du volant","L'usure du pneu intérieur","Le roulis","Le freinage","Elle ramène les roues en ligne droite."],
 ["Le parallélisme se règle…","Par les biellettes, volant bloqué droit","Par les amortisseurs","Par la barre stabilisatrice","Par les pneus","Le réglage est réparti des deux côtés."],
 ["Avantage d'un déport au sol négatif ?","Le véhicule reste en ligne si un frein lâche","Direction plus légère","Moins d'usure","Plus de confort","Après réglage : capteur d'angle et aides à la conduite."]]],
["L'embrayage",[
 ["L'embrayage transmet le couple par…","Adhérence","Engrenage","Huile","Magnétisme","Il relie et sépare progressivement moteur et boîte."],
 ["Embrayé, le diaphragme…","Pince le disque entre plateau et volant","Est poussé par la butée","Libère le disque","Est desserré","Débrayé : la butée fait basculer le diaphragme."],
 ["Causes de patinage d'embrayage ?","Garnitures grasses ou diaphragme fatigué","Liquide de frein neuf","Pneus usés","Batterie faible","Le couple transmissible baisse."],
 ["Liquide d'une commande hydraulique d'embrayage ?","Liquide de frein","Huile moteur","Huile de boîte","Liquide de refroidissement","Elle se purge comme les freins."],
 ["Le volant bimasse…","Se contrôle (jeu angulaire) et ne se rectifie pas","Se rectifie toujours","Se change tous les 10 000 km","N'existe que sur boîte auto","Il filtre les vibrations du moteur."]]],
['Boîte de vitesses mécanique',[
 ["Le rapport r = …","Z menant / Z menée","Z menée / Z menant","Z menant × Z menée","Z menant − Z menée","N sortie = N entrée × r."],
 ["Si r < 1, le couple de sortie…","Augmente","Diminue","Reste égal","S'annule","C sortie = C entrée / r."],
 ["Rôle du synchroniseur ?","Rendre un pignon fou solidaire de son arbre","Changer le rapport de pont","Débrayer le moteur","Verrouiller la marche arrière","Synchronisation par cônes, puis crabotage."],
 ["Anneau de synchro usé :","La vitesse craque","La vitesse saute","Le moteur cale","La boîte chauffe","Les vitesses n'ont plus le temps de se synchroniser."],
 ["Le verrouillage empêche…","La vitesse de sauter","De passer deux rapports","La marche arrière","Le patinage","L'interdiction empêche deux rapports à la fois."]]],
['Boîtes automatiques',[
 ["Le convertisseur multiplie le couple grâce…","Au réacteur","Au pontage","Au train épicycloïdal","Au différentiel","Utile au démarrage."],
 ["Le pontage du convertisseur…","Supprime le glissement","Augmente le glissement","Change de rapport","Refroidit l'huile","Il relie directement moteur et boîte."],
 ["Train épicycloïdal : pour obtenir un rapport…","On entraîne un élément, on en bloque un, le 3e sort","On bloque tout","On entraîne les trois","On ne bloque rien","Embrayages et freins multidisques choisissent les éléments."],
 ["Avantage de la boîte à double embrayage ?","Passage sans rupture de couple","Pas d'huile","Pas d'électronique","Pas d'embrayage","Le rapport suivant est présélectionné."],
 ["Le niveau d'huile d'une boîte auto se contrôle…","À température précise","À froid seulement","Jamais","À la jauge moteur","Avec l'huile spécifique et souvent la valise."]]],
['Différentiel et transmissions',[
 ["Rôle du différentiel ?","Laisser les roues tourner à des vitesses différentes en virage","Augmenter le couple","Changer de rapport","Bloquer les roues","La roue extérieure fait plus de chemin."],
 ["En ligne droite, les satellites…","Ne tournent pas sur leur axe","Tournent très vite","Sont débrayés","Tournent en sens inverse","En virage, ils tournent sur leur axe."],
 ["N roue gauche + N roue droite = …","2 × N couronne","N couronne","N couronne ÷ 2","4 × N couronne","Le couple est partagé à égalité."],
 ["Joint de transmission côté boîte ?","Tripode coulissant","Homocinétique à billes","Cardan simple","Silentbloc","Côté roue : homocinétique à billes."],
 ["Soufflet de transmission déchiré :","Le remplacer vite","Attendre le contrôle technique","Mettre de la graisse dessus","Sans importance","Sinon le joint est condamné."]]],
['Transmission intégrale',[
 ["La transmission intégrale améliore…","La motricité","Le freinage","La consommation","La vitesse maxi","Elle n'améliore pas le freinage."],
 ["Un 4×4 enclenchable…","N'a pas de différentiel central","A un différentiel central permanent","S'utilise toujours sur route","A un coupleur électronique","On l'enclenche seulement sur sol glissant."],
 ["Le différentiel central compense…","Les vitesses différentes avant / arrière","Les vitesses gauche / droite","Le patinage d'embrayage","La pression des pneus","C'est le cas du 4×4 permanent."],
 ["Une transmission à la demande utilise…","Un coupleur multidisque piloté","Un convertisseur","Une chaîne","Un câble","Son huile se vidange."],
 ["Pneus d'un véhicule 4×4 ?","Même diamètre sur les quatre roues","Plus gros à l'arrière","Peu importe","Neufs à l'avant seulement","Sinon la transmission force en permanence."]]],
["Bases de l'électricité",[
 ["Loi d'Ohm ?","U = R × I","U = R ÷ I","P = R × I","I = U × R","Et la puissance : P = U × I."],
 ["Dans un montage en série…","Le courant est le même partout","La tension est la même partout","Le courant est nul","La tension est nulle","En parallèle : même tension."],
 ["Comment brancher un voltmètre ?","En parallèle","En série","Hors tension","À la place du fusible","L'ampèremètre se branche en série."],
 ["Le fusible protège…","Le câble","Le récepteur","La batterie","Le conducteur","Il fond avant que le câble ne chauffe."],
 ["Une mauvaise connexion se détecte par…","La chute de tension sous charge","La résistance hors tension seulement","L'odeur","Le bruit","On mesure pendant que le courant passe."]]],
['La batterie',[
 ["Une batterie 12 V contient…","6 éléments de 2,1 V en série","12 éléments de 1 V","3 éléments de 4 V","2 éléments de 6 V","La décharge forme du sulfate de plomb."],
 ["Les A (EN) indiquent…","Le courant de démarrage à froid","La capacité","La tension","Le poids","Les Ah indiquent la capacité."],
 ["Tension au repos d'une batterie chargée ?","12,6 V","11,8 V","14,4 V","13,8 V","Moins de 12,4 V : à recharger."],
 ["Véhicule Stop & Start : quelle batterie ?","EFB ou AGM, déclarée à la valise","Plomb classique","Lithium toujours","N'importe laquelle","Le calculateur doit connaître la batterie neuve."],
 ["Ordre de débranchement ?","Le − en premier, rebranché en dernier","Le + en premier","Les deux en même temps","Peu importe","Attention à l'hydrogène et à l'acide."]]],
['Le circuit de charge',[
 ["Rôle du rotor de l'alternateur ?","Créer le champ magnétique tournant","Produire les trois tensions","Redresser le courant","Régler la tension","Le stator produit les trois tensions alternatives."],
 ["Le pont de diodes…","Redresse le courant","Crée le champ","Stocke l'énergie","Démarre le moteur","Il transforme l'alternatif en continu."],
 ["Tension de charge normale ?","13,8 à 14,8 V","12 V","16 à 18 V","10 V","L'alternateur est souvent piloté (LIN)."],
 ["Le régulateur règle…","Le courant d'excitation","Le régime moteur","La tension au repos","Les diodes","Il agit sur le rotor."],
 ["Que contrôle-t-on sur un circuit de charge ?","Tension, débit, chutes de tension, ondulation","Seulement la tension au repos","La densité de l'huile","La pression des pneus","L'ondulation révèle une diode défectueuse."]]],
['Le démarrage',[
 ["Le démarreur est…","Un moteur à courant continu","Un alternateur","Un moteur pas à pas","Un transformateur","Il entraîne la couronne du volant moteur."],
 ["Rôle du solénoïde ?","Engrener le pignon puis fermer le contact de puissance","Charger la batterie","Redresser le courant","Régler l'avance","C'est le contacteur du démarreur."],
 ["Rôle de la roue libre ?","Protéger l'induit quand le moteur a démarré","Augmenter le couple","Engrener le pignon","Couper le courant","Le moteur ne peut pas entraîner le démarreur."],
 ["Le démarreur entraîne…","La couronne du volant moteur","La poulie de vilebrequin","L'arbre à cames","La pompe à eau","Par son pignon."],
 ["Démarrage difficile : on contrôle…","Batterie, tension au démarrage, chutes de tension","Seulement le démarreur","La pression d'huile","Les bougies de préchauffage","Chutes de tension sur le + et sur la masse."]]],
['Éclairage et multiplexage',[
 ["Ampoule halogène :","Ne pas toucher le verre","Toucher le verre pour la nettoyer","Elle est en haute tension","Elle n'a pas de culot","Les traces de doigts réduisent sa durée de vie."],
 ["Projecteurs xénon :","Haute tension et correcteur automatique","12 V sans danger","Pas de réglage","Ampoule à filament","Prudence lors de l'intervention."],
 ["Inclinaison des projecteurs au régloscope ?","Environ 1 à 1,5 %","10 %","0 %","5 à 8 %","Pour ne pas éblouir."],
 ["Le multiplexage…","Fait circuler beaucoup d'informations sur une même liaison","Multiplie la tension","Supprime les calculateurs","Remplace les fusibles","Moins de fils, plus d'informations."],
 ["Réseau CAN sain, batterie débranchée : résistance entre CAN H et CAN L ?","60 Ω","120 Ω","0 Ω","240 Ω","Deux résistances de 120 Ω en parallèle."]]],
['La sécurité passive',[
 ["La sécurité passive sert à…","Réduire les conséquences de l'accident","Éviter l'accident","Freiner automatiquement","Avertir le conducteur","Éviter l'accident, c'est la sécurité active."],
 ["Premier élément de protection ?","La ceinture","L'airbag","Le pare-chocs","L'ABS","L'airbag complète la ceinture."],
 ["Rôle du prétensionneur ?","Supprimer le mou de la ceinture","Gonfler l'airbag","Bloquer le siège","Couper le moteur","Il plaque l'occupant contre le siège."],
 ["Temps de gonflage d'un airbag ?","Une trentaine de millisecondes","1 seconde","5 secondes","1 minute","Capteurs, calculateur, allumeur, gonflage."],
 ["Mesurer un allumeur d'airbag à l'ohmmètre ?","Jamais","Oui, pour le contrôler","Oui, batterie branchée","Oui, airbag monté","Risque de déclenchement ; batterie débranchée et temps d'attente."]]],
['Rôle de la climatisation',[
 ["La climatisation maintient constantes…","La température et l'humidité","La pression des pneus","La vitesse","La tension batterie","Dans l'habitacle."],
 ["Elle améliore la visibilité par…","Le dégivrage et le désembuage","Les essuie-glaces","L'éclairage","Le lave-glace","L'air sec désembue vite."],
 ["Les trois systèmes associés ?","Ventilation, chauffage, production de froid","Moteur, boîte, freins","Pompe, filtre, radiateur","ABS, ESP, ASR","Air pulsé, circuit calorifique, circuit frigorifique."],
 ["Avec une climatisation régulée…","Le conducteur donne une consigne de température","Le conducteur règle tout","Il n'y a pas de commande","Il n'y a que le chauffage","En climatisation manuelle, il règle tout."],
 ["Effet sur la sécurité ?","Vigilance et isolation en zone polluée","Freinage plus court","Moins d'usure des pneus","Meilleure tenue de route","Un conducteur au frais reste plus attentif."]]],
["Circuit d'air pulsé",[
 ["Ordre de passage de l'air ?","Filtre, pulseur, évaporateur, radiateur de chauffage","Pulseur, filtre, radiateur, évaporateur","Évaporateur, filtre, pulseur, radiateur","Radiateur, évaporateur, filtre, pulseur","Selon la position du volet de mixage."],
 ["Qui règle le passage par le radiateur de chauffage ?","Le volet de mixage","Le pulseur","Le filtre","Le compresseur","Il mélange air froid et air chaud."],
 ["Les vitesses du pulseur sont obtenues par…","Des résistances en série ou un module de puissance","Un démarreur","Le thermostat","Le régulateur d'alternateur","Chaque résistance réduit le courant."],
 ["Pulseur qui ne marche qu'en vitesse maxi :","Une résistance coupée","Moteur de pulseur HS","Fusible grillé","Filtre colmaté","En vitesse maxi, le courant ne passe pas par les résistances."],
 ["Commande des volets ?","Câbles et tringles ou moteurs électriques","L'huile moteur","Le vide uniquement","Ils sont fixes","Moteurs électriques en climatisation automatique."]]],
['Le chauffage',[
 ["Le radiateur de chauffage récupère la chaleur par…","Le liquide de refroidissement","L'huile moteur","Les gaz d'échappement","Le fluide frigorigène","C'est la chaleur du moteur."],
 ["Compléments de chauffage possibles ?","Résistances, brûleur additionnel ou pompe à chaleur","Un deuxième moteur","Un turbo","Une deuxième batterie","Selon les véhicules."],
 ["Chauffage insuffisant : premier contrôle ?","La température du moteur (thermostat)","Le filtre à air moteur","La pression des pneus","La charge de climatisation","Un moteur trop froid chauffe mal."],
 ["Ensuite, on contrôle…","La température des deux durites du radiateur de chauffage","La tension batterie","La pression d'huile","Le liquide de frein","Pour voir si le liquide chaud circule."],
 ["Un thermostat bloqué ouvert donne…","Un moteur trop froid et un chauffage faible","Une surchauffe","Trop de chauffage","Aucun effet","Le liquide passe toujours par le radiateur moteur."]]],
['Le circuit frigorifique',[
 ["Fluides frigorigènes actuels ?","R134a et R1234yf","R12","Air comprimé","Liquide de refroidissement","Ils sont récupérés à chaque intervention."],
 ["Lors d'une intervention, le fluide est…","Récupéré, jamais rejeté","Rejeté dehors","Brûlé","Laissé dans le circuit ouvert","Station de récupération obligatoire."],
 ["Tuyaux chauds = côté…","Haute pression","Basse pression","Aspiration","Évaporateur","Tuyaux froids = basse pression."],
 ["Pour intervenir sur la clim, il faut…","Une attestation d'aptitude, des lunettes et des gants","Rien de spécial","Seulement des gants","Le permis poids lourd","Le fluide peut geler la peau et les yeux."],
 ["Quel élément n'est PAS dans la boucle frigorifique ?","Le radiateur de chauffage","Le condenseur","L'évaporateur","Le détendeur","Il fait partie du circuit calorifique."]]],
['Cycle frigorifique',[
 ["La vaporisation…","Absorbe la chaleur (évaporateur)","Restitue la chaleur","Ne change rien","Augmente la pression","C'est elle qui produit le froid."],
 ["La liquéfaction a lieu dans…","Le condenseur","L'évaporateur","Le détendeur","Le compresseur","Elle restitue la chaleur à l'extérieur."],
 ["La température de changement d'état dépend…","De la pression","De la couleur du fluide","Du régime moteur","De la batterie","Plus la pression est haute, plus elle est haute."],
 ["Le compresseur…","Élève la pression et la température","Les abaisse","Liquéfie le fluide","Détend le fluide","Le détendeur les abaisse."],
 ["Après le détendeur, le fluide est…","Diphasique (liquide + vapeur)","Totalement gazeux","Totalement liquide","Solide","Liquide en sortie de condenseur, gazeux en sortie d'évaporateur."]]],
['Le compresseur',[
 ["Le compresseur ne comprime que…","Du gaz","Du liquide","De l'huile","Un mélange liquide","Du liquide l'abîmerait."],
 ["Il aspire…","En BP et refoule en HP","En HP et refoule en BP","En BP et refoule en BP","En HP et refoule en HP","Basse pression à l'aspiration."],
 ["Cylindrée variable : on modifie…","L'angle du plateau","Le régime moteur","La taille des pistons","La courroie","Le débit s'adapte au besoin."],
 ["Huile d'un compresseur électrique ?","POE uniquement","PAG","Huile moteur","N'importe laquelle","Avec habilitation électrique obligatoire."],
 ["Technologies de compresseurs ?","Pistons axiaux, palettes, spirale, électrique","Turbine à gaz","Engrenages de boîte","Pompe à eau","Le scroll est un compresseur à spirale."]]],
["Organe de détente",[
 ["L'organe de détente…","Sépare HP et BP et fait chuter la pression","Augmente la pression","Filtre le fluide","Refroidit le condenseur","Orifice calibré ou détendeur."],
 ["Orifice calibré :","Section fixe, accumulateur côté BP","Section variable, bouteille côté HP","Pas de BP","Pilotage électrique","La charge en fluide est critique."],
 ["Détendeur thermostatique :","Section variable pilotée par la surchauffe","Section fixe","Commandé par le pulseur","Placé après le compresseur","Il adapte le débit."],
 ["Organe de détente colmaté :","BP très basse et froid insuffisant","BP très haute","Trop de froid","Aucun effet","Le fluide passe mal."],
 ["Avec un détendeur thermostatique, la bouteille déshydratante est…","Côté HP","Côté BP","Dans l'évaporateur","Absente","Avec un orifice calibré : accumulateur côté BP."]]],
['Le diagramme de Mollier',[
 ["Le diagramme log P – h se lit en…","Pression absolue","Pression relative","Volts","Degrés","Attention à la lecture des manomètres."],
 ["Sous la cloche :","Mélange liquide + vapeur","Liquide seul","Vapeur seule","Solide","À gauche : liquide ; à droite : vapeur."],
 ["Sur le diagramme, la détente est…","Une verticale (h constante)","Une horizontale","Une courbe","Une diagonale","L'enthalpie ne change pas."],
 ["Évaporation et condensation sont…","Des horizontales","Des verticales","Des diagonales","Des points","Elles se font à pression constante."],
 ["COP = …","Q évap / W","W / Q évap","Q évap × W","h2 − h1","Q évap = h1 − h4 ; W = h2 − h1."]]],
['Tirage au vide et charge',[
 ["Le tirage au vide évacue…","L'air et l'humidité","L'huile","Le fluide","Les impuretés métalliques","L'eau bout à basse température sous faible pression."],
 ["Durée minimale du tirage au vide ?","20 à 30 min","2 min","5 h","Aucune","Puis test de remontée."],
 ["Durée du test de remontée ?","10 à 15 min","1 min","1 h","24 h","On vérifie que le vide tient."],
 ["Un vide qui ne tient pas :","Fuite à rechercher","Circuit parfait","Compresseur neuf","Charger plus","On ne charge pas un circuit qui fuit."],
 ["La charge se fait…","À la masse exacte","Au jugé","Jusqu'à ce que ça refroidisse","En pression seulement","Relever aussi la masse récupérée pour diagnostiquer une fuite."]]],
['Électricité de la climatisation',[
 ["Le calculateur pilote…","Embrayage, motoventilateur, pulseur, volets","L'ABS","L'injection seulement","La direction","Il reçoit capteurs et commandes."],
 ["Compresseur interdit si…","Pression trop basse ou trop haute","Batterie neuve","Phares allumés","Portes fermées","C'est une protection du circuit."],
 ["Pourquoi couper le compresseur quand l'évaporateur est trop froid ?","Risque de givrage","Économie de carburant","Bruit","Usure des pneus","Un évaporateur givré bloque l'air."],
 ["Le compresseur est aussi coupé quand…","Le moteur a besoin de tout son couple","Le moteur est au ralenti","Il fait chaud","Le pulseur tourne","Par exemple en forte accélération."],
 ["Ordre de diagnostic ?","Lire les paramètres, contrôler la pression, piloter, mesurer","Remplacer le compresseur d'abord","Recharger directement","Mesurer au hasard","On part toujours des informations du calculateur."]]],
['Aides à la conduite (ADAS)',[
 ["Un système ADAS, c'est…","Capteurs + calculateur + actionneurs","Seulement une caméra","Un régulateur de vitesse","Un GPS","Caméra, radar, ultrasons ; freins, direction, moteur."],
 ["Le radar mesure…","La distance et la vitesse relative","Les panneaux","Les lignes","La température","La caméra reconnaît lignes, panneaux, obstacles."],
 ["Une caméra décalée de 1° vise à côté, à 100 m, d'environ…","1,75 m","1 cm","10 m","100 m","D'où l'importance du calibrage."],
 ["Il faut calibrer après…","Pare-brise, choc sur bouclier, géométrie","Une vidange","Des bougies","Un plein","Et dépose de capteur ou changement de hauteur."],
 ["Après un calibrage :","Conserver le rapport de calibrage","Le jeter","Rien","Débrancher la batterie","Il prouve que le travail a été fait."]]]];

/* ===================== POINTS XP ET NIVEAUX ===================== */
const XP_LV=[0,100,250,500,900,1500,2400,3600,5000,7000];
const XP_NOM=['Recrue','Stagiaire','Apprenti','Apprenti confirmé','Mécanicien','Mécanicien confirmé','Technicien','Technicien expert',"Chef d'atelier",'Expert'];
const xpGet=()=>+(store.get('atelier-xp')||0);
const xpLvl=x=>{let n=0;XP_LV.forEach((s,k)=>{if(x>=s)n=k});return n};
function xpCard(){const x=xpGet(),n=xpLvl(x),nx=XP_LV[n+1],p=nx?Math.round((x-XP_LV[n])/(nx-XP_LV[n])*100):100;
  return `<div class="xpc"><div class="xpt"><b>Niveau ${n+1} · ${XP_NOM[n]}</b><span>${x.toLocaleString('fr-FR')} XP</span></div><div class="xpb"><i style="width:${p}%"></i></div><small>${nx?`Encore ${(nx-x).toLocaleString('fr-FR')} XP pour le niveau ${n+2} · ${XP_NOM[n+1]}`:'Niveau maximum atteint : bravo !'}</small></div>`}
function xpAdd(v,at){if(!(v>0))return;const a=xpGet(),b=a+v,la=xpLvl(a),lb=xpLvl(b);store.set('atelier-xp',b);
  const f=document.createElement('div');f.className='xpf';f.textContent='+'+v+' XP';(at||document.body).appendChild(f);setTimeout(()=>f.remove(),1300);
  if(lb>la)setTimeout(()=>{const u=document.createElement('div');u.className='lvup';u.innerHTML=`<b>Niveau ${lb+1} !</b><span>${XP_NOM[lb]}</span>`;document.body.appendChild(u);sound(false);setTimeout(()=>u.remove(),2600)},400);
  const c=document.querySelector('.xpc');if(c)c.outerHTML=xpCard();}

/* ===================== PARCOURS QUIZ PAR ÉTAPES ===================== */
let QS=null;
const qzBest=()=>store.get('atelier-quiz')||{};
const qzOpen=k=>k===0||(qzBest()[k-1]||0)>=3;
const qzStars=s=>s>=5?'★★★':s>=4?'★★☆':s>=3?'★☆☆':'☆☆☆';
function qzMap(){
  eclStop();menuMode=true;sc=null;pts=0;cost=0;QS=null;$('shot').hidden=true;setState({w:1,up:0},'standG');$('title').textContent='Quiz techno';
  const best=qzBest(),done=Object.values(best).filter(s=>s>=3).length;
  panel.innerHTML=`<div class="tag">Quiz techno</div><h2>Parcours : ${QZ.length} étapes</h2>${xpCard()}
   <p class="ctx">5 questions par étape. 3 bonnes réponses ou plus débloquent l'étape suivante. Chaque bonne réponse rapporte 10 XP (3 XP quand tu rejoues une étape déjà réussie).</p>
   <p class="note">${done} étape${done>1?'s':''} réussie${done>1?'s':''} sur ${QZ.length}</p>
   ${QZ_THEMES.map(([t,a,b])=>`<h3 class="qzt">${t}</h3><div class="qzg">${QZ.slice(a-1,b).map((e,j)=>{const k=a-1+j,s=best[k],op=qzOpen(k);
     return `<button class="qzs${s>=3?' ok':''}" data-qz="${k}"${op?'':' disabled'}><i>${op?k+1:'🔒'}</i><b>${esc(e[0])}</b><span>${s!==undefined?qzStars(s):op?'À faire':'Bloquée'}</span></button>`}).join('')}</div>`).join('')}
   <button class="back" id="back">← Menu des missions</button>`;
  hud();window.scrollTo(0,0);
}
function qzStart(k){if(!qzOpen(k))return;QS={e:k,n:0,ok:0,rej:(qzBest()[k]||0)>=3,gain:0};qzQ()}
function qzQ(){
  const [title,qs]=QZ[QS.e],q=qs[QS.n];
  const ord=[1,2,3,4].sort(()=>Math.random()-.5);QS.ord=ord;QS.done=false;
  panel.innerHTML=`<div class="tag">Étape ${QS.e+1} · ${esc(title)}</div>
   <div class="qzp">${qs.map((_,j)=>`<i class="${j<QS.n?(QS.res&&QS.res[j]?'ok':'ko'):j===QS.n?'cur':''}"></i>`).join('')}</div>
   <p class="note">Question ${QS.n+1} / 5</p><h2>${esc(q[0])}</h2>
   <div class="opts" id="opts">${ord.map((o,j)=>`<button class="opt qza" data-qa="${j}"><b>${'ABCD'[j]}.</b> ${esc(q[o])}</button>`).join('')}</div>
   <div class="fb" id="fb"></div><button class="next" id="qzNext">${QS.n<4?'Question suivante →':'Voir le résultat →'}</button>
   <button class="back" id="qzMapB">← Parcours</button>`;
  hud();
}
function qzPick(j){
  if(QS.done)return;QS.done=true;const q=QZ[QS.e][1][QS.n],good=QS.ord[j]===1;QS.res=QS.res||[];QS.res[QS.n]=good;
  const bs=[...document.querySelectorAll('.qza')];bs.forEach((b,i)=>{b.disabled=true;if(QS.ord[i]===1)b.classList.add('right')});
  if(!good)bs[j].classList.add('wrong');
  const fb=$('fb');fb.className='fb show '+(good?'good':'bad');fb.innerHTML=`<strong>${good?'Bonne réponse !':'Pas tout à fait.'}</strong>${good?'':'La bonne réponse : '+esc(q[1])+'. '}${esc(q[5])}`;
  if(good){QS.ok++;const v=QS.rej?3:10;QS.gain+=v;xpAdd(v,bs[j]);sound(false)}else sound(true);
  $('qzNext').classList.add('show');
}
function qzEnd(){
  const k=QS.e,s=QS.ok,best=qzBest(),was=best[k];if(was===undefined||s>was){best[k]=s;store.set('atelier-quiz',best)}
  const pass=s>=3,nxt=k+1<QZ.length&&qzOpen(k+1);
  if(pass&&!QS.rej){xpAdd(20);QS.gain+=20}
  panel.innerHTML=`<div class="tag">Étape ${k+1} · ${esc(QZ[k][0])}</div><h2>${s} / 5 ${qzStars(s)}</h2>${xpCard()}
   <p class="ctx">${pass?(QS.rej?'Étape déjà réussie : tu révises.':'Étape réussie ! Bonus : +20 XP.')+(k+1<QZ.length?' L\'étape suivante est débloquée.':' Tu as fini tout le parcours !'):'Il faut au moins 3 bonnes réponses pour débloquer l\'étape suivante. Relis les explications et recommence.'}</p>
   <p class="note">XP gagnés sur cette étape : ${QS.gain}</p>
   ${nxt?`<button class="next show" data-qz="${k+1}">Étape suivante →</button>`:''}
   <button class="pb" style="flex:none" data-qz="${k}">Rejouer cette étape</button>
   <button class="back" id="qzMapB">← Parcours</button>`;
  if(pass)sound(false);hud();
}

/* ===================== MODE VR =====================
   Deux façons : « Support téléphone » (écran coupé en deux, on vise en tournant la tête, on valide en fixant 1,5 s ou en touchant l'écran)
   et « Casque VR » (WebXR, manettes ou regard). Le casque affiche une copie du jeu : mêmes questions, mêmes boutons, même logique. */
const VR={on:false,mode:null,r:null,scene:null,head:null,camL:null,camR:null,ui:null,items:[],hover:null,dwell:0,page:0,dirty:true,img:null,imgSrc:'',tex:{},rt:null,reticle:null,ring:null,q:new THREE.Quaternion(),yaw0:null,flash:0,flashBad:false,ctrls:[],drag:null};
const VR_DWELL=1.5;
function vrCanvas(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
function vrWrap(ctx,text,x,y,maxW,lh,maxLines){const words=String(text).split(/\s+/);let line='',n=0;
  for(const w of words){const t=line?line+' '+w:w;if(ctx.measureText(t).width>maxW&&line){ctx.fillText(line,x,y);y+=lh;n++;line=w;if(n>=maxLines-1){const rest=words.slice(words.indexOf(w)).join(' ');let s=rest;while(ctx.measureText(s+'…').width>maxW&&s.length)s=s.slice(0,-1);ctx.fillText(s+(s.length<rest.length?'…':''),x,y);return y+lh}}else line=t}
  if(line){ctx.fillText(line,x,y);y+=lh}return y}
function vrPlane(w,h,canvas){const tex=new THREE.CanvasTexture(canvas);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=4;
  return new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex,transparent:true}))}
function vrDispose(o){o.traverse(m=>{if(m.geometry)m.geometry.dispose();if(m.material){if(m.material.map&&!m.material.map.keep)m.material.map.dispose();m.material.dispose()}})}

/* Ce que le casque doit afficher : on lit la page du jeu */
function vrRead(){
  const modalEl=$('modal'),inModal=modalEl&&!modalEl.hidden,root=inModal?modalEl:panel;
  const vis=el=>!el.closest('[hidden]')&&(inModal||el.offsetParent!==null);
  const lines=[];
  root.querySelectorAll('.chip,.tag,h2,.ctx,.fb.show,.note,tr,label,.pcveh,.wh b,.vrbox b').forEach(el=>{if(!vis(el)||el.closest('.vrbox span'))return;
    if(el.closest('tr')&&el.tagName!=='TR')return;if(el.closest('.fb')&&!el.classList.contains('fb'))return;
    let t=el.tagName==='TR'?[...el.children].map(c=>c.textContent.trim()).join(' · '):el.tagName==='LABEL'?(el.childNodes[0]?.textContent||'').trim()+' : '+(el.querySelector('input')?.value||'—'):el.textContent;
    t=t.replace(/\s+/g,' ').trim();if(!t||/^Coûts de casse fictifs/.test(t)||/^Support téléphone/.test(t))return;
    lines.push((el.tagName==='H2'?'#':'')+t)});
  if(inModal&&$('q'))lines.push('#'+$('q').textContent.trim());
  const text=lines.join('\n');
  const btns=[...root.querySelectorAll('button')].filter(b=>!b.closest('[hidden]')&&(b.offsetParent!==null||b.closest('details')||inModal)&&getComputedStyle(b).visibility!=='hidden'&&b.textContent.trim()&&!/^(vrCard|vrXR|tfpIn|tfpOk)$/.test(b.id));
  const shot=$('shot');
  return {text,btns,inModal,img:(!inModal&&shot&&!shot.hidden&&shot.src)?shot.src:'',
