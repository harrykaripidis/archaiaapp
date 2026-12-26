const {chromium}=require('playwright');
const url='file://'+require('path').resolve(__dirname,'..','dist','archaia.html')+'';
(async()=>{
const b=await chromium.launch();const errs=[];
const mk=async(o={},init)=>{const c=await b.newContext({viewport:{width:400,height:850},...o});if(init)await c.addInitScript(init);await c.route(/fonts\.(googleapis|gstatic)/,r=>r.abort());const p=await c.newPage();p.on('pageerror',x=>errs.push('PAGE '+x.message));p.on('console',m=>{if(m.type()==='error'&&!/ERR_TUNNEL|Failed to load resource/.test(m.text()))errs.push(m.text())});return p};
const skip=async p=>{await p.goto(url);await p.evaluate(()=>{document.body.classList.add('skip');S.anim=false;prefs()});};
let p=await mk();await skip(p);
console.log('ver',await p.evaluate(()=>VERSION+' lessons '+L.length+' delph '+DELPH.length));
await p.screenshot({path:'/home/claude/w_home.png'});
// capture quizzes
await p.evaluate(()=>{const o=window.runQuiz;window.__qs=null;window.runQuiz=function(el,qs,d){window.__qs=qs;return o(el,qs,d)}});
const answerAll=async()=>{const qs=await p.evaluate(()=>window.__qs);for(let k=0;k<qs.length;k++){const [t,r,...x]=qs[k].split('|');const btns=await p.$$eval('.opts button',z=>z.map(y=>y.textContent));
  if(btns.length<3||btns.length>4||new Set(btns).size!==btns.length)errs.push('opts '+qs[k]);if(btns.filter(y=>y===r).length!==1)errs.push('right missing '+qs[k]);
  const i=btns.indexOf(r);await p.click(`.opts button >> nth=${i}`);await p.click('.fb button')}return qs.length};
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
await p.screenshot({path:'/home/claude/w_win.png'});
// chooser in win card works and again
await p.click('#qz [data-qn="15"]');await p.click('#again');console.log('again len',await p.evaluate(()=>window.__qs.length));
// practice modes
await p.evaluate(()=>{location.hash='practice'});await p.waitForTimeout(700);
for(const m of ['mix','vocab','ety']){await p.click(`[data-m="${m}"]`);await p.waitForTimeout(500);await p.click('[data-qn="10"]');await p.click('#st');const got=await answerAll();console.log('mode',m,got,await p.evaluate(()=>document.querySelector('.win h3').textContent))}
// Delphic
await p.evaluate(()=>{location.hash='texts'});await p.waitForTimeout(700);await p.click('[data-v="del"]');await p.waitForTimeout(600);
console.log('rows',await p.$$eval('.drow',x=>x.length));await p.screenshot({path:'/home/claude/w_del.png'});
await p.click('.drow >> nth=37');console.log('meaning',await p.$eval('.drow >> nth=37',e=>e.querySelector('.dm').textContent+' | '+e.querySelector('.dg').textContent));
await p.fill('#dsr','υβρ');console.log('search υβρ',await p.$$eval('.drow',x=>x.map(y=>y.querySelector('.dg').textContent).join(' ; ')));
await p.fill('#dsr','147');console.log('search 147',await p.$$eval('.drow .dg',x=>x.map(y=>y.textContent)));
await p.fill('#dsr','');await p.click('[data-qn="20"]');await p.click('#dgo');const g=await answerAll();console.log('delphic quiz',g,await p.evaluate(()=>document.querySelector('#dqz h3').textContent));
await p.screenshot({path:'/home/claude/w_del2.png'});
// persistence: native store + localStorage
await p.close();
const init=()=>{const K='__nat';window.ArchaiaStore={get:k=>localStorage.getItem(K+k)||'',set:(k,v)=>localStorage.setItem(K+k,v)}};
p=await mk({},init);await skip(p);
await p.evaluate(()=>{S.done.pn=1;S.xp=77;S.box.x1=2;save()});
await p.evaluate(()=>localStorage.removeItem('archaia2'));await p.reload();await p.evaluate(()=>document.body.classList.add('skip'));
console.log('restored from native',await p.evaluate(()=>[S.xp,Object.keys(S.done).join(),S.box.x1]));
await p.evaluate(()=>localStorage.removeItem('__natp'));await p.reload();console.log('from localStorage only',await p.evaluate(()=>S.xp));
// merge
console.log('merge',await p.evaluate(()=>JSON.stringify(merge({done:{a:1},box:{w:1},xp:5},{done:{b:1},box:{w:3},xp:9}))));
// splash logo + dark home + lessons screenshot
await p.close();p=await mk({colorScheme:'dark'});await p.goto(url);await p.waitForTimeout(2300);await p.screenshot({path:'/home/claude/w_splash.png'});await p.waitForTimeout(3200);await p.screenshot({path:'/home/claude/w_home_dark.png'});
await p.evaluate(()=>{location.hash='lessons'});await p.waitForTimeout(700);await p.evaluate(()=>{lesson(L.findIndex(l=>l.id==='eimi'))});await p.waitForTimeout(500);await p.evaluate(()=>scrollTo(0,99999));await p.screenshot({path:'/home/claude/w_lesson.png'});
console.log('ERRS',errs.length,errs.slice(0,12));
await b.close()})();
