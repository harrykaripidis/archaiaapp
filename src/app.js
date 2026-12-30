const VERSION='4.0';
const WHATSNEW=[
 'Δύο νέες ενότητες και <b>17 νέα μαθήματα</b>: <i>Προχωρημένη σύνταξη</i> (αναφορικές προτάσεις, πλάγιες ερωτήσεις, πλάγιος λόγος, αττική σύνταξη, δοτική, παθητική σύνταξη, απρόσωπα ρήματα, χρήσεις απαρεμφάτου, σειρά λέξεων) και <i>Λόγος και πολιτισμός</i> (Όμηρος, τραγωδία, κωμωδία, λυρική ποίηση, ρητορική, φιλοσοφία, γιορτές, μαντεία).',
 '<b>Πρόκληση ημέρας</b>: 10 μεικτές ερωτήσεις κάθε μέρα από όλη την ύλη, με ρεκόρ και μπόνους πόντων.',
 '<b>Τα λάθη μου</b>: ό,τι απαντάς λάθος σε οποιοδήποτε κουίζ μαζεύεται σε λίστα επανάληψης· ό,τι ξαναβρίσκεις σωστό φεύγει.',
 '<b>Κάρτες με δύο κατευθύνσεις</b> (Αρχαία → Νέα και Νέα → Αρχαία) και συντομεύσεις πληκτρολογίου.',
 'Περισσότερο υλικό: <b>17 νέοι πίνακες</b>, 5 νέες τράπουλες λέξεων (74 νέες λέξεις), 9 ρητά, 5 κείμενα και 10 γλωσσικά γεγονότα. Νέα παράσημα και νέο επίπεδο «Δάσκαλος».',
 'Η πρόοδός σου από την 3.6 περνά αυτόματα στη 4.0.'
];
const ICON={
 home:'<path d="M3 10 12 4l9 6M5 10v9M9 10v9M15 10v9M19 10v9M3 21h18"/>',
 lessons:'<path d="M4 4h12a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3zM4 17a3 3 0 0 1 3-3h12"/>',
 words:'<rect x="3" y="7" width="14" height="14" rx="1"/><path d="M7 7V3h14v14h-4"/>',
 practice:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
 texts:'<path d="M6 3h11v15a3 3 0 0 0 3 3H8a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3zM9 8h5M9 12h5"/>'};
const TABS=[['home','Αρχική'],['lessons','Μαθήματα'],['words','Λέξεις'],['practice','Εξάσκηση'],['texts','Κείμενα']];
const DEF=()=>({done:{},box:{},xp:0,streak:{last:'',n:0},theme:'auto',size:1,anim:true,acc:'terra',goal:20,dxp:0,dday:'',goalHit:0,ans:0,cor:0,secret:0,miss:{},fixed:0,dailyBest:0,dailyDay:'',dailyScore:0,perfect:0,seenVer:'',rev:false});
let S=DEF();
const NAT=(()=>{try{return window.ArchaiaStore&&typeof window.ArchaiaStore.get==='function'?window.ArchaiaStore:null}catch(e){return null}})();
const sc=o=>o?(o.xp||0)+Object.keys(o.done||{}).length*100+Object.keys(o.box||{}).length:-1;
function merge(a,b){if(!a||!a.done||!a.box)return b&&b.done&&b.box?b:null;if(!b||!b.done||!b.box)return a;const [x,y]=sc(a)>=sc(b)?[a,b]:[b,a],r=Object.assign({},y,x);r.done=Object.assign({},y.done,x.done);r.box={};new Set([...Object.keys(x.box),...Object.keys(y.box)]).forEach(k=>r.box[k]=Math.max(x.box[k]||0,y.box[k]||0));['xp','ans','cor','goalHit','secret','fixed','dailyBest','perfect'].forEach(k=>r[k]=Math.max(x[k]||0,y[k]||0));r.miss=Object.assign({},y.miss||{},x.miss||{});return r}
function readStores(){let a=null,b=null;try{if(NAT)a=JSON.parse(NAT.get('p')||'null')}catch(e){}try{b=JSON.parse(localStorage.getItem('archaia2'))}catch(e){}return merge(a,b)}
try{const s=readStores();if(s)S=Object.assign(S,s)}catch(e){}
let cloudRef=null,cloudT=0;
const save=()=>{let j='';try{j=JSON.stringify(S)}catch(e){return}try{localStorage.setItem('archaia2',j)}catch(e){}try{if(NAT)NAT.set('p',j)}catch(e){}if(cloudRef){clearTimeout(cloudT);cloudT=setTimeout(()=>{try{cloudRef.set({p:j,t:Date.now()}).catch(()=>{})}catch(e){}},1500)}};
addEventListener('pagehide',()=>save());document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});
(async()=>{try{if(!window.claude||!claude.use)return;const [db,us]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!us)return;const id=await us.id();if(!id)return;const ref=db.collection('data/users/'+id).doc('archaia');let remote=null;try{const snap=await Promise.race([ref.get(),new Promise((_,j)=>setTimeout(j,10000))]);if(snap&&snap.exists){remote=JSON.parse(snap.data().p)}}catch(e){}const m=merge(S,remote);if(m&&JSON.stringify(m)!==JSON.stringify(S)){Object.assign(S,m);try{localStorage.setItem('archaia2',JSON.stringify(S))}catch(e){}try{if(NAT)NAT.set('p',JSON.stringify(S))}catch(e){}if(typeof cur!=='undefined'&&cur==='home'&&!document.querySelector('#qz .opts'))try{VIEWS.home()}catch(e){}}cloudRef=ref;save()}catch(e){}})();
const ROOT=document.documentElement,ORIG=ROOT.getAttribute('data-theme');
const PAL=[['terra','Τερακότα','#b0431d','#e47a4b'],['aegean','Αιγαίο','#1f5f8b','#6fb1e0'],['olive','Ελιά','#5a6b1f','#b5c86a'],['purple','Πορφύρα','#7a2e66','#d98fc4'],['gold','Χρυσός','#8a6410','#e6b84f'],['cypress','Κυπαρίσσι','#1d6b62','#6cc7bb']];
function applyAcc(){let el=document.getElementById('accst');if(!el){el=document.createElement('style');el.id='accst';document.head.appendChild(el)}const p=PAL.find(x=>x[0]===S.acc);el.textContent=!p||p[0]==='terra'?'':`html:root{--acc:${p[2]}}@media (prefers-color-scheme:dark){html:root:not([data-theme="light"]){--acc:${p[3]}}}html:root[data-theme="dark"]{--acc:${p[3]}}`}
function prefs(){applyAcc();if(S.theme==='auto'){ORIG?ROOT.setAttribute('data-theme',ORIG):ROOT.removeAttribute('data-theme')}else ROOT.setAttribute('data-theme',S.theme);ROOT.style.fontSize=['15px','16px','18px'][S.size]||'16px';document.body.classList.toggle('noanim',!S.anim)}
prefs();
const day=(d=new Date())=>d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
const streakNow=()=>{const t=day(),y=day(new Date(Date.now()-864e5));return S.streak.last===t||S.streak.last===y?S.streak.n:0};
function active(pts){S.xp+=pts;const t=day(),y=day(new Date(Date.now()-864e5));if(S.dday!==t){S.dday=t;S.dxp=0}S.dxp+=pts;if(S.dxp>=(S.goal||20))S.goalHit=1;if(S.streak.last!==t){S.streak.n=S.streak.last===y?S.streak.n+1:1;S.streak.last=t}save()}
const $=s=>document.querySelector(s),main=$('#main');
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const nk=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
const same=(a,b)=>{const p=x=>x.split('/').map(s=>s.trim());return p(a).some(x=>p(b).includes(x))};
const allWords=()=>Object.entries(V).flatMap(([d,a])=>a.map(c=>[c[0],c[1],c[2],d]));
const knownN=()=>allWords().filter(c=>(S.box[c[0]]||0)>=3).length;
const LV=[[0,'Αρχάριος'],[25,'Μαθητευόμενος'],[75,'Φιλομαθής'],[150,'Γραμματικός'],[300,'Σοφιστής'],[600,'Φιλόσοφος'],[1000,'Δάσκαλος']];
function level(){let i=0;LV.forEach((l,k)=>{if(S.xp>=l[0])i=k});const nx=LV[i+1];return{name:LV[i][1],pct:nx?(S.xp-LV[i][0])/(nx[0]-LV[i][0]):1,left:nx?nx[0]-S.xp:0,next:nx&&nx[1]}}
function medals(){const n=L.filter(l=>S.done[l.id]).length,k=knownN(),st=streakNow();return[
 ['Α','Πρώτο βήμα','1 μάθημα',n>=1],['Β','Μαθητής','5 μαθήματα',n>=5],['Γ','Σπουδαστής','15 μαθήματα',n>=15],['Δ','Απόφοιτος','Όλα τα μαθήματα',n>=L.length],
 ['Ε','Λεξιλόγιο','50 λέξεις',k>=50],['Ζ','Λεξιλογάς','150 λέξεις',k>=150],['Η','Επιμονή','3 μέρες στη σειρά',st>=3],['Θ','Σταθερότητα','7 μέρες στη σειρά',st>=7],
 ['Ι','Ένας αιώνας','100 πόντοι',S.xp>=100],['Κ','Μεγάλος μαθητής','500 πόντοι',S.xp>=500],['Λ','Στόχος','Πέτυχες τον στόχο ημέρας',!!S.goalHit],['Μ','Μυστικό','Βρήκες το κρυφό',!!S.secret],
 ['Ν','Πρωταθλητής','8+ στην πρόκληση ημέρας',(S.dailyBest||0)>=8],['Ξ','Τελειομανής','10/10 σε κουίζ 10+ ερωτήσεων',!!S.perfect],['Ο','Επιμελής','Διόρθωσες 10 λάθη σου',(S.fixed||0)>=10],['Π','Δάσκαλος','1.000 πόντοι',S.xp>=1000]]}
const tbl=k=>{const t=P[k];return `<div class="card flat" style="outline:0;box-shadow:none"><b class="gr">${t.name}</b><div class="scroll"><table><tr>${t.head.map(h=>`<th>${h}</th>`).join('')}</tr>${t.rows.map(r=>`<tr>${r.map((c,i)=>i?`<td>${c}</td>`:`<th>${c}</th>`).join('')}</tr>`).join('')}</table></div></div>`};
function temple(){return `<svg class="temple" viewBox="0 0 160 110" aria-hidden="true"><path d="M10 41L80 8L150 41Z" fill="var(--acc)" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/><path d="M16 54V41H144V54Z" fill="var(--card)" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/>${[25,50,75,100,125].map(x=>`<path d="M${x} 91V54H${x+10}V91Z" fill="var(--card)" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/>`).join('')}<path d="M13 95H147V101H6V95Z" fill="var(--acc)" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/></svg>`}
function laurel(){let s='';for(let i=0;i<9;i++){const d=100+i*14,a=d*Math.PI/180,y=(50+34*Math.sin(a)).toFixed(1);[1,-1].forEach(sg=>{const x=(50+34*Math.cos(a)*sg).toFixed(1),rot=sg===1?d+90:270-d;s+=`<ellipse cx="${x}" cy="${y}" rx="7" ry="3" transform="rotate(${rot} ${x} ${y})" fill="var(--acc)"/>`})}return `<svg viewBox="0 0 100 100" width="92" height="92" aria-hidden="true">${s}</svg>`}
function ask(el,text,right,opts,after){
 el.innerHTML=`<p><b>${text}</b></p><div class="opts">${opts.map(o=>`<button>${o}</button>`).join('')}</div><div class="fb" aria-live="polite"></div>`;
 const bs=[...el.querySelectorAll('.opts button')];
 bs.forEach((b,i)=>b.onclick=()=>{const ok=opts[i]===right;S.ans=(S.ans||0)+1;if(ok)S.cor=(S.cor||0)+1;
  if(!S.miss||typeof S.miss!=='object')S.miss={};
  const raw=text.replace(/^\d+\/\d+\.\s*/,''),qk=raw+'|'+right,mk=Object.keys(S.miss),hit=mk.find(k=>k===qk||k.startsWith(qk+'|'));
  if(ok){if(hit){delete S.miss[hit];S.fixed=(S.fixed||0)+1}}
  else if(!hit){if(mk.length>=120)delete S.miss[mk[0]];S.miss[raw+'|'+right+'|'+opts.filter(o=>o!==right).join('|')]=1}
  save();
  bs.forEach((x,j)=>{x.disabled=true;if(opts[j]===right){x.classList.add('right');x.append(' ✓')}});if(!ok){b.classList.add('wrong');b.append(' ✗')}after(ok,el.querySelector('.fb'))});
}
const QN=[5,10,15,20];
const qsel=()=>`<div class="qn" role="group" aria-label="Πόσες ερωτήσεις"><span class="mute">Ερωτήσεις:</span>${QN.map(n=>`<button class="chip" data-qn="${n}" aria-pressed="${(S.qn||10)===n}">${n}</button>`).join('')}</div>`;
const qwire=root=>root.querySelectorAll('[data-qn]').forEach(b=>b.onclick=()=>{S.qn=+b.dataset.qn;save();root.querySelectorAll('[data-qn]').forEach(x=>x.setAttribute('aria-pressed',x===b))});
const drawQs=(hq,gq,n)=>{const seen=new Set(),u=a=>shuffle(a).filter(q=>{const k=q.split('|').slice(0,2).join('|');if(seen.has(k))return false;seen.add(k);return true});const h=u(hq),g=u(gq),k=Math.min(h.length,Math.ceil(n/2));let o=h.slice(0,k).concat(g.slice(0,n-k));if(o.length<n)o=o.concat(h.slice(k,k+n-o.length));return shuffle(o)};
const lessonQs=(l,n)=>drawQs(l.hq,l.gen(),n);
function runQuiz(el,qs,done){
 let k=0,score=0;el.className='card';
 const step=()=>{const [t,r,...x]=qs[k].split('|');ask(el,`${k+1}/${qs.length}. ${t}`,r,shuffle([r,...x]),(ok,fb)=>{score+=ok;if(ok)active(1);fb.innerHTML=`<div class="bar"><button class="primary">${k<qs.length-1?'Επόμενη':'Αποτέλεσμα'}</button></div>`;fb.querySelector('button').onclick=()=>{k++;if(k<qs.length){step();slideIn(el)}else{if(score===qs.length&&qs.length>=10)S.perfect=1;save();done(score)}}})};
 step();
}
function daySeed(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function seeded(seed){return()=>{seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const DAILY_N=10;
function dailyQs(){
 const rnd=seeded(daySeed('archaia-'+day())),sh=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
 const seen=new Set(),u=a=>sh(a).filter(q=>{const k=q.split('|').slice(0,2).join('|');if(seen.has(k))return false;seen.add(k);return true});
 const h=u(L.flatMap(l=>l.hq)),g=u(L.flatMap(l=>l.gen())),k=Math.min(h.length,Math.ceil(DAILY_N/2));let o=h.slice(0,k).concat(g.slice(0,DAILY_N-k));if(o.length<DAILY_N)o=o.concat(h.slice(k,k+DAILY_N-o.length));return o;
}
function openDaily(){
 if(sheet)return;
 const bd=document.createElement('div');bd.className='backdrop';
 bd.innerHTML='<div class="sheet" role="dialog" aria-modal="true" aria-label="Πρόκληση ημέρας"><div class="grab"></div><div class="sh-head"><h3>Πρόκληση ημέρας</h3><button id="shx" aria-label="Κλείσιμο">✕</button></div><div id="dlb"></div></div>';
 document.body.appendChild(bd);sheet=bd;
 const shut=()=>closeSettings();
 bd.onclick=e=>{if(e.target===bd)shut()};$('#shx').onclick=shut;
 const qs=dailyQs(),el=document.createElement('div');el.id='qz';
 $('#dlb').innerHTML=`<p class="mute">${DAILY_N} ερωτήσεις από όλη την ύλη. Το σκορ μετράει για το ρεκόρ σου· την πρώτη φορά κάθε μέρας κερδίζεις και +5 πόντους μπόνους.</p>`;
 $('#dlb').appendChild(el);
 const end=sc=>{
  const t=day(),first=S.dailyDay!==t,ok=sc>=8;
  S.dailyDay=t;S.dailyScore=sc;S.dailyBest=Math.max(S.dailyBest||0,sc);
  if(first)active(5);else save();
  el.className='card win';el.innerHTML=`${ok?laurel()+confetti():''}<h3>${sc} στις ${qs.length}</h3><p>${sc===qs.length?'Τέλεια! Τα βρήκες όλα.':ok?'Εξαιρετικά! Πέρασες την πρόκληση.':'Καλή προσπάθεια — ξαναδοκίμασε αύριο.'}</p><p class="mute" style="margin:4px 0 0">Ρεκόρ: ${S.dailyBest}/${qs.length}${first?' · +5 πόντοι μπόνους':''}</p><div class="bar" style="justify-content:center"><button class="primary" id="dag">Πίσω στην αρχή</button></div>`;
  $('#dag').onclick=shut;
 };
 runQuiz(el,qs,end);
}
let fi=(new Date().getDate()+new Date().getMonth()*5)%FACTS.length,goLesson=null;
function home(){
 const n=L.filter(l=>S.done[l.id]).length,k=knownN(),lv=level(),next=L.find(l=>!S.done[l.id]),all=allWords(),dt=new Date();
 const wd=all[(dt.getFullYear()*372+dt.getMonth()*31+dt.getDate())%all.length],C=2*Math.PI*40,r=R[(dt.getDate()+dt.getMonth()*3)%R.length];
 const wn=S.seenVer!==VERSION?`<div class="card wn"><div class="spread"><b class="gr">Νέο: έκδοση ${VERSION}</b><span class="badge">τι νέο υπάρχει</span></div><ul>${WHATSNEW.map(x=>`<li>${x}</li>`).join('')}</ul><div class="bar"><button class="primary" id="wnok">Το είδα!</button></div></div>`:'';
 const ddone=S.dailyDay===day(),dlc=`<div class="card daily"><div class="spread"><b class="gr">Πρόκληση ημέρας</b><span class="badge">${DAILY_N} ερωτήσεις</span></div><p class="mute" style="margin:4px 0 0">${ddone?`Σημερινό σκορ: <b>${S.dailyScore}/${DAILY_N}</b>${S.dailyBest?` · Ρεκόρ: ${S.dailyBest}/${DAILY_N}`:''}`:'Κάθε μέρα 10 νέες μεικτές ερωτήσεις από όλη την ύλη. Την πρώτη φορά κάθε μέρας: +5 πόντοι μπόνους.'}</p><div class="bar"><button class="${ddone?'':'primary'}" id="dl">${ddone?'Ξαναπαίξε':'Ξεκίνα την πρόκληση'}</button></div></div>`;
 main.innerHTML=`<div class="card hero"><div><div class="big">Χαῖρε!</div><span class="lvl-name">${lv.name}</span><div class="progress"><i data-p="${lv.pct*100}%" style="width:0"></i></div><small class="mute">${lv.next?`Ακόμα ${lv.left} πόντοι για «${lv.next}»`:'Έφτασες στο ανώτατο επίπεδο'}</small></div><div class="sun">${temple()}</div></div>
 ${wn}
 <div class="stats"><div class="stat"><b data-count="${streakNow()}">0</b><span>μέρες στη σειρά</span></div><div class="stat"><b data-count="${k}">0</b><span>λέξεις μαθημένες</span></div><div class="stat"><b data-count="${S.xp}">0</b><span>πόντοι</span></div></div>
 ${(()=>{const g=S.goal||20,d=S.dday===day()?S.dxp:0;return `<div class="card" style="padding:14px 18px"><div class="spread"><b class="gr">Στόχος ημέρας</b><span class="mute">${Math.min(d,g)} / ${g}</span></div><div class="progress"><i data-p="${Math.min(100,d/g*100)}%" style="width:0"></i></div><small class="mute">${d>=g?'Πέτυχες τον στόχο σου σήμερα!':`Ακόμα ${g-d} πόντοι (κάθε σωστή απάντηση δίνει 1)`}</small></div>`})()}
 ${dlc}
 <div class="card"><div class="ringrow"><svg class="ring" viewBox="0 0 100 100" role="img" aria-label="${n} από ${L.length} μαθήματα"><circle cx="50" cy="50" r="40" fill="none" stroke="var(--line)" stroke-width="10"/><circle cx="50" cy="50" r="40" fill="none" stroke="var(--acc)" stroke-width="10" stroke-dasharray="0 ${C}" data-dash="${C*n/L.length} ${C}" transform="rotate(-90 50 50)"/><text x="50" y="58" text-anchor="middle">${n}/${L.length}</text></svg><div><b class="gr">Μαθήματα</b><p class="mute" style="margin:2px 0 8px">${next?'Επόμενο: '+next.t:'Ολοκλήρωσες όλα τα μαθήματα!'}</p>${next?'<button class="primary" id="nx">Συνέχισε</button>':''}</div></div>
 <div class="quick"><button data-q="words">Κάρτες λέξεων</button><button data-q="mix">Γενικό κουίζ</button><button data-q="texts">Ένα κείμενο</button></div></div>
 <h3 class="sec">Ξέρεις ότι;</h3><div class="card fact"><div id="fc">${FACTS[fi]}</div><div class="bar"><button id="fn">Άλλο ένα</button></div></div>
 <h3 class="sec">Η λέξη της ημέρας</h3><div class="card wod"><span class="w">${wd[0]}</span><b>${wd[1]}</b><span class="mute">${wd[2]&&wd[2]!=='—'?wd[2]:wd[3]}</span></div>
 <h3 class="sec">Ρητό για σήμερα</h3><div class="card"><div class="words" style="font-size:1.4rem">${r[2].map(x=>x[0]).join(' ')}</div><p style="margin:6px 0 0"><b>${r[1]}</b></p><p class="mute" style="margin:0">${r[0]}</p></div>
 <h3 class="sec">Παράσημα</h3><div class="medals">${medals().map(m=>`<div class="medal ${m[3]?'':'off'}"><div class="m">${m[0]}</div><b>${m[1]}</b><small>${m[2]}</small></div>`).join('')}</div>
 <div class="bar" style="justify-content:center;margin-top:24px"><button id="hs">Ρυθμίσεις</button></div><p class="foot">Δημιουργός<br><b>Χάρης Καρυπίδης</b></p>`;
 const b=$('#nx');if(b)b.onclick=()=>{goLesson=L.indexOf(next);location.hash='lessons'};
 const wb=$('#wnok');if(wb)wb.onclick=()=>{S.seenVer=VERSION;save();home()};
 $('#dl').onclick=openDaily;
 main.querySelectorAll('[data-q]').forEach(x=>x.onclick=()=>{if(x.dataset.q==='mix'){mode='mix'}location.hash=x.dataset.q==='mix'?'practice':x.dataset.q});
 $('#fn').onclick=()=>{fi=(fi+1)%FACTS.length;$('#fc').innerHTML=FACTS[fi]};
 $('#hs').onclick=openSettings;
}
function lessons(){
 const n=L.filter(l=>S.done[l.id]).length;
 main.innerHTML=`<h2 class="pg">Μαθήματα</h2><p class="mute">${n} από ${L.length} ολοκληρωμένα. Για να περάσεις ένα μάθημα, απάντησε σωστά τουλάχιστον στο 80% των ερωτήσεων. Το πλήθος (5, 10, 15 ή 20) το διαλέγεις εσύ και οι ερωτήσεις τραβιούνται τυχαία από μεγάλη τράπουλα.</p><div class="progress"><i data-p="${n/L.length*100}%" style="width:0"></i></div>${U.map((u,ui)=>{const ls=L.filter(l=>l.u===ui),d=ls.filter(l=>S.done[l.id]).length;return `<div class="unit" style="--c:var(--u${ui})">${ui+1}. ${u} · ${d}/${ls.length}</div><div class="list">${ls.map(l=>`<button class="row ${S.done[l.id]?'done':''}" style="--c:var(--u${ui})" data-id="${l.id}"><span class="gl">${l.s}</span><span><b>${l.t}</b><small>${l.d}</small></span><span class="tag ${S.done[l.id]?'ok':''}">${S.done[l.id]?'✓':'›'}</span></button>`).join('')}</div>`}).join('')}`;
 main.querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>{const ix=L.findIndex(l=>l.id===b.dataset.id);swap(()=>lesson(ix),1)});
}
function lesson(i){
 const l=L[i],ls=L.filter(x=>x.u===l.u);scrollTo(0,0);
 main.innerHTML=`<div class="bar"><button id="back">← Μαθήματα</button></div><div class="lhead" style="--c:var(--u${l.u})"><span class="gl">${l.s}</span><div><div class="ulbl">${U[l.u]} · ${ls.indexOf(l)+1}/${ls.length}</div><h2 class="pg">${l.t}</h2><div class="mute">${l.d}</div></div></div><div class="card">${l.h}</div>${(l.tb||[]).map(tbl).join('')}<div id="qsel">${qsel()}</div><div class="bar"><button class="primary" id="go">Κάνε το κουίζ</button></div><div id="qz"></div>`;
 $('#back').onclick=()=>swap(lessons,-1);qwire(main);
 $('#go').onclick=()=>{$('#go').hidden=true;$('#qsel').hidden=true;const el=$('#qz');let qs=lessonQs(l,S.qn||10);
  const end=sc=>{const pass=sc>=Math.ceil(qs.length*.8),had=S.done[l.id];if(pass){S.done[l.id]=1;active(had?1:5)}const nx=L[i+1];el.className='card win';el.innerHTML=`${pass?laurel()+confetti():''}<h3>${sc} στις ${qs.length}</h3><p>${pass?'Το μάθημα ολοκληρώθηκε. Μπράβο!':'Ξαναδιάβασε τη θεωρία και δοκίμασε πάλι.'}</p>${qsel()}<div class="bar" style="justify-content:center"><button id="again">Ξανά το κουίζ</button><button class="primary" id="nx2">${pass&&nx?'Επόμενο μάθημα':'Όλα τα μαθήματα'}</button></div>`;qwire(el);$('#again').onclick=()=>{qs=lessonQs(l,S.qn||10);runQuiz(el,qs,end)};$('#nx2').onclick=()=>pass&&nx?swap(()=>lesson(i+1),1):swap(lessons,-1)};
  runQuiz(el,qs,end);el.scrollIntoView({block:'nearest'})};
}
let wv='cards',dk=Object.keys(V)[0],last=null,tg=Object.keys(TG)[0],tk=TG[tg][0];
function words(){
 main.innerHTML=`<h2 class="pg">Λέξεις</h2><div class="seg" style="--n:3">${[['cards','Κάρτες'],['dict','Λεξικό'],['tables','Πίνακες']].map(t=>`<button data-w="${t[0]}" class="${wv===t[0]?'on':''}">${t[1]}</button>`).join('')}</div><div id="wb"></div>`;
 main.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{wv=b.dataset.w;swap(words,0)});
 ({cards:cardsView,dict:dictView,tables:tablesView})[wv]($('#wb'));
}
let cardK=null;
function cardsView(el){
 if(cardK){removeEventListener('keydown',cardK);cardK=null}
 const cards=V[dk],box=c=>S.box[c[0]]||0,known=cards.filter(c=>box(c)>=3).length;
 const pool=cards.filter(c=>c!==last),min=Math.min(...pool.map(box)),c=shuffle(pool.filter(c=>box(c)===min))[0];last=c;
 const note=dk==='Άλλαξαν σημασία'?c[2]:(c[2]&&c[2]!=='—'?'Συγγενικό: '+c[2]:''),rv=!!S.rev;
 el.innerHTML=`<div class="chips">${Object.keys(V).map(d=>`<button class="chip" aria-pressed="${d===dk}">${d}</button>`).join('')}</div><div class="seg two" role="group" aria-label="Κατεύθυνση καρτών"><button data-r="0" class="${rv?'':'on'}" aria-pressed="${!rv}">Αρχαία → Νέα</button><button data-r="1" class="${rv?'on':''}" aria-pressed="${rv}">Νέα → Αρχαία</button></div><p class="mute" style="margin:8px 0 0">Μαθημένες: ${known} από ${cards.length}. Μια λέξη μετρά ως μαθημένη όταν την ξέρεις 3 φορές στη σειρά. Οι πιο αδύναμες έρχονται πρώτες.</p><div class="progress"><i data-p="${known/cards.length*100}%" style="width:0"></i></div>
 <div class="fl" id="fl"><div class="inner" role="button" tabindex="0" aria-label="Γύρνα την κάρτα">${rv?`<div class="face"><span class="big rev">${c[1]}</span><span class="mute">Πάτησε για να δεις την αρχαία λέξη</span></div><div class="face back" aria-hidden="true"><span class="big">${c[0]}</span><span class="mute">${c[1]}</span><span class="mute">${note}</span></div>`:`<div class="face"><span class="big">${c[0]}</span><span class="mute">Πάτησε για να δεις τη σημασία</span></div><div class="face back" aria-hidden="true"><span class="big">${c[0]}</span><b style="font-size:1.25rem">${c[1]}</b><span class="mute">${note}</span></div>`}</div></div>
 <div class="bar" id="rate" hidden><button id="n">Δεν την ήξερα</button><button class="primary" id="y">Την ήξερα</button></div><p class="mute kbd-hint">Πληκτρολόγιο: Space = γύρνα · ← = δεν την ήξερα · → = την ήξερα</p>`;
 el.querySelectorAll('.chip').forEach(b=>b.onclick=()=>{dk=b.textContent;last=null;words()});
 el.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{S.rev=b.dataset.r==='1';save();words()});
 const flip=()=>{if($('#fl').classList.contains('flipped'))return;$('#fl').classList.add('flipped');$('#fl .back').removeAttribute('aria-hidden');$('#rate').hidden=false};
 $('#fl .inner').onclick=flip;$('#fl .inner').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();flip()}};
 $('#y').onclick=()=>{S.box[c[0]]=box(c)+1;active(1);words();slideIn($('#fl'))};
 $('#n').onclick=()=>{S.box[c[0]]=0;save();words();slideIn($('#fl'))};
 cardK=e=>{
  if(sheet||cur!=='words'||wv!=='cards'||e.ctrlKey||e.metaKey||e.altKey)return;
  const ae=document.activeElement,inf=!ae||ae===document.body||(ae.closest&&ae.closest('#fl'));
  if(inf&&e.key===' '){e.preventDefault();flip();return}
  if($('#fl').classList.contains('flipped')){if(e.key==='ArrowLeft'||e.key==='1'){e.preventDefault();$('#n').click()}else if(e.key==='ArrowRight'||e.key==='2'){e.preventDefault();$('#y').click()}}
 };
 addEventListener('keydown',cardK);
}
function dictView(el){
 el.innerHTML=`<input id="q" type="search" placeholder="Αναζήτηση στα αρχαία ή στα νέα ελληνικά" aria-label="Αναζήτηση λέξης"><div id="dl"></div>`;
 const all=allWords();
 const draw=()=>{const q=nk($('#q').value.trim()),r=q?all.filter(c=>nk(c[0]).includes(q)||nk(c[1]).includes(q)||nk(c[2]).includes(q)):all;
  $('#dl').innerHTML=`<p class="mute">${r.length} λέξεις</p>`+r.slice(0,120).map(c=>`<div class="dr"><span class="gr">${c[0]}</span><span>${c[1]}</span><small>${c[3]}${c[2]&&c[2]!=='—'?' · '+c[2]:''}</small></div>`).join('')+(r.length>120?'<p class="mute">Στένεψε την αναζήτηση για να δεις περισσότερες.</p>':'')};
 $('#q').oninput=draw;draw();
}
function tablesView(el){
 el.innerHTML=`<div class="chips">${Object.keys(TG).map(g=>`<button class="chip" data-g="${g}" aria-pressed="${g===tg}">${g}</button>`).join('')}</div><div class="chips" style="padding-top:0">${TG[tg].map(k=>`<button class="chip" data-k="${k}" aria-pressed="${k===tk}">${LBL[k]||P[k].name}</button>`).join('')}</div>${tbl(tk)}`;
 el.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{tg=b.dataset.g;tk=TG[tg][0];words()});
 el.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{tk=b.dataset.k;words()});
}
function vocabQs(n){const all=allWords();return shuffle(all).slice(0,n).map(c=>{const rp=c[1].split(/,\s*/).map(nk),w=[];for(const x of shuffle(all)){if(w.length===3)break;if(x[1].split(/,\s*/).map(nk).some(p=>rp.includes(p)))continue;if(w.some(y=>nk(y)===nk(x[1])))continue;w.push(x[1])}return `Τι σημαίνει «${c[0]}»;|${c[1]}|${w.join('|')}`})}
function etyQs(n){const all=allWords().filter(c=>!/^(Άλλαξαν|Χρήσιμες|Μικρές)/.test(c[3])&&c[2]&&c[2]!=='—'),key=s=>nk(s).slice(0,4);
 return shuffle(all).slice(0,n).map(c=>{const w=[];for(const x of shuffle(all)){if(w.length===3)break;if(key(x[2])===key(c[2])||w.some(y=>key(y)===key(x[2])))continue;w.push(x[2])}return `Ποια νεοελληνική λέξη συγγενεύει με το «${c[0]}»;|${c[2]}|${w.join('|')}`})}
let grp=Object.keys(DRILL)[0],pk=DRILL[grp][0],okc=0,tot=0,mode='forms';
const missQs=()=>{const seen=new Set();return Object.keys(S.miss||{}).filter(q=>{const p=q.split('|');if(p.length<4||p.length>5)return false;const k=p[0]+'|'+p[1];if(seen.has(k))return false;seen.add(k);return true})};
function practice(){
 const mc=missQs().length,M=[['forms','Τύποι'],['mix','Γενικό κουίζ'],['vocab','Λεξιλόγιο'],['ety','Ετυμολογία'],['miss',`Λάθη μου${mc?' ('+mc+')':''}`]];
 main.innerHTML=`<h2 class="pg">Εξάσκηση</h2><div class="seg five">${M.map(m=>`<button data-m="${m[0]}" class="${mode===m[0]?'on':''}">${m[1]}</button>`).join('')}</div><div id="pa"></div>`;
 main.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{mode=b.dataset.m;swap(practice,0)});
 const pa=$('#pa');
 if(mode!=='forms'){
  const info={mix:'Τυχαίες ερωτήσεις από όλα τα μαθήματα.',vocab:'Τυχαίες λέξεις: διάλεξε τη σημασία τους.',ety:'Βρες τη νεοελληνική λέξη που συγγενεύει.',miss:mc?`Έχεις ${mc} ${mc===1?'ερώτηση':'ερωτήσεις'} για επανάληψη. Ό,τι απαντάς σωστά φεύγει από τη λίστα· ό,τι απαντάς λάθος σε οποιοδήποτε κουίζ μαζεύεται εδώ.`:'Δεν έχεις λάθη για επανάληψη! Ό,τι απαντάς λάθος σε οποιοδήποτε κουίζ μαζεύεται εδώ αυτόματα.'}[mode];
  if(mode==='miss'&&!mc){pa.innerHTML=`<div class="card"><p style="margin:0">${info}</p></div>`;return}
  pa.innerHTML=`<p class="mute">${info}</p>${qsel()}<div class="bar"><button class="primary" id="st">Ξεκίνα</button></div><div id="qz"></div>`;qwire(pa);
  $('#st').onclick=()=>{$('#st').hidden=true;pa.querySelector('.qn').hidden=true;const n=S.qn||10,el=$('#qz'),qs=mode==='mix'?drawQs(L.flatMap(l=>l.hq),L.flatMap(l=>l.gen()),n):mode==='vocab'?vocabQs(n):mode==='miss'?shuffle(missQs()).slice(0,n):etyQs(n);
   const end=s=>{el.className='card win';el.innerHTML=`${s>=Math.ceil(qs.length*.8)?laurel()+confetti():''}<h3>${s} στα ${qs.length}</h3><p>${s>=Math.ceil(qs.length*.8)?'Εξαιρετικά!':s>=Math.ceil(qs.length*.5)?'Καλή προσπάθεια.':'Συνέχισε την εξάσκηση.'}</p><div class="bar" style="justify-content:center"><button class="primary" id="ag">Νέο κουίζ</button></div>`;if(s>=Math.ceil(qs.length*.8))active(3);$('#ag').onclick=practice};
   runQuiz(el,qs,end)};return}
 pa.innerHTML=`<div class="chips">${Object.keys(DRILL).map(g=>`<button class="chip" data-g="${g}" aria-pressed="${g===grp}">${g}</button>`).join('')}</div><div class="chips" style="padding-top:0">${DRILL[grp].map(k=>`<button class="chip" data-k="${k}" aria-pressed="${k===pk}">${LBL[k]||P[k].name}</button>`).join('')}</div><div class="card" id="d"></div><p class="mute" id="sc">Σκορ: ${okc} / ${tot}</p><details><summary>Δες τον πίνακα</summary>${tbl(pk)}</details>`;
 pa.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{grp=b.dataset.g;pk=DRILL[grp][0];okc=tot=0;practice()});
 pa.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{pk=b.dataset.k;okc=tot=0;practice()});
 const q=()=>{const t=P[pk],r=t.rows[Math.random()*t.rows.length|0],col=1+(Math.random()*(t.head.length-1)|0),right=r[col];
  const others=shuffle([...new Set(t.rows.flatMap(x=>x.slice(1)))].filter(x=>!same(x,right))).slice(0,3);
  ask($('#d'),`${t.name.split(':')[0]}: ${r[0]}, ${t.head[col].toLowerCase()}`,right,shuffle([right,...others]),(ok,fb)=>{tot++;okc+=ok;if(ok)active(1);$('#sc').textContent=`Σκορ: ${okc} / ${tot}`;fb.innerHTML='<div class="bar"><button class="primary">Επόμενη</button></div>';fb.querySelector('button').onclick=q})};
 q();
}
let tv='read',dq='';
function delphic(){
 const box=$('#tx');
 box.innerHTML=`<div class="card"><b class="gr">Τα 147 Δελφικά Παραγγέλματα</b><p class="mute" style="margin:4px 0 0">Τα σύντομα ρητά που οι αρχαίοι συνέδεαν με το μαντείο του Απόλλωνα στους Δελφούς και με τους Επτά Σοφούς, όπως τα διασώζει ο Στοβαίος. Το γνωστό «Γνῶθι σαυτόν» εμφανίζεται εκεί ως «Σαυτὸν ἴσθι» (αρ. 8). Πάτησε ένα για να δεις τη σημασία του.</p></div><div class="card" id="dqc"><b class="gr">Κουίζ δελφικών</b>${qsel()}<div class="bar"><button class="primary" id="dgo">Ξεκίνα</button></div><div id="dqz"></div></div><input id="dsr" type="search" placeholder="Αναζήτηση ή αριθμός (1–147)" aria-label="Αναζήτηση παραγγέλματος" value="${dq}"><div id="dlist"></div>`;
 qwire(box);
 const list=()=>{const q=nk(dq.trim()),r=DELPH.map((d,i)=>[i+1,d[0],d[1]]).filter(x=>!q||String(x[0])===q||nk(x[1]).includes(q)||nk(x[2]).includes(q));
  $('#dlist').innerHTML=`<p class="mute">${r.length} από 147</p>`+r.map(x=>`<button class="drow" aria-expanded="false"><span class="dn">${x[0]}</span><span class="dg">${x[1]}</span><span class="dm" hidden>${x[2]}</span></button>`).join('');
  $('#dlist').querySelectorAll('.drow').forEach(b=>b.onclick=()=>{const o=b.getAttribute('aria-expanded')==='true';b.setAttribute('aria-expanded',!o);b.querySelector('.dm').hidden=o})};
 $('#dsr').oninput=e=>{dq=e.target.value;list()};list();
 $('#dgo').onclick=()=>{const n=S.qn||10;$('#dgo').hidden=true;box.querySelector('.qn').hidden=true;const el=$('#dqz'),pick=shuffle(DELPH).slice(0,n);
  const qs=pick.map((d,i)=>{const others=shuffle(DELPH.filter(x=>x!==d)),k=i%2;return k?`Ποιο παράγγελμα σημαίνει: «${d[1]}»|${d[0]}|${others.slice(0,3).map(x=>x[0]).join('|')}`:`Τι σημαίνει «${d[0]}»;|${d[1]}|${others.slice(0,3).map(x=>x[1]).join('|')}`});
  const end=sc=>{const ok=sc>=Math.ceil(qs.length*.8);el.className='card win';el.innerHTML=`${ok?laurel()+confetti():''}<h3>${sc} στις ${qs.length}</h3><p>${ok?'Εξαιρετικά! Γνωρίζεις τα παραγγέλματα.':'Ξαναδιάβασε τη λίστα και δοκίμασε πάλι.'}</p><div class="bar" style="justify-content:center"><button class="primary" id="dag">Νέο κουίζ</button></div>`;if(ok)active(3);$('#dag').onclick=()=>swap(texts,0)};
  runQuiz(el,qs,end);el.scrollIntoView({block:'nearest'})};
}
function texts(){
 main.innerHTML=`<h2 class="pg">Κείμενα</h2><div class="seg three"><button data-v="read" class="${tv==='read'?'on':''}">Αναγνώσματα</button><button data-v="say" class="${tv==='say'?'on':''}">Ρητά</button><button data-v="del" class="${tv==='del'?'on':''}">Δελφικά</button></div><p class="mute">Πάτησε κάθε λέξη για να δεις τι σημαίνει. Προσπάθησε να μεταφράσεις πριν ανοίξεις τη μετάφραση.</p><div id="tx"></div>`;
 main.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{tv=b.dataset.v;swap(texts,0)});
 if(tv==='del'){delphic();return}
 const items=tv==='read'?T.map(t=>({w:t.w,tr:t.tr,top:`<b>${t.t}</b><span class="lv">${t.lv}</span><br>${t.src}`})):R.map(r=>({w:r[2],tr:r[1],top:r[0]}));
 $('#tx').innerHTML=items.map((it,i)=>`<section class="card"><div class="words">${it.w.map((x,j)=>`<button data-i="${i}" data-j="${j}" aria-pressed="false">${x[0]}</button>`).join('')}</div><p id="g${i}" aria-live="polite" class="gloss">${it.top}</p><details><summary>Μετάφραση</summary><p style="margin:6px 0 0">${it.tr}</p></details></section>`).join('');
 main.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{const {i,j}=b.dataset;main.querySelectorAll(`[data-i="${i}"]`).forEach(x=>x.setAttribute('aria-pressed',x===b));const x=items[i].w[j];$('#g'+i).textContent=`${x[0]} = ${x[1]}`});
}
const reduced=()=>!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
const canAnim=()=>S.anim&&!reduced()&&!!document.body.animate;
function slideIn(el){if(el&&canAnim())el.animate([{opacity:0,transform:'translateX(34px)'},{opacity:1,transform:'none'}],{duration:300,easing:'cubic-bezier(.2,.7,.2,1)'})}
function confetti(){if(!canAnim())return '';let h='<div class="cf" aria-hidden="true">';for(let i=0;i<22;i++)h+=`<i style="--x:${(Math.random()*96+2).toFixed(0)}%;--dl:${(Math.random()*.5).toFixed(2)}s;--c:var(--u${i%5})"></i>`;return h+'</div>'}
let swapTok=0;
function swap(render,dir){
 const tok=++swapTok,run=()=>{if(tok!==swapTok)return;render();scrollTo(0,0);if(!canAnim())return;main.classList.add('stag');setTimeout(()=>main.classList.remove('stag'),900);main.animate([{opacity:0,transform:`translateX(${dir*30}px)`},{opacity:1,transform:'none'}],{duration:340,easing:'cubic-bezier(.2,.7,.2,1)'})};
 if(!canAnim()){run();return}
 const a=main.animate([{opacity:1,transform:'none'},{opacity:0,transform:`translateX(${-dir*30}px)`}],{duration:140,easing:'ease-in',fill:'forwards'});
 a.onfinish=()=>{a.cancel();run()};a.oncancel=()=>{};
}
function count(e,to){if(!canAnim()||!to){e.textContent=to;return}const t0=performance.now(),f=t=>{const k=Math.min(1,(t-t0)/800);e.firstChild.nodeValue=Math.round(to*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
function fillIn(){requestAnimationFrame(()=>{document.querySelectorAll('[data-p]').forEach(e=>{e.style.width=e.dataset.p;e.removeAttribute('data-p')});document.querySelectorAll('[data-dash]').forEach(e=>{e.setAttribute('stroke-dasharray',e.dataset.dash);e.removeAttribute('data-dash')});document.querySelectorAll('[data-count]').forEach(e=>{const t=+e.dataset.count;e.removeAttribute('data-count');count(e,t)})})}
new MutationObserver(fillIn).observe(main,{childList:true,subtree:true});
let sheet=null;
let sub=null,secretOpen=false,secR=null,bmsg='',taps=0;
const isDark=()=>{const t=ROOT.getAttribute('data-theme');return t==='dark'||(t!=='light'&&!!(window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches))};
const enc=o=>{const b=new TextEncoder().encode(JSON.stringify(o));let t='';b.forEach(x=>t+=String.fromCharCode(x));return btoa(t)};
const dec=c=>JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(c.replace(/\s+/g,'')),ch=>ch.charCodeAt(0))));
function restore(o){
 if(!o||typeof o!=='object'||!o.done||typeof o.done!=='object'||!o.box||typeof o.box!=='object'||typeof o.xp!=='number'||!Number.isFinite(o.xp))throw new Error('bad');
 const ids=new Set(L.map(l=>l.id)),ws=new Set(allWords().map(c=>c[0])),n={done:{},box:{},xp:Math.max(0,Math.floor(o.xp)),streak:{last:'',n:0}};
 Object.keys(o.done).forEach(k=>{if(ids.has(k)&&o.done[k])n.done[k]=1});
 Object.keys(o.box).forEach(k=>{const v=o.box[k];if(ws.has(k)&&Number.isFinite(v)&&v>=0)n.box[k]=Math.floor(v)});
 n.miss={};if(o.miss&&typeof o.miss==='object')Object.keys(o.miss).forEach(k=>{const p=k.split('|').length;if(p>=4&&p<=5&&Object.keys(n.miss).length<120)n.miss[k]=1});
 if(o.streak&&typeof o.streak.last==='string'&&Number.isFinite(o.streak.n))n.streak={last:o.streak.last,n:Math.max(0,Math.floor(o.streak.n))};
 const nn=v=>Number.isFinite(v)&&v>=0,i10=v=>Number.isInteger(v)&&v>=0&&v<=10;
 [['theme',v=>['auto','light','dark'].includes(v)],['size',v=>[0,1,2].includes(v)],['anim',v=>typeof v==='boolean'],['acc',v=>PAL.some(p=>p[0]===v)],['goal',v=>[10,20,50,100].includes(v)],['dday',v=>typeof v==='string'],['dxp',nn],['goalHit',v=>v===0||v===1],['ans',nn],['cor',nn],['secret',v=>v===0||v===1],['fixed',nn],['dailyBest',i10],['dailyScore',i10],['dailyDay',v=>typeof v==='string'],['perfect',v=>v===0||v===1],['seenVer',v=>typeof v==='string'],['rev',v=>typeof v==='boolean']].forEach(([k,f])=>{if(k in o&&f(o[k]))n[k]=o[k]});
 S=Object.assign(DEF(),n);save();prefs();
}
function drawSheet(){
 const n=L.filter(l=>S.done[l.id]).length,seg=(attr,items,cur)=>`<div class="seg" style="--n:${items.length}">${items.map(t=>`<button ${attr}="${t[0]}" class="${String(cur)===String(t[0])?'on':''}">${t[1]}</button>`).join('')}</div>`;
 const acc=S.ans?Math.round(100*(S.cor||0)/S.ans):0,cp=PAL.find(p=>p[0]===S.acc)||PAL[0],dk=isDark();
 const code=sub==='export'?enc(S):'';
 const sec=secretOpen?(()=>{secR=secR||R[Math.random()*R.length|0];return `<div class="card win" style="margin-top:14px"><b class="gr" style="font-size:1.3rem">Μυστικό δωμάτιο</b><p class="words" style="justify-content:center;font-size:1.4rem">${secR[2].map(x=>x[0]).join(' ')}</p><p style="margin:0"><b>${secR[1]}</b></p><small class="mute">${secR[0]}</small><div class="bar" style="justify-content:center"><button id="sn">Άλλο ένα</button></div>${confetti()}</div>`})():'';
 $('#shb').innerHTML=`<h4>Θέμα</h4>${seg('data-th',[['auto','Αυτόματο'],['light','Φωτεινό'],['dark','Σκούρο']],S.theme)}
 <h4>Χρώμα</h4><div class="swatches">${PAL.map(p=>`<button class="sw" data-ac="${p[0]}" aria-label="${p[1]}" title="${p[1]}" aria-pressed="${p[0]===cp[0]}" style="background:${dk?p[3]:p[2]}"></button>`).join('')}<span class="mute">${cp[1]}</span></div>
 <h4>Μέγεθος γραμμάτων</h4>${seg('data-sz',[[0,'Μικρό'],[1,'Κανονικό'],[2,'Μεγάλο']],S.size)}
 <h4>Κινήσεις και εφέ</h4>${seg('data-an',[[1,'Ναι'],[0,'Όχι']],S.anim?1:0)}
 <h4>Στόχος ημέρας (πόντοι)</h4>${seg('data-gl',[[10,'10'],[20,'20'],[50,'50'],[100,'100']],S.goal||20)}
 <h4>Στατιστικά</h4><div class="stats" style="margin-top:8px"><div class="stat"><b>${S.ans||0}</b><span>απαντήσεις</span></div><div class="stat"><b>${S.ans?acc+'%':'–'}</b><span>σωστές</span></div><div class="stat"><b>${S.xp}</b><span>πόντοι</span></div></div><p class="mute" style="margin:8px 0 0">${n} από ${L.length} μαθήματα · ${knownN()} λέξεις μαθημένες</p><p class="mute" style="margin:4px 0 0">${missQs().length} λάθη για επανάληψη · ρεκόρ πρόκλησης: ${S.dailyBest||0}/${DAILY_N}</p>
 <h4>Αντίγραφο ασφαλείας</h4><p class="mute" style="margin:6px 0 0">Μετέφερε την πρόοδό σου σε άλλη συσκευή ή έκδοση με έναν κωδικό.</p><div class="bar"><button id="bx">Δημιουργία κωδικού</button><button id="bi">Επαναφορά από κωδικό</button></div>
 ${sub==='export'?`<textarea id="bt" readonly rows="4" aria-label="Κωδικός προόδου">${code}</textarea><div class="bar"><button class="primary" id="bc">Αντιγραφή</button></div>`:''}${sub==='import'?`<textarea id="bt" rows="4" placeholder="Επικόλλησε εδώ τον κωδικό" aria-label="Κωδικός προόδου"></textarea><div class="bar"><button class="primary" id="ba">Εφαρμογή</button></div>`:''}<p id="bm" class="mute" aria-live="polite" style="margin:8px 0 0">${bmsg}</p>
 <h4>Πρόοδος</h4><div class="bar" id="rs"><button id="rst">Μηδενισμός προόδου</button></div>
 <div class="about"><b id="abt">Αρχαία από την αρχή</b>${L.length} μαθήματα · ${allWords().length} λέξεις · ${Object.keys(P).length} πίνακες<br>Δημιουργός: Χάρης Καρυπίδης<br>Έκδοση ${VERSION}<details class="wnlist"><summary>Τι νέο υπάρχει στη ${VERSION}</summary><ul>${WHATSNEW.map(x=>`<li>${x}</li>`).join('')}</ul></details></div>${sec}`;
 const q=(a,f)=>$('#shb').querySelectorAll(`[${a}]`).forEach(b=>b.onclick=()=>{f(b.getAttribute(a));save();prefs();drawSheet()});
 q('data-th',v=>S.theme=v);q('data-ac',v=>S.acc=v);q('data-sz',v=>S.size=+v);q('data-an',v=>S.anim=v==='1');q('data-gl',v=>S.goal=+v);
 $('#bx').onclick=()=>{sub=sub==='export'?null:'export';bmsg='';drawSheet()};
 $('#bi').onclick=()=>{sub=sub==='import'?null:'import';bmsg='';drawSheet()};
 if($('#bc'))$('#bc').onclick=()=>{const t=$('#bt');t.select();const ok=()=>{$('#bm').textContent='Ο κωδικός αντιγράφηκε.'},no=()=>{t.select();$('#bm').textContent='Επίλεξε τον κωδικό και αντίγραψέ τον χειροκίνητα.'};try{navigator.clipboard.writeText(t.value).then(ok,no)}catch(e){no()}};
 if($('#ba'))$('#ba').onclick=()=>{try{restore(dec($('#bt').value));sub=null;bmsg='Η πρόοδος επαναφέρθηκε.';drawSheet();VIEWS[cur]()}catch(e){$('#bm').textContent='Ο κωδικός δεν είναι έγκυρος.'}};
 $('#abt').onclick=()=>{taps++;if(taps>=5){taps=0;if(!secretOpen){secretOpen=true;S.secret=1;save()}drawSheet()}};
 if($('#sn'))$('#sn').onclick=()=>{secR=R[Math.random()*R.length|0];drawSheet()};
 $('#rst').onclick=()=>{$('#rs').innerHTML='<b>Να σβηστεί όλη η πρόοδος;</b><button id="ry" class="primary">Ναι, μηδένισε</button><button id="rn">Άκυρο</button>';$('#ry').onclick=()=>{S.done={};S.box={};S.xp=0;S.streak={last:'',n:0};S.dxp=0;S.dday='';S.goalHit=0;S.ans=0;S.cor=0;S.secret=0;S.miss={};S.fixed=0;S.dailyBest=0;S.dailyDay='';S.dailyScore=0;S.perfect=0;S.seenVer=VERSION;secretOpen=false;save();drawSheet();VIEWS[cur]()};$('#rn').onclick=drawSheet};
}
function openSettings(){
 if(sheet)return;
 sub=null;secretOpen=false;secR=null;bmsg='';taps=0;
 const bd=document.createElement('div');bd.className='backdrop';
 bd.innerHTML='<div class="sheet" role="dialog" aria-modal="true" aria-label="Ρυθμίσεις"><div class="grab"></div><div class="sh-head"><h3>Ρυθμίσεις</h3><button id="shx" aria-label="Κλείσιμο">✕</button></div><div id="shb"></div></div>';
 document.body.appendChild(bd);sheet=bd;drawSheet();
 bd.onclick=e=>{if(e.target===bd)closeSettings()};$('#shx').onclick=closeSettings;$('#shx').focus();
}
function closeSettings(){if(!sheet)return false;const bd=sheet;sheet=null;bd.classList.add('closing');setTimeout(()=>{bd.remove();if(cur==='home'&&!sheet)VIEWS.home()},canAnim()?260:0);return true}
addEventListener('keydown',e=>{if(e.key==='Escape')closeSettings()});
window.archaiaBack=()=>{if(closeSettings())return true;if(location.hash!==''&&location.hash!=='#home'){location.hash='home';return true}return false};
const VIEWS={home,lessons:()=>{if(goLesson!==null){const i=goLesson;goLesson=null;lesson(i)}else lessons()},words,practice,texts};
let cur='home';
$('#tabs').innerHTML=TABS.map(t=>`<button data-v="${t[0]}"><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[t[0]]}</svg>${t[1]}</button>`).join('')+'<i class="ind"></i>';
function show(v,first){
 if(!VIEWS[v])v='home';
 const ci=TABS.findIndex(t=>t[0]===cur),ni=TABS.findIndex(t=>t[0]===v);cur=v;
 document.querySelectorAll('#tabs button').forEach(b=>b.dataset.v===v?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
 $('#tabs').style.setProperty('--i',ni);
 const go=()=>{VIEWS[v]();main.dataset.v=v};
 if(first){go();scrollTo(0,0)}else swap(go,ni>=ci?1:-1);
}
document.querySelectorAll('#tabs button').forEach(b=>b.onclick=()=>{if(location.hash.slice(1)===b.dataset.v)show(b.dataset.v);else location.hash=b.dataset.v});
addEventListener('hashchange',()=>show(location.hash.slice(1)));
$('#splash').onclick=()=>document.body.classList.add('skip');
$('#gear').onclick=openSettings;
document.querySelectorAll('.ver').forEach(e=>e.textContent='v'+VERSION);
if(window.ResizeObserver){const nv=document.querySelector('nav.tabs');new ResizeObserver(()=>ROOT.style.setProperty('--tabh',nv.offsetHeight+'px')).observe(nv)}
show(location.hash.slice(1),true);fillIn();
