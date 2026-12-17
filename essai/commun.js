// Pages d'essai : rien n'est enregistré, rien n'est envoyé à Cordeau.
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calme=matchMedia('(prefers-reduced-motion: reduce)').matches;
const propre=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const joli=t=>{t=String(t??'');return t!==t.toUpperCase()?t:t.toLowerCase().replace(/(^|[\s('’.-])(\p{L})/gu,(m,a,b)=>a+b.toUpperCase()).replace(/\b(Sarl|Eurl|Sas|Sasu|Sa|Ei)\b/g,m=>m.toUpperCase()).replace(/([\s-])(De|Du|Des|Le|La|Les|Et|Sur|En)(?=[\s-])/g,(m,a,b)=>a+b.toLowerCase())};
const METIERS={plombier:'Plombier',electricien:'Électricien',serrurier:'Serrurier',nuisibles:'Anti-nuisibles',paysagiste:'Paysagiste'};
const NAF={'43.22A':'plombier','43.22B':'plombier','43.21A':'electricien','43.21B':'electricien','43.32B':'serrurier','81.29A':'nuisibles','81.30Z':'paysagiste'};
const LOGO='<svg width="36" height="12" viewBox="0 0 36 12" aria-hidden="true"><path d="M6 6h24" stroke="currentColor" stroke-width="2"/><circle cx="6" cy="6" r="4.6" fill="currentColor"/><circle cx="30" cy="6" r="4.6" fill="currentColor"/></svg><span>Cordeau<i>.</i></span>';
const page=document.body.dataset.page;
const DUO={accueil:'Accueil',artisan:'Artisans',client:'Particuliers'};
document.body.insertAdjacentHTML('afterbegin',DUO[page]?`<div class="essai duo12"><nav aria-label="Pages d’essai">${Object.entries(DUO).map(([k,n])=>`<a href="../${k}/"${k===page?' aria-current="page"':''}>${n}</a>`).join('')}</nav></div>`:`<div class="essai"><span>Page d’essai</span><nav aria-label="Les onze essais">${[1,2,3,4,5,6,7,8,9,10,11].map(n=>`<a href="../${n}/" aria-label="Essai ${n}"${String(n)===page?' aria-current="page"':''}>${n}</a>`).join('')}</nav></div>`);
$$('[data-logo]').forEach(e=>{e.classList.add('logo');e.innerHTML=LOGO});
$$('[data-offre]').forEach(e=>{e.className='offre lueur cadre-or';e.innerHTML=`<h2 style="font-size:clamp(28px,7.4vw,38px)">Les 50 premiers :<br><span class="or">90 jours offerts.</span></h2><p>Ils commencent à l’ouverture, en mars 2027. Pas aujourd’hui.</p><div class="trait-corde"></div><p>Ensuite, si vous restez :</p><div class="prix"><b>39,20 €</b><span>HT par mois</span></div><p>au lieu de 49 €, tant que votre abonnement continue. SOS et facture électronique compris. Une personne de plus : 9,60 € HT.</p><p class="fort">Aucune commission. Vous arrêtez quand vous voulez.</p>`});
document.body.insertAdjacentHTML('beforeend',`<footer><div class="bloc"><span class="logo" style="font-size:20px">${LOGO}</span><span class="doux">Plombier, électricien, serrurier, anti-nuisibles, paysagiste.</span><nav><a href="../mentions/">Mentions légales</a><a href="../mentions/#donnees">Vos données</a>${page==='client'?'<a href="../artisan/">Je suis artisan</a>':page==='artisan'?'<a href="../client/">Je cherche un artisan</a>':'<a href="/">Je cherche un artisan</a>'}</nav></div></footer>`);

/* ---- DORURE : le reflet avance avec le défilement, la souris ou l'inclinaison du téléphone ---- */
let orX=0,orVu=scrollY,orMarche=0;
function dorure(){orMarche=0;const p=document.querySelectorAll('.or,.lueur,.cadre-or');orVu+=(scrollY-orVu)*(calme?1:.16);
 p.forEach(e=>{const b=e.getBoundingClientRect();if(b.bottom<-200||b.top>innerHeight+200)return;const foyer=+(e.dataset.foyer||.5),y=(b.top+b.height/2+scrollY-orVu)/innerHeight;
  e.style.setProperty('--d',((orVu*.9)+orX*260+(+e.dataset.eclat||0)*420).toFixed(1));e.style.setProperty('--r',(e.dataset.eclat?+e.dataset.eclat*1.5-.25:.5+(foyer-y)*1.7+orX*.5).toFixed(3))});
 if(Math.abs(scrollY-orVu)>.4)bouge()}
const bouge=()=>{if(!orMarche){orMarche=1;requestAnimationFrame(dorure)}};
addEventListener('scroll',bouge,{passive:true});addEventListener('resize',bouge);
if(!calme){addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){orX=e.clientX/innerWidth-.5;bouge()}},{passive:true});
 if(window.DeviceOrientationEvent&&!DeviceOrientationEvent.requestPermission)addEventListener('deviceorientation',e=>{if(e.gamma!=null){const x=Math.max(-.6,Math.min(.6,e.gamma/55));if(Math.abs(x-orX)>.01){orX=x;bouge()}}},{passive:true})}
// un passage de lumière complet, quand quelque chose vient de s'imprimer
function eclat(e,ms=1300){if(!e||calme)return bouge();const l=[e,...e.querySelectorAll('.or')],t0=performance.now();(function va(t){const k=Math.min(1,(t-t0)/ms),v=(1-Math.pow(1-k,2.2)).toFixed(3);l.forEach(x=>{if(k<1)x.dataset.eclat=v||.001;else delete x.dataset.eclat});bouge();if(k<1&&e.isConnected)requestAnimationFrame(va)})(t0)}

/* ---- Annuaire des entreprises (État), 74, 73 et 01 ---- */
async function annuaire(q,n=4){try{const c=new AbortController(),t=setTimeout(()=>c.abort(),6000);const r=await fetch('https://recherche-entreprises.api.gouv.fr/search?'+new URLSearchParams({q,departement:'74,73,01',etat_administratif:'A',page:'1',per_page:String(n)}),{signal:c.signal});clearTimeout(t);if(!r.ok)return[];
 return((await r.json()).results||[]).map(x=>{const e=lieu(x);return{siret:e.siret||'',nom:nomCourt(x),ville:joli(e.libelle_commune),metier:NAF[x.activite_principale]||'',lat:e.latitude,lng:e.longitude}}).filter(x=>x.nom&&!/non.?diffusible|^\[/i.test(x.nom))}catch{return[]}}
// « NOM (ENSEIGNE) » : un seul nom sur le calendrier ; le lieu est celui de l'établissement d'ici quand le siège est ailleurs
function nomCourt(x){const t=String(x.nom_complet||x.nom_raison_sociale||''),k=t.match(/^(.*?)\s*\((.+)\)\s*$/);if(!k)return joli(t);const n=v=>v.toLowerCase().replace(/[^a-z0-9]/g,''),[,a,b]=k;return joli(String(x.nature_juridique)==='1000'&&n(a)!==n(b)&&b.trim().includes(' ')?b.split(/[,;]/)[0].trim():a)}
const lieu=x=>{const ici=e=>/^(74|73|01)/.test(e?.code_postal||e?.commune||'');return ici(x.siege)?x.siege:(x.matching_etablissements||[]).find(ici)||x.siege||{}};
const listeEnt=(l,tape)=>(l.length?'<p style="font-weight:600">Laquelle est la vôtre ?</p>':'<p>Pas trouvée dans l’annuaire des entreprises.</p>')+l.map((x,k)=>`<button type="button" data-k="${k}"><b>${propre(x.nom)}</b><span>${propre([METIERS[x.metier],x.ville].filter(Boolean).join(', '))}</span></button>`).join('')+`<button type="button" data-main><b>${propre(tape)}</b><span>Continuer avec ce nom</span></button>`;

/* ---- Réservation ---- */
function reservation(el,opt={}){
 el.classList.add('resa');
 const e={nom:'',ville:'',metier:opt.metier||'plombier'};
 const titre=opt.sansTitre?'':'<h2>Réservez votre place</h2>';
 const montre=(html,focus)=>{el.innerHTML=html;if(focus){const f=$(focus,el);f&&f.focus({preventScroll:true});const y=el.getBoundingClientRect().top;if(y<0||y>innerHeight*.6)el.scrollIntoView({behavior:calme?'auto':'smooth',block:'start'})}opt.onChange&&opt.onChange(e)};
 function un(focus){
  montre(`${titre}<p class="large doux">50 places pour démarrer. Rien à payer aujourd’hui.</p><form novalidate><div class="champ"><label for="ent">Le nom de votre entreprise</label><input id="ent" autocomplete="organization" placeholder="Cordeau &amp; Fils" enterkeyhint="search"></div><button class="btn">Trouver mon entreprise</button></form><div class="choix" aria-live="polite"></div><p class="doux">Une minute, sur votre téléphone. On vous contacte sous 2 jours ouvrés.</p><p class="note">Essai : rien n’est enregistré.</p>`,focus&&'#ent');
  const i=$('#ent',el),zone=$('.choix',el);let t,tour=0;if(e.nom)i.value=e.nom;
  const cherche=async()=>{const q=i.value.trim(),n=++tour;if(q.length<3){zone.innerHTML=q?'<p class="doux">Tapez au moins 3 lettres.</p>':'<p class="doux">Tapez le nom de votre entreprise.</p>';return}
   zone.innerHTML='<p class="doux">Recherche…</p>';const l=await annuaire(q);
   if(n!==tour)return;
   zone.innerHTML=listeEnt(l,i.value.trim());
   $$('button',zone).forEach(b=>b.onclick=()=>{const x=l[b.dataset.k];e.nom=x?x.nom:i.value.trim();e.ville=x?.ville||'';if(x&&x.metier)e.metier=x.metier;opt.onNom&&opt.onNom(x||{nom:e.nom,ville:''});deux(true)})};
  i.oninput=()=>{clearTimeout(t);if(i.value.trim().length>2)t=setTimeout(cherche,450)};
  $('form',el).onsubmit=ev=>{ev.preventDefault();clearTimeout(t);cherche()};
 }
 function deux(foc){
  montre(`${foc?'<h2>Et vous ?</h2>':'<h2>Votre place est prête.</h2><p class="large doux">50 places pour démarrer. Rien à payer aujourd’hui.</p>'}<div class="mien"><div><b>${propre(e.nom)}</b><span class="doux">${propre(e.ville)}</span></div><button class="lien" type="button" data-retour>Changer</button></div><fieldset class="metiers5"><legend>Votre métier</legend>${Object.entries(METIERS).map(([k,n])=>`<button type="button" data-m="${k}" aria-label="${n}" aria-pressed="${k===e.metier}"><img src="../img/${k}.webp?v=2" alt=""></button>`).join('')}</fieldset><form novalidate>${champ('prenom','Prénom','given-name','text','Jean')}${champ('mobile','Mobile','tel','tel','06 12 34 56 78','Pour vous contacter sous 2 jours ouvrés.')}${champ('email','Email','email','email','vous@exemple.fr','Pour votre lien personnel, en début d’année.')}<button class="btn">Réserver ma place</button></form><p style="font-weight:600;text-align:center">Rien à payer, rien à signer. On vous contacte sous 2 jours ouvrés.</p>`,foc&&'#prenom');
  $('[data-retour]',el).onclick=()=>un(true);
  $$('[data-m]',el).forEach(b=>b.onclick=()=>{e.metier=b.dataset.m;$$('[data-m]',el).forEach(x=>x.setAttribute('aria-pressed',x===b))});
  $$('.champ input',el).forEach(x=>x.oninput=()=>{const c=x.closest('.champ');c.classList.remove('ko');$('.faute',c).textContent=''});
  $('form',el).onsubmit=ev=>{ev.preventDefault();const v=k=>$('#'+k,el).value.trim();
   const f={prenom:v('prenom')?'':'Indiquez votre prénom.',mobile:/^(\+33|0)[67]\d{8}$/.test(v('mobile').replace(/[\s.-]/g,''))?'':'Indiquez un mobile en 06 ou 07.',email:/^\S+@\S+\.\S{2,}$/.test(v('email'))?'':'Vérifiez votre adresse email.'};
   let premier;for(const k in f){const c=$('#'+k,el).closest('.champ');c.classList.toggle('ko',!!f[k]);$('.faute',c).textContent=f[k];if(f[k]&&!premier)premier=k}
   if(premier)return $('#'+premier,el).focus();e.prenom=v('prenom');trois()};
 }
 const champ=(id,l,ac,ty,ph,aide='')=>`<div class="champ"><label for="${id}">${l}</label><input id="${id}" name="${id}" type="${ty}" autocomplete="${ac}" placeholder="${ph}" aria-describedby="${id}-f">${aide?`<small>${aide}</small>`:''}<span class="faute" id="${id}-f" role="alert"></span></div>`;
 function trois(){
  e.fait=true;
  montre(`<h2 tabindex="-1" data-fin>${propre(e.prenom)}, votre place est gardée.</h2><div class="carte lueur cadre-or"><span class="logo" style="font-size:22px">${LOGO}</span><span class="haut">Artisan fondateur n°</span><div class="n or">12</div><div class="nom or"${e.nom.length>26?' style="font-size:21px"':''}>${propre(e.nom)}</div><img src="../img/joie-${e.metier}.webp?v=2" alt=""><div class="trait-corde"></div></div><p class="note"><b>Essai :</b> le n° 12 est un exemple et rien n’a été enregistré. Sur la vraie page, un bouton enverra cette carte par WhatsApp ou Facebook.</p><div class="suite"><div><b>Sous 2 jours ouvrés</b><span>On vous contacte.</span></div><div><b>En début d’année</b><span>Vous recevez votre lien et préparez votre page.</span></div><div><b>En mars, à l’ouverture</b><span>Vos 90 jours offerts commencent. Votre carte bancaire n’est demandée qu’à ce moment.</span></div><div><b>30 jours plus tard</b><span>Sans carte, la place passe au suivant.</span></div></div><button class="lien" type="button" data-encore>Recommencer l’essai</button>`,'[data-fin]');
  eclat($('.carte',el));opt.onFait&&opt.onFait(e,el);$('[data-encore]',el).onclick=()=>{e.nom='';e.fait=false;un(true)};
 }
 un();return{opt,metier:m=>{if(!e.nom)e.metier=m},prend:x=>{if(e.fait)return;e.nom=x.nom;e.ville=x.ville||'';if(x.metier)e.metier=x.metier;deux()}};
}
/* ---- Démonstrations jouées dans un téléphone ---- */
const DEMOS={
 demande:['Accepter une demande',[
  ['Votre téléphone sonne : une demande.','<div class="u-titre" style="margin-top:34px;text-align:center">Jeudi, 8 h 12</div><div class="u-carte"><span class="doux">Cordeau</span><b>Nouvelle demande</b><span>Fuite sous évier, Sevrier</span></div>',50,35],
  ['Le besoin, le lieu, le créneau voulu.','<div class="u-titre">Fuite sous évier</div><div class="u-carte"><b>Jean C.</b><span>Saint-Jorioz</span><span>Jeudi à 11 h 45</span><span class="doux">« L’eau coule dans le meuble. »</span></div><div class="u-btn">Accepter jeudi 11 h 45</div><div class="u-btn clair">Proposer un autre créneau</div>',50,54],
  ['C’est noté. Jean est prévenu.','<div class="u-titre">Jeudi</div><div class="u-carte" style="border-left:6px solid var(--orange)"><span class="doux">11 h 45</span><b>Jean C.</b><span>Fuite sous évier</span><span>Saint-Jorioz</span></div><div class="u-carte"><span class="doux">14 h</span><b>Chantier Ficelle</b></div>']]],
 devis:['Faire un devis',[
  ['Vos lignes habituelles sont gardées.','<div class="u-titre">Devis pour Jean</div><div class="u-carte"><div class="u-ligne"><span>Remplacer un robinet</span><b>95 €</b></div></div><div class="u-carte"><div class="u-ligne"><span>Déboucher l’évier</span><b>85 €</b></div></div><div class="u-carte"><div class="u-ligne"><span>Chauffe-eau 200 L</span><b>450 €</b></div></div>',50,24],
  ['Vous choisissez la TVA, vous envoyez.','<div class="u-titre">Devis pour Jean</div><div class="u-carte"><div class="u-ligne"><span>Remplacer un robinet</span><b>95 €</b></div><div class="u-ligne"><span>TVA 10 %</span><span>9,50 €</span></div><div class="trait-corde" style="height:3px"></div><div class="u-ligne"><b>Total TTC</b><b>104,50 €</b></div></div><div class="u-btn">Envoyer à Jean</div>',50,52],
  ['Jean signe depuis son téléphone.','<div class="u-titre">Devis pour Jean</div><div class="u-carte" style="align-items:flex-start"><span>Remplacer un robinet</span><b>104,50 € TTC</b><span class="tampon" style="margin:12px 0 6px">SIGNÉ</span></div><div class="u-btn clair">Choisir la date des travaux</div>']]],
 sos:['Entrer dans le SOS',[
  ['Vous êtes libre ? Entrez dans le SOS.','<div class="u-titre">Urgences</div><div class="u-rond"><b>Hors SOS</b></div><div class="u-btn">Entrer pour 2 heures</div>',50,69],
  ['Les clients proches peuvent vous appeler.','<div class="u-titre">Urgences</div><div class="u-rond sos"><span>Dans le SOS</span><b>2 h 00</b></div><div class="u-btn clair">Sortir du SOS</div>'],
  ['Fini pour aujourd’hui ? Vous sortez.','<div class="u-titre">Urgences</div><div class="u-carte" style="border-left:6px solid var(--rouge)"><b>Fuite d’eau à Sevrier</b><span>Un client a votre numéro</span></div><div class="u-carte"><span>À 6 km de vous</span></div><div class="u-btn clair">Sortir du SOS</div>']]]};
function demos(el,liste=Object.keys(DEMOS)){
 el.className='demo';el.innerHTML=`<div class="demo-choix">${liste.map(k=>[k,DEMOS[k]]).map(([k,d],i)=>`<button type="button" data-d="${k}" aria-pressed="${!i}">${d[0]}</button>`).join('')}</div><div class="tel" aria-hidden="true"><div class="ecran"></div><div class="doigt" hidden></div></div><p class="legende" aria-live="polite"></p>`;
 let k=liste[0],n=0,t;const ecran=$('.ecran',el),doigt=$('.doigt',el),leg=$('.legende',el);
 const joue=()=>{clearTimeout(t);const[c,h,x,y]=DEMOS[k][1][n];leg.textContent=c;ecran.innerHTML=`<div class="vue">${h}</div>`;doigt.classList.remove('tape');doigt.hidden=x==null;
  if(x!=null){doigt.style.left='82%';doigt.style.top='92%';setTimeout(()=>{doigt.style.left=x+'%';doigt.style.top=y+'%'},500)}
  t=setTimeout(()=>{doigt.classList.add('tape');t=setTimeout(()=>{n=(n+1)%DEMOS[k][1].length;joue()},260)},n===DEMOS[k][1].length-1?4200:2700)};
 $$('[data-d]',el).forEach(b=>b.onclick=()=>{k=b.dataset.d;n=0;$$('[data-d]',el).forEach(x=>x.setAttribute('aria-pressed',x===b));joue()});
 const[c,h]=DEMOS[k][1][0];leg.textContent=c;ecran.innerHTML=`<div class="vue">${h}</div>`;
 new IntersectionObserver(([v])=>v.isIntersecting?joue():clearTimeout(t),{threshold:.2}).observe(el);
}
/* ---- Le SOS et la facture électronique ---- */
const POINTS={
 sos:['Le SOS','Les urgences viennent à vous. Quand vous voulez.',[['Vous dites quand','Deux heures, jusqu’à 22 h, ou vos horaires. À la fin, ça s’arrête tout seul.'],['Le client vous appelle, vous','Il voit les artisans libres près de chez lui et votre forfait. Pas de standard, pas de commission.'],['Un client à la fois','Quand il a votre numéro, les autres ne le voient plus pendant 10 minutes. Vous y allez ? Vous sortez du SOS.']],'Pas de SOS pour les paysagistes.'],
 facture:['La facture électronique','Obligatoire le 1er septembre 2027. Chez nous, c’est un bouton.',[['Vous l’activez une fois','Cinq minutes, et c’est fait.'],['Vous appuyez sur Envoyer','Cordeau prépare la facture au bon format. Une plateforme agréée par l’État la transmet.'],['Vous voyez où elle en est','Déposée, reçue, payée. Les montants à déclarer partent avec.']],'Pour recevoir les factures de vos fournisseurs, il vous faut aussi une plateforme : souvent, celle de votre comptable.']};
const points=k=>`<ul class="suite">${POINTS[k][2].map(([a,b])=>`<li><b>${a}</b><span>${b}</span></li>`).join('')}</ul><p class="doux" style="font-size:16px">${POINTS[k][3]}</p>`;
const film=k=>`<div class="film"><video muted loop playsinline preload="none" poster="../video/${k}.jpg?v=2" src="../video/${k}.mp4?v=2" aria-label="Vidéo muette : ${POINTS[k][0]}"></video><button type="button" class="pause" aria-label="Mettre la vidéo en pause">Pause</button></div>`;
const vus=new IntersectionObserver(l=>l.forEach(x=>{const v=x.target;if(x.isIntersecting&&!v.dataset.stop&&!calme)v.play().catch(()=>{});else v.pause()}),{threshold:.35});
function films(r=document){$$('.film',r).forEach(f=>{const v=$('video',f),b=$('.pause',f);if(f.pret)return;f.pret=1;const dit=()=>{b.textContent=v.paused?'Lire':'Pause';b.setAttribute('aria-label',v.paused?'Lire la vidéo':'Mettre la vidéo en pause')};b.onclick=v.onclick=()=>{if(v.paused){delete v.dataset.stop;v.play()}else{v.dataset.stop=1;v.pause()}};v.onplay=v.onpause=dit;dit();vus.observe(v)})}
$$('[data-voir]').forEach(e=>{e.className='voir';e.innerHTML=['sos','facture'].map(k=>`<article class="duo">${film(k)}<div class="dit"><h2>${POINTS[k][0]}</h2><p class="large" style="font-weight:600">${POINTS[k][1]}</p>${points(k)}</div></article>`).join('')});films();
/* trajet de la facture : trois nœuds sur une corde */
const trajet=()=>`<ol class="trajet"><li><b>Une plateforme agréée par l’État</b><span>la transmet au bon format</span></li><li><b>Votre client</b><span>la reçoit</span></li><li><b>L’administration</b><span>a les montants à déclarer</span></li></ol>`;
const lance=e=>{$$('.trajet li',e).forEach((l,i)=>setTimeout(()=>l.classList.add('ok'),calme?0:350+i*750))};
$$('[data-demos]').forEach(demos);
$$('[data-resa]').forEach(e=>{e.resa=reservation(e)});
bouge();
