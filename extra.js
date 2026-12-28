// Strong Ninja: account verwijderen (vereist voor Play Store)
(()=>{const en=()=>document.documentElement.lang==='en';const T=(n,e)=>en()?e:n;
async function wipe(btn){const S=window.SN_AUTH;if(!S||!S.user())return;
if(!confirm(T('Weet je zeker dat je je account wilt verwijderen? Al je voortgang gaat weg.','Are you sure you want to delete your account? All progress will be lost.')))return;
if(prompt(T('Typ VERWIJDER om te bevestigen','Type DELETE to confirm'))!==T('VERWIJDER','DELETE'))return;
btn.disabled=true;btn.textContent='…';const {A,F,db,auth}=S.fb();const u=auth.currentUser;
const del=async(c,id)=>{try{await F.deleteDoc(F.doc(db,c,id))}catch(e){}};
try{let lc=null;try{const p=await F.getDoc(F.doc(db,'profiles',u.uid));lc=p.exists()&&p.data().nameLc}catch(e){}
if(lc)await del('usernames',lc);for(const c of['photos','profiles','presence','accounts','users'])await del(c,u.uid);
try{localStorage.removeItem('strongninja_shop')}catch(e){}
await A.deleteUser(u);alert(T('Je account is verwijderd. Tot ziens, ninja!','Your account has been deleted. Bye, ninja!'));location.reload()}
catch(e){btn.disabled=false;btn.textContent=T('🗑️ Account verwijderen','🗑️ Delete account');
alert(e&&e.code==='auth/requires-recent-login'?T('Log even uit en opnieuw in, en probeer dan nog eens.','Please log out and in again, then try once more.'):T('Dat lukte niet: ','That failed: ')+(e&&e.message||e))}}
function add(){const pv=document.querySelector('.socProf');if(!pv||pv.hidden||pv.querySelector('.snDel'))return;
const d=document.createElement('div');d.className='snDel';d.style.cssText='margin-top:18px;padding-top:12px;border-top:1px solid rgba(255,255,255,.12);text-align:center';
d.innerHTML=`<button type="button" style="background:transparent;color:#f87171;border:1px solid #f87171;border-radius:10px;padding:8px 14px;font-weight:700;cursor:pointer">${T('🗑️ Account verwijderen','🗑️ Delete account')}</button><div style="font-size:12px;opacity:.6;margin-top:6px"><a href="privacy.html" target="_blank" style="color:inherit">${T('Privacybeleid','Privacy policy')}</a></div>`;
const b=d.querySelector('button');b.onclick=()=>wipe(b);pv.appendChild(d)}
new MutationObserver(add).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['hidden']})})();

// Strong Ninja: leeftijd (geboortemaand + jaar). Blijft privé: alleen in je eigen account (wordt mee bewaard in de cloud, niemand anders kan het lezen).
(()=>{const K='strongninja_age';const en=()=>document.documentElement.lang==='en';const T=(n,e)=>en()?e:n;
const get=()=>{try{const v=JSON.parse(localStorage.getItem(K)||'null');return v&&v.y?v:null}catch(e){return null}};
const age=()=>{const v=get();if(!v)return null;const n=new Date();let a=n.getFullYear()-v.y;if(n.getMonth()+1<v.m)a--;return a};
window.SN_AGE=age;
const M=()=>en()?['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']:['jan','feb','mrt','apr','mei','jun','jul','aug','sep','okt','nov','dec'];
function ask(force){if(document.getElementById('snAge'))return;const v=get()||{};const Y=new Date().getFullYear();
 const d=document.createElement('div');d.id='snAge';d.style.cssText='position:fixed;inset:0;z-index:99998;background:rgba(0,0,0,.65);display:grid;place-items:center;padding:16px;font-family:Inter,system-ui,sans-serif';
 let ys='';for(let y=Y-6;y>=Y-90;y--)ys+=`<option value="${y}" ${v.y===y?'selected':''}>${y}</option>`;
 d.innerHTML=`<div style="max-width:420px;width:100%;background:#0b2a33;color:#fff;border-radius:18px;padding:22px;text-align:center"><div style="font-size:38px">🎂</div><h2 style="margin:6px 0">${T('Wanneer ben je geboren?','When were you born?')}</h2><p style="opacity:.8;margin:0 0 14px;font-size:14px">${T('Nodig voor je groei-voorspelling en om de app veilig te houden. Alleen jij ziet dit.','Needed for your growth prediction and to keep the app safe. Only you can see this.')}</p>
 <div style="display:flex;gap:8px;justify-content:center;margin-bottom:14px"><select id="snAgeM" style="padding:10px;border-radius:10px;font-size:16px"><option value="">${T('Maand','Month')}</option>${M().map((x,i)=>`<option value="${i+1}" ${v.m===i+1?'selected':''}>${x}</option>`).join('')}</select><select id="snAgeY" style="padding:10px;border-radius:10px;font-size:16px"><option value="">${T('Jaar','Year')}</option>${ys}</select></div>
 <p id="snAgeE" style="color:#f87171;min-height:18px;margin:0 0 8px;font-size:14px"></p><button id="snAgeOk" style="width:100%;background:#16c6dc;color:#05252b;font-weight:900;border:0;border-radius:14px;padding:14px;cursor:pointer">${T('Opslaan','Save')}</button>${force?'':`<button id="snAgeX" style="width:100%;margin-top:8px;background:none;border:1px solid rgba(255,255,255,.3);color:#fff;border-radius:14px;padding:10px;cursor:pointer">${T('Annuleer','Cancel')}</button>`}</div>`;
 document.body.appendChild(d);
 d.querySelector('#snAgeOk').onclick=()=>{const m=+d.querySelector('#snAgeM').value,y=+d.querySelector('#snAgeY').value;if(!m||!y){d.querySelector('#snAgeE').textContent=T('Kies je maand en jaar.','Pick your month and year.');return}
  try{localStorage.setItem(K,JSON.stringify({m,y}));localStorage.setItem('sn_local_t',String(Date.now()))}catch(e){}d.remove();paint()};
 const x=d.querySelector('#snAgeX');if(x)x.onclick=()=>d.remove()}
// toon leeftijd in Mijn gegevens
function paint(){const pv=document.querySelector('.socProf');if(!pv||pv.hidden)return;let b=pv.querySelector('.snAgeRow');const a=age();
 if(!b){b=document.createElement('div');b.className='snAgeRow';b.style.cssText='margin-top:14px;padding:10px 12px;border-radius:12px;background:rgba(255,255,255,.06);display:flex;justify-content:space-between;align-items:center;gap:8px';const del=pv.querySelector('.snDel');pv.insertBefore(b,del||null)}
 b.innerHTML=`<span>🎂 ${T('Leeftijd','Age')}: <b>${a==null?'?':a}</b> <span style="opacity:.6;font-size:12px">(${T('alleen jij ziet dit','only you see this')})</span></span><button type="button" style="background:none;border:1px solid rgba(255,255,255,.3);color:inherit;border-radius:10px;padding:6px 10px;cursor:pointer">${T('Wijzig','Change')}</button>`;
 b.querySelector('button').onclick=()=>ask(false)}
new MutationObserver(paint).observe(document.body,{subtree:true,attributes:true,attributeFilter:['hidden']});
// jonger dan 13: bestellen in de winkel alleen met akkoord van een ouder
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-order]');if(!b)return;const a=age();
 if(a!=null&&a<13&&!confirm(T('Je bent jonger dan 13. Is je ouder akkoord met deze bestelling?','You are under 13. Does your parent agree to this order?'))){e.stopPropagation();e.preventDefault()}},true);
// vraag het automatisch als het nog niet ingevuld is (na inloggen)
setInterval(()=>{try{if(window.SN_AUTH&&SN_AUTH.ready()&&!get()&&!document.querySelector('#snMove,.snIntro:not([hidden])'))ask(true)}catch(e){}},4000);
})();

// Strong Ninja: meer talen (via Google Translate) + platform bijhouden (playstore / oud / nieuw) voor de admin
(()=>{const en=()=>document.documentElement.lang==='en';const T=(n,e)=>en()?e:n;
const LANGS=[['nl','Nederlands'],['en','English'],['es','Español'],['fr','Français'],['de','Deutsch'],['pt','Português'],['it','Italiano'],['pl','Polski'],['ro','Română'],['tr','Türkçe'],['ru','Русский'],['uk','Українська'],['ar','العربية'],['ur','اردو'],['hi','हिन्दी'],['bn','বাংলা'],['zh-CN','中文'],['ja','日本語'],['ko','한국어'],['id','Bahasa Indonesia'],['tl','Filipino'],['sw','Kiswahili'],['vi','Tiếng Việt'],['ta','தமிழ்'],['zh-TW','繁體中文 (粵)'],['fa','فارسی'],['th','ไทย']];
const SRCH={nl:'dutch nederlands vlaams',en:'english engels',es:'spanish spaans',fr:'french frans',de:'german duits',pt:'portuguese portugees',it:'italian italiaans',pl:'polish pools',ro:'romanian roemeens',tr:'turkish turks',ru:'russian russisch',uk:'ukrainian oekraiens',ar:'arabic arabisch',ur:'urdu',hi:'hindi',bn:'bengali bengaals',"zh-CN":'chinese mandarin chinees',ja:'japanese japans',ko:'korean koreaans',id:'indonesian indonesisch',tl:'filipino tagalog',sw:'swahili',vi:'vietnamese vietnamees',ta:'tamil',"zh-TW":'cantonese kantonees chinese chinees traditioneel',fa:'persian farsi perzisch',th:'thai thais'};
const nrm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const lat=s=>/^[A-Za-zÀ-ž]/.test(s);
const SORTED=()=>LANGS.slice().sort((a,b)=>(lat(b[1])-lat(a[1]))||a[1].localeCompare(b[1],'nl'));
const LK='strongninja_lang2';const cur=()=>{try{return localStorage.getItem(LK)||''}catch(e){return ''}};const curL=()=>{const c=cur();return !c||c==='nl'||c==='en'?(en()?'en':'nl'):c};
const kill=()=>{const x='googtrans=;path=/;expires=Thu, 01 Jan 1970 00:00:00 GMT';document.cookie=x;document.cookie=x+';domain='+location.hostname};
function loadGT(to){const base=en()?'en':'nl';document.cookie='googtrans=/'+base+'/'+to+';path=/';if(window.google&&google.translate)return;
 let d=document.getElementById('gte');if(!d){d=document.createElement('div');d.id='gte';d.style.display='none';document.body.appendChild(d)}
 window.snGteInit=()=>{try{new google.translate.TranslateElement({pageLanguage:base,autoDisplay:false},'gte')}catch(e){}};
 const s=document.createElement('script');s.src='https://translate.google.com/translate_a/element.js?cb=snGteInit';document.head.appendChild(s)}
function pick(code){const was=cur();try{localStorage.setItem(LK,code);localStorage.setItem('sn_local_t',String(Date.now()))}catch(e){}
 if(code==='nl'||code==='en'){if((code==='en')!==en()){const b=document.getElementById('lang');if(b){window.__snLangPass=true;b.click()}}if(was&&was!=='nl'&&was!=='en'){kill();setTimeout(()=>location.reload(),150)}close();return}
 kill();setTimeout(()=>location.reload(),300)}
// knop + lijst
const btn=document.createElement('button');btn.type='button';btn.className='socBtn snLangBtn notranslate';btn.title='Language';
const box=document.createElement('div');box.className='snLangBox notranslate';box.hidden=true;document.body.appendChild(box);
function paint(){const c=curL();const L=LANGS.find(x=>x[0]===c);btn.innerHTML=`🌐 <span>${L?L[1]:'Taal'}</span>`;if(btn.isConnected)btn.remove()}
function open(){const c=curL();box.innerHTML=`<div class="snLangIn"><b>🌐 ${T('Kies je taal','Choose your language')}</b><input type="search" class="snLangQ" autocomplete="off" placeholder="🔎 ${T('Zoek een taal','Search a language')}"><div class="snLangGrid">${SORTED().map(([k,n])=>`<button type="button" data-l="${k}" data-q="${nrm(n+' '+(SRCH[k]||'')+' '+k)}" class="${k===c?'on':''}">${n}${k===c?' ✓':''}</button>`).join('')}<p class="snLangNo" hidden>${T('Geen taal gevonden','No language found')}</p></div><p class="snLangP">${T('Andere talen dan Nederlands en Engels worden automatisch vertaald door Google Translate.','Languages other than Dutch and English are translated automatically by Google Translate.')}</p><button type="button" data-l="x" class="snLangX">${T('Sluiten','Close')}</button></div>`;box.hidden=false}
function close(){box.hidden=true}
btn.addEventListener('click',open);box.addEventListener('input',e=>{if(!e.target.classList.contains('snLangQ'))return;const q=nrm(e.target.value).trim();let n=0;box.querySelectorAll('.snLangGrid button').forEach(b=>{const ok=!q||b.dataset.q.includes(q);b.hidden=!ok;if(ok)n++});const no=box.querySelector('.snLangNo');if(no)no.hidden=n>0});
// de EN/NL-knop opent nu dezelfde lijst (één knop voor alle talen)
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#lang');if(!b)return;if(window.__snLangPass){window.__snLangPass=false;return}e.preventDefault();e.stopImmediatePropagation();open()},true);
const lblLang=()=>{const b=document.getElementById('lang');if(!b)return;const c=curL();const L=LANGS.find(x=>x[0]===c);const t=innerWidth<600?'🌐 '+c.split('-')[0].toUpperCase():'🌐 '+(L?L[1]:'Taal');if(b.textContent!==t){b.textContent=t;b.classList.add('notranslate')}};
{const b=document.getElementById('lang');if(b)new MutationObserver(lblLang).observe(b,{childList:true,characterData:true,subtree:true});lblLang();setInterval(lblLang,1500);addEventListener('resize',lblLang)}box.addEventListener('click',e=>{const b=e.target.closest('button');if(!b){if(e.target===box)close();return}const l=b.dataset.l;if(l==='x'){close();return}pick(l)});
const st=document.createElement('style');st.textContent=`.snLangBox{position:fixed;inset:0;z-index:99990;background:rgba(0,0,0,.6);display:grid;place-items:center;padding:16px}.snLangBox[hidden]{display:none}.snLangIn{max-width:460px;width:100%;max-height:85vh;overflow:auto;background:#0b2a33;color:#fff;border-radius:18px;padding:18px;font-family:Inter,system-ui,sans-serif}.snLangQ{width:100%;box-sizing:border-box;margin-top:12px;padding:12px 14px;border-radius:12px;border:1px solid rgba(255,255,255,.3);background:rgba(255,255,255,.06);color:#fff;font-size:16px}.snLangGrid{display:flex;flex-direction:column;gap:6px;margin:12px 0}.snLangGrid button[hidden]{display:none}.snLangNo{opacity:.7;margin:6px 0}.snLangGrid button{text-align:left;min-height:44px;font-size:16px;padding:10px 14px;border-radius:12px;border:2px solid transparent;background:rgba(255,255,255,.08);color:#fff;font-weight:700;cursor:pointer}.snLangGrid button.on{border-color:#16c6dc}.snLangP{font-size:12px;opacity:.7;margin:0 0 10px}.snLangX{width:100%;padding:10px;border-radius:12px;border:1px solid rgba(255,255,255,.3);background:none;color:#fff;cursor:pointer}.goog-te-banner-frame,iframe.skiptranslate,#goog-gt-tt,.goog-te-balloon-frame,.goog-tooltip{display:none!important}body{top:0!important}.snPlat{display:inline-block;margin-left:6px;padding:1px 8px;border-radius:999px;background:rgba(22,198,220,.18);color:#7fe3f0;font-size:11px;font-weight:700;vertical-align:middle}`;document.head.appendChild(st);
setInterval(paint,1500);
// gekozen taal toepassen bij het laden; naam van de app niet vertalen
// eigen vertaler: vertaalt ALLE tekst (knoppen, zoekvakjes, pop-ups en alles wat later verschijnt) en onthoudt de vertalingen op het toestel
function snTranslate(to){kill();
 const CK='sn_tr_'+to;let C={};try{C=JSON.parse(localStorage.getItem(CK)||'{}')||{}}catch(e){C={}}
 const PRE={'Train':'Trainen','Progressie':'Vooruitgang'};
 const ok=s=>/[A-Za-zÀ-ž]{2,}/.test(s)&&!/^Strong Ninja$/.test(s)&&!/^[\d∞.,\s+]*XP$/.test(s)&&!/^https?:/.test(s)&&s.length<600;
 const Q=new Set(),busy=new Set();let tm=0,svT=0;
 const save=()=>{clearTimeout(svT);svT=setTimeout(()=>{try{localStorage.setItem(CK,JSON.stringify(C))}catch(e){}},1000)};
 const skip=el=>!el||!!el.closest('script,style,noscript,textarea,code,.notranslate,[translate="no"]');
 function need(s){if(C[s]==null&&!busy.has(s)){Q.add(s);clearTimeout(tm);tm=setTimeout(flush,200)}}
 function txt(n){const v=n.nodeValue;if(!v||(n.__t!==undefined&&v===n.__t))return;const s=v.trim();if(!s||!ok(s))return;const tr=C[s];if(tr!=null){const out=v.replace(s,tr);n.__t=out;if(out!==v)n.nodeValue=out}else need(s)}
 function att(el,a){const v=el.getAttribute(a);if(!v)return;const k='__ta_'+a;if(el[k]===v)return;const s=v.trim();if(!ok(s))return;const tr=C[s];if(tr!=null){el[k]=tr;el.setAttribute(a,tr)}else need(s)}
 const AT=['placeholder','title','aria-label'];
 function walk(root){if(!root)return;if(root.nodeType===3){if(!skip(root.parentElement))txt(root);return}if(root.nodeType!==1||skip(root))return;
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT,{acceptNode:x=>x.nodeType===1&&skip(x)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});let n=root;
  do{if(n.nodeType===3)txt(n);else for(const a of AT)if(n.hasAttribute(a))att(n,a)}while((n=w.nextNode()))}
 const GT='https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl='+encodeURIComponent(to)+'&dt=t';
 const post=async q=>{const r=await fetch(GT,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded;charset=UTF-8'},body:'q='+encodeURIComponent(q)});if(!r.ok)throw new Error(r.status);const j=await r.json();return (j&&j[0]||[]).map(x=>x&&x[0]||'').join('')};
 const C5='https://clients5.google.com/translate_a/t?client=dict-chrome-ex&sl=auto&tl='+encodeURIComponent(to);
 const c5=async src=>{const r=await fetch(C5+'&'+src.map(x=>'q='+encodeURIComponent(x)).join('&'));if(!r.ok)throw new Error(r.status);let j=await r.json();if(src.length===1&&!Array.isArray(j[0]))j=[j];return j.map(x=>Array.isArray(x)?x[0]:x)};
 // in bundels (een hele lijst per verzoek), anders blokkeert Google te veel losse verzoeken
 async function bundle(L){const src=L.map(s=>(PRE[s]||s).replace(/\s*\n\s*/g,' '));try{const o=await c5(src);if(o.length===L.length){L.forEach((s,i)=>{const t=String(o[i]||'').trim();if(t)C[s]=t});return}}catch(e){}try{const out=(await post(src.join('\n'))).split('\n');if(out.length===L.length){L.forEach((s,i)=>{const t=out[i].trim();if(t)C[s]=t});return}}catch(e){await new Promise(r=>setTimeout(r,1500))}
  if(L.length>1){const h=Math.ceil(L.length/2);await bundle(L.slice(0,h));await bundle(L.slice(h));return}try{const t=(await post(src[0])).trim();if(t)C[L[0]]=t}catch(e){}}
 let busyF=false;async function flush(){if(busyF){clearTimeout(tm);tm=setTimeout(flush,300);return}busyF=true;try{const L=[...Q];Q.clear();L.forEach(s=>busy.add(s));
  let ch=[],len=0;const go=async()=>{if(ch.length){await bundle(ch);walk(document.body)}ch=[];len=0};for(const s of L){const l=encodeURIComponent(PRE[s]||s).length+3;if(ch.length&&(len+l>5000||ch.length>=60))await go();ch.push(s);len+=l}await go();L.forEach(s=>busy.delete(s));save();walk(document.body);if(document.title&&ok(document.title)&&C[document.title])document.title=C[document.title]}finally{busyF=false}}
 walk(document.body);
 new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData'){if(!skip(m.target.parentElement))txt(m.target)}else if(m.type==='attributes'){if(!skip(m.target))att(m.target,m.attributeName)}else m.addedNodes.forEach(walk)}}).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:AT});
 document.documentElement.setAttribute('data-sn-tr',to)}
{const c=cur();if(c&&c!=='nl'&&c!=='en')snTranslate(c)}
{const c=cur();if(c&&c!=='nl'&&c!=='en'){let pend=false;const scan=()=>{pend=false;document.querySelectorAll('h1,h2,b,span,div,a,title').forEach(el=>{if(!el.classList.contains('notranslate')&&el.childElementCount===0&&/^\s*Strong Ninja\s*$/.test(el.textContent))el.classList.add('notranslate')})};new MutationObserver(()=>{if(!pend){pend=true;setTimeout(scan,700)}}).observe(document.body,{childList:true,subtree:true});scan()}}
// ---- platform: playstore / oud / nieuw ----
const OLD='https://galloping-friendly-cabinet-609.vscodeedu.app';
const plat=()=>{if(location.origin===OLD)return 'oud';try{const r=document.referrer||'';if(r.indexOf('android-app://')===0||/[?&]src=twa/.test(location.search))sessionStorage.setItem('sn_twa','1');if(/vscodeedu\.app|vscode\.dev|vscodeedu\.com/.test(r)||/[?&]src=vs\b/.test(location.search))sessionStorage.setItem('sn_vs','1');if(sessionStorage.getItem('sn_twa'))return 'playstore';if(sessionStorage.getItem('sn_vs'))return 'oud'}catch(e){}return 'nieuw'};
const P=plat();let lastW=0;
setInterval(async()=>{try{const S=window.SN_AUTH;if(!S||!S.ready||!S.ready()||!S.fb)return;const {F,db,auth}=S.fb();const u=auth.currentUser;if(!u||Date.now()-lastW<300000)return;lastW=Date.now();
 await F.setDoc(F.doc(db,'accounts',u.uid),{plat:P,platAt:F.serverTimestamp(),['p_'+P]:F.serverTimestamp()},{merge:true})}catch(e){}},5000);
// admin: label achter de naam in de spelerslijst
let PM=null,pmAt=0;const ms=v=>v&&v.toMillis?v.toMillis():0;const NM={playstore:'📱 Play Store',vs:'💻 VS Code',github:'🌐 GitHub'};const ALIAS={oud:'vs',nieuw:'github'};
function tag(a){if(!a)return '';const tm={};for(const k of ['playstore','vs','github','oud','nieuw']){const v=ms(a['p_'+k]);if(!v)continue;const n=ALIAS[k]||k;tm[n]=Math.max(tm[n]||0,v)}const ps=Object.keys(tm);if(!ps.length){const n=ALIAS[a.plat]||a.plat;return NM[n]||''}
 ps.sort((x,y)=>tm[y]-tm[x]);if(ps.length===1)return NM[ps[0]];return T('laatst: ','last: ')+NM[ps[0]]+' · '+T('ook: ','also: ')+ps.slice(1).map(p=>NM[p]).join(', ')}
async function deco(){const bx=document.querySelector('.socAdm:not([hidden])');if(!bx)return;const rows=[...bx.querySelectorAll('.socRow')].filter(r=>!r.dataset.pl&&r.querySelector('[data-ai]'));if(!rows.length)return;
 if(!PM||Date.now()-pmAt>30000){try{const {F,db}=window.SN_AUTH.fb();const s=await F.getDocs(F.collection(db,'accounts'));PM={};s.docs.forEach(d=>PM[d.id]=d.data());pmAt=Date.now()}catch(e){return}}
 rows.forEach(r=>{r.dataset.pl='1';const s=tag(PM[r.querySelector('[data-ai]').dataset.ai]);const b=r.querySelector('.socN b');if(s&&b)b.insertAdjacentHTML('afterend',`<span class="snPlat notranslate">${s}</span>`)})}
setInterval(deco,1000);
})();

// Strong Ninja: wakkerstand (scherm blijft aan tijdens het trainen)
(()=>{const en=()=>document.documentElement.lang==='en';const K='strongninja_wake';let lock=null,want=false;try{want=localStorage.getItem(K)==='1'}catch(e){}
const ok=()=>'wakeLock' in navigator;
// reserve: een onzichtbaar mini-filmpje laten spelen houdt ook toestellen zonder Wake Lock wakker
let vid=null;const vidOn=()=>!!(vid&&!vid.paused);
function startVid(){try{if(vidOn())return;if(!vid){const c=document.createElement('canvas');c.width=c.height=2;const x=c.getContext('2d');setInterval(()=>{x.fillStyle=(Date.now()>>9)&1?'#000':'#010101';x.fillRect(0,0,2,2)},500);vid=document.createElement('video');vid.muted=true;vid.playsInline=true;vid.setAttribute('playsinline','');vid.setAttribute('muted','');vid.setAttribute('aria-hidden','true');vid.style.cssText='position:fixed;left:0;bottom:0;width:1px;height:1px;opacity:.01;pointer-events:none;z-index:-1';if(c.captureStream)vid.srcObject=c.captureStream(2);document.body.appendChild(vid)}const p=vid.play();if(p&&p.catch)p.catch(()=>{})}catch(e){}}
function stopVid(){try{if(vid)vid.pause()}catch(e){}}
async function grab(){if(!want||document.visibilityState!=='visible')return;if(!ok()){startVid();paint();return}if(lock)return;try{lock=await navigator.wakeLock.request('screen');lock.addEventListener('release',()=>{lock=null;paint();if(want&&document.visibilityState==='visible')setTimeout(grab,300)})}catch(e){lock=null;startVid()}paint()}
async function drop(){try{if(lock)await lock.release()}catch(e){}lock=null;stopVid();paint()}
const btn=document.createElement('button');btn.type='button';btn.className='socBtn snWakeBtn';
function paint(){const on=want&&(!!lock||vidOn());const k=on+'|'+en();if(btn.dataset.k!==k){btn.dataset.k=k;btn.innerHTML=`${on?'☀️':'🌙'} <span>${en()?(on?'Awake on':'Stay awake'):(on?'Wakker aan':'Wakkerstand')}</span>`;btn.title=en()?'Keeps your screen on while you train':'Houdt je scherm aan tijdens het trainen'}btn.setAttribute('aria-pressed',String(on));btn.style.cssText=on?'background:#fbbf24;color:#1f1300':'';const lg=document.getElementById('lang');if(lg&&!btn.isConnected)lg.parentNode.insertBefore(btn,lg)}
function toast(m){const t=document.getElementById('toast');if(!t)return;t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),2600)}
btn.addEventListener('click',async()=>{
 want=!(want&&(lock||vidOn()));try{localStorage.setItem(K,want?'1':'0');localStorage.setItem('sn_local_t',String(Date.now()))}catch(e){}
 if(want){await grab();toast(lock||vidOn()?(en()?'Stay awake is on: your screen stays on.':'Wakkerstand aan: je scherm blijft aan.'):(en()?'Could not turn it on.':'Aanzetten lukte niet.'))}else{await drop();toast(en()?'Stay awake is off.':'Wakkerstand uit.')}});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')grab()});
['pointerdown','touchstart','keydown'].forEach(ev=>document.addEventListener(ev,()=>{if(want&&!lock&&!vidOn())grab()},{passive:true}));
setInterval(()=>{paint();grab()},2000);})();

// Strong Ninja: alle sporten laden (sports.js staat naast deze file)
(()=>{const b=(document.currentScript&&document.currentScript.src)||location.href;const sc=document.createElement('script');sc.src=new URL('sports.js',b).href+'?v='+Math.floor(Date.now()/36e5);document.body.appendChild(sc)})();

// Strong Ninja: bovenbalk netjes (nooit knoppen over elkaar) + beheerder ook bovenaan zwart met goud
(()=>{const st=document.createElement('style');st.textContent='.top{row-gap:8px;flex-wrap:wrap!important}.top .logo{flex:0 0 auto;min-width:0}.top .logoimg{max-width:46vw;height:auto;max-height:44px}.top .belt{flex:0 0 auto}.top>button{flex:0 0 auto}html,body{max-width:100%;overflow-x:hidden}@media(max-width:600px){.top{gap:8px;padding:10px 12px}.top .snWakeBtn span,.top .snNL{display:none}.top>button{padding-left:10px;padding-right:10px}.top .logoimg{max-width:40vw}}';document.head.appendChild(st);
 const fix=()=>{try{const adm=!!(window.SN_AUTH&&SN_AUTH.isAdmin&&SN_AUTH.isAdmin());const n=document.getElementById('beltName'),s=document.getElementById('beltSwatch');if(!n||!s)return;let a=document.getElementById('snBeltAdm');if(!adm){if(a){a.remove();n.style.display=''}return}const t=document.documentElement.lang==='en'?'Black & gold':'Zwart met goud';if(!a){a=document.createElement('span');a.id='snBeltAdm';n.after(a)}if(a.dataset.k!==t){a.dataset.k=t;a.textContent=t}if(n.style.display!=='none')n.style.display='none';const bg='linear-gradient(90deg,#111 0 60%,#d4af37 60%)';if(s.style.background.indexOf('gradient')<0){s.style.background=bg;s.style.borderColor='#d4af37'}}catch(e){}};
 const n=document.getElementById('beltName');if(n)new MutationObserver(fix).observe(n,{childList:true,characterData:true,subtree:true});const sw=document.getElementById('beltSwatch');if(sw)new MutationObserver(fix).observe(sw,{attributes:true,attributeFilter:['style']});setInterval(fix,2000);fix()})();

// beheerder: zwart met goud en oneindig XP ook in het gordeloverzicht en bij de XP-balk
(()=>{const isA=()=>!!(window.SN_AUTH&&SN_AUTH.isAdmin&&SN_AUTH.isAdmin());const nl=()=>document.documentElement.lang!=='en';
 const sib=(el,id,txt)=>{let a=document.getElementById(id);if(!a){a=document.createElement(el.tagName==='DIV'?'div':'span');a.id=id;a.className=el.className;el.after(a)}if(a.dataset.k!==txt){a.dataset.k=txt;a.textContent=txt}if(el.style.display!=='none')el.style.display='none'};
 const unsib=(el,id)=>{const a=document.getElementById(id);if(a){a.remove();el.style.display=''}};
 function fix(){const xt=document.getElementById('xpTxt'),xn=document.getElementById('xpNext'),xf=document.getElementById('xpFill'),bs=document.getElementById('belts');
  if(!isA()){if(xt)unsib(xt,'snXpA');if(xn)unsib(xn,'snXnA');return}
  if(xt)sib(xt,'snXpA','∞ XP');if(xn)sib(xn,'snXnA',nl()?'Hoogste gordel: zwart met goud':'Highest belt: black & gold');if(xf&&xf.style.width!=='100%')xf.style.width='100%';
  if(bs){const sp=[...bs.children];sp.forEach((s,i)=>{const last=i===sp.length-1;const o=last?'3px solid #d4af37':'none';if(s.style.outline!==o)s.style.outline=o;if(last&&s.style.background.indexOf('gradient')<0){s.style.background='linear-gradient(135deg,#111 0 55%,#d4af37 55%)';s.style.color='#fff'}})}}
 new MutationObserver(()=>{clearTimeout(fix.t);fix.t=setTimeout(fix,50)}).observe(document.body,{subtree:true,childList:true});setInterval(fix,2000);fix()})();

// camera geblokkeerd? dan een duidelijke uitleg hoe je ze weer aanzet (geldt voor alle camera-functies)
(()=>{const md=navigator.mediaDevices;if(!md||!md.getUserMedia||md.__snWrap)return;const orig=md.getUserMedia.bind(md);md.__snWrap=1;
 const en=()=>document.documentElement.lang==='en';
 function help(kind){let b=document.getElementById('snCamHelp');if(!b){b=document.createElement('div');b.id='snCamHelp';b.style.cssText='position:fixed;left:50%;bottom:20px;transform:translateX(-50%);z-index:100000;max-width:min(560px,92vw);background:#fff;color:#111;border-radius:16px;padding:16px 18px;box-shadow:0 10px 40px rgba(0,0,0,.35);font:15px/1.45 system-ui,sans-serif';document.body.appendChild(b)}
  const t=kind==='denied'?(en()?'<b>📷 The camera is blocked for this app.</b><br>1) Click the icon left of the web address (the slider or lock icon).<br>2) Set <b>Camera</b> to <b>Allow</b>.<br>3) Reload the page.<br>On a phone: Settings > Apps > Chrome > Permissions > Camera.':'<b>📷 De camera is geblokkeerd voor deze app.</b><br>1) Klik op het icoontje links van het webadres (de schuifjes of het slotje).<br>2) Zet <b>Camera</b> op <b>Toestaan</b>.<br>3) Ververs de pagina.<br>Op je gsm: Instellingen > Apps > Chrome > Rechten > Camera.'):(en()?'<b>📷 The camera is busy or not found.</b><br>Close other apps that use the camera (Teams, Zoom, camera app) and try again.':'<b>📷 De camera is bezet of niet gevonden.</b><br>Sluit andere apps die de camera gebruiken (Teams, Zoom, camera-app) en probeer opnieuw.');
  b.innerHTML=t+'<div style="text-align:right;margin-top:10px"><button type="button" style="border:0;border-radius:10px;padding:10px 16px;background:#16c6dc;font-weight:800;cursor:pointer">OK</button></div>';b.querySelector('button').onclick=()=>b.remove()}
 md.getUserMedia=async c=>{try{return await orig(c)}catch(e){if(c&&c.video){if(e&&(e.name==='NotAllowedError'||e.name==='SecurityError'))help('denied');else if(e&&(e.name==='NotReadableError'||e.name==='NotFoundError'||e.name==='OverconstrainedError'))help('busy')}throw e}}})();

// in de geïnstalleerde app (Play Store / startscherm) hoort de knop 'Oude versie' niet: die zou de browser openen
(()=>{const app=matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches||/^android-app:/.test(document.referrer||'')||/[?&]src=(pwa|twa)/.test(location.search);if(app){try{sessionStorage.setItem('sn_app','1')}catch(e){}}let inApp=app;try{inApp=inApp||sessionStorage.getItem('sn_app')==='1'}catch(e){}if(!inApp)return;const st=document.createElement('style');st.textContent='#snSwitch{display:none!important}';document.head.appendChild(st)})();

// snelkoppelingen van het app-icoon: ?tab=train opent Train, #snSp springt naar Alle sporten
(()=>{const q=new URLSearchParams(location.search);const tb=q.get('tab');if(!tb)return;const go=(n=0)=>{const b=document.getElementById(tb==='train'?'tTrain':tb==='prog'?'tProg':'tToday');if(!b){if(n<20)setTimeout(()=>go(n+1),300);return}b.click();if(location.hash==='#snSp'){const s=()=>{const c=document.getElementById('snSp');if(c)c.scrollIntoView({block:'start'});else if(n<20)setTimeout(s,300)};setTimeout(s,400)}};setTimeout(go,600)})();

// Play Store-versie (Android-app): digitale aankopen mogen daar alleen via Google Play. Daarom is de winkel verborgen in die versie; op de website blijft ze gewoon werken
(()=>{let twa=/^android-app:/.test(document.referrer||'')||/[?&]src=twa/.test(location.search);try{if(twa)sessionStorage.setItem('sn_twa','1');twa=twa||sessionStorage.getItem('sn_twa')==='1'}catch(e){}if(!twa)return;document.documentElement.classList.add('snTwa');const st=document.createElement('style');st.textContent='.snShopBtn,.snShop{display:none!important}';document.head.appendChild(st)})();

// Ninja Coach met echte AI (Gemini via Firebase AI Logic): slimmer, onthoudt je vorige gesprekken (ook op je andere toestellen) en praat in elke taal van de app
(()=>{const HK='strongninja_coachchat';const MAX=40;
 const lang=()=>{try{const c=localStorage.getItem('strongninja_lang2');if(c)return c}catch(e){}return document.documentElement.lang||'nl'};
 const lname=c=>{try{return new Intl.DisplayNames(['en'],{type:'language'}).of(c)}catch(e){return c}};
 const ld=()=>{try{const a=JSON.parse(localStorage.getItem(HK)||'[]');return Array.isArray(a)?a.filter(x=>x&&typeof x.t==='string'):[]}catch(e){return[]}};
 const sv=a=>{try{localStorage.setItem(HK,JSON.stringify(a.slice(-MAX)))}catch(e){}};
 const L=()=>lang().startsWith('nl')?'nl':lang().startsWith('en')?'en':'x';
 const TT={nl:{think:'Even nadenken…',clear:'🗑 Gesprek wissen',cleared:'Gesprek gewist.',ai:'AI-coach',err:'De AI-coach lukt even niet. Ik antwoord als basiscoach.'},en:{think:'Thinking…',clear:'🗑 Clear chat',cleared:'Chat cleared.',ai:'AI coach',err:'The AI coach is not available right now. I will answer as basic coach.'}};
 const tt=k=>(TT[L()]||TT.en)[k];
 const ctx=()=>{const g=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}};const out=[];
  const pl=g('strongninja_sportplan');if(pl&&typeof pl==='object')out.push('Sports in schedule: '+Object.keys(pl).join(', '));
  const ps=g('strongninja_sportpos');if(ps&&typeof ps==='object')out.push('Positions: '+Object.entries(ps).map(([k,v])=>k+'='+[].concat(v).join('/')).join('; '));
  try{const S=g('strongninja');if(S&&S.days){out.push('Active days logged: '+Object.keys(S.days).length)}}catch(e){}
  return out.join('. ')||'no extra info'};
 const SYS=()=>'You are Ninja Coach in the training app Strong Ninja for teenagers (about 12 to 18). Be friendly, motivating and short (max 5 sentences). Always answer in '+lname(lang())+' (language code '+lang()+'), unless the user clearly writes in another language: then answer in that language. Remember and refer to earlier messages in this chat when useful. Give safe bodyweight training tips and point to parts of the app by the names the user sees: in Dutch they are Vandaag, Train, Progressie, Alle sporten, Mijn trainingsschema, Jouw positie, Start alle training, Camera-coach and Virtuele rit; in English Today, Train, Progress, All sports, My training schedule, Your position, Start all training, Camera coach and Virtual ride; in other languages translate these names. Write plain text only: no markdown, no asterisks, no lists with symbols. Never give calorie targets, diets, weight-loss tips, fasting or supplements; do encourage varied and enough food, water and 8-10 hours of sleep. No medical advice: for pain, dizziness, injuries or worries, tell them to talk to a parent, coach or doctor. Never speak negatively about anyone\'s body or looks. Do not ask for or store personal data like address, school or phone number. If asked about something unsafe or not for teens, kindly refuse. Context about this user: '+ctx();
 let model=null,state='',loading=null;
 async function getModel(){if(model)return model;if(state==='down')return null;if(loading)return loading;loading=(async()=>{try{const V='https://www.gstatic.com/firebasejs/12.0.0/';const fa=await import(V+'firebase-app.js');const ai=await import(V+'firebase-ai.js');
   const CFG={apiKey:'AIzaSyBGBJzwefThGpgKVo867iM_RhysXBV5qZ0',authDomain:'strong-ninja.firebaseapp.com',projectId:'strong-ninja',storageBucket:'strong-ninja.firebasestorage.app',messagingSenderId:'513382608879',appId:'1:513382608879:web:9b4e6576e2f825b239901a'};
   let app;try{app=fa.getApp('snai')}catch(e){app=fa.initializeApp(CFG,'snai')}const a=ai.getAI(app,{backend:new ai.GoogleAIBackend()});
   for(const m of['gemini-3.5-flash-lite','gemini-3.5-flash','gemini-2.5-flash-lite']){try{const md=ai.getGenerativeModel(a,{model:m,systemInstruction:SYS()});const r=await md.generateContent('Reply with only: ok');if(r&&r.response){model={ai,a,name:m};state='ok';return model}}catch(e){if(/40[13]|PERMISSION|API has not been used|not enabled|billing/i.test(String(e&&e.message)))break}}
   state='down';return null}catch(e){console.warn('ai',e);state='down';return null}finally{loading=null}})();return loading}
 const msgs=()=>document.getElementById('cbMsgs');
 const bubble=(who,txt)=>{const m=msgs();if(!m)return null;const d=document.createElement('div');d.className='cbM '+who;d.textContent=txt;m.appendChild(d);m.scrollTop=1e9;return d};
 let shown=false;
 function showOld(){if(shown)return;const m=msgs();if(!m)return;shown=true;const h=ld();if(!h.length)return;const sep=document.createElement('div');sep.className='cbNote';sep.style.cssText='text-align:center;opacity:.6;margin:4px 0';sep.textContent=L()==='nl'?'— vorige gesprekken —':'— earlier chats —';m.insertBefore(sep,m.firstChild);
  h.slice(-12).reverse().forEach(x=>{const d=document.createElement('div');d.className='cbM '+(x.r==='u'?'me':'bot');d.dataset.snSeen=1;d.textContent=x.t;m.insertBefore(d,sep.nextSibling)});m.scrollTop=1e9;
  const nt=document.getElementById('cbNote');if(nt&&!document.getElementById('cbClear')){const b=document.createElement('button');b.type='button';b.id='cbClear';b.textContent=tt('clear');b.style.cssText='display:block;margin:6px auto 0;background:none;border:0;color:inherit;opacity:.7;text-decoration:underline;cursor:pointer;font:inherit';b.onclick=()=>{sv([]);m.innerHTML='';bubble('bot',tt('cleared'))};nt.after(b)}}
 let busy=false;
 async function aiAsk(q){const md=model;if(!md)return false;busy=true;const h=ld();h.push({r:'u',t:q,ts:Date.now()});sv(h);
  const chips=document.getElementById('cbChips');if(chips)chips.hidden=true;bubble('me',q);const d=bubble('bot',tt('think'));
  try{let hist=h.slice(-21,-1).map(x=>({role:x.r==='u'?'user':'model',parts:[{text:x.t}]}));while(hist.length&&hist[0].role!=='user')hist.shift();
   const gm=md.ai.getGenerativeModel(md.a,{model:md.name,systemInstruction:SYS()});const chat=gm.startChat({history:hist});const r=await chat.sendMessageStream(q);let out='';
   for await(const c of r.stream){const t=c.text();out+=t;d.textContent=out;msgs().scrollTop=1e9}if(!out)out=(await r.response).text();d.textContent=out;
   const h2=ld();h2.push({r:'m',t:out,ts:Date.now()});sv(h2);busy=false;return true}
  catch(e){console.warn('ai',e);d.remove();const h3=ld();if(h3.length&&h3[h3.length-1].t===q)h3.pop();sv(h3);state='down';model=null;busy=false;return 'fail'}}
 // vragen opvangen voor de gewone basiscoach ze krijgt; lukt de AI niet, dan antwoordt de basiscoach zoals vroeger
 function route(q,e){if(window.__snAiPass){window.__snAiPass=false;return}if(!model||state!=='ok')return;e.preventDefault();e.stopImmediatePropagation();if(busy)return;
  aiAsk(q).then(r=>{if(r==='fail'){bubble('bot',tt('err'));const i=document.getElementById('cbIn'),f=document.getElementById('cbForm');if(i&&f){i.value=q;window.__snAiPass=true;f.requestSubmit?f.requestSubmit():f.dispatchEvent(new Event('submit',{cancelable:true}))}}})}
 document.addEventListener('submit',e=>{if(!e.target||e.target.id!=='cbForm')return;const i=document.getElementById('cbIn');const q=(i&&i.value||'').trim();if(!q)return;if(model&&state==='ok'&&!window.__snAiPass)i.value='';route(q,e)},true);
 document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#cbChips button');if(b){route(b.textContent.trim(),e);return}
  if(e.target.closest&&e.target.closest('.cbFab')){setTimeout(showOld,50);getModel().then(m=>{if(m){const h=document.getElementById('cbH');if(h&&!h.querySelector('.snAiTag')){const s=document.createElement('span');s.className='snAiTag';s.textContent=' · '+tt('ai');s.style.cssText='font-size:12px;opacity:.8';h.appendChild(s)}}})}},true);
 // ook de antwoorden van de basiscoach mee onthouden
 new MutationObserver(ms=>{if(model&&state==='ok')return;for(const m of ms)m.addedNodes.forEach(n=>{if(n.nodeType===1&&n.classList&&n.classList.contains('cbM')&&!n.dataset.snSeen){n.dataset.snSeen=1;const t=n.textContent.trim();if(!t||!shown)return;const h=ld();const last=h[h.length-1];if(last&&last.t===t)return;h.push({r:n.classList.contains('me')?'u':'m',t,ts:Date.now()});sv(h)}})}).observe(document.body,{childList:true,subtree:true});
})();
