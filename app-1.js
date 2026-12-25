
import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
{
/* ===== Étapes (modifiables) =====
   s : w roue montée, up véhicule levé, cal 'on'|'hang', disc 'old'|'new'|'none'|'oily'
   v : point de vue de la caméra (voir VIEWS) */
const FREINS=[
{tag:"Préparation",v:'crouch',q:"Avant de lever la voiture, que fais-tu ?",ctx:"Le client signale un bruit métallique au freinage. Véhicule au sol, frein de stationnement serré.",s:{w:1,up:0,cal:'on',disc:'old'},o:[
 {t:"Je débloque les écrous de roue d'un quart de tour, véhicule au sol",r:'ok',e:"Au sol, la roue ne peut pas tourner : on débloque facilement et en sécurité."},
 {t:"Je lève directement, je débloquerai en l'air",r:'meh',e:"La roue tourne dans le vide, il faut quelqu'un sur la pédale : tu perds du temps."},
 {t:"Je dévisse entièrement les écrous au sol pour gagner du temps",r:'ko',e:"La roue n'est plus tenue : au levage elle peut se déboîter et tomber sur un pied.",c:150,fx:"ATTENTION !"}]},
{tag:"Levage",v:'under',q:"Où places-tu les bras du pont ?",ctx:"Pont 2 colonnes.",s:{w:1,up:0,cal:'on',disc:'old'},o:[
 {t:"Sous le carter d'huile, c'est solide",r:'ko',e:"Carter enfoncé, fuite d'huile : moteur à vidanger et carter à remplacer.",c:380,fx:"CRAC !"},
 {t:"Aux points de levage préconisés, tampons bien centrés",r:'ok',e:"Les points de levage sont renforcés et indiqués par le constructeur."},
 {t:"N'importe où sous le bas de caisse",r:'ko',e:"Bas de caisse plié et véhicule instable sur le pont.",c:420,fx:"CRAC !"}]},
{tag:"Contrôle",v:'close',q:"Comment vérifies-tu l'usure du disque ?",ctx:"Roue déposée.",s:{w:0,up:1,cal:'on',disc:'old'},o:[
 {t:"À l'œil, il a l'air creusé",r:'meh',e:"Un avis à l'œil n'est pas une mesure : tu ne peux pas justifier le remplacement au client."},
 {t:"Au palmer à disque, comparé à la cote mini (gravée ou doc constructeur)",r:'ok',e:"Mesure fiable sur la piste, sans la lèvre d'usure. Sous la cote mini : remplacement."},
 {t:"Au réglet",r:'meh',e:"Le réglet ne mesure pas au dixième et tombe sur la lèvre du bord."}]},
{tag:"Étrier",v:'close',q:"Les vis de guide sont déposées. Où mets-tu l'étrier ?",ctx:"Le flexible de frein est toujours raccordé.",s:{w:0,up:1,cal:'on',disc:'old'},o:[
 {t:"Je le laisse pendre par le flexible",r:'ko',e:"Le flexible se fissure à l'intérieur : à remplacer, puis purge du circuit.",c:90,fx:"CRAC !"},
 {t:"Je débranche le flexible pour être tranquille",r:'ko',e:"Liquide de frein partout (il attaque la peinture) et purge complète obligatoire.",c:120,fx:"SPLASH !"},
 {t:"Je le suspends avec un crochet à la suspension",r:'ok',e:"Le flexible ne travaille pas, le circuit reste fermé."}]},
{tag:"Sécurité",v:'calip',q:"Un collègue s'installe au volant pour déplacer la voiture. Que fais-tu ?",ctx:"L'étrier est suspendu, sans plaquettes ni disque devant le piston.",s:{w:0,up:1,cal:'hang',disc:'old'},o:[
 {t:"Je l'arrête et je pose un panneau « freins démontés » sur le volant",r:'ok',e:"Un appui sur la pédale ferait sortir le piston de l'étrier."},
 {t:"Je le laisse faire, il connaît son métier",r:'ko',e:"Il pompe sur la pédale : le piston sort, fuite au joint, étrier à remplacer.",c:160,fx:"PSCHHH !"},
 {t:"Je lui dis juste de ne pas trop appuyer",r:'ko',e:"Un seul appui suffit pour sortir le piston.",c:160,fx:"PSCHHH !"}]},
{tag:"Dépose disque",v:'close',q:"Le disque est grippé sur le moyeu. Comment le sors-tu ?",ctx:"Chape et vis de maintien déposées.",s:{w:0,up:1,cal:'hang',disc:'old'},o:[
 {t:"Dégrippant, puis maillet sur le bol du disque (ou vis d'extraction)",r:'ok',e:"On frappe sur la pièce qui part à la casse, jamais sur le roulement."},
 {t:"Gros coups de marteau sur le moyeu",r:'ko',e:"Les chocs marquent le roulement de roue : il ronflera dans 1 000 km.",c:140,fx:"BOUM !"},
 {t:"Je chauffe au chalumeau",r:'ko',e:"Graisse du roulement brûlée, capteur ABS fondu à côté.",c:210,fx:"FLAMMES !"}]},
{tag:"Moyeu",v:'close',q:"La face d'appui du moyeu est rouillée. Que fais-tu ?",ctx:"Disque usé déposé.",s:{w:0,up:1,cal:'hang',disc:'none'},o:[
 {t:"Je remonte directement, la rouille c'est rien",r:'ko',e:"Le disque est monté de travers : voile, vibrations au volant, le client revient.",c:110,fx:"VOILÉ !"},
 {t:"Je mets de la graisse sur la face d'appui",r:'meh',e:"La graisse retient la saleté et peut passer sur la piste. On nettoie à sec."},
 {t:"Je nettoie à la brosse métallique jusqu'à un appui propre",r:'ok',e:"Face d'appui plane et propre : le disque tourne rond."}]},
{tag:"Pièces",v:'bench',bench:['Ø266×12','Ø283×26 V','Ø266×22 V'],q:"L'OR indique : disque Ø 266 × 22 mm ventilé. Lequel prends-tu ?",ctx:"Trois cartons sur l'établi.",s:{w:0,up:1,cal:'hang',disc:'none'},o:[
 {t:"Ø 266 × 12 mm plein",r:'ko',e:"Trop fin : le piston va trop loin, l'étrier ne travaille plus correctement.",c:70,fx:"FAUX !"},
 {t:"Ø 283 × 26 mm ventilé",r:'ko',e:"C'est le disque d'un autre modèle : trop grand et trop épais pour l'étrier de cette 208.",c:70,fx:"FAUX !"},
 {t:"Ø 266 × 22 mm ventilé",r:'ok',e:"Référence conforme à l'OR et au véhicule."}]},
{tag:"Pièces",v:'stand',q:"Tu remplaces les disques et plaquettes…",ctx:"Seul le côté gauche fait du bruit.",s:{w:0,up:1,cal:'hang',disc:'none'},o:[
 {t:"Seulement à gauche, c'est lui qui est usé",r:'ko',e:"Freinage déséquilibré : la voiture tire d'un côté. Refus au contrôle technique possible.",c:0,fx:"ÇA TIRE !"},
 {t:"Des deux côtés du même essieu",r:'ok',e:"On remplace toujours par essieu pour garder un freinage équilibré."},
 {t:"Sur les quatre roues par principe",r:'meh',e:"Inutile si l'arrière est dans les cotes : le client paie pour rien."}]},
{tag:"Disque neuf",v:'close',q:"Le disque neuf est recouvert d'un film huileux. Que fais-tu ?",ctx:"Protection anticorrosion d'usine.",s:{w:0,up:1,cal:'hang',disc:'oily'},o:[
 {t:"Je le monte tel quel",r:'ko',e:"Les plaquettes s'imprègnent : freinage gras et faible.",c:95,fx:"ÇA GLISSE !"},
 {t:"Je le dégraisse au nettoyant frein des deux côtés",r:'ok',e:"Piste propre et sèche, les plaquettes accrochent dès le départ."},
 {t:"Je passe un coup de dégrippant pour le protéger",r:'ko',e:"Tu ajoutes un produit gras : plaquettes neuves bonnes à jeter.",c:95,fx:"ÇA GLISSE !"}]},
{tag:"Piston",v:'calip',q:"Comment repousses-tu le piston d'étrier ?",ctx:"Plaquettes neuves plus épaisses que les anciennes.",s:{w:0,up:1,cal:'hang',disc:'new'},o:[
 {t:"Repousse-piston, en surveillant le niveau du bocal",r:'ok',e:"Le liquide remonte dans le bocal : on évite qu'il déborde."},
 {t:"Tournevis entre le disque neuf et la plaquette",r:'ko',e:"Disque neuf rayé : c'est toi qui le paies.",c:85,fx:"SCRITCH !"},
 {t:"Pince étau directement sur le piston",r:'ko',e:"Piston marqué, cache-poussière déchiré : fuite assurée.",c:160,fx:"CRAC !"}]},
{tag:"Plaquettes",v:'calip',q:"Avant de monter les plaquettes neuves…",ctx:"Agrafes et chape nettoyées.",s:{w:0,up:1,cal:'hang',disc:'new'},o:[
 {t:"Pâte spéciale freins sur les contacts métal / chape, garnitures propres",r:'ok',e:"Coulissement libre, pas de grincement, rien sur la garniture."},
 {t:"Graisse sur la garniture pour éviter le bruit",r:'ko',e:"Plus aucun freinage sur cette roue.",c:95,fx:"DANGER !"},
 {t:"Rien, je monte à sec avec les guides grippés",r:'meh',e:"Plaquettes qui collent : grincement et usure rapide."}]},
{tag:"Remontage",v:'close',q:"Comment serres-tu les vis de l'étrier ?",ctx:"Étrier reposé sur la chape.",s:{w:0,up:1,cal:'on',disc:'new'},o:[
 {t:"À la clé à choc, à fond",r:'ko',e:"Filetage arraché dans le porte-moyeu.",c:240,fx:"CRAC !"},
 {t:"À la clé dynamométrique, au couple constructeur",r:'ok',e:"Couple respecté (et frein-filet si la doc le demande)."},
 {t:"À la main, ça tiendra",r:'ko',e:"Les vis se desserrent en roulant : l'étrier peut bloquer la roue.",c:300,fx:"DANGER !"}]},
{tag:"Roue",v:'crouch',q:"Comment serres-tu la roue ?",ctx:"Roue reposée, véhicule redescendu.",s:{w:1,up:0,cal:'on',disc:'new'},o:[
 {t:"Clé à choc à fond, en cercle",r:'ko',e:"Goujons étirés et disque neuf voilé par le serrage inégal.",c:130,fx:"VOILÉ !"},
 {t:"Au sol, en étoile, à la clé dynamométrique au couple",r:'ok',e:"Serrage régulier qui ne déforme pas le disque."},
 {t:"À la main, le client resserrera",r:'ko',e:"La roue peut se desserrer en roulant.",c:500,fx:"DANGER !"}]},
{tag:"Restitution",v:'standG',q:"Dernière chose avant l'essai routier ?",ctx:"Les pistons sont repoussés au fond des étriers.",s:{w:1,up:0,cal:'on',disc:'new'},o:[
 {t:"Je pars directement faire l'essai",r:'ko',e:"Première pression : pédale au plancher. La porte du garage s'en souvient.",c:900,fx:"BOUM !"},
 {t:"Je pompe la pédale jusqu'à ce qu'elle soit ferme et je vérifie le niveau",r:'ok',e:"Les pistons reviennent au contact. Ensuite essai et conseil de rodage au client."},
 {t:"Je rends la voiture, le client fera l'essai",r:'ko',e:"Le client n'a pas de frein au premier appui. Très grave.",c:900,fx:"DANGER !"}]}
];

const VIDANGE=[
{tag:"Préparation",v:'hood',q:"Dans quel état doit être le moteur pour la vidange ?",ctx:"La voiture arrive d'un essai routier de 30 minutes.",s:{up:0,hood:1},o:[
 {t:"Tiède : l'huile est fluide et s'écoule bien",r:'ok',e:"Huile chaude = fluide, elle entraîne mieux les dépôts. Tiède évite les brûlures."},
 {t:"Bouillant, tout de suite, et sans gants",r:'ko',e:"L'huile à plus de 100 °C brûle la peau. Gants et lunettes obligatoires.",c:0,fx:"AÏE !"},
 {t:"Complètement froid depuis la veille",r:'meh',e:"Ça marche, mais l'huile froide s'écoule mal : il en reste plus dans le moteur."}]},
{tag:"Pièces",v:'bench',bench:['10W-40','0W-30 B71 2312','5W-40'],q:"L'OR indique : huile 0W-30, norme PSA B71 2312. Quel bidon prends-tu ?",ctx:"Trois bidons sur l'établi.",s:{up:0,hood:1},o:[
 {t:"0W-30 PSA B71 2312",r:'ok',e:"Viscosité ET norme conformes à la préconisation constructeur."},
 {t:"10W-40, il est moins cher",r:'ko',e:"Huile non conforme : usure, filtre à particules encrassé, garantie perdue.",c:250,fx:"FAUX !"},
 {t:"5W-40, c'est ce qui restait",r:'ko',e:"Ni la viscosité ni la norme ne correspondent à la préconisation du constructeur.",c:250,fx:"FAUX !"}]},
{tag:"Levage",v:'below',q:"Véhicule levé. Avant de dévisser le bouchon de vidange…",ctx:"Tu es sous la voiture, le carter juste au-dessus de toi.",s:{up:2,rec:'away'},o:[
 {t:"Je place le récupérateur sous le bouchon, gants et lunettes en place",r:'ok',e:"L'huile tombe directement dans le récupérateur, pas sur toi ni au sol."},
 {t:"Je dévisse, j'irai chercher le bac après",r:'ko',e:"Huile partout au sol : risque de glissade et pollution.",c:80,fx:"SPLASH !"},
 {t:"Je pose un carton par terre",r:'ko',e:"Le carton déborde vite et l'huile file dans les caniveaux.",c:80,fx:"SPLASH !"}]},
{tag:"Bouchon",v:'below',q:"Avec quoi dévisses-tu le bouchon de vidange ?",ctx:"Bouchon à tête hexagonale.",s:{up:2,rec:'under'},o:[
 {t:"Clé à œil ou douille 6 pans de la bonne taille",r:'ok',e:"La clé tient toute la tête : pas de risque de l'arrondir."},
 {t:"Pince multiprise",r:'ko',e:"Tête du bouchon arrondie : impossible à déposer proprement.",c:60,fx:"CRAC !"},
 {t:"Clé à molette mal serrée",r:'ko',e:"La clé glisse : tête arrondie et main contre le carter.",c:60,fx:"CRAC !"}]},
{tag:"Écoulement",v:'below',q:"L'huile s'écoule. Pendant ce temps…",ctx:"Bouchon déposé.",s:{up:2,rec:'under',plug:'out'},o:[
 {t:"Je contrôle le bouchon et je prévois un joint neuf",r:'ok',e:"Le joint de bouchon est écrasé au serrage : il se remplace à chaque vidange."},
 {t:"Je remettrai l'ancien joint, il a l'air bon",r:'ko',e:"Joint écrasé = goutte à goutte sous la voiture du client.",c:40,fx:"PLIC !"},
 {t:"Je mets de la pâte silicone à la place du joint",r:'ko',e:"La pâte se détache et peut boucher la crépine de la pompe à huile.",c:600,fx:"DANGER !"}]},
{tag:"Bouchon",v:'below',q:"Comment resserres-tu le bouchon de vidange ?",ctx:"Joint neuf en place, carter en aluminium.",s:{up:2,rec:'under',plug:'in'},o:[
 {t:"À la clé dynamométrique, au couple constructeur",r:'ok',e:"Le bon couple : étanche sans abîmer le filetage du carter."},
 {t:"À fond avec une rallonge",r:'ko',e:"Filetage du carter alu arraché : carter à remplacer.",c:450,fx:"CRAC !"},
 {t:"À la main, juste en contact",r:'ko',e:"Le bouchon se dévisse en roulant : moteur vidé, moteur serré.",c:3500,fx:"BOUM !"}]},
{tag:"Filtre",v:'filter',q:"Comment déposes-tu le filtre à huile ?",ctx:"Filtre à cartouche vissée (exemple).",s:{up:2,rec:'under',filt:'old'},o:[
 {t:"Clé à filtre, récupérateur dessous",r:'ok',e:"Dépose propre, l'huile du filtre tombe dans le récupérateur."},
 {t:"Je le transperce avec un tournevis pour faire levier",r:'meh',e:"Ça finit par venir, mais tu en mets partout."},
 {t:"À la main en forçant avec les gants pleins d'huile",r:'meh',e:"Ça glisse, tu perds du temps."}]},
{tag:"Filtre",v:'filter',q:"Avant de visser le filtre neuf…",ctx:"Ancien filtre déposé.",s:{up:2,rec:'under',filt:'off'},o:[
 {t:"Je vérifie que l'ancien joint n'est pas resté collé et j'huile le joint neuf",r:'ok',e:"Un seul joint, huilé : étanchéité parfaite et démontage facile la prochaine fois."},
 {t:"Je visse directement le neuf",r:'ko',e:"L'ancien joint était resté collé : double joint, fuite massive au démarrage.",c:900,fx:"SPLASH !"},
 {t:"Je graisse le joint à la graisse",r:'meh',e:"On huile le joint avec de l'huile moteur neuve, pas de graisse."}]},
{tag:"Filtre",v:'filter',q:"Comment serres-tu le filtre neuf ?",ctx:"Joint huilé, vissé jusqu'au contact.",s:{up:2,rec:'under',filt:'new'},o:[
 {t:"Selon l'indication du filtre (souvent 3/4 de tour à la main après contact)",r:'ok',e:"Le joint est comprimé juste ce qu'il faut."},
 {t:"À la clé à filtre, à fond",r:'ko',e:"Joint écrasé qui fuit, filtre impossible à démonter à la prochaine vidange.",c:120,fx:"CRAC !"},
 {t:"Juste en contact, sans serrer",r:'ko',e:"Fuite dès que la pression d'huile monte.",c:900,fx:"SPLASH !"}]},
{tag:"Remplissage",v:'hood',q:"Combien d'huile mets-tu ?",ctx:"Véhicule redescendu, capot ouvert.",s:{up:0,hood:1},o:[
 {t:"La quantité de la doc constructeur, puis contrôle à la jauge",r:'ok',e:"On verse la quantité préconisée et on ajuste entre mini et maxi."},
 {t:"Jusqu'à ras du bouchon de remplissage",r:'ko',e:"Beaucoup trop d'huile : joints poussés, fumée, catalyseur abîmé.",c:700,fx:"FUMÉE !"},
 {t:"5 litres, c'est toujours 5 litres",r:'ko',e:"Chaque moteur a sa capacité : trop ou pas assez, c'est la casse.",c:700,fx:"FUMÉE !"}]},
{tag:"Contrôle",v:'hood',q:"Le plein est fait. Ensuite ?",ctx:"Bouchon de remplissage reposé.",s:{up:0,hood:1},o:[
 {t:"Je démarre, je vérifie l'étanchéité, puis le niveau à la jauge quelques minutes après l'arrêt",r:'ok',e:"Le filtre s'est rempli : le niveau baisse un peu, on complète si besoin."},
 {t:"Je rends la voiture sans démarrer",r:'ko',e:"Une fuite au filtre ou au bouchon passe inaperçue.",c:900,fx:"DANGER !"},
 {t:"Je fais monter le moteur au rupteur pour faire circuler l'huile",r:'ko',e:"Moteur à sec quelques secondes, à fond : usure grave des coussinets.",c:1500,fx:"BOUM !"}]},
{tag:"Environnement",v:'floor',q:"Que fais-tu de l'huile usagée ?",ctx:"Le récupérateur est plein.",s:{up:0,hood:1,rec:'full'},o:[
 {t:"Je la vide dans la cuve de collecte, reprise par une filière agréée",r:'ok',e:"L'huile usagée est un déchet dangereux : collecte obligatoire."},
 {t:"Dans l'évier de l'atelier",r:'ko',e:"Un litre d'huile pollue une énorme quantité d'eau. Amende pour le garage.",c:1500,fx:"POLLUTION !"},
 {t:"Dans un bidon que je mets à la poubelle",r:'ko',e:"Déchet dangereux dans les ordures : interdit.",c:1500,fx:"POLLUTION !"}]}
];

const BATTERIE=[
{tag:"Sécurité",v:'bat',q:"Avant de débrancher la batterie…",ctx:"Remplacement de la batterie 12 V. Capot ouvert.",s:{up:0,hood:1,bat:'in'},o:[
 {t:"Contact coupé, clé hors du véhicule, procédure constructeur consultée",r:'ok',e:"Certains véhicules demandent un temps d'attente ou une sauvegarde des mémoires."},
 {t:"Je débranche moteur tournant pour aller plus vite",r:'ko',e:"Pic de tension : calculateurs et alternateur en danger.",c:800,fx:"ZAP !"},
 {t:"Je laisse le contact, c'est juste la batterie",r:'ko',e:"Étincelle à la borne et calculateurs perturbés.",c:300,fx:"ZAP !"}]},
{tag:"EPI",v:'bat',q:"Comment t'équipes-tu ?",ctx:"Batterie au plomb : acide et forte intensité.",s:{up:0,hood:1,bat:'in'},o:[
 {t:"Gants, lunettes, et j'enlève bague et montre",r:'ok',e:"Une bague qui touche + et masse chauffe au rouge en une seconde."},
 {t:"Je garde ma bague, je ferai attention",r:'ko',e:"Court-circuit par la bague : brûlure grave au doigt.",c:0,fx:"ZAP !"},
 {t:"Pas besoin de lunettes pour une batterie",r:'meh',e:"L'électrolyte est un acide : une projection dans l'œil est très grave."}]},
{tag:"Débranchement",v:'bat',q:"Quelle borne débranches-tu en premier ?",ctx:"Clé plate en main.",s:{up:0,hood:1,bat:'in'},o:[
 {t:"La borne négative (–) d'abord",r:'ok',e:"Si la clé touche la carrosserie, rien ne se passe : la masse est déjà coupée."},
 {t:"La borne positive (+) d'abord",r:'ko',e:"La clé touche la carrosserie : court-circuit, étincelles, clé soudée.",c:200,fx:"ZAP !"},
 {t:"Peu importe",r:'ko',e:"L'ordre compte : – en premier au débranchement.",c:200,fx:"ZAP !"}]},
{tag:"Outillage",v:'bat',q:"Où poses-tu ta clé pendant que tu débranches le + ?",ctx:"Borne – déjà débranchée et écartée.",s:{up:0,hood:1,bat:'in'},o:[
 {t:"Sur l'établi ou dans ma poche, jamais sur la batterie",r:'ok',e:"Un outil posé sur les deux bornes = court-circuit."},
 {t:"Sur le dessus de la batterie",r:'ko',e:"La clé glisse entre les bornes : étincelles, risque d'explosion des gaz.",c:250,fx:"ZAP !"},
 {t:"Sur l'aile, sans protection",r:'meh',e:"Pas de court-circuit, mais l'aile est rayée : utilise une housse d'aile."}]},
{tag:"Dépose",v:'bat',q:"Comment sors-tu la batterie ?",ctx:"Bornes débranchées.",s:{up:0,hood:1,bat:'in'},o:[
 {t:"Je dépose la bride de maintien et je la soulève droite par la poignée",r:'ok',e:"Batterie lourde : on la garde à plat et on plie les jambes."},
 {t:"Je tire fort sans enlever la bride",r:'ko',e:"Bac de batterie fendu et support tordu.",c:150,fx:"CRAC !"},
 {t:"Je la sors en la penchant",r:'ko',e:"Acide qui coule sur les gants et la carrosserie.",c:180,fx:"SPLASH !"}]},
{tag:"Pièces",v:'bench',bench:['70Ah 640A','45Ah 400A','70Ah 760A AGM'],q:"Origine : 70 Ah, 760 A (EN), AGM, véhicule Start & Stop (exemple). Laquelle prends-tu ?",ctx:"Trois batteries sur l'établi.",s:{up:0,hood:1,bat:'out'},o:[
 {t:"70 Ah, 760 A, AGM",r:'ok',e:"Même capacité, même courant de démarrage, même technologie, même polarité."},
 {t:"70 Ah, 640 A, batterie classique",r:'ko',e:"Une batterie classique ne supporte pas le Start & Stop : morte en quelques mois.",c:180,fx:"FAUX !"},
 {t:"45 Ah, 400 A, moins chère",r:'ko',e:"Trop faible : démarrages difficiles dès l'hiver.",c:120,fx:"FAUX !"}]},
{tag:"Pose",v:'bat',q:"Batterie neuve posée sur son support. Ensuite ?",ctx:"Même sens de bornes que l'ancienne.",s:{up:0,hood:1,bat:'new'},o:[
 {t:"Je remonte et serre la bride de maintien",r:'ok',e:"Une batterie mal fixée bouge, peut toucher le capot et faire un court-circuit."},
 {t:"Pas besoin de bride, elle est lourde",r:'ko',e:"Au premier virage elle bouge, la borne + touche le capot.",c:400,fx:"ZAP !"},
 {t:"Je la cale avec un chiffon",r:'ko',e:"Le chiffon s'imbibe et brûle près des bornes.",c:400,fx:"FLAMMES !"}]},
{tag:"Branchement",v:'bat',q:"Quelle borne rebranches-tu en premier ?",ctx:"Batterie fixée.",s:{up:0,hood:1,bat:'new'},o:[
 {t:"La positive (+) d'abord, la négative (–) en dernier",r:'ok',e:"L'inverse du débranchement : la masse se rebranche en dernier."},
 {t:"La négative (–) d'abord",r:'ko',e:"En serrant le +, la clé touche la masse : court-circuit.",c:200,fx:"ZAP !"},
 {t:"Peu importe",r:'ko',e:"Au branchement : + en premier, – en dernier.",c:200,fx:"ZAP !"}]},
{tag:"Cosses",v:'bat',q:"Comment fixes-tu les cosses ?",ctx:"Cosses propres.",s:{up:0,hood:1,bat:'new'},o:[
 {t:"Serrées correctement, puis protection des bornes (graisse ou spray)",r:'ok',e:"Bon contact électrique et pas d'oxydation."},
 {t:"Je tape la cosse au marteau pour l'enfoncer",r:'ko',e:"Borne en plomb déformée ou fendue : batterie neuve abîmée.",c:180,fx:"CRAC !"},
 {t:"Juste posées, sans serrer",r:'ko',e:"Mauvais contact : la voiture ne démarre pas et la cosse chauffe.",c:0,fx:"ZAP !"}]},
{tag:"Remise en service",v:'bat',q:"La voiture démarre. C'est fini ?",ctx:"Véhicule Start & Stop.",s:{up:0,hood:1,bat:'new'},o:[
 {t:"Non : initialisations (vitres, radio…) et déclaration de la batterie à l'outil de diag si demandé",r:'ok',e:"Sur beaucoup de Start & Stop, le calculateur doit connaître la batterie neuve."},
 {t:"Oui, je rends la voiture",r:'meh',e:"Vitres en mode manuel et Start & Stop qui ne marche plus : le client revient."},
 {t:"Je fais un effacement de tous les calculateurs",r:'meh',e:"Inutile : on suit la procédure constructeur."}]},
{tag:"Environnement",v:'floor',q:"Que fais-tu de l'ancienne batterie ?",ctx:"Elle est au sol, à côté de toi.",s:{up:0,hood:1,bat:'new'},o:[
 {t:"Bac de collecte des batteries usagées (filière de recyclage)",r:'ok',e:"Plomb et acide se recyclent : déchet dangereux à collecter."},
 {t:"Dans la benne à ferraille",r:'ko',e:"Interdit : acide et plomb dans la nature.",c:1500,fx:"POLLUTION !"},
 {t:"Je la rends au client",r:'meh',e:"Le garage doit proposer la reprise et la collecte."}]}
];

/* illustrations disponibles (numéros d'étape) */
const IMGS={freins:[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],vidange:[1,2,3,4,5,6,7,8,9,10,11,12],batterie:[1,2,3,4,5,6,7,8,9,10,11],tambour:[1,2,3,4,5,6,7,8,9,10,11,12],purge:[1,2,3,4,5,6,7,8,9,10,11,12],distrib:[1,2,3,4,5,6,7,8,9,10,11,12,13]};

const TAMBOUR=[
{tag:"Préparation",v:'close',q:"Avant de déposer le tambour arrière, que fais-tu ?",ctx:"Peugeot 208 levée, roue arrière droite déposée. Véhicule calé, boîte au neutre.",s:{w:0,up:1,cal:'on',disc:'old'},o:[
 {t:"Je desserre complètement le frein à main",r:'ok',e:"Frein à main serré, les mâchoires plaquent le tambour : impossible de le sortir sans casse."},
 {t:"Je laisse le frein à main serré pour que rien ne bouge",r:'ko',e:"Le tambour reste bloqué par les mâchoires : tu arraches les garnitures en tirant.",c:140,fx:"CRAC !"},
 {t:"Je débranche la batterie",r:'meh',e:"Inutile pour cette intervention : ce n'est pas le bon geste ici."}]},
{tag:"Dépose",v:'close',q:"Le tambour ne vient pas : il bute sur une lèvre d'usure. Que fais-tu ?",ctx:"Frein à main desserré.",s:{w:0,up:1,cal:'on',disc:'old'},o:[
 {t:"Je ramène le rattrapage d'usure au minimum, puis petits coups de maillet sur le pourtour",r:'ok',e:"Les mâchoires se resserrent, le tambour passe la lèvre d'usure sans forcer."},
 {t:"Gros coups de marteau sur le bord du tambour",r:'ko',e:"La fonte est cassante : tambour fêlé, éclats projetés.",c:90,fx:"CRAC !"},
 {t:"Je fais levier avec un pied de biche contre le flasque",r:'ko',e:"Flasque tordu, cylindre de roue déplacé : fuite de liquide.",c:180,fx:"CRAC !"}]},
{tag:"Contrôle",v:'close',q:"Comment contrôles-tu le tambour ?",ctx:"Tambour déposé.",s:{w:0,up:1,cal:'on',disc:'old'},o:[
 {t:"Je mesure le diamètre intérieur et je le compare à la cote maxi (gravée ou doc)",r:'ok',e:"Au-delà de la cote maxi, le tambour se remplace."},
 {t:"À l'œil, il a l'air bon",r:'meh',e:"Un contrôle se fait par la mesure, pas à l'œil."},
 {t:"Je mesure l'épaisseur extérieure au réglet",r:'meh',e:"On contrôle le diamètre intérieur de la piste de frottement, pas l'extérieur."}]},
{tag:"Sécurité",v:'close',q:"Il y a beaucoup de poussière de garniture. Comment nettoies-tu ?",ctx:"Mâchoires visibles, poussière grise partout.",s:{w:0,up:1,cal:'on',disc:'old'},o:[
 {t:"Nettoyant frein et chiffon, sans soufflette, masque si besoin",r:'ok',e:"La poussière de frein ne doit pas être mise en suspension dans l'air que tu respires."},
 {t:"Un bon coup de soufflette à air comprimé",r:'ko',e:"Tu respires le nuage de poussière et tu en mets partout dans l'atelier.",c:0,fx:"ATTENTION !"},
 {t:"Je laisse, ça ne gêne pas",r:'meh',e:"La poussière gêne le contrôle des pièces et le remontage."}]},
{tag:"Démontage",v:'close',q:"Comment déposes-tu les ressorts de rappel ?",ctx:"Avant tout démontage.",s:{w:0,up:1,cal:'on',disc:'old'},o:[
 {t:"Je prends une photo de l'ensemble, puis j'utilise la pince à ressorts de frein",r:'ok',e:"La photo évite les erreurs au remontage ; la pince tient le ressort sans qu'il parte."},
 {t:"Je force avec un tournevis",r:'ko',e:"Le ressort saute : blessure à la main ou au visage, ressort perdu.",c:30,fx:"AÏE !"},
 {t:"À la pince multiprise",r:'meh',e:"Le ressort glisse et se déforme : il ne rappellera plus correctement."}]},
{tag:"Cylindre de roue",v:'close',q:"Les mâchoires sont déposées. Que vérifies-tu ensuite ?",ctx:"Le cylindre de roue est visible en haut du flasque.",s:{w:0,up:1,cal:'on',disc:'old'},o:[
 {t:"J'écarte les cache-poussière du cylindre de roue pour chercher une fuite",r:'ok',e:"Une fuite sur des garnitures neuves les rend inutilisables : on remplace le cylindre si besoin."},
 {t:"Rien, je remonte directement les neuves",r:'ko',e:"Le cylindre fuyait : garnitures neuves imbibées de liquide, freinage faible.",c:120,fx:"PLIC !"},
 {t:"J'appuie sur la pédale pour voir si le piston sort",r:'ko',e:"Sans mâchoires, les pistons sortent du cylindre : fuite et purge obligatoire.",c:160,fx:"PSCHHH !"}]},
{tag:"Pièces",v:'stand',q:"Tu remplaces les mâchoires…",ctx:"Seul le côté droit est usé.",s:{w:0,up:1,cal:'on',disc:'old'},o:[
 {t:"Des deux côtés de l'essieu arrière",r:'ok',e:"Toujours par essieu, pour un freinage équilibré."},
 {t:"Seulement à droite",r:'ko',e:"Freinage déséquilibré, la voiture se met de travers au freinage.",c:0,fx:"ÇA TIRE !"},
 {t:"Seulement la mâchoire la plus usée",r:'ko',e:"Jamais une seule mâchoire : le jeu se remplace complet, par essieu.",c:0,fx:"FAUX !"}]},
{tag:"Remontage",v:'close',q:"Comment remontes-tu les mâchoires neuves ?",ctx:"Kit de mâchoires et ressorts neufs.",s:{w:0,up:1,cal:'on',disc:'old'},o:[
 {t:"Comme sur la photo et le côté opposé : mâchoire tendue et comprimée à leur place",r:'ok',e:"Une mâchoire inversée freine beaucoup moins bien."},
 {t:"Au hasard, elles se ressemblent",r:'ko',e:"Mâchoires inversées : freinage faible et usure anormale.",c:0,fx:"FAUX !"},
 {t:"Sans les ressorts, ils ne servent à rien",r:'ko',e:"Sans ressorts de rappel, les mâchoires frottent en permanence : tambour brûlant.",c:250,fx:"FUMÉE !"}]},
{tag:"Réglage",v:'close',q:"Avant de reposer le tambour, comment règles-tu le rattrapage d'usure ?",ctx:"Mâchoires remontées.",s:{w:0,up:1,cal:'on',disc:'old'},o:[
 {t:"Au minimum, pour que le tambour neuf passe, il se réglera ensuite tout seul",r:'ok',e:"Le rattrapage automatique se met en place en actionnant la pédale."},
 {t:"Au maximum, pour que ça freine tout de suite",r:'ko',e:"Le tambour ne passe pas, ou il frotte en permanence et chauffe.",c:250,fx:"FUMÉE !"},
 {t:"Je ne touche à rien",r:'meh',e:"Avec des garnitures neuves plus épaisses, le tambour risque de ne pas passer."}]},
{tag:"Mise en place",v:'stand',q:"Le tambour et la roue sont remontés. Ensuite ?",ctx:"Véhicule toujours levé.",s:{w:1,up:1,cal:'on',disc:'new'},o:[
 {t:"J'appuie plusieurs fois sur la pédale de frein pour mettre en place le rattrapage",r:'ok',e:"Les mâchoires viennent au contact du tambour : pédale ferme."},
 {t:"Je redescends et je pars",r:'ko',e:"Premier freinage : pédale longue, la voiture freine mal.",c:900,fx:"BOUM !"},
 {t:"Je serre le frein à main à fond plusieurs fois",r:'meh',e:"Ça ne remplace pas les appuis sur la pédale pour le rattrapage."}]},
{tag:"Frein à main",v:'standG',q:"Comment règles-tu le frein à main ?",ctx:"Câbles accessibles.",s:{w:1,up:0,cal:'on',disc:'new'},o:[
 {t:"Selon la méthode constructeur (nombre de crans), roues libres une fois desserré",r:'ok',e:"Le frein à main tient au bon nombre de crans et ne frotte pas une fois desserré."},
 {t:"Je tends le câble au maximum",r:'ko',e:"Les mâchoires frottent en roulant : tambours brûlants, garnitures cuites.",c:300,fx:"FUMÉE !"},
 {t:"Je n'y touche pas",r:'meh',e:"Après des mâchoires neuves, on contrôle toujours le réglage du frein à main."}]},
{tag:"Contrôle final",v:'standG',q:"Dernière chose avant de rendre la voiture ?",ctx:"Roues remontées, serrées au couple.",s:{w:1,up:0,cal:'on',disc:'new'},o:[
 {t:"Contrôle des roues qui tournent librement, essai routier et contrôle du frein à main",r:'ok',e:"On vérifie que rien ne frotte, puis l'efficacité réelle sur route."},
 {t:"Je rends la voiture directement",r:'ko',e:"Un frein qui frotte ou un frein à main déréglé n'est découvert que par le client.",c:300,fx:"DANGER !"},
 {t:"Je fais juste un tour du parking à fond",r:'meh',e:"L'essai se fait de façon progressive : les garnitures neuves doivent se roder."}]}
];

const PURGE=[
{tag:"Produit",v:'hood',q:"Quel liquide de frein utilises-tu ?",ctx:"Purge complète du circuit de freinage de la Peugeot 208.",s:{up:0,hood:1},o:[
 {t:"Celui indiqué sur le bouchon du bocal et dans la doc (DOT 4 pour cette 208)",r:'ok',e:"On respecte la norme indiquée par le constructeur."},
 {t:"Du DOT 5 au silicone, c'est le meilleur",r:'ko',e:"Le DOT 5 au silicone ne se mélange pas avec un liquide DOT 4 : freinage compromis.",c:400,fx:"DANGER !"},
 {t:"De l'huile moteur, c'est de l'huile aussi",r:'ko',e:"L'huile minérale fait gonfler tous les joints du circuit : tout le système est à changer.",c:2500,fx:"BOUM !"}]},
{tag:"Bocal",v:'hood',q:"Avant d'ouvrir le bocal de liquide de frein…",ctx:"Capot ouvert.",s:{up:0,hood:1},o:[
 {t:"Je nettoie autour du bouchon et je protège la peinture autour",r:'ok',e:"Pas de saleté dans le circuit, et le liquide de frein attaque la peinture."},
 {t:"J'ouvre directement",r:'meh',e:"La saleté autour du bouchon peut tomber dans le bocal."},
 {t:"Je vide le bocal à fond avant de commencer",r:'ko',e:"De l'air entre dans le maître-cylindre et le bloc ABS : purge à la valise obligatoire.",c:300,fx:"PSCHHH !"}]},
{tag:"Méthode",v:'close',q:"Comment fais-tu la purge ?",ctx:"Véhicule levé, roues déposées.",s:{w:0,up:1,cal:'on',disc:'new'},o:[
 {t:"Appareil de purge sous pression (ou à deux personnes : pédale + vis de purge)",r:'ok',e:"Méthodes reconnues : le liquide neuf pousse l'ancien et l'air."},
 {t:"J'ouvre la vis et je pompe la pédale à fond, sans tuyau",r:'ko',e:"L'air est réaspiré par la vis ouverte et le liquide gicle partout.",c:80,fx:"SPLASH !"},
 {t:"J'ouvre toutes les vis en même temps et j'attends",r:'ko',e:"Le bocal se vide, de l'air entre dans tout le circuit.",c:300,fx:"PSCHHH !"}]},
{tag:"Ordre",v:'close',q:"Dans quel ordre purges-tu les roues ?",ctx:"Quatre vis de purge à faire.",s:{w:0,up:1,cal:'on',disc:'new'},o:[
 {t:"Dans l'ordre préconisé par le constructeur (ServiceBox)",r:'ok',e:"L'ordre dépend du montage du circuit et du bloc ABS : on suit la doc."},
 {t:"Au hasard",r:'meh',e:"Il peut rester de l'air dans une partie du circuit."},
 {t:"Seulement la roue où j'ai travaillé",r:'ko',e:"Pour une purge complète, on fait les quatre roues.",c:0,fx:"FAUX !"}]},
{tag:"Outillage",v:'calip',q:"Avec quoi ouvres-tu la vis de purge ?",ctx:"Vis de purge un peu grippée.",s:{w:0,up:1,cal:'on',disc:'new'},o:[
 {t:"Clé à œil (ou clé à tuyauter) de la bonne taille",r:'ok',e:"La clé tient les 6 pans : pas de vis arrondie."},
 {t:"Pince multiprise",r:'ko',e:"Vis de purge arrondie : étrier à démonter, voire à remplacer.",c:160,fx:"CRAC !"},
 {t:"Clé plate usée, en forçant",r:'ko',e:"La clé glisse et arrondit la vis.",c:160,fx:"CRAC !"}]},
{tag:"Récupération",v:'calip',q:"Où va le liquide qui sort de la vis ?",ctx:"Vis de purge prête à être ouverte.",s:{w:0,up:1,cal:'on',disc:'new'},o:[
 {t:"Dans un flacon, par un tuyau transparent emmanché sur la vis",r:'ok',e:"On voit les bulles et le liquide ne coule pas partout."},
 {t:"Par terre, je nettoierai après",r:'ko',e:"Le liquide de frein pollue et rend le sol glissant.",c:80,fx:"POLLUTION !"},
 {t:"Dans un chiffon",r:'meh',e:"On ne voit pas les bulles, et le chiffon déborde vite."}]},
{tag:"Contrôle",v:'calip',q:"Quand fermes-tu la vis de purge ?",ctx:"Le liquide coule dans le tuyau.",s:{w:0,up:1,cal:'on',disc:'new'},o:[
 {t:"Quand le liquide sort neuf, clair et sans bulles",r:'ok',e:"Plus d'air et plus d'ancien liquide sur cette roue."},
 {t:"Dès que ça coule",r:'ko',e:"Il reste de l'air : pédale spongieuse.",c:0,fx:"DANGER !"},
 {t:"Après 10 secondes, toujours pareil",r:'meh',e:"Le temps ne compte pas : on regarde la couleur et les bulles."}]},
{tag:"Niveau",v:'hood',q:"Pendant la purge, que surveilles-tu au bocal ?",ctx:"Le niveau baisse à chaque roue.",s:{up:0,hood:1},o:[
 {t:"Je complète pour ne jamais descendre sous le mini",r:'ok',e:"Si le bocal se vide, l'air entre dans le circuit."},
 {t:"Rien, je complèterai à la fin",r:'ko',e:"Le bocal s'est vidé : de l'air dans le maître-cylindre et l'ABS.",c:300,fx:"PSCHHH !"},
 {t:"Je remplis au ras du bouchon",r:'meh',e:"On reste entre mini et maxi, sinon ça déborde à la fermeture."}]},
{tag:"Incident",v:'hood',q:"Du liquide de frein a coulé sur l'aile. Que fais-tu ?",ctx:"Quelques gouttes sur la peinture.",s:{up:0,hood:1},o:[
 {t:"Je rince tout de suite à l'eau",r:'ok',e:"Le liquide de frein attaque la peinture : on rince sans attendre."},
 {t:"J'essuierai à la fin",r:'ko',e:"Peinture cloquée : l'aile est à repeindre.",c:350,fx:"CRAC !"},
 {t:"Je frotte avec du dégrippant",r:'ko',e:"Ça n'enlève pas le liquide et ça abîme encore plus le vernis.",c:350,fx:"CRAC !"}]},
{tag:"Fin de purge",v:'standG',q:"Purge terminée, vis refermées. Comment est la pédale ?",ctx:"Moteur arrêté.",s:{w:1,up:0,cal:'on',disc:'new'},o:[
 {t:"Je vérifie qu'elle est ferme et haute ; sinon je recommence la purge",r:'ok',e:"Une pédale molle signifie qu'il reste de l'air."},
 {t:"Elle est molle mais ça ira en roulant",r:'ko',e:"Il reste de l'air : la voiture peut ne pas freiner.",c:900,fx:"DANGER !"},
 {t:"Je n'appuie pas, je fais confiance à la purge",r:'meh',e:"On contrôle toujours la pédale avant de rouler."}]},
{tag:"Déchets",v:'floor',q:"Que fais-tu du liquide récupéré dans le flacon ?",ctx:"Environ un demi-litre de liquide usagé.",s:{up:0,hood:1,rec:'full'},o:[
 {t:"Bidon de collecte des déchets dangereux",r:'ok',e:"Le liquide de frein usagé est un déchet dangereux."},
 {t:"Je le remets dans le bocal",r:'ko',e:"Il est chargé d'humidité et de bulles : le freinage s'affaiblit.",c:300,fx:"DANGER !"},
 {t:"Dans l'évier",r:'ko',e:"Pollution de l'eau : interdit.",c:1500,fx:"POLLUTION !"}]},
{tag:"Contrôle final",v:'standG',q:"Avant de rendre la voiture ?",ctx:"Niveau entre mini et maxi.",s:{w:1,up:0,cal:'on',disc:'new'},o:[
 {t:"Bouchon serré, pas de fuite aux vis de purge, essai de freinage",r:'ok',e:"On vérifie l'étanchéité puis l'efficacité réelle."},
 {t:"Je rends la voiture directement",r:'ko',e:"Une vis de purge mal serrée fuit : le client perd ses freins.",c:900,fx:"DANGER !"},
 {t:"Je laisse le bouchon du bocal ouvert pour que ça respire",r:'ko',e:"Le liquide prend l'humidité de l'air et des saletés tombent dedans.",c:200,fx:"FAUX !"}]}
];

/* Blocs du TFP Mécanicien automobile : intitulés officiels, fiche RNCP40840 (France compétences).
   Le rattachement de chaque mission à un bloc est une proposition du formateur. */
const BLOCS={1:'Remise en conformité des systèmes d\'injection et de dépollution (essence / diesel)',
 2:'Remplacement de pièces d\'usure et réalisation de contrôles / codages associés',
 3:'Diagnostic et maintenance des systèmes mécaniques',
 4:'Entretien périodique'};
let blocF=0;
/* Espace TFP MA réservé : code donné aux apprentis TFP MA (empreinte SHA-256 du code, pas le code en clair) */
const TFP_HASH='c12a2f2ed23d04c8dbbaeb3b02477774d81434232e07cba40c67dd2a0f93aa92';
let tfp=false,tfpAsk=false,tfpErr='';
async function sha256(t){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
async function tfpTry(){const v=($('tfpCode')?.value||'').trim().toUpperCase().replace(/\s+/g,'');
  if(v&&await sha256(v)===TFP_HASH){tfp=true;tfpAsk=false;tfpErr='';store.set('atelier-tfp',true)}else{tfpErr='Code incorrect.'}menu()}
const DISTRIB=[
{tag:"Sécurité",v:'hood',q:"Avant de toucher à la distribution du moteur TU, tu commences par…",ctx:"Remplacement du kit de distribution sur le moteur TU de l'atelier (1.4 essence).",s:{up:0,hood:1},o:[
 {t:"Débrancher la batterie et poser les housses d'ailes",r:'ok',e:"Batterie débranchée : aucun risque de démarrage pendant l'intervention."},
 {t:"Faire tourner le moteur pour qu'il soit chaud",r:'meh',e:"Inutile : on travaille moteur froid, batterie débranchée."},
 {t:"Rien, on attaque directement",r:'ko',c:300,fx:"ZAP !",e:"Batterie branchée : un démarrage accidentel avec la distribution ouverte détruit le moteur."}]},
{tag:"Documentation",v:'hood',q:"Que relèves-tu dans la documentation avant de démonter ?",ctx:"Tu as le kit neuf sur l'établi.",s:{up:0,hood:1},o:[
 {t:"La méthode, les piges, le sens de la courroie et les couples de serrage",r:'ok',e:"Les valeurs et la méthode sont celles du constructeur : on les relève avant de commencer."},
 {t:"Rien, je ferai comme l'ancienne courroie",r:'meh',e:"Non : sans la méthode et les couples, l'erreur de calage est vite arrivée."},
 {t:"Seulement le prix du kit",r:'meh',e:"Non : il faut la méthode, les piges et les couples."}]},
{tag:"Accès",v:'hood',q:"Pour déposer le support moteur côté distribution, que fais-tu d'abord ?",ctx:"Le carter de distribution est caché derrière le support moteur.",s:{up:0,hood:1},o:[
 {t:"Je soutiens le moteur par-dessous avec un cric et une cale en bois",r:'ok',e:"Le moteur est tenu : on peut déposer le support sans risque."},
 {t:"Je déboulonne le support sans soutenir",r:'ko',c:900,fx:"BOUM !",e:"Le moteur bascule : durites, câbles et support arrachés."},
 {t:"Je soulève le moteur par le cache-culbuteurs",r:'ko',c:350,fx:"CRAC !",e:"Le couvre-culasse n'est pas fait pour ça : il casse."}]},
{tag:"Calage",v:'hood',q:"Comment amènes-tu le moteur sur ses repères de calage ?",ctx:"Carters de distribution déposés, courroie visible.",s:{up:0,hood:1},o:[
 {t:"À la main, par la vis de poulie de vilebrequin, dans le sens de rotation du moteur",r:'ok',e:"Sens moteur uniquement, doucement, jusqu'aux repères."},
 {t:"En donnant un coup de démarreur",r:'ko',c:500,fx:"CLAC !",e:"Impossible de s'arrêter au bon endroit, et la batterie devait être débranchée."},
 {t:"À l'envers, c'est plus rapide",r:'meh',e:"Non : on tourne toujours dans le sens de rotation du moteur."}]},
{tag:"Piges",v:'hood',q:"Les repères sont alignés. Que fais-tu maintenant ?",ctx:"Vilebrequin et arbre à cames sont en position de calage.",s:{up:0,hood:1},o:[
 {t:"Je pose la pige de vilebrequin et la pige d'arbre à cames",r:'ok',e:"Les piges bloquent le vilebrequin et l'arbre à cames pendant tout le remplacement."},
 {t:"Je fais juste un trait de feutre sur les pignons",r:'meh',e:"Un trait de feutre ne bloque rien : on utilise les piges du moteur."},
 {t:"J'enfonce la pige au marteau, elle force un peu",r:'ko',c:400,fx:"CRAC !",e:"Une pige doit entrer sans forcer : si elle force, le moteur n'est pas en position."}]},
{tag:"Dépose",v:'hood',q:"Comment déposes-tu l'ancienne courroie ?",ctx:"Les piges sont en place.",s:{up:0,hood:1},o:[
 {t:"Je détends le galet tendeur, puis je retire la courroie",r:'ok',e:"Courroie détendue : elle sort sans toucher au calage."},
 {t:"Je fais tourner l'arbre à cames pour la faire sauter",r:'ko',c:2500,fx:"CLAC !",e:"Ne jamais tourner un arbre à cames seul : sur un moteur à interférence, les soupapes tapent les pistons."},
 {t:"Je la coupe au cutter sans détendre le galet",r:'meh',e:"La courroie part, mais on détend d'abord le galet : c'est la méthode, et il faut l'examiner ensuite."}]},
{tag:"Contrôle",v:'hood',q:"L'ancienne courroie est pleine d'huile. Que fais-tu ?",ctx:"Dents usées et traces d'huile sur le dos de la courroie.",s:{up:0,hood:1},o:[
 {t:"Je cherche la fuite (joints spi) et je la répare avant de poser le kit neuf",r:'ok',e:"Une courroie neuve huilée s'abîmerait vite : on répare la fuite d'abord."},
 {t:"Rien, la courroie neuve sera propre",r:'ko',c:1200,fx:"SPLASH !",e:"La fuite va huiler la courroie neuve : elle patine, saute des dents ou casse."},
 {t:"Je mets du dégraissant et je remonte l'ancienne",r:'ko',c:1500,fx:"CRAC !",e:"Une courroie usée et huilée ne se remonte jamais."}]},
{tag:"Kit neuf",v:'hood',q:"Que poses-tu de neuf ?",ctx:"Le kit est sur l'établi.",s:{up:0,hood:1},o:[
 {t:"Le kit complet : courroie, galets, et la pompe à eau avec son joint neuf si elle est entraînée par la courroie",r:'ok',e:"On change tout le kit : un vieux galet ou une pompe qui fuit détruirait la courroie neuve."},
 {t:"Seulement la courroie, les galets sont encore bons",r:'meh',e:"Non : on remplace le kit complet, galets compris."},
 {t:"La courroie, en gardant l'ancien joint de pompe",r:'meh',e:"Non : joint neuf et plan de joint propre."}]},
{tag:"Pose",v:'hood',q:"Comment poses-tu la courroie neuve ?",ctx:"Galets et pompe neufs en place, piges toujours posées.",s:{up:0,hood:1},o:[
 {t:"En respectant la flèche de sens, brin tendu du côté opposé au tendeur",r:'ok',e:"La flèche indique le sens de rotation : la courroie est posée sans jeu côté brin tendu."},
 {t:"Dans n'importe quel sens",r:'meh',e:"Non : on respecte la flèche de sens de rotation imprimée sur la courroie."},
 {t:"Je la fais passer en faisant levier au tournevis sur un pignon",r:'ko',c:700,fx:"CRAC !",e:"Courroie et pignon abîmés : on ne force jamais avec un outil."}]},
{tag:"Tension",v:'hood',q:"Comment règles-tu la tension ?",ctx:"La courroie neuve est en place.",s:{up:0,hood:1},o:[
 {t:"Je règle le tendeur sur son index, puis je serre au couple constructeur",r:'ok',e:"L'index dans sa fenêtre donne la bonne tension, la vis est serrée au couple."},
 {t:"Je tends au maximum pour qu'elle ne saute pas",r:'ko',c:900,fx:"CRIIII !",e:"Trop tendue : galets et pompe s'usent vite, la courroie siffle et casse."},
 {t:"Je la laisse un peu molle",r:'ko',c:2500,fx:"CLAC !",e:"Trop détendue : la courroie saute des dents et le moteur se décale."}]},
{tag:"Contrôle",v:'hood',q:"La courroie est tendue. Avant de remonter, que fais-tu ?",ctx:"Dernier contrôle du calage.",s:{up:0,hood:1},o:[
 {t:"Je retire les piges, je fais 2 tours de vilebrequin à la main, puis je repose les piges",r:'ok',e:"Les piges doivent entrer sans forcer et l'index du tendeur doit rester dans sa fenêtre."},
 {t:"Je démarre directement, il a l'air bon",r:'ko',c:3000,fx:"BOUM !",e:"Sans contrôle, un calage faux peut détruire le moteur au démarrage."},
 {t:"Je fais un demi-tour, ça suffit",r:'meh',e:"Non : 2 tours complets, pour que la courroie se place et qu'on revienne aux repères."}]},
{tag:"Calage",v:'hood',q:"Après 2 tours, la pige d'arbre à cames n'entre pas. Que fais-tu ?",ctx:"La pige de vilebrequin, elle, entre bien.",s:{up:0,hood:1},o:[
 {t:"Je ne démarre pas : je reprends le calage et la pose",r:'ok',e:"La courroie est sans doute décalée d'une dent : on recommence la pose et le contrôle."},
 {t:"J'enfonce la pige au marteau",r:'ko',c:400,fx:"CRAC !",e:"Une pige qui force = calage faux. On ne force jamais."},
 {t:"Je démarre pour voir",r:'ko',c:3000,fx:"BOUM !",e:"Avec un calage faux, les soupapes peuvent taper les pistons."}]},
{tag:"Fin",v:'hood',q:"Tout est remonté. Pour finir…",ctx:"Le calage est bon, les carters sont reposés.",s:{up:0,hood:1},o:[
 {t:"Je remplis et je purge le refroidissement, je démarre avec le formateur et je colle l'étiquette km / date",r:'ok',e:"L'étiquette et le carnet servent au suivi et prouvent l'intervention."},
 {t:"Je rends la voiture sans démarrer",r:'meh',e:"Non : on vérifie le démarrage et le circuit de refroidissement, avec le formateur."},
 {t:"Je jette l'ancien kit à la poubelle normale",r:'meh',e:"Non : les pièces usagées vont dans les bacs de tri prévus."}]}
];
const SCEN=[
 {id:'freins',bloc:2,comp:'Contrôler et remplacer les éléments de freinage usés ou défectueux',name:'Disques et plaquettes AV',desc:'Levage, étrier, disque grippé, piston, couples de serrage.',steps:FREINS},
 {id:'vidange',bloc:4,comp:'Entretenir le circuit de lubrification',name:'Vidange et filtre à huile',desc:'Récupérateur, bouchon, joint, filtre, quantité, déchets.',steps:VIDANGE},
 {id:'batterie',bloc:2,comp:'Remplacer une batterie de démarrage / servitude (< 60 V)',name:'Remplacement batterie 12 V',desc:'Sécurité, ordre des bornes, choix de la batterie, initialisations.',steps:BATTERIE},
 {id:'tambour',bloc:2,comp:'Contrôler et remplacer les éléments de freinage usés ou défectueux',name:'Freins arrière à tambour',desc:'Dépose du tambour, ressorts, cylindre de roue, rattrapage, frein à main.',steps:TAMBOUR},
 {id:'purge',bloc:4,comp:'Entretenir le système de freinage',name:'Purge du circuit de freinage',desc:'Liquide, bocal, méthode, vis de purge, bulles, pédale, déchets.',steps:PURGE},
 {id:'controle',bloc:2,comp:'Contrôler et remplacer les éléments de freinage usés ou défectueux',name:'Contrôles : palmer, comparateur, testeur',desc:'Épaisseur de disque, voile, eau dans le liquide de frein, décisions et compte rendu.',get steps(){return CTRL}},
 {id:'distrib',bloc:3,comp:'Maintenir le moteur thermique et ses circuits périphériques (distribution)',name:'Distribution moteur TU (débutant)',desc:'Calage, piges, dépose, kit neuf, tension, contrôle après 2 tours.',steps:DISTRIB}
];

/* Points de vue « yeux du mécano » : p position de la tête, t point regardé */
const VIEWS={
 crouch:{p:[0.3,0.78,-0.2],t:[0,0.32,-1.12]},
 under:{p:[0.95,0.55,0.25],t:[0,0.18,-1.7]},
 stand:{p:[0.15,1.65,-0.05],t:[0,1.2,-1.12]},
 close:{p:[0.14,1.5,-0.38],t:[0.03,1.25,-1.12]},
 calip:{p:[0.45,1.5,-0.35],t:[0.22,1.22,-1.05]},
 bench:{p:[1.55,1.55,0.25],t:[2.45,0.95,-0.1]},
 standG:{p:[0.35,1.65,0.45],t:[0,0.5,-1.12]},
 hood:{p:[1.3,1.72,-0.5],t:[1.1,1.05,-1.85]},
 below:{p:[0.6,1.5,-1.35],t:[1.1,1.85,-1.95]},
 filter:{p:[0.5,1.5,-1.0],t:[0.85,1.85,-1.5]},
 bat:{p:[1.15,1.62,-0.7],t:[1.35,1.1,-1.45]},
 floor:{p:[0.4,1.6,0.3],t:[1.0,0.25,-0.5]},
 menu:{p:[0,1.9,1.05],t:[0.2,0.6,-1.95]}
};

const $=id=>document.getElementById(id);
const view=$('view');
let renderer;
try{renderer=new THREE.WebGLRenderer({antialias:true});}catch(e){$('load').textContent="Ce téléphone ne peut pas afficher la 3D (WebGL indisponible).";}

/* ---------- Scène 3D ---------- */
const scene=new THREE.Scene();
scene.background=new THREE.Color(0x24272b);
scene.fog=new THREE.Fog(0x24272b,7,16);
const camera=new THREE.PerspectiveCamera(68,1,0.03,40);
scene.add(camera);
/* rendu « bande dessinée » : ombrage en 3 tons + contours noirs */
const grad=new THREE.DataTexture(new Uint8Array([90,90,90,255,175,175,175,255,255,255,255,255]),3,1);grad.minFilter=grad.magFilter=THREE.NearestFilter;grad.needsUpdate=true;
const M=(c,o={})=>new THREE.MeshStandardMaterial({color:c,metalness:o.m??0.05,roughness:o.r??0.6,...o.x});
const OUT=new THREE.MeshBasicMaterial({color:0x0b0612,side:THREE.BackSide});
const ol=m=>m;
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t}
const box=(w,h,d,mat)=>new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);
const rbox=(w,h,d,mat,b=0.01)=>{b=Math.min(b,w/3,h/3,d/3);const sh=new THREE.Shape();sh.moveTo(-w/2+b,-h/2+b);sh.lineTo(w/2-b,-h/2+b);sh.lineTo(w/2-b,h/2-b);sh.lineTo(-w/2+b,h/2-b);sh.closePath();
  const g=new THREE.ExtrudeGeometry(sh,{depth:Math.max(0.001,d-2*b),bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelSegments:3});g.translate(0,0,-(d-2*b)/2);const m=new THREE.Mesh(g,Array.isArray(mat)?mat[0]:mat);return m};
const lath=(pts,mat,seg=64)=>{const m=new THREE.Mesh(new THREE.LatheGeometry(pts.map(([r,y])=>new THREE.Vector2(r,y)),seg),mat);mat.side=THREE.DoubleSide;return m};
const toZ=o=>{o.rotation.x=Math.PI/2;const g=new THREE.Group();g.add(o);return g};
const cyl=(r,h,mat,seg=40)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,seg),mat);m.rotation.x=Math.PI/2;return m};

scene.add(new THREE.HemisphereLight(0xf2f4f6,0x3a3a3a,0.55));
const sun=new THREE.DirectionalLight(0xfff4e6,2.2);sun.position.set(-1.5,4.5,-2);scene.add(sun);
sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:0.5,far:12});sun.shadow.bias=-0.0008;sun.shadow.normalBias=0.02;
const fill=new THREE.DirectionalLight(0xffffff,0.5);fill.position.set(2,4,3);scene.add(fill);
const lamp=new THREE.PointLight(0xfff1d6,5,4);lamp.position.set(0.4,2.2,-0.3);scene.add(lamp);
const neonP=new THREE.PointLight(0xffffff,0,6);neonP.position.set(-2.2,2.6,-3.6);scene.add(neonP);
const neonC=new THREE.PointLight(0xffffff,0,6);neonC.position.set(2.8,2.6,-2.5);scene.add(neonC);
const baladeuse=new THREE.PointLight(0xffffff,0,2.5);baladeuse.position.set(0.8,1.45,-1.4);scene.add(baladeuse);

/* atelier */
const floorTex=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#8a8f94';g.fillRect(0,0,w,h);for(let k=0;k<5000;k++){const v=120+Math.random()*40|0;g.fillStyle=`rgba(${v},${v},${v+4},.25)`;g.fillRect(Math.random()*w,Math.random()*h,2,2)}
  g.strokeStyle='rgba(40,40,40,.35)';g.lineWidth=2;for(let k=0;k<=4;k++){g.beginPath();g.moveTo(k*w/4,0);g.lineTo(k*w/4,h);g.stroke();g.beginPath();g.moveTo(0,k*h/4);g.lineTo(w,k*h/4);g.stroke()}});
floorTex.wrapS=floorTex.wrapT=THREE.RepeatWrapping;floorTex.repeat.set(5,5);
const floor=new THREE.Mesh(new THREE.PlaneGeometry(20,20),new THREE.MeshStandardMaterial({map:floorTex,roughness:0.28,metalness:0.05}));floor.receiveShadow=true;floor.rotation.x=-Math.PI/2;scene.add(floor);
const stripe=new THREE.Mesh(new THREE.PlaneGeometry(4.6,0.08),new THREE.MeshBasicMaterial({color:0xd8b23a}));stripe.rotation.x=-Math.PI/2;stripe.position.set(0,0.002,-0.2);scene.add(stripe);
const wallTex=canvasTex(512,256,(g,w,h)=>{g.fillStyle='#c9ccd0';g.fillRect(0,0,w,h);g.fillStyle='#aeb2b7';g.fillRect(0,h*0.62,w,h*0.38);g.strokeStyle='rgba(60,60,60,.25)';g.lineWidth=2;for(let k=0;k<=8;k++){g.beginPath();g.moveTo(k*w/8,0);g.lineTo(k*w/8,h);g.stroke()}g.fillStyle='#f0892b';g.fillRect(0,h*0.6,w,6)});
wallTex.wrapS=THREE.RepeatWrapping;wallTex.repeat.set(4,1);
const wall=new THREE.Mesh(new THREE.PlaneGeometry(20,6),new THREE.MeshStandardMaterial({map:wallTex,roughness:0.85}));wall.position.set(0,3,-4.2);scene.add(wall);
const wallR=wall.clone();wallR.rotation.y=-Math.PI/2;wallR.position.set(3.4,3,0);scene.add(wallR);
const wallL=wall.clone();wallL.rotation.y=Math.PI/2;wallL.position.set(-3.4,3,0);scene.add(wallL);
/* grande baie vitrée : coucher de soleil sur la ville, comme dans le film */
const sky=canvasTex(1024,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#b9c6d2');gr.addColorStop(1,'#e4e8ec');g.fillStyle=gr;g.fillRect(0,0,w,h);
  g.fillStyle='#8e979f';let x=0;while(x<w){const bw=20+Math.random()*50,bh=20+Math.random()*60;g.fillRect(x,h-bh,bw,bh);x+=bw+2}
  g.strokeStyle='#2b2f33';g.lineWidth=8;for(let k=0;k<=4;k++){g.beginPath();g.moveTo(k*w/4,0);g.lineTo(k*w/4,h);g.stroke()}g.beginPath();g.moveTo(0,h*.45);g.lineTo(w,h*.45);g.stroke()});
const win=new THREE.Mesh(new THREE.PlaneGeometry(7.5,1.9),new THREE.MeshBasicMaterial({map:sky}));win.position.set(0,2.45,-4.18);scene.add(win);
/* enseigne néon */
const sign=canvasTex(1024,256,(g,w,h)=>{g.fillStyle='#1d2024';g.fillRect(0,0,w,h);g.font='bold 120px Impact, Arial Black, sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#f0892b';g.fillText('ATELIER MÉCA',w/2,h/2)});
const signM=new THREE.Mesh(new THREE.PlaneGeometry(2.4,0.6),new THREE.MeshBasicMaterial({map:sign}));signM.position.set(-2.0,3.75,-4.15);scene.add(signM);
[].forEach(([c,z,side])=>{const t=box(side?0.04:7.5,0.04,side?7.5:0.04,new THREE.MeshBasicMaterial({color:c}));if(side){t.position.set(3.37,3.3,-0.5)}else t.position.set(0,3.5,z+0.02);scene.add(t)});
const postMat=M(0x1f4fa0,{m:.45,r:.4});
[-1.95,1.95].forEach(x=>{const p=rbox(0.22,2.8,0.22,postMat,0.02);p.position.set(x,1.4,-1.8);scene.add(p);const b=box(0.5,0.04,0.5,M(0x333333));b.position.set(x,0.02,-1.8);scene.add(b)});

/* établi + cartons */
const bench=new THREE.Group();bench.position.set(2.45,0,-0.1);bench.rotation.y=-1.35;scene.add(bench);
const top=box(1.4,0.06,0.6,M(0x7a5a3a,{r:.8}));top.position.y=0.9;bench.add(top);
[[-.65,-.25],[.65,-.25],[-.65,.25],[.65,.25]].forEach(([x,z])=>{const l=box(0.05,0.9,0.05,M(0x444444));l.position.set(x,0.45,z);bench.add(l)});
function labelTex(txt,kind){const c=document.createElement('canvas');c.width=256;c.height=128;const g=c.getContext('2d');g.fillStyle='#c79a63';g.fillRect(0,0,256,128);g.fillStyle='#222';g.font='bold 30px Arial';g.textAlign='center';g.fillText(txt,128,58);g.font='22px Arial';g.fillText(kind,128,100);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t}
const crates=[0,1,2].map(k=>{const side=M(0xb88a55,{r:.9});const m=box(0.34,0.14,0.34,[side,side,new THREE.MeshStandardMaterial(),side,side,side]);m.position.set(-0.45+k*0.45,1.0,0);bench.add(m);return m});
function setBench(labels,kind){crates.forEach((m,k)=>{m.material[2].map?.dispose();m.material[2].map=labelTex(labels[k],kind);m.material[2].needsUpdate=true})}
setBench(['Ø266×12','Ø283×26 V','Ø266×22 V'],'DISQUE');

/* voiture (côté avant droit) */
const car=new THREE.Group();scene.add(car);
const bodyMat=M(0xa3a8ae,{m:.75,r:.32});
const prof=(pts,depth,mat,bev,holes)=>{const sh=new THREE.Shape();pts.forEach((q,k)=>{if(q.arc){sh.absarc(q.arc[0],q.arc[1],q.arc[2],q.arc[3],q.arc[4],q.arc[5])}else k?sh.lineTo(q[0],q[1]):sh.moveTo(q[0],q[1])});
  const g=new THREE.ExtrudeGeometry(sh,{depth:depth-2*bev,bevelEnabled:true,bevelThickness:bev,bevelSize:bev,bevelSegments:4,curveSegments:28});g.translate(0,0,-(depth-2*bev)/2);return new THREE.Mesh(g,mat)};
/* caisse : silhouette de citadine, passage de roue avant découpé */
const body=prof([[-1.66,0.32],[-0.42,0.32],{arc:[0,0.32,0.42,Math.PI,0,true]},[0.42,0.32],[1.5,0.32],[1.66,0.42],[1.7,0.62],[1.62,0.86],[1.25,0.98],[0.45,1.0],[-1.55,1.0],[-1.68,0.86],[-1.72,0.55]],1.6,bodyMat,0.06);
body.position.set(0,0,-1.95);car.add(body);
/* habitacle vitré, pare-brise incliné */
const glassM=M(0x16202a,{m:.9,r:.06});
const cabin=prof([[-1.58,1.0],[0.42,1.0],[-0.12,1.5],[-1.3,1.53],[-1.6,1.12]],1.42,glassM,0.05);cabin.position.set(0,0,-1.95);car.add(cabin);
{const roof=prof([[-1.32,1.49],[-0.14,1.47],[-0.1,1.55],[-1.32,1.57]],1.44,bodyMat,0.02);roof.position.set(0,0,-1.95);car.add(roof);
 [[0.36,1.0],[-0.66,1.0],[-1.52,1.0]].forEach(([x])=>{});
 const phare=prof([[1.32,0.78],[1.62,0.8],[1.66,0.86],[1.36,0.9]],0.4,M(0xdfe8f0,{m:.2,r:.05,x:{emissive:0x222222}}),0.01);phare.position.set(0,0,-1.95+0.45);car.add(phare);
 const bouclier=rbox(0.12,0.16,1.5,M(0x2a2c30,{r:.6}),0.03);bouclier.position.set(1.65,0.45,-1.95);car.add(bouclier);
 const retro=rbox(0.16,0.08,0.06,bodyMat,0.02);retro.position.set(0.25,1.08,-1.15);car.add(retro);
 const poignee=rbox(0.14,0.025,0.02,M(0x2a2c30,{m:.6,r:.4}),0.008);poignee.position.set(-0.55,0.86,-1.147);car.add(poignee)}
const arch=new THREE.Mesh(new THREE.CircleGeometry(0.39,40),M(0x101010,{r:1}));arch.position.set(0,0.32,-1.147);car.add(arch);
const armMat=M(0xe8681c,{m:.45,r:.4});
[-1.1,1.1].forEach(x=>{const a=box(0.12,0.07,1.3,armMat);a.position.set(x,0.2,-1.95);car.add(a);const pad=box(0.12,0.04,0.12,M(0x111111));pad.position.set(x,0.255,-1.6);car.add(pad)});

/* ensemble roue / frein, l'axe de roue pointe vers le mécano (+z) */
const asm=new THREE.Group();asm.position.set(0,0.32,-1.12);car.add(asm);
const rust=M(0x7a4e33,{r:1});
const hub=cyl(0.078,0.05,rust);asm.add(hub);
for(let k=0;k<4;k++){const a=k*Math.PI/2+.4,s=cyl(0.007,0.06,M(0xcccccc,{m:.9}),10);s.position.set(0.05*Math.cos(a),0.05*Math.sin(a),0.04);asm.add(s)}
const discG=new THREE.Group();asm.add(discG);
const discMat=M(0x7d5a43,{r:.5,m:.6});
const disc=new THREE.Group();disc.position.z=0.03;discG.add(disc);
[[-0.012,-0.005],[0.005,0.012]].forEach(([a,b])=>disc.add(toZ(lath([[0.092,a],[0.14,a],[0.14,b],[0.092,b],[0.092,a]],discMat,96))));
{const vm=M(0x5f564f,{m:.5,r:.8});for(let k=0;k<36;k++){const a=k/36*Math.PI*2,v=box(0.045,0.004,0.01,vm);v.position.set(Math.cos(a)*0.116,Math.sin(a)*0.116,0);v.rotation.z=a+0.25;disc.add(v)}}
const hat=toZ(lath([[0.093,0.004],[0.082,0.008],[0.079,0.042],[0.074,0.047],[0.032,0.047],[0.032,0.042]],M(0x6e6a66,{m:.6,r:.7}),64));hat.position.z=0.03;discG.add(hat);
const grooves=new THREE.Group();[0.1,0.115,0.128].forEach(r=>{const t=new THREE.Mesh(new THREE.TorusGeometry(r,0.0018,6,64),M(0x4d3324));t.position.z=0.043;grooves.add(t)});discG.add(grooves);
const lip=new THREE.Mesh(new THREE.TorusGeometry(0.139,0.004,8,64),M(0x9a6440));lip.position.z=0.043;grooves.add(lip);
const oil=new THREE.Mesh(new THREE.CircleGeometry(0.135,48),new THREE.MeshBasicMaterial({color:0xf3e38a,transparent:true,opacity:.28}));oil.position.z=0.043;discG.add(oil);

