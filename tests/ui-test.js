// Τρέχει με Playwright: npm i playwright && node tests/ui-test.js
// Ή με playwright-core + εγκατεστημένο Edge/Chrome: NODE_PATH=<dir με playwright-core> node tests/ui-test.js
const fs=require('fs'),path=require('path');
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('playwright-core'))}
const shots=path.join(__dirname,'shots');fs.mkdirSync(shots,{recursive:true});
const shot=n=>path.join(shots,n);
const url='file://'+path.resolve(__dirname,'..','dist','archaia.html').replace(/\\/g,'/');
const launch=async()=>{
 if(process.env.PW_CHANNEL)return chromium.launch({channel:process.env.PW_CHANNEL});
 try{return await chromium.launch()}catch(e){}
 for(const ch of ['msedge','chrome']){try{return await chromium.launch({channel:ch})}catch(e){}}
 throw new Error('No browser found. Set PW_CHANNEL or install Playwright browsers.');
};
(async()=>{
const b=await launch();
const errs=[];
const mk=async(o={},init)=>{const c=await b.newContext({viewport:{width:400,height:850},...o});if(init)await c.addInitScript(init);await c.route(/fonts\.(googleapis|gstatic)/,r=>r.abort());const p=await c.newPage();p.on('pageerror',x=>errs.push('PAGE '+x.message));p.on('console',m=>{if(m.type()==='error'&&!/ERR_TUNNEL|Failed to load resource/.test(m.text()))errs.push(m.text())});return p};
const skip=async p=>{await p.goto(url);await p.evaluate(()=>{document.body.classList.add('skip');S.anim=false;prefs()});};
let p=await mk();await skip(p);
console.log('ver',await p.evaluate(()=>VERSION+' lessons '+L.length+' delph '+DELPH.length+' units '+U.length+' tables '+Object.keys(P).length+' decks '+Object.keys(V).length+' words '+allWords().length+' R '+R.length+' T '+T.length+' facts '+FACTS.length));
if(await p.evaluate(()=>VERSION!=='4.0'||L.length!==77||U.length!==8||DELPH.length!==147))errs.push('unexpected content counts');
await p.screenshot({path:shot('w_home.png')});
// capture quizzes
await p.evaluate(()=>{const o=window.runQuiz;window.__qs=null;window.runQuiz=function(el,qs,d){window.__qs=qs;return o(el,qs,d)}});
const answerAll=async()=>{const qs=await p.evaluate(()=>window.__qs);for(let k=0;k<qs.length;k++){const [t,r,...x]=qs[k].split('|');const btns=await p.$$eval('.opts button',z=>z.map(y=>y.textContent));
  if(btns.length<3||btns.length>4||new Set(btns).size!==btns.length)errs.push('opts '+qs[k]);if(btns.filter(y=>y===r).length!==1)errs.push('right missing '+qs[k]);
  const i=btns.indexOf(r);await p.click(`.opts button >> nth=${i}`);await p.click('.fb button')}return qs.length};

// ---- v4.0: What's new banner ----
if(!(await p.$('#wnok')))errs.push('whats-new banner missing on first run');
await p.click('#wnok');await p.waitForSelector('.card.wn',{state:'detached',timeout:2000}).catch(()=>errs.push('whats-new banner did not close'));
if(await p.evaluate(()=>S.seenVer!==VERSION))errs.push('seenVer not saved');

// ---- v4.0: Daily challenge ----
await p.click('#dl');await p.waitForSelector('#dlb #qz .opts');
const dq=await p.evaluate(()=>window.__qs.length);if(dq!==10)errs.push('daily quiz length '+dq);
await answerAll();
const daily=await p.evaluate(()=>({h3:document.querySelector('#dlb .win h3')?.textContent,day:S.dailyDay,score:S.dailyScore,best:S.dailyBest,xp:S.xp,done:day()}));
console.log('daily',JSON.stringify(daily));
if(daily.h3!=='10 στις 10'||daily.day!==daily.done||daily.score!==10||daily.best!==10)errs.push('daily result wrong');
if(await p.evaluate(()=>!!S.perfect!==true))errs.push('perfect flag not set');
if(!(await p.evaluate(()=>medals().find(m=>m[0]==='Ν')[3])))errs.push('daily medal not unlocked');
await p.click('#dag');await p.waitForTimeout(450);
if(!(await p.evaluate(()=>!!document.querySelector('.card.daily')&&document.querySelector('.card.daily').textContent.includes('Σημερινό σκορ'))))errs.push('home not refreshed after daily');

// ---- v4.0: Mistakes review ----
await p.evaluate(()=>{lesson(0)});await p.waitForSelector('#go');await p.click('[data-qn="5"]');await p.click('#go');
for(let k=0;k<5;k++){const qs=await p.evaluate(()=>window.__qs);const btns=await p.$$eval('.opts button',z=>z.map(y=>y.textContent));const r=qs[k].split('|')[1];const i=btns.findIndex(y=>y!==r);await p.click(`.opts button >> nth=${i}`);await p.click('.fb button')}
const miss1=await p.evaluate(()=>Object.keys(S.miss).length);if(miss1!==5)errs.push('miss count after failing 5: '+miss1);
await p.evaluate(()=>{location.hash='practice'});await p.waitForTimeout(500);
const missBtn=await p.$eval('[data-m="miss"]',e=>e.textContent);if(!/5/.test(missBtn))errs.push('miss tab label '+missBtn);
await p.click('[data-m="miss"]');await p.waitForTimeout(400);await p.click('[data-qn="5"]');await p.click('#st');const mg=await answerAll();
if(mg!==5)errs.push('miss quiz length '+mg);
const miss2=await p.evaluate(()=>({m:Object.keys(S.miss).length,fixed:S.fixed}));console.log('mistakes fixed',JSON.stringify(miss2));
if(miss2.m!==0||miss2.fixed<5)errs.push('mistakes review did not clear/fix: '+JSON.stringify(miss2));
if(!(await p.evaluate(()=>!!S.miss&&Object.keys(S.miss).length===0)))errs.push('miss map not empty');

// ---- v4.0: Flashcards reverse + keyboard ----
await p.evaluate(()=>{location.hash='words'});await p.waitForTimeout(500);
await p.click('[data-r="1"]');await p.waitForTimeout(300);
if(!(await p.evaluate(()=>S.rev===true&&!!document.querySelector('.face .big.rev'))))errs.push('reverse mode not working');
await p.evaluate(()=>{const a=document.activeElement;if(a&&a.blur)a.blur()});
const firstCard=await p.evaluate(()=>({front:document.querySelector('.face .big.rev').textContent,box:JSON.stringify(S.box)}));
await p.keyboard.press('Space');if(!(await p.evaluate(()=>document.querySelector('#fl').classList.contains('flipped'))))errs.push('space did not flip');
await p.keyboard.press('ArrowRight');await p.waitForTimeout(200);
if(await p.evaluate(c=>JSON.stringify(S.box)===c.box,firstCard))errs.push('ArrowRight did not rate card');
await p.click('[data-r="0"]');await p.waitForTimeout(200);

// ---- backup/restore new fields ----
const rs=await p.evaluate(()=>{S.miss={'Ερώτηση;|σωστό|λάθος1|λάθος2':1};S.fixed=4;S.dailyBest=8;S.dailyDay='2026-01-01';S.dailyScore=8;S.perfect=1;S.rev=true;S.seenVer=VERSION;const c=enc(S);S.miss={};S.fixed=0;S.dailyBest=0;S.rev=false;restore(dec(c));return [S.fixed,S.dailyBest,S.rev,Object.keys(S.miss).length,S.perfect,S.seenVer===VERSION]});
if(JSON.stringify(rs)!==JSON.stringify([4,8,true,1,1,true]))errs.push('restore new fields '+JSON.stringify(rs));
await p.evaluate(()=>{location.hash='home'});await p.waitForTimeout(400);

const total=await p.evaluate(()=>L.length);
// all lessons at N=20
await p.evaluate(()=>{location.hash='lessons'});await p.waitForTimeout(700);
for(let n=0;n<total;n++){
 await p.evaluate(i=>{lesson(i)},n);await p.waitForSelector('#go');
 const nn=[5,10,15,20][n%4]; // vary N
 await p.click(`[data-qn="${nn}"]`);await p.click('#go');const got=await answerAll();
 if(got!==nn)errs.push(`lesson ${n} wanted ${nn} got ${got}`);
 if(!(await p.$('.win svg')))errs.push('no laurel '+n);
}
console.log('done',await p.evaluate(()=>Object.keys(S.done).length+'/'+L.length),'qn',await p.evaluate(()=>S.qn));
// 20 on every lesson
for(let n=0;n<total;n+=1){await p.evaluate(i=>{lesson(i)},n);await p.waitForSelector('#go');await p.click('[data-qn="20"]');await p.click('#go');const q=await p.evaluate(()=>window.__qs.length);if(q!==20)errs.push('20 fail '+n+' '+q)}
// fail path: wrong answers
await p.evaluate(()=>{lesson(0)});await p.waitForSelector('#go');await p.click('[data-qn="5"]');await p.click('#go');
for(let k=0;k<5;k++){const qs=await p.evaluate(()=>window.__qs);const btns=await p.$$eval('.opts button',z=>z.map(y=>y.textContent));const r=qs[k].split('|')[1];const i=btns.findIndex(y=>y!==r);await p.click(`.opts button >> nth=${i}`);await p.click('.fb button')}
console.log('fail text',await p.evaluate(()=>document.querySelector('.win p').textContent));
await p.screenshot({path:shot('w_win.png')});
// chooser in win card works and again
await p.click('#qz [data-qn="15"]');await p.click('#again');console.log('again len',await p.evaluate(()=>window.__qs.length));
// practice modes
await p.evaluate(()=>{location.hash='practice'});await p.waitForTimeout(700);
for(const m of ['mix','vocab','ety']){await p.click(`[data-m="${m}"]`);await p.waitForTimeout(500);await p.click('[data-qn="10"]');await p.click('#st');const got=await answerAll();console.log('mode',m,got,await p.evaluate(()=>document.querySelector('.win h3').textContent))}
// Delphic
await p.evaluate(()=>{location.hash='texts'});await p.waitForTimeout(700);await p.click('[data-v="del"]');await p.waitForTimeout(600);
console.log('rows',await p.$$eval('.drow',x=>x.length));await p.screenshot({path:shot('w_del.png')});
await p.click('.drow >> nth=37');console.log('meaning',await p.$eval('.drow >> nth=37',e=>e.querySelector('.dm').textContent+' | '+e.querySelector('.dg').textContent));
await p.fill('#dsr','υβρ');console.log('search υβρ',await p.$$eval('.drow',x=>x.map(y=>y.querySelector('.dg').textContent).join(' ; ')));
await p.fill('#dsr','147');console.log('search 147',await p.$$eval('.drow .dg',x=>x.map(y=>y.textContent)));
await p.fill('#dsr','');await p.click('[data-qn="20"]');await p.click('#dgo');const g=await answerAll();console.log('delphic quiz',g,await p.evaluate(()=>document.querySelector('#dqz h3').textContent));
await p.screenshot({path:shot('w_del2.png')});
// persistence: native store + localStorage
await p.close();
const init=()=>{const K='__nat';window.ArchaiaStore={get:k=>localStorage.getItem(K+k)||'',set:(k,v)=>localStorage.setItem(K+k,v)}};
p=await mk({},init);await skip(p);
await p.evaluate(()=>{S.done.pn=1;S.xp=77;S.box.x1=2;S.miss={'Ερώτηση;|σωστό|α|β':1};save()});
await p.evaluate(()=>localStorage.removeItem('archaia2'));await p.reload();await p.evaluate(()=>document.body.classList.add('skip'));
console.log('restored from native',await p.evaluate(()=>[S.xp,Object.keys(S.done).join(),S.box.x1,Object.keys(S.miss||{}).length]));
await p.evaluate(()=>localStorage.removeItem('__natp'));await p.reload();console.log('from localStorage only',await p.evaluate(()=>S.xp));
// merge
console.log('merge',await p.evaluate(()=>JSON.stringify(merge({done:{a:1},box:{w:1},xp:5,miss:{q1:1}},{done:{b:1},box:{w:3},xp:9,miss:{q2:1},dailyBest:7}))));
if(!(await p.evaluate(()=>{const m=merge({done:{a:1},box:{w:1},xp:5,miss:{q1:1}},{done:{b:1},box:{w:3},xp:9,miss:{q2:1},dailyBest:7});return Object.keys(m.miss).length===2&&m.dailyBest===7})))errs.push('merge new fields failed');
// splash logo + dark home + lessons screenshot
await p.close();p=await mk({colorScheme:'dark'});await p.goto(url);await p.waitForTimeout(2300);await p.screenshot({path:shot('w_splash.png')});await p.waitForTimeout(3200);await p.screenshot({path:shot('w_home_dark.png')});
await p.evaluate(()=>{location.hash='lessons'});await p.waitForTimeout(700);await p.evaluate(()=>{lesson(L.findIndex(l=>l.id==='homer'))});await p.waitForTimeout(500);await p.evaluate(()=>scrollTo(0,99999));await p.screenshot({path:shot('w_lesson.png')});
await p.evaluate(()=>{location.hash='home'});await p.waitForTimeout(600);await p.screenshot({path:shot('w_home_dark2.png'),fullPage:true});
console.log('ERRS',errs.length,errs.slice(0,12));
await b.close();
if(errs.length)process.exitCode=1;
})();
