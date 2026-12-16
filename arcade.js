const endingMotifs={detective:['🔎','🗣️','⚙️'],decode:['🎯','🧩','📋'],power:['📜','🕸️','🤝'],escape:['🚪','🌇','🧯'],ceo:['💰','🛟','💬'],salary:['💵','📈','⏳'],interview:['📁','🤝','🔭'],calendar:['📅','✂️','🛡️','💀','🦊'],ai:['🤖','✍️','🧠'],eq:['💬','🤝','🧱'],battery:['🔋','🔌','🪫','💤']};
function endingVector(id,ending){const k=id==='battery'?['full','save','low','empty'].indexOf(ending):Number(ending),i=Math.max(0,k),theme=arcadeThemes[id],motif=endingMotifs[id]?.[i]||'★',ink='#263a30',colors=['#dca96a','#84ada6','#b8a1c8','#c77c72','#a6b87d'],accent=colors[i%colors.length],bg=theme?.[1]||'#fff4d7';const scenes=[
'<path d="M35 212V58H325V212" fill="none" stroke-width="5"/><path d="M35 95H325M85 58V95M275 58V95" opacity=".55"/><path d="M22 212H338L315 239H45Z" fill="'+accent+'"/>',
'<circle cx="180" cy="134" r="106" fill="'+accent+'" opacity=".35"/><path d="M28 220Q72 157 115 220M245 220Q288 157 332 220" fill="'+accent+'"/><circle cx="73" cy="166" r="25" fill="'+bg+'"/><circle cx="287" cy="166" r="25" fill="'+bg+'"/>',
'<path d="M20 225H340M30 225V170H75V140H115V105H155" fill="none" stroke-width="5"/><path d="M275 225V95L319 51" fill="none" stroke-width="5"/><path d="M290 51H319V80" fill="none" stroke-width="5"/>',
'<path d="M20 220L80 65L130 220M230 220L280 65L340 220" fill="'+accent+'" opacity=".45"/><path d="M20 220H340" stroke-width="5"/>',
'<path d="M20 220Q100 110 180 220Q260 110 340 220" fill="'+accent+'" opacity=".5"/><path d="M30 50L330 210M330 50L30 210" opacity=".25"/>'];return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 260" role="img"><rect width="360" height="260" fill="'+bg+'"/><g stroke="'+ink+'" stroke-width="3" stroke-linejoin="round">'+scenes[i%5]+'<circle cx="180" cy="125" r="77" fill="'+accent+'"/><circle cx="180" cy="125" r="65" fill="#fff8e7"/><path d="M130 207H230L218 233H142Z" fill="'+accent+'"/></g><text x="180" y="147" text-anchor="middle" font-family="sans-serif" font-size="80">'+motif+'</text><text x="180" y="226" text-anchor="middle" font-family="monospace" font-weight="bold" font-size="12" fill="'+ink+'">TYPE '+String(i+1).padStart(2,'0')+'</text><path d="M14 14H346V246H14Z" fill="none" stroke="'+ink+'" stroke-width="2"/></svg>'}
function endingHasPhoto(id,ending){return (['ai','eq'].includes(id)&&/^[012]$/.test(ending))||(id==='battery'&&['full','save','low','empty'].includes(ending))}
// Shared catalogue, passport and portable result cards
const Arcade=(()=>{
const items=[
['escape',4,'🚪','你能准时下班吗？','Can you leave on time?','周五 4:45，电脑刚合上一半。Teams 响了。','Friday, 4:45. Your laptop is half shut. Teams pings.'],
['animal',1,'🐾','你是哪种办公室动物？','What’s your office animal?','捡到一张万能门禁卡。你最想偷偷去哪儿？','One magic badge, twelve animals. Which door do you try?'],
['calendar',4,'📅','今天你能拒绝几个会？','How many meetings can you dodge?','老板的 Quick call 和隔壁组的，你接哪个？','A quick call from your boss or the next team over?'],
['decode',2,'💬','老板到底什么意思？','What did your boss mean?','“This is a good start.” 要改一页，还是全部重做？','“This is a good start.” One edit or a full rewrite?'],
['salary',3,'💵','给你10万，你能谈到多少？','Can you beat $100K?','HR 问你期望多少。先谈钱，还是先谈假期？','HR wants a number. Who goes first?'],
['ai',5,'🤖','AI 还是同事写的？','AI or coworker?','同事突然开始用破折号了。你怀疑谁？','A sudden outbreak of em dashes. Who do you suspect?'],
['detective',5,'🔎','谁叫停了500万的项目？','Who killed a $5M project?','一份测试报告，一张群聊截图。先看哪个？','Three accounts, one cancelled launch. Where do you look?'],
['eq',2,'🎙','这句话你敢直接说吗？','Would you say it out loud?','同事正在汇报你的成果。主语用的是“我”。','A coworker presents your work. The pronoun is “I.”'],
['ceo',3,'💼','假如你当一天 CEO','CEO for a day','账上的钱只够撑半年。员工和客户都在等你回话。','Six months of cash. Your team and customers are waiting.'],
['power',2,'♟','这家公司到底谁说了算？','Who really runs this place?','入职第一杯咖啡，约谁比喝什么重要。','Your first coffee chat. Who gets the invite?'],
['battery',4,'🔋','你的电量能撑到几点？','When will you run out of battery?','地铁停了。老板问，材料能提前看吗？','The train stops. Your boss wants the slides early.'],
['interview',3,'🎤','面试官会记住你哪一点？','What will they remember?','“简单介绍一下自己。” 你打算从哪年讲起？','“Tell me about yourself.” How far back do you go?'],
['survivor',1,'🎭','办公室生存测试','Office Survivor','公司允许你永久删除一个词。Urgent 还活得过今天吗？','Delete one word forever. Will “urgent” survive?'],
['ladder',3,'🪜','你的20年职场人生','Corporate Ladder','从第一份工作开始，看看二十年后坐在哪儿。','Play out two decades of career choices.','https://corporate-ladder-betty.lovable.app/'],
['hero',1,'⚡','你的隐藏超能力','Corporate Superhero','同事遇到什么麻烦，第一个想到你？','What makes you the first person people call?','https://corporate-superhero-betty.lovable.app/']
];
const moods=[['全部','All'],['测测我是谁','Who am I?'],['办公室吃瓜','Office tea'],['搞钱搞事业','Get ahead'],['今天不想上班','Work can wait'],['猜猜看','Take a guess']];
const row=id=>items.find(r=>r[0]===id),en=()=>document.documentElement.lang==='en'?1:0;
const name=id=>row(id)[3+en()],link=id=>row(id)[7]||((id==='survivor'?'/':'/games.html')+'?game='+id+'&lang='+(en()?'en':'zh'));
for(const game of games)game.name=row(game.id).slice(3,5);
const memory={};
function read(key){try{return JSON.parse(localStorage.getItem(key))||memory[key]||{}}catch{return memory[key]||{}}}
function records(){
 const result={};
 const old=read('bettyArcadeCompleted');
 for(const [id] of items){
 const data=read('betty.stamp.'+id);
 if(data.title)result[id]=data;
 else if(old[id])result[id]={};
 }
 return result
}
function stamp(id,title,bonus='',detail=''){
 const key='betty.stamp.'+id,previous=read(key);
 const data={ending:typeof characterEnding==='function'?characterEnding():'',icon:id==='survivor'?H[score(answers)[0].i][2]:id==='animal'?animalResult().p[0]:'',quote:id==='survivor'?H[score(answers)[0].i][3+en()]:'',title,detail,bonus,found:bonus||previous.found||'',date:new Date().toLocaleDateString('sv-SE')};
 memory[key]=data;
 try{localStorage.setItem(key,JSON.stringify(data));return true}catch{return false}
}
function illustration(id){
 if(id==='animal')return arcadeIllustration(id);
 if(row(id)[7]||id==='survivor')return art(['ladder','hero','survivor'].indexOf(id));
 return arcadeIllustration(id)
}
function lobby(mood){
 const stamps=records(),count=Object.keys(stamps).length;
 const d=new Date(),daily=items[Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000)%13][0];
 const cards=items.map(([id,cat,icon,zh,eng,c,e,url],i)=>`<a class="ticket" data-mood="${cat}" href="${link(id)}" ${url?'target="_blank" rel="noopener"':''} ${mood&&cat!==mood?'hidden':''}>
 <div class="scene" aria-hidden="true">${illustration(id)}${stamps[id]?`<b>✓ ${t('已盖章','Stamped')}</b>`:''}</div>
 <div class="caption"><small>${url?t('站外经典 ↗','Classic ↗'):t(...moods[cat])+' · '+(id==='survivor'?Q.length:games.find(a=>a.id===id).q.length)+t('题',' Qs')}</small>
 <h3>${name(id)}</h3><p>${t(c,e)}</p><strong>${stamps[id]?t('再来一次','Replay'):t('开始玩','Play')} <span>${url?'↗':'→'}</span></strong></div></a>`).join('');
 return `<section class="pick"><div class="pitch"><small>★ BETTY&#39;S PICK　 /　 ${t('10题 · 约2分钟','10 Qs · 2 min')}</small>
 <h1>${t('你能准时下班吗？','Can you leave on time?')}</h1><p>${t('周五 4:45，你正准备关电脑。','Friday, 4:45. You’re about to log off.')}</p>
 <div class="launch"><a class="btn" href="${link('escape')}">${t('开始挑战','Play now')}　→</a><button id="shuffle">${t('随便玩一个','Surprise me')}</button></div></div>
 <div class="poster">${poster()}</div></section>
 <div class="strip"><button id="book">✦ ${t('打工人护照','Passport')}　${count}/15</button><a href="${link(daily)}">${t('今日推荐','Daily pick')} · ${name(daily)} →</a></div>
 <nav aria-label="${t('按心情挑游戏','Pick a mood')}">${moods.map((pair,i)=>`<button data-moodpick="${i}" aria-pressed="${i===mood}">${t(...pair)}</button>`).join('')}</nav>
 <div class="shelf">${cards}</div><p class="muted">${t('带 ↗ 的两款经典游戏会在新窗口打开，玩完回来可在护照里补盖章。','The two ↗ classics open separately. Add their stamps in your passport when you return.')}</p>`
}
function poster(){return `<svg preserveAspectRatio="xMidYMid slice" viewBox="0 0 390 246" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
<defs><pattern id="dots" width="6" height="6" patternUnits="userSpaceOnUse"><circle r="1.2" cx="2" cy="2" fill="#913d29" opacity=".35"/></pattern></defs>
<rect width="390" height="246" fill="#f6aa69"/><circle cx="312" cy="118" r="79" fill="#ffdf82"/><rect width="390" height="246" fill="url(#dots)"/>
<g fill="#955443"><path d="M0 205V80h40v40h33v-18h26v45h106v-21h56v-23h36v42h39V63h32v54h22v90Z"/></g>
<path fill="#20382f" d="M0 180v-55h70v30h212v-30h11v-14h7l3-39 4 39h7v14h9v41h22v-26h45v106H0Z"/>
<path stroke="#fde095" stroke-width="5" stroke-dasharray="6 7" d="M293 137h24m-24 11h24m37 6h39M10 141h50"/>
<g stroke="#23372f" stroke-width="4" stroke-linejoin="round">
<path fill="#e3b346" d="M0 190H390v70H0"/><ellipse cx="178" cy="223" rx="146" ry="10" fill="#a86739" stroke="none"/>
<path fill="#faf0d4" d="M83 194l12-112 19 24q43-18 75 1l26-27 4 116" />
<path fill="#23372f" d="M95 85l21 22 27-6q-8 44-52 40Z"/><path fill="#ce5839" d="M188 109l25-26 2 40q-20 1-27-14Z"/>
<path d="M111 132l24 4m32 0 23-5m-52 14q6 11 13 0 8 11 14 0M79 142l24 6m-24 9 24-2m95-11 27-6m-26 16 24 3" fill="none"/>
<path d="M146 139h9l-4 5Z"/><path fill="#658e84" d="M77 212l-14-54h149l12 54Z"/><path fill="#faf0d4" d="M72 211h187l-8 8H80Z"/><path fill="#ffe092" d="M143 170l-7 18h9l-3 14 14-20h-10l5-12Z"/>
<path fill="none" d="M316 183q31-5 9 18h-11"/><path fill="#faf0d4" d="M279 174h42l-4 38h-33Z"/><path stroke="#a64131" d="M286 184h28"/>
<path fill="#fff9e6" d="M159 19h211v51H245l-24 14 6-14h-68Z"/></g>
<text x="265" y="54" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-style="italic" font-size="30" fill="#24382f">Quick call?</text>
<path stroke="#23372f" stroke-width="5" d="M127 41l20 4m-10-24 13 13m-4 21-18 7"/></svg>`}

const secrets={
 detective:[1,1,'群聊里没有全知视角','Nobody saw the whole thread'],
 decode:[0,0,'老板正在输入第八个 Thanks','Your boss is typing “thanks” again'],
 animal:[1,1,'休息室里长出了许愿池','A wishing well in the break room'],
 ceo:[1,1,'老板自己批准了全员放假','The CEO approved a company holiday'],
 eq:[0,0,'当场认领，概不冒领','Credit where credit is due'],
 escape:[0,0,'周一的你收到了一个快递','A special delivery for Monday You'],
 salary:[2,2,'谈下来的周五比周一值钱','Friday is the real payday'],
 power:[1,1,'通讯录比组织图厚','Your contacts outgrew the org chart'],
 battery:[0,2,'手机还有电，人没了','The phone outlasted its owner'],
 interview:[2,2,'你也面试了这家公司','You interviewed them back'],
 ai:[0,0,'早晚都在怀疑同事','Suspicious from nine to five'],
 survivor:[0,0,'Mandatory 已从公司词典消失','Mandatory has left the dictionary']
};
const quips={
 escape:['周五最后一个绿点，你让给了别人。','You let somebody else be the last green dot.'],
 animal:['工牌上该换张照片了。','Time for a new badge photo.'],
 calendar:['你和老板对“有空”的定义可能不同。','Your boss has a different idea of “free.”'],
 decode:['老板写了四个词。你读出了上下两集。','Four words from your boss. A two-part series in your head.'],
 salary:['HR 算的是年薪，你算的是这日子值不值。','HR did the math. You priced in a life.'],
 ai:['同事刚打完一个破折号，感觉背后一凉。','Somewhere a coworker just deleted an em dash.'],
 detective:['项目停了。吃瓜群扩容了。','The launch is off. The group chat is thriving.'],
 eq:['这句话你在脑子里已经发过三个版本了。','You sent three drafts in your head.'],
 ceo:['公司还在。你的午休没了。','The company survived. Lunch didn’t.'],
 power:['组织图上少画了几条咖啡线。','The org chart left out the coffee runs.'],
 battery:['人和电脑，总有一个得先插电。','One of you needs a charger.'],
 interview:['“最后一个问题。” 你俩同时开口。','“One last question,” you both say.'],
 ladder:['二十年过去了，这个会还在日历上。','Twenty years later, that meeting still recurs.'],
 hero:['你的超能力暂时不接受会议邀请。','Your superpower is declining invites.']
};
function result(id,title,detail=''){
 if(id==='animal')detail=t('超能力 · ','Superpower · ')+animalResult().p[5+en()];
 if(id==='eq')detail=t('超能力 · ','Strength · ')+eqProfiles[eqRank()[0].i][1+en()];
 const s=secrets[id],bonus=id==='calendar'?(+characterEnding()>=3?title:''):s&&answers[0]===s[0]&&answers.at(-1)===s[1]?t(s[2],s[3]):'';
 const persisted=stamp(id,title,bonus,detail);
 return `<div class="reward"><small>✦ ${persisted?t('护照已盖章','Passport stamped'):t('浏览器未保存进度','Storage unavailable')}</small>
 ${detail?`<b>${esc(detail)}</b>`:''}
 ${bonus?`<b>★ ${t('隐藏结局','Secret ending')} · ${id==='calendar'?t('已解锁','Unlocked'):esc(bonus)}</b>`:''}
 ${quips[id]?`<p>${t(...quips[id])}</p>`:''}
 <div class="extras"><button data-export="${id}">${t('看结果卡','View card')}</button><button data-invite="${id}">${t('挑战好友','Invite a friend')}</button><a href="/?passport=1&lang=${en()?'en':'zh'}">${t('看护照','Passport')} →</a></div><output></output></div>`
}
function passport(){
 const data=records(),count=Object.keys(data).length;
 return `<section class="passport"><small>OFFICE ARCADE　/　MY PASSPORT</small><h1>${t('打工人护照','My Office Passport')}　${count}/15</h1>
 <a href="/?lang=${en()?'en':'zh'}">← ${t('回游戏厅','Arcade')}</a><p>${t('只在当前浏览器保存。每款游戏保留最近一次结局和已发现的彩蛋。两款站外游戏可以手动补登。','Saved in this browser only. Each stamp keeps your latest result and discovered secret. Log the two external classics manually.')}</p>
 <div class="stamps">${items.map(([id,cat,icon,,,,,url],i)=>{
 const rec=data[id];
 return `<article class="${rec?'earned':''}"><div class="seal">${icon}</div><small>NO. ${String(i+1).padStart(2,'0')}　${rec?.date||''}</small>
 <h3>${name(id)}</h3>${rec?`<b>${esc(rec.title||t('已通关 · 重玩可补录结局','Played · Replay for result'))}</b><div>${esc(rec.detail||'')}</div>${rec.found?`<p>★ ${esc(rec.found)}</p>`:''}`:''}
 <a href="${link(id)}" ${url?'target="_blank" rel="noopener"':''}>${rec?t('再玩一次','Replay'):t('去玩','Play')} ${url?'↗':'→'}</a>
 ${url?`<form data-log="${id}"><input aria-label="${name(id)}" maxlength="34" placeholder="${t('填入你的结局','Enter your ending')}" required><button>${t('盖章','Stamp')}</button></form>`:''}
 ${rec?.title?`<div class="extras"><button data-export="${id}">${t('看结果卡','View card')}</button><button data-invite="${id}">${t('挑战好友','Invite')}</button></div><output></output>`:''}</article>`
 }).join('')}</div></section>`
}
function updateHeader(){
 const header=document.querySelector('header'),home=document.querySelector('#homeLink')||header.firstElementChild;
 home.innerHTML='<span>BETTY&#39;S</span> OFFICE ARCADE';
 home.className='brand';if(home.tagName==='A')home.href='/?lang='+(en()?'en':'zh');
 document.getElementById('panic').textContent=t('老板来了','Boss key')
}
function disguise(){
 const dlg=document.querySelector('#sheet');
 if(dlg.open){dlg.close();return}
 const projects=['Market analysis','Operations','Procurement','Analytics','Enterprise services','Facilities','Communications','Customer care','Technology','Business services','Administration','Partner support'];
 const cols=['Cost center','Department','Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec','FY forecast'];
 dlg.innerHTML=`<div class="xl">▦　 FY27_Operating_Plan.xlsx　 ·　 Saved <button id="resume" title="Esc" aria-label="${t('返回游戏','Resume')}">×</button></div>
 <div class="ribbon">File　　 <b>Home</b>　　 Insert　　 Draw　　 Page Layout　　 Formulas　　 Data　　 Review　　 View</div>
 <div class="fx">B3　⌄　　 ×　　 ✓　　 <i>fx</i>　　 Market analysis</div><div class="sheetScroll"><table><tr><th></th>${cols.map((_,i)=>'<th>'+String.fromCharCode(65+i)+'</th>').join('')}</tr>
 <tr><th>1</th><td colspan="15">FY 2027　 |　 OPERATING EXPENSES　 ·　 Monthly forecast (USD)</td></tr>
 <tr><th>2</th>${cols.map(c=>'<td>'+c+'</td>').join('')}</tr>
 ${Array.from({length:48},(_,i)=>{
 const amounts=Array.from({length:12},(_,j)=>Math.round(54000+31000*Math.sin(73*i+14*j)+i*105));
 return '<tr><th>'+(i+3)+'</th><td>'+(4020+i)+'</td><td>'+projects[i%12]+'</td>'+[...amounts,amounts.reduce((a,b)=>a+b)].map(n=>'<td>'+n.toLocaleString('en-US')+'</td>').join('')+'</tr>'
 }).join('')}</table></div><div class="ribbon">‹　 ›　　 <b>Forecast</b>　　 Summary　　 Inputs　　 +</div>`;
 const before=document.title;
 document.title='FY27_Operating_Plan.xlsx';
 dlg.onclose=()=>{document.title=before;document.body.classList.remove('paused')};
 document.body.classList.add('paused');dlg.showModal();
 dlg.querySelector('#resume').onclick=()=>dlg.close()
}
document.querySelector('#lang').insertAdjacentHTML('beforebegin','<button id="panic" title="Esc"></button>');
document.body.insertAdjacentHTML('beforeend','<dialog id="sheet"></dialog>');
document.getElementById('panic').onclick=disguise;
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!e.repeat){const preview=document.querySelector('.cardview[open]');if(preview)preview.close();e.preventDefault();disguise()}});
document.addEventListener('submit',e=>{
 const id=e.target.dataset.log;if(!id)return;e.preventDefault();
 const input=e.target.querySelector('input'),title=input.value.trim();if(!title)return;
 stamp(id,title);render();document.querySelector('[data-log="'+id+'"]').closest('article').scrollIntoView({block:'center'})
});
document.addEventListener('click',async e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.id==='book'){location.href='/?passport=1&lang='+(en()?'en':'zh');return}
 if(b.id==='shuffle'){
 const all=items.filter(r=>!r[7]).filter(r=>!filter||r[1]===filter),seen=records(),fresh=all.filter(r=>!seen[r[0]]),pool=fresh.length?fresh:all;
 location.href=link(pool[Math.floor(Math.random()*pool.length)][0]);return
 }
 if(b.dataset.moodpick){
 filter=+b.dataset.moodpick;
 document.querySelectorAll('[data-moodpick]').forEach(x=>x.setAttribute('aria-pressed',+x.dataset.moodpick===filter));
 document.querySelectorAll('.ticket').forEach(x=>x.hidden=!!filter&&+x.dataset.mood!==filter);
 return
 }
 const id=b.dataset.export||b.dataset.invite;if(!id)return;
 const out=b.closest('article,.reward').querySelector('output'),r=records()[id];
 if(!r){out.textContent=t('本地记录已清除，请重新玩一局。','This stamp was cleared. Replay to restore it.');return}
 if(b.dataset.invite){
 const url=new URL(link(id),location.origin).href;
 const msg=name(id)+' · '+r.title+(r.detail?' · '+r.detail:'')+(r.bonus?t('　★ 我解锁了隐藏结局',' ★ I found a secret ending'):'')+'\n'+t('换你了，看看咱俩是不是一个路数。','Your turn! Do we get the same ending?');
 try{if(navigator.share){await navigator.share({title:name(id),text:msg,url});return}
 await navigator.clipboard.writeText(msg+'\n'+url);out.textContent=t('挑战链接已复制，发给朋友吧。','Invitation copied.')}
 catch(err){if(err.name!=='AbortError')out.textContent=msg+' '+url}return
 }
 b.disabled=true;
 try{await exportCard(id,r);out.textContent=t('结果卡已生成','Card ready')}catch(err){out.textContent=t('生成失败，请重试','Please try again');console.error(err)}
 finally{b.disabled=false}
});

async function exportCard(id,r){
 const c=document.createElement('canvas');c.width=900;c.height=1200;
 const x=c.getContext('2d'),ink='#243a30',red='#983e2e',paper='#fff8e5';
 function rect(l,u,w,h,f){x.fillStyle=f;x.fillRect(l,u,w,h)}
 function label(s,y,size,color=ink,max=780,left=450,align='center',family='system-ui,sans-serif'){
 x.fillStyle=color;x.font='bold '+size+'px '+family;x.textAlign=align;x.fillText(s,left,y,max)
 }
 rect(0,0,900,1200,'#f1e5cd');rect(26,26,848,1148,ink);rect(33,33,834,1134,paper);
 label("BETTY'S  OFFICE ARCADE" ,96,48,red,785,450,'center','Georgia');
 label(name(id),152,32);
 const animal=id==='animal',classic=['ladder','hero','survivor'].includes(id);
 const ending=r.ending||'0';
 const artData=classic?art(['ladder','hero','survivor'].indexOf(id)):animal?'':endingVector(id,ending);
 const field=animal?'#efbd54':arcadeThemes[id]?.[1]||'#ebba50';
 rect(61,184,778,458,ink);rect(65,188,770,450,field);
 if(animal){
 for(let i=0;i<15;i++){x.save();x.translate(450,410);x.rotate(i*Math.PI*2/15);rect(-4,152,8,58,red);x.restore()}
 label(r.icon||'🐾',498,250)
 }else{
 const svg='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(artData),img=new Image();
 img.src=!classic&&endingHasPhoto(id,ending)?arcadeAssetPath(id,ending):svg;
 try{await img.decode()}catch{img.src=svg;await img.decode()}
 const scale=Math.min(770/img.width,450/img.height),w=img.width*scale,h=img.height*scale;
 x.drawImage(img,450-w/2,413-h/2,w,h);
 if(id==='survivor'){rect(358,316,184,184,paper);label(r.icon||'🎭',458,125)}
 }
 label(r.title,723,58,red);
 label(r.detail||t('打工人护照 · 第 ','PASSPORT · NO. ')+String(items.indexOf(row(id))+1).padStart(2,'0'),779,28);
 label(quips[id]?t(...quips[id]):r.quote,844,32,ink,760);
 if(r.bonus)label('★ '+(id==='calendar'?t('隐藏结局已解锁','Secret ending unlocked'):t('隐藏结局 · ','Secret ending · ')+r.bonus),908,30,red);
 rect(65,940,770,4,ink);
 label(t('轮到你了，扫码来一局。','Scan to play your round.'),1034,35,ink,550,80,'left');
 label('不想开会的Betty   /   OFFICE ARCADE',1096,23,red,548,80,'left');
 const grid=atob(qr[id][en()]);rect(637,963,180,180,'white');
 for(let i=0;i<1369;i++)if(grid.charCodeAt(i>>3)&(128>>(i%8)))rect(653+i%37*4,979+Math.floor(i/37)*4,4,4,'#000');
 const blob=await new Promise(resolve=>c.toBlob(resolve,'image/png'));
 if(!blob)throw Error('PNG');
 const a=document.createElement('a');a.download=id+'-betty.png';a.href=URL.createObjectURL(blob);const preview=document.createElement('dialog');
 preview.className='cardview';
 const pic=new Image();pic.src=a.href;pic.alt=name(id)+' · '+r.title;
 const close=document.createElement('button');
 close.textContent=t('关闭','Close');close.onclick=()=>preview.close();
 a.className='btn';a.textContent=t('下载图片','Download');
 const boss=document.createElement('button');boss.textContent=t('老板来了','Boss key');
 boss.onclick=()=>{preview.close();disguise()};
 const hint=document.createElement('p');hint.textContent=t('手机也可以长按图片保存','On mobile, hold the image to save.');
 preview.append(pic,hint,a,close,boss);
 preview.onclose=()=>{URL.revokeObjectURL(a.href);preview.remove()};
 document.body.append(preview);preview.showModal()
}
return {lobby,result,passport,updateHeader};
})();

// QR matrices for the two languages, version 5 M
const qr={"escape": ["/kx7C/wSOCKQbr6nBrt1v6Dl2697Xq7BTuBdB/qqqq/gG5L3AL5x8uvgRErISpz+4pTueNpIJpE/dD5/wmR+ooqb7CLveCDBw/AzoVJWqEr+7UmEuAgN/wltGF8aMS0ubnLeaqYoTNex13IoVPfz7jbS5r0gefgAIrLhhrczbjxCGam2v/6AZn+MY/kekarwX1WFGrrnI/+l1A+otO6zE40HBHVZHR/r7KxrgA==", "/pnne/wQRMEQbpC/5Lt1zmf126tKma7Bbm5lB/qqqq/gEA6GAIuQ7p/I7yIrxLOW2ndhA6uPOuQzBfljuqXwmmu7h6zXmScdsjeapk4nau3HDser1jDucFM830NvLVzpcg49xJ7ITb2/75IjDIY0XzHOl32qERuOAf7ZZTgoL/tebqTHePqAZ/G0Q/tkn6oQSMn1HbrMP4/l06dLOu6fK26JBDSeAW/vnWt3gA=="], "animal": ["/iR3M/wTOz7QboKW4Lt0hUNl26NK2a7BSf0tB/qqqq/gCA7GAJauNfUHZWlGckTJJYifmcY54YCxTN3xxHoNZZfLqy6euYtP+xMSok4nb2pfKlXOwuuDxhEc30Nr5jFfqVRSUEWku1PIEGaVE+uCxrVc3lhgPvRx4eyQQarZRt/MLLTHePqAY2P8Z/gYqWtwVEm1Hbp85O/V1SwmjC6A1pF3BGko2g/t1U/lgA==", "/pJle/wQgMEQbpD/xLt1zGf126sK2a7Bbm9lB/qqqq/gFI7GAIu+7p/J5uIrxLfQ2ndhIauPOuYzBflj+qfymmqaB7zXgC8dsjfKYk4nasEXDsevlDDucFM830NvPVzpcko/xp7JfSW375qvjIY0T1HOl3yLkQuOBbzZZThIP/tebKXHePqAZfG0Q/vsn6oQRMm1HbqmP4/l0mdLOu6dKW6JBDSeAW/vnGt3gA=="], "calendar": ["/ruiY/wWGMEQbqpH9Lt0UbyV26x3zK7BJHHRB/qqqq/gDUF5AJ+ZQKS+CUe5jZ2hct3KO132HnC0+Yik/nrymmioF3PL8xl0ROzjNxtyO8xxlaojgj7Wk2OHELyWN6UK/CAWjbpYb74dRSE4qBR9KnKhiw+F4AuONuHnFP8y4RAzyThiLf+ATJ4EW/oVZCowVnILErqn0b+F1xqZc+6Kw8QjBEPXJf/t4RqwgA==", "/mR3M/wRJz7Qbp0yoLt0rENl26Vima7BeY4tB/qqqq/gBv6GAJbEFfUC52hGckzUJ4ifoYIJ4YXwrN3xxIcNZZXN0iaevCoLuxNyrk4nbAeOalXysWuDxvpI70NhY/BfqVrpckWmCnNIEH6H1+uC6yP03lhun/Rx4/KyQaqpDe/MPH03ePqAcWH8Z/nIMWtwWU31HboShO/V1TRmjC6dtpF3BJ8o2g/opE/lgA=="], "decode": ["/mV5C/wSfCaQbrqnBrt1n6Dl2687Xq7BfONdB/qqqq/gFxL3AL4x8uvg4MrISpic4pTueepIJpM+dD5/xkR+oouK9CLvcKSBw/Dvz1JWq87u7UmE/AgN/2l9GF8YMC0ubjLcaKYrXF+p13uklPfzerTS5r6sOegAKrDhhrdybjxCGbi2v/6AZH+MY/iGmarwXxWFGrqhI/+l1c+otO61E40HBFVZHR/r7KxrgA==", "/rDle/wQAMUQbpS/5Lt17mf126sKma7BXG1lB/qqqq/gHI6GAIvQ7p/IS6IrxLf02ndhApuPOuYyBfljvoXwmmqqn6zXkaNdsjdGyE4naWnXDserkjDucDMs30NtLFzpck4/xp7LXTWn75uvzIY0y7POl34mUQuOCfzZZThpL/tebrXHePqAZfG0Q/r8l6oQSIn1HbqKP4/l0mdLOu6ZK26JBBSeAW/vnWt3gA=="], "salary": ["/md5C/wS+CKQbrinZrt1naDl2687Xq7BTeJdB/qqqq/gE1L3AL5x8mvgzFrISpSe4pTuWOpIJpEvdD5/gmZ8oouq7DrvYCyBg/BjY1JWq8ou7UmM3ggN/yp9GF8YMC0ubnbeaqYpfc+x13MsFPfzchTS5rwkqfgALrbhhrcxTjxCG6m2v/6AZn+MY/mOgarwUxWFGrqpI/+l1J+4tO6zE40HBHVJHR/r7axrgA==", "/nX5C/wSvCKQbriHZrt1naDl2697Xq7BTuJdB/qqqq/gH9L3AL5X8mvj6QrISpj44pTuO+pIJpM/dD5/wkR8ooi6ZDrvcKxBg/C7o1JWquMv7UmAvggN/2hdGF8aMC0ubjLeSqYrTEYx12KgUPfzstTS5r8g+fgALvThhrcyfjxCG7i2v/6ARH+MY/kXAarwU5WFGrrFI/+l1Q+4tO6xE40HBEVJHR/r7axrgA=="], "ai": ["/o79e/wT2MEQbpGZxLt1Y2f1260m2a7BdSxlB/qqqq/gHmKGAIvvjJ/JZOMrxLX52HdhmGuvOuunhPlj2vTQmmsfFyTXk4Vd8jfmICYnamwGDsef0rLucdrg30Nlu7zpcjQ75p7I/5y375wcgMY05pGGl3ylgUuOCZFbZTgjZ/teb7lHePsAZtG0Q/uNH6oQSU21HbqOP4/l0oYLOm6OqW6JBCC+AW/qnGt3gA==", "/ta6Y/wXGMEQbrSjtLt09byV26gzjK7BH0HRB/qqqq/gAd15AJ/oAqS5JYe5jZ/VcN3KmunWHnhhmYik3tbQmmsqduPL9ZpwROy7/XtyOSGw1aon9TzWkkIfILyUNIQK/FSpr7pbbKYdRTeVZFR97sJBiwwIwUuOOLBHFP8o8SAz2u0SLf4AfbwEW/u1/CowUnJLErrNsb+F1/KZc26AA8QjBKL3Jf/sgBqwgA=="], "detective": ["/jp3M/wQxzrQbpFWwLt0JmNl26EOma7Bft8tB/qqqq/gBlqGAJanlfUCTRwWclTqRYif8NUp4Y8/HN3xnGQvZZcKQ6aep6BPuxNefk4nb036KlXf9CuDxzo//0NjvRBfqST2UkWnO8tIEHU6U+uC55XU3lhhEvRx56wyQaqgfO/MH7JWePqAeEP8Z/gZOWtwWw21HbpsJO/V1yV2jC6JtpF3BNMo2g/tdE/lgA==", "/hh3M/wQAzrQbpF2wLt0JGNl26UOma7BTd8tB/qqqq/gDtqGAJaFlfUBRFwWclyqRYifkuUp4Y0vHN3xnEYvZZQbU6aerqyPuxOeFE4nbUEqKlXf0CuDxxs8/0NjvBBfqWT2UkWkGtNIEHU+k+uCc1vU3lrs0vRx78oSQarjT+/MH6NGePqAekP8Z/gROWtwW421HbospO/V1mV2jC6LtpF3BPMo2g/tdE/lgA=="], "eq": ["/knjC/wRaCKQbr+BBrt1EqDl260XXq7BdqJdB/qqqq/gHT73AL4ikOvhTxvISp714JTuoBpoJpyr9T5/5hdeoogfbKrvY4oBg/AXzTpWqUcu7Um4mooN/qGBGF8Sp80ubkjYaKYq7+8512wbnLfzD5qa5r8K+agAKtljhrc5BjxCGqQ2v/8ARV+MY/hukarwUtHFGrrvI/+l1e7otG6gkY0HBHF5HR/v7axrgA==", "/mBjC/wRqCKQbr2nBrt1MqDl261XXq7BR6JdB/qqqq/gHX73AL5GkOvjR1vISp7z4pTuggpYJp6q9D5/4jVeoos+fKrvcw5Bg/AfRTJWqWcu7Um43ooN/sKBGF8Qps0ubgzYaKYr3n8513WbXLfzG7ia5r+nuagAKr9jhrdbJjxCGqU2v/8ARV+MY/hukarwVhHFGrrPI/+l1b7otG6kkY0HBGF5HR/u7axrgA=="], "ceo": ["/q95C/wWm08QboqI0Lt1mqDl26TJha7BFwgxB/qqqq/gEvtBALcGjDJbaa/ISq+ZWflZAKY1kEZ0RT5/4LnKeeedU/GC2AzNw/AL7vXgdm+2G5Ld3eoN/mhA4zKv7+dD2PLlSqYqHbMfDA2H5myeB4Qy5rqOZ4W21JjsMG0wdTxCMjbxZPqAeKbkV/u3GarwUzAzEbp0NS/N1uvotG6kKOCxBNUkq8/qPKxrgA==", "/oEiY/wWfIEQbrin9Lt0X5yV26wbzK7BOQDRB/qqqq/gCbV5AJ+joKS7LyO5jYevEN3Kyb7WHnCuKIikhhfymmrc92PL55g8BOzDw9FyO2sFlaoG0lzWk8NIALyU+nUK/G6WjbpYTR+NRS0oKFR9Zhzpiw0CVAuOMMilFP8DsiAz+TNjLf4AdJ4EW/t0dCowXP4LErr3Eb+F1CeZc26UYcQjBN3HJf/pURqwgA=="], "power": ["/v1RC/wUwwsQbpFqkLt1k4Dl26Khxa7BBVoxB/qqqq/gGM9BALdC5LJd7m7YSq+kW/lZO+IVkEElpT5/4EbIeearo3GCxKVFw/Cv4r/gd482W5LlrGoN/oIk0zKlaydD2PxcaqYonIsPDBUd4iyeKvYy5rmJFpW21qTsMG0iLRxCIP8RZPqASKTkV/rnAarwWvAzEbpyNy/N1uvotG69KuCxBAEUq8/uXKxrgA==", "/u1RC/wUjwsQbpEKkLt1k4Dl26bhxa7BBVoxB/qqqq/gFI9BALdg5LJfxu/YSq+EW/lZe/IVkEElpT5/5EboeeeLMvGCxakBw/Ar6r/gdaYmW5LhqGoN/uEU0zKleydD2Lh+aqYqjZKPDBwRYiyetvQy5rollpW20sLsMG1BDRxCIO4RZPqAaKTkV/rvAarwVvAzEbo8Ny/N1/votG67KuCxBCEUq8/uXKxrgA=="], "battery": ["/nv3M/wSl3rQboywoLt0LWNl26dmma7BXL4tB/qqqq/gBKqGAJbBlfUHSkxWclSxR4ifipEp4Yp//d3x3LkvZZQMMiaeq41PuxOy3u4nbaCrOlXnxYuDx7B7/0NrKMBfqWpvUkWlu/pIEHSkl6uCwovc3ljue7Rx7bByQaqSNe/MDXq2ePqAamP8Z/nRoWtwVkm1HbokjO/V1nh2jC6UlpF3BAYY2g/oFE/lgA==", "/uble/wRJIUQbpj5hLt1REf1269mma7BeSxlB/qqqq/gEOqGAIv3Tp/K4Jc7xKeMuHdhceyfOuzttPlj4mbQmmpsjrTXgq3d8jeycu4naALiHseC8VDucfN7/0Nt8q3pcnAi5J7IXZ2374gezMY0n8tOl38lBUuOCaY7ZThjTMteT2q2ePqAbNG0Q/s1l6oQSk21Hbq0V4/l0WMbOu6JaW6JBFiuAW/qXWt3gA=="], "interview": ["/sr5C/wXU08QbpIqkLt1PILl26TJxa7BDxoxB/qqqq/gHisBALdT5DJeae+YSqHPWflZ4QIVkEyxJD5/wBXoeeQuMmGC1wuBg/AfSjfgdaa2W5LRqsoN/2jIwzKv/NdD2IZaaqYrHjKPDBKqYiyeUzhS5rsDjpW21okuMG0oRAxCI/KRZPsAa4TkV/oXAarwW/wzEboUVS/N1ob4tO6uquCxBCQUq8/rTKxrgA==", "/gt3M/wQiz7QbpUW4Lt0BmFl26EO2a7BTd0tB/qqqq/gCtrGAJbtlfUDSEwWcljIRYif8vUJ4Y0vHN3x3EYvZZQrU6aepqTPuxMaPEYnbm16KlXftimDxzgM30NjrBBfqSTUUkWnK1tIEHWy0+uC/xXc3lhJUuRx76gSQarhT+/MH7JGePqAWEP8Z/mROWtwVw31HbpIpO/V1yV2jC6LtpF3BMMI2g/tdE/lgA=="], "survivor": ["/ldBK/wSBGLQbq1BJrt1/IDl269HGq7BdiFtB/qqqq/gHI6zAL5DkuvibctJSpSOZLbuW/J4B5m8lT9/nmlegojIlKv/aLSBw7CXcTj/reZOOEGCxwov/puxCn8VKCwubgLwaKYpyR84T2wcnPfznhyS7rwoaX0AJ+NlprcA5j9yGOM3r/4Afl2MY/lOgarwUhGBGrrxI3+l134otG67EY0HBDlKOR/ozbxrgA==", "/qldW/wQeIFQboM5xLt1rUf126923a7BVK9VB/qqqq/gFxLCAIuojp/J4iOqxLPiXFVhQ5O/G+6h5PhjpqrQumrpbyXHgDNdsnci8CSObUA228+tzzLMceHAzWNgNV3pcn4R5p7I2OS2d4UfgIY0a1eOn34rEY6ODMtdRTg7p/hube5GaPoAfdG0Q/q1F6oQRY2xHbr8Pw/l0EbLOm6VKW6JBHi9JW/tvHt3gA=="], "ladder": ["/m4ko/wUwT8QbpvMLLt03lZV264zey7BKy2tB/qqqq/gBs0OAKpDsKCXhg+vilbFaeD+Gg3p5qp+FNbn1ilGRwmMCyk0z72j8NMTMBoM1K06+OVLsR4HBin6ntVjZKXNYiqcZWWr3ziyjKg7rT0RFgaws9Mrna2K5pJgYP7AsamumGvc3P4AXUNMb/iLC2swT5LxGrr7Gg/N00r6je6oBgsjBKra52/qb00DgA==", "/m4ko/wUwT8QbpvMLLt03lZV264zey7BKy2tB/qqqq/gBs0OAKpDsKCXhg+vilbFaeD+Gg3p5qp+FNbn1ilGRwmMCyk0z72j8NMTMBoM1K06+OVLsR4HBin6ntVjZKXNYiqcZWWr3ziyjKg7rT0RFgaws9Mrna2K5pJgYP7AsamumGvc3P4AXUNMb/iLC2swT5LxGrr7Gg/N00r6je6oBgsjBKra52/qb00DgA=="], "hero": ["/s8fW/wUOp5Qbq1NVrt05puF26vr5q7BEgXxB/qqqq/gDU9UAJ+LB3y6DGcFGanb9kGSc2H3Y3x1uBq0st6SvGqfJMNr4r/A8+2nI2e/uSswO1IA86Q0IjCDNosVeU2zfmBNqapY6Vw1ZTqPRSq9gnZfSZzhwbdTOcJRAvdweWEiiO3xPPwAUb8UW/pvx6owXmKbELrHvN+V1aBQcS6AmCQnBB6EfX/tyYGygA==", "/s8fW/wUOp5Qbq1NVrt05puF26vr5q7BEgXxB/qqqq/gDU9UAJ+LB3y6DGcFGanb9kGSc2H3Y3x1uBq0st6SvGqfJMNr4r/A8+2nI2e/uSswO1IA86Q0IjCDNosVeU2zfmBNqapY6Vw1ZTqPRSq9gnZfSZzhwbdTOcJRAvdweWEiiO3xPPwAUb8UW/pvx6owXmKbELrHvN+V1aBQcS6AmCQnBB6EfX/tyYGygA=="]};
