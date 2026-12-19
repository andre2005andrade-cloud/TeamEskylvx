(() => {
const $=(s,r=document)=>r.querySelector(s);
document.querySelectorAll("[data-year]").forEach(el=>el.textContent=new Date().getFullYear());
const menu=$(".menu-toggle"),nav=$(".main-nav");
if(menu&&nav) menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));});

const translations={
en:{
"Início":"Home","Sobre":"About","Equipa":"Team","Divisões":"Divisions","Notícias":"News","Contactos":"Contact","Admin":"Admin",
"Conhece a equipa":"Meet the team","AS NOSSAS DIVISÕES":"OUR DIVISIONS","SOBRE A ESKLYVX ↗":"ABOUT ESKLYVX ↗","TODAS AS DIVISÕES ↗":"ALL DIVISIONS ↗","CONTACTA A ESKLYVX ↗":"CONTACT ESKLYVX ↗","FALA CONNOSCO ↗":"TALK TO US ↗","CANDIDATAR-ME ↗":"APPLY NOW ↗",
"Uma organização independente, movida pela ambição competitiva e pela vontade constante de evoluir.":"An independent organization driven by competitive ambition and the constant desire to improve.",
"Somos uma organização de esports em crescimento, construída por pessoas que partilham a mesma paixão pela competição.":"We are a growing esports organization built by people who share the same passion for competition.",
"Trabalhamos para criar uma estrutura onde talento, compromisso e espírito de equipa possam evoluir dentro e fora do servidor.":"We are building an environment where talent, commitment and teamwork can grow in and out of the server.",
"Conhece os jogadores, treinadores e staff da organização.":"Meet the organization's players, coaches and staff.",
"Procuramos pessoas com vontade de competir e crescer connosco.":"We are looking for people who want to compete and grow with us.",
"Anúncios, resultados e novidades da ESKLYVX.":"Announcements, results and the latest ESKLYVX updates.",
"Ainda não existem notícias publicadas. Volta em breve.":"No news has been published yet. Check back soon.",
"Recrutamento, parcerias ou qualquer questão — estamos disponíveis para conversar.":"Recruitment, partnerships or any other question — we'd love to hear from you.",
"Utiliza o formulário para entrar em contacto com a ESKLYVX. Configura o serviço de receção de mensagens no painel administrativo antes de publicar o site.":"Use the form to contact ESKLYVX. Configure message reception in the admin panel before publishing the site.",
"Nome":"Name","O teu nome":"Your name","Assunto":"Subject","Mensagem":"Message","Escreve a tua mensagem...":"Write your message...","ENVIAR MENSAGEM ↗":"SEND MESSAGE ↗","Recrutamento":"Recruitment","Parcerias":"Partnerships","Imprensa":"Press","Outro":"Other",
"Quem somos":"Who we are","A ESKLYVX nasceu da vontade de levar a paixão pelo gaming competitivo mais longe.":"ESKLYVX was born from the desire to take our passion for competitive gaming further.",
"Somos uma organização independente em desenvolvimento, focada em criar uma estrutura sólida para jogadores que procuram competir, aprender e evoluir em conjunto. Acreditamos que os resultados começam muito antes do jogo: na preparação, na comunicação e no compromisso diário.":"We are an independent organization focused on building a solid structure for players who want to compete, learn and improve together. We believe results start long before the match: with preparation, communication and daily commitment.",
"Consistência, responsabilidade e preparação em cada desafio.":"Consistency, responsibility and preparation in every challenge.","A confiança e a comunicação são a base de qualquer equipa.":"Trust and communication are the foundation of every team.","Aprender com cada jogo e procurar sempre o próximo nível.":"Learn from every match and always aim for the next level.",
"A nossa abordagem ao CS2 assenta na preparação, na leitura de jogo e na execução coletiva.":"Our approach to CS2 is built on preparation, game sense and coordinated execution.",
"A divisão está focada em desenvolver rotinas competitivas, comunicação clara e uma identidade de jogo consistente. Os resultados e o plantel serão atualizados à medida que a equipa evoluir.":"The division focuses on competitive routines, clear communication and a consistent playstyle. Results and roster details will be updated as the team develops.",
"No Siege, cada decisão conta. A informação e a coordenação definem a diferença.":"In Siege, every decision matters. Information and coordination make the difference.",
"A divisão procura desenvolver uma identidade tática assente na preparação de estratégias, adaptação ao adversário e confiança entre jogadores. Os detalhes do plantel serão anunciados oficialmente.":"The division aims to build a tactical identity based on strategic preparation, adaptation and trust between players. Roster details will be announced officially.",
"Os perfis dos jogadores serão apresentados aqui em breve.":"Player profiles will be displayed here soon.","Plantel a anunciar.":"Roster to be announced.","Ainda não existem resultados publicados.":"No results have been published yet.","As novidades da organização serão anunciadas aqui.":"Organization updates will be announced here.",
"Sobre":"About","Equipa":"Team","Divisões":"Divisions","Notícias":"News","Contactos":"Contact","Português":"Portuguese"
},
es:{
"Início":"Inicio","Sobre":"Nosotros","Equipa":"Equipo","Divisões":"Divisiones","Notícias":"Noticias","Contactos":"Contacto",
"Conhece a equipa":"Conoce al equipo","AS NOSSAS DIVISÕES":"NUESTRAS DIVISIONES","SOBRE A ESKLYVX ↗":"SOBRE ESKLYVX ↗","TODAS AS DIVISÕES ↗":"TODAS LAS DIVISIONES ↗","CONTACTA A ESKLYVX ↗":"CONTACTA CON ESKLYVX ↗","FALA CONNOSCO ↗":"HABLA CON NOSOTROS ↗","CANDIDATAR-ME ↗":"SOLICITAR ↗",
"Uma organização independente, movida pela ambição competitiva e pela vontade constante de evoluir.":"Una organización independiente impulsada por la ambición competitiva y el deseo constante de mejorar.",
"Somos uma organização de esports em crescimento, construída por pessoas que partilham a mesma paixão pela competição.":"Somos una organización de esports en crecimiento, formada por personas que comparten la misma pasión por competir.",
"Trabalhamos para criar uma estrutura onde talento, compromisso e espírito de equipa possam evoluir dentro e fora do servidor.":"Creamos una estructura donde el talento, el compromiso y el trabajo en equipo puedan crecer dentro y fuera del servidor.",
"Conhece os jogadores, treinadores e staff da organização.":"Conoce a los jugadores, entrenadores y al equipo técnico.",
"Procuramos pessoas com vontade de competir e crescer connosco.":"Buscamos personas con ganas de competir y crecer con nosotros.",
"Anúncios, resultados e novidades da ESKLYVX.":"Anuncios, resultados y novedades de ESKLYVX.","Ainda não existem notícias publicadas. Volta em breve.":"Todavía no hay noticias publicadas. Vuelve pronto.",
"Recrutamento, parcerias ou qualquer questão — estamos disponíveis para conversar.":"Reclutamiento, colaboraciones o cualquier pregunta: estamos aquí para hablar.",
"Nome":"Nombre","O teu nome":"Tu nombre","Assunto":"Asunto","Mensagem":"Mensaje","Escreve a tua mensagem...":"Escribe tu mensaje...","ENVIAR MENSAGEM ↗":"ENVIAR MENSAJE ↗","Recrutamento":"Reclutamiento","Parcerias":"Colaboraciones","Imprensa":"Prensa","Outro":"Otro",
"A ESKLYVX nasceu da vontade de levar a paixão pelo gaming competitivo mais longe.":"ESKLYVX nació del deseo de llevar más lejos nuestra pasión por los esports competitivos.",
"Somos uma organização independente em desenvolvimento, focada em criar uma estrutura sólida para jogadores que procuram competir, aprender e evoluir em conjunto. Acreditamos que os resultados começam muito antes do jogo: na preparação, na comunicação e no compromisso diário.":"Somos una organización independiente en desarrollo, centrada en crear una estructura sólida para jugadores que quieren competir, aprender y evolucionar juntos. Creemos que los resultados empiezan mucho antes del partido: con preparación, comunicación y compromiso diario.",
"Consistência, responsabilidade e preparação em cada desafio.":"Constancia, responsabilidad y preparación en cada desafío.","A confiança e a comunicação são a base de qualquer equipa.":"La confianza y la comunicación son la base de cualquier equipo.","Aprender com cada jogo e procurar sempre o próximo nível.":"Aprender de cada partida y buscar siempre el siguiente nivel.",
"A nossa abordagem ao CS2 assenta na preparação, na leitura de jogo e na execução coletiva.":"Nuestro enfoque en CS2 se basa en la preparación, la lectura del juego y la ejecución colectiva.",
"No Siege, cada decisão conta. A informação e a coordenação definem a diferença.":"En Siege, cada decisión cuenta. La información y la coordinación marcan la diferencia.",
"Os perfis dos jogadores serão apresentados aqui em breve.":"Los perfiles de los jugadores estarán aquí próximamente.","Plantel a anunciar.":"Plantilla por anunciar.","Ainda não existem resultados publicados.":"Todavía no hay resultados publicados.","As novidades da organização serão anunciadas aqui.":"Las novedades de la organización se anunciarán aquí."
},
fr:{
"Início":"Accueil","Sobre":"À propos","Equipa":"Équipe","Divisões":"Divisions","Notícias":"Actualités","Contactos":"Contact",
"Conhece a equipa":"Découvrir l'équipe","AS NOSSAS DIVISÕES":"NOS DIVISIONS","SOBRE A ESKLYVX ↗":"À PROPOS D'ESKLYVX ↗","TODAS AS DIVISÕES ↗":"TOUTES LES DIVISIONS ↗","CONTACTA A ESKLYVX ↗":"CONTACTER ESKLYVX ↗","FALA CONNOSCO ↗":"PARLONS-EN ↗","CANDIDATAR-ME ↗":"POSTULER ↗",
"Uma organização independente, movida pela ambição competitiva e pela vontade constante de evoluir.":"Une organisation indépendante animée par l'ambition compétitive et le désir constant de progresser.",
"Somos uma organização de esports em crescimento, construída por pessoas que partilham a mesma paixão pela competição.":"Nous sommes une organisation esports en pleine croissance, créée par des personnes qui partagent la même passion pour la compétition.",
"Trabalhamos para criar uma estrutura onde talento, compromisso e espírito de equipa possam evoluir dentro e fora do servidor.":"Nous construisons une structure où le talent, l'engagement et l'esprit d'équipe peuvent progresser dans et hors du jeu.",
"Conhece os jogadores, treinadores e staff da organização.":"Découvrez les joueurs, entraîneurs et membres du staff.",
"Procuramos pessoas com vontade de competir e crescer connosco.":"Nous recherchons des personnes motivées pour concourir et progresser avec nous.",
"Anúncios, resultados e novidades da ESKLYVX.":"Annonces, résultats et actualités d'ESKLYVX.","Ainda não existem notícias publicadas. Volta em breve.":"Aucune actualité publiée pour le moment. Revenez bientôt.",
"Recrutamento, parcerias ou qualquer questão — estamos disponíveis para conversar.":"Recrutement, partenariats ou toute autre question : nous sommes à votre écoute.",
"Nome":"Nom","O teu nome":"Votre nom","Assunto":"Sujet","Mensagem":"Message","Escreve a tua mensagem...":"Écrivez votre message...","ENVIAR MENSAGEM ↗":"ENVOYER LE MESSAGE ↗","Recrutamento":"Recrutement","Parcerias":"Partenariats","Imprensa":"Presse","Outro":"Autre",
"A ESKLYVX nasceu da vontade de levar a paixão pelo gaming competitivo mais longe.":"ESKLYVX est née de la volonté de faire grandir notre passion pour les esports compétitifs.",
"Consistência, responsabilidade e preparação em cada desafio.":"Constance, responsabilité et préparation à chaque défi.","A confiança e a comunicação são a base de qualquer equipa.":"La confiance et la communication sont la base de toute équipe.","Aprender com cada jogo e procurar sempre o próximo nível.":"Apprendre de chaque match et viser toujours le niveau supérieur.",
"A nossa abordagem ao CS2 assenta na preparação, na leitura de jogo e na execução coletiva.":"Notre approche de CS2 repose sur la préparation, la lecture du jeu et l'exécution collective.",
"No Siege, cada decisão conta. A informação e a coordenação definem a diferença.":"Dans Siege, chaque décision compte. L'information et la coordination font la différence.",
"Os perfis dos jogadores serão apresentados aqui em breve.":"Les profils des joueurs seront bientôt disponibles.","Plantel a anunciar.":"Effectif à annoncer.","Ainda não existem resultados publicados.":"Aucun résultat publié pour le moment.","As novidades da organização serão anunciadas aqui.":"Les actualités de l'organisation seront annoncées ici."
}};
const originalText=new WeakMap();
let currentLang="pt";
let languageObserver=null;
function addLanguageControl(){
 if(!nav||$("#langBtn"))return;
 const wrap=document.createElement("div");wrap.className="language";
 wrap.innerHTML='<button id="langBtn" aria-label="Change language">PT⌄</button><div class="lang-menu"><button type="button" data-lang="pt">Português</button><button type="button" data-lang="en">English</button><button type="button" data-lang="es">Español</button><button type="button" data-lang="fr">Français</button></div>';
 nav.appendChild(wrap);
}
function translate(lang){
 languageObserver?.disconnect();
 currentLang=translations[lang]?lang:"pt";
 document.documentElement.lang=currentLang;
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 let node;
 while((node=walker.nextNode())){
  const parent=node.parentElement;
  if(!parent||parent.closest("script,style,textarea,input,select,option,[data-no-translate]"))continue;
  if(!originalText.has(node))originalText.set(node,node.nodeValue);
  const original=originalText.get(node),trimmed=original.trim();
  const translated=translations[currentLang]?.[trimmed];
  if(translated)node.nodeValue=original.replace(trimmed,translated);
  else node.nodeValue=original;
 }
 document.querySelectorAll("[placeholder]").forEach(el=>{
  if(!el.dataset.originalPlaceholder)el.dataset.originalPlaceholder=el.getAttribute("placeholder");
  const source=el.dataset.originalPlaceholder;
  el.setAttribute("placeholder",translations[currentLang]?.[source]||source);
 });
 const button=$("#langBtn");if(button)button.textContent=currentLang.toUpperCase()+"⌄";
 localStorage.setItem("esklyvx-lang",currentLang);
 const menuBox=$(".lang-menu");if(menuBox)menuBox.classList.remove("open");
 if(languageObserver)languageObserver.observe(document.body,{childList:true,subtree:true});
}
function initLanguage(){
 addLanguageControl();
 const button=$("#langBtn");
 if(button)button.addEventListener("click",()=>$(".lang-menu")?.classList.toggle("open"));
 document.querySelectorAll("[data-lang]").forEach(b=>b.addEventListener("click",()=>translate(b.dataset.lang)));
 languageObserver=new MutationObserver(records=>{
  if(records.some(r=>r.addedNodes.length))translate(currentLang);
 });
 const saved=localStorage.getItem("esklyvx-lang")||localStorage.getItem("lang")||"pt";
 translate(saved);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",initLanguage,{once:true});else initLanguage();

const cfg=window.ESKLYVX_CONFIG||{},ready=cfg.supabaseUrl?.startsWith("https://")&&!cfg.supabaseUrl.includes("YOUR_")&&cfg.supabaseAnonKey&&!cfg.supabaseAnonKey.includes("YOUR_");
const db=ready&&window.supabase?window.supabase.createClient(cfg.supabaseUrl,cfg.supabaseAnonKey):null;
const safe=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
async function renderPlayers(target,division){const el=$(target);if(!el||!db)return;let q=db.from("players").select("id,nickname,real_name,role,game,division,country,photo_url,status").eq("status","active").order("created_at",{ascending:false});if(division)q=q.eq("division",division);const {data,error}=await q;if(error||!data?.length)return;el.innerHTML=data.map(p=>'<article class="player-card">'+(p.photo_url?'<img src="'+safe(p.photo_url)+'" alt="Player '+safe(p.nickname)+'">':'<div class="player-placeholder">ESKLY<span>VX</span></div>')+'<div class="player-info"><small>'+safe(p.game||p.division||"ESPORTS")+' · '+safe(p.country||"")+'</small><h3>'+safe(p.nickname)+'</h3><p>'+safe(p.role||"PLAYER")+'</p></div></article>').join("");}
async function renderNews(target,limit){const el=$(target);if(!el||!db)return;const {data}=await db.from("news").select("id,title,excerpt,cover_url,category,published_at").eq("published",true).order("published_at",{ascending:false}).limit(limit||20);if(data?.length)el.innerHTML=data.map(n=>'<article class="news-card">'+(n.cover_url?'<img src="'+safe(n.cover_url)+'" alt="">':'<div class="news-placeholder">ESKLYVX</div>')+'<div><small>'+safe(n.category||"NEWS")+' · '+(n.published_at?new Date(n.published_at).toLocaleDateString(currentLang==="pt"?"pt-PT":currentLang):"")+'</small><h3>'+safe(n.title)+'</h3><p>'+safe(n.excerpt||"")+'</p></div></article>').join("");}
async function renderMatches(target,division){const el=$(target);if(!el||!db)return;let q=db.from("matches").select("id,opponent,our_score,their_score,competition,played_at,division").eq("published",true).order("played_at",{ascending:false}).limit(12);if(division)q=q.eq("division",division);const {data}=await q;if(data?.length)el.innerHTML=data.map(m=>'<article class="match-row"><div><small>'+safe(m.competition||m.division)+' · '+(m.played_at?new Date(m.played_at).toLocaleDateString(currentLang==="pt"?"pt-PT":currentLang):"")+'</small><h3>ESKLYVX <span class="red">VS</span> '+safe(m.opponent)+'</h3></div><strong>'+m.our_score+' : '+m.their_score+'</strong></article>').join("");}
if(db){renderPlayers("#rosterGrid");renderPlayers("#csRoster","CS2");renderPlayers("#r6Roster","R6");renderNews("#newsGrid");renderNews("#homeNews",3);renderMatches("#csMatches","CS2");renderMatches("#r6Matches","R6");}
const form=$("#contactForm");if(form)form.addEventListener("submit",async e=>{e.preventDefault();const status=$("#contactStatus");if(!db){status.textContent="The contact form is not configured yet. Please contact the organization through social media.";return;}const f=new FormData(form),payload={name:f.get("name"),email:f.get("email"),subject:f.get("subject"),message:f.get("message")};const {error}=await db.from("contact_messages").insert(payload);status.textContent=error?"Could not send your message. Please try again later.":"Message sent. Thank you for contacting ESKLYVX!";if(!error)form.reset();});
})();