/* ===== 告別焦慮 · 末日廣播電台 ===== */
const IMG = (n) => `assets/generated/${n}.jpg`;

/* ---------- 內容資料 ---------- */
const SLIDES = [
/* ========== EP1 偵測 ========== */
{ep:1,type:'cover',img:'s1-cover',kicker:'EPISODE 01 · 偵測',epno:'第一集',title:'你腦內的<br>末日頻率',sub:'告別焦慮 · 將傳統智慧化為抗壓的「心」濾鏡',foot:'戴上耳機，我們開始調頻'},

{ep:1,type:'quote',img:'s1-cover',kicker:'開場',q:'不是風動，不是旛動，<br><span class="em">仁者心動</span>。',src:'六祖惠能',gloss:'同一封「我們聊一下」的訊息，為什麼有人焦慮整夜、有人一笑置之？<br>不是世界在吵——是你腦內的電台，調到了那一台。'},

{ep:1,type:'scan',img:'scan-dial',kicker:'互動 1 · 末日頻率掃描',badge:'拿出紙筆',title:'你現在，鎖在哪一台？',desc:'閉上眼三秒，聽聽腦袋裡的聲音。選一個最近最常收到的頻道——先別急著關掉它，我們只是確認訊號來源。',
 channels:[['FM 01','失控台','事情一定會搞砸'],['FM 02','否定台','別人都在挑剔我'],['FM 03','完美台','我必須做到滿分'],['FM 04','罪責台','我不能犯任何錯'],['FM 05','來不及台','時間根本不夠']]},

{ep:1,type:'story',img:'__grandpa__',kicker:'一個真實的故事',title:'爺爺，與他教我的最後一課',
 keywords:['94 歲','「麥克勞」','要下戲了','每一天都是上天多送的'],
 body:'爺爺離開的前一晚，他用台語說了一句「麥克勞」——不要再演了。<br>後來才懂：他不是說我們在作戲，而是在對自己說，人生這齣戲，演到尾聲，<span class="hl-blue">該下戲了</span>。隔天，他在睡夢中安然離開。',
 note:'（這段我會親口跟你說。）'},

{ep:1,type:'chat',kicker:'訊號湧入的那一刻',title:'家族群組，那個下午',
 head:'▍ 家族群組 · 3月1日 週日',
 msgs:[
  ['them','媽','二阿伯說現在有人在家嗎？要有人去爺爺家'],
  ['them','媽','現在去喔'],
  ['me','','我現在在外面，最快也要六點才能到'],
  ['them','媽','有看到又在家的人就先去喔……'],
  ['them','弟','我過去大概四點半'],
  ['them','媽','老爸自己打電話來說：他時間差不多了，叫我們回家一趟'],
  ['me','','啊我還在蘇澳'],
  ['them','媽','我的建議，你們最近都要有心裡準備，老爸的狀況不是很好']
 ]},

{ep:1,type:'flow',img:'core-radio',kicker:'焦慮的真相',title:'不是訊號，是你怎麼接收',
 nodes:[['訊號','發生的事'],['→',''],['調頻','你的詮釋','key'],['→',''],['發射','情緒反應']],
 lead:'<span class="hl-gold">Epictetus</span>：「困擾我們的，不是事情本身，而是我們對事情的看法。」槓桿，永遠在中間那一格。'},

{ep:1,type:'cards',img:'brain-room',kicker:'你的電台硬體',title:'焦慮時，大腦發生什麼',cols:'c2',
 cards:[
  ['紅色擴音器','杏仁核','一偵測威脅就全頻廣播、拉響警報。'],
  ['藍色主控台','前額葉','本該由上而下壓低音量——但壓力一大就失靈。'],
  ['訊號過載','皮質醇','慢性壓力讓警報越來越大、剎車越來越弱。'],
  ['跳針','反芻迴路','同一段雜訊，在深夜不斷重播。']
 ],
 lead:'焦慮不是你壞掉，是古老的求生電台，被現代生活一直誤觸開關。'},

{ep:1,type:'cards',img:'journey-map',kicker:'現代生活',title:'是誰一直在加大雜訊',cols:'c2',
 cards:[
  ['通知','整天過度收訊','交感神經長期亢奮'],
  ['晨起滑手機','一睜眼就滿格','壓力荷爾蒙瞬間飆升'],
  ['多巴胺','超正常刺激','靜下來變得好難'],
  ['反芻','跳針的念頭','越想越大聲']
 ]},

{ep:1,type:'reveal',img:'core-radio',kicker:'核心隱喻',title:'你腦內，有一座電台',
 lead:'外在訊號 →〔你調的頻率〕→ 你發射的反應。<br>調到末日頻道，放大雜訊；轉台、校準，收到事實。<br><span class="hl-blue">傳統智慧，就是一套校準這座電台的古老技術。</span>'},

{ep:1,type:'cards',img:'journey-map',kicker:'跨越兩千年',title:'三家，同一個發現',cols:'c3',
 cards:[
  ['斯多葛','Epictetus','困擾，來自你的判斷。'],
  ['禪宗','六祖惠能','不是風動旛動，是心動。'],
  ['現代心理學','CBT · ABC 模型','信念，決定情緒。']
 ]},

{ep:1,type:'quote',img:'journey-map',kicker:'一個彩蛋',q:'最「科學」的心理治療，<br>根基是<span class="em">兩千年前的智慧</span>。',src:'',
 gloss:'<span class="hl-gold">Albert Ellis</span> 對佛洛伊德失望，轉而苦讀 <span class="hl-gold">Marcus Aurelius</span>、<span class="hl-gold">Seneca</span>、<span class="hl-gold">Epictetus</span>，開發出認知療法的前身。傳統與現代，本是同一條河。'},

{ep:1,type:'flow',img:'stoic',kicker:'第一道校準術 · 斯多葛',title:'控制二分法',
 nodes:[['我能控制','行動 · 態度 · 努力','key'],['｜',''],['我不能控制','評價 · 結果 · 過去']],
 lead:'把功率從「不可控」收回，投注「可控」。設一個內在頻道：不是「我必須被認可」，而是<span class="hl-blue">「我會清晰發射我的觀點」</span>。'},

{ep:1,type:'split',img:'scan-dial',kicker:'互動 2 · 訊號 vs 雜訊分流台',badge:'動手拆一則',title:'把你剛剛那台，拆開來',
 fact:['原始訊號','確定發生的事','例：主管還沒回我訊息。'],
 noise:['雜訊','大腦追加的解讀','例：他一定對我不滿。'],
 lead:'暫停六十秒，把你的末日頻道拆成兩欄——再圈一個「現在就能做的小行動」。你是訊號工程師，不是雜訊的人質。'},

{ep:1,type:'quote',img:'tao-storm',kicker:'第一集小結',q:'痛，為難免；<br><span class="em">苦，是自取</span>。',src:'達賴喇嘛 × Desmond Tutu',gloss:'雜訊難免會來，但要不要把它轉大聲，是你手上的旋鈕。<br>你已經學會：偵測頻道、拆解訊號。下一集——校準與發射。'},

{ep:1,type:'divider',img:'s2-cover',dno:'EPISODE 02',title:'發射',arc:'學會四道校準術，把焦慮的電台，調成你想播的頻道。'},

/* ========== EP2 發射 ========== */
{ep:2,type:'cover',img:'s2-cover',kicker:'EPISODE 02 · 發射',epno:'第二集',title:'成為<br>自己的電台',sub:'四道古老的校準術 × 把智慧變成肌肉',foot:'從收訊者，變成發射者'},

{ep:2,type:'breath',img:'s2-cover',kicker:'互動 4 · 90 秒緊急轉台',badge:'跟著做一次',title:'先做，再聊',
 lead:'① 偵測：「我注意到，末日頻道正在播。」② 降噪：跟著呼吸。③ 轉台：「這是念頭，不是事實。」④ 校準：「下一個最小的行動是什麼？」'},

{ep:2,type:'divider',img:'journey-map',dno:'本集地圖',title:'四道校準術',arc:'斯多葛 · 道家 · 禪宗 · 儒家 ＋ 現代正念 → 最後，合成一張對照表。'},

{ep:2,type:'quote',img:'stoic',kicker:'斯多葛 · 加碼',q:'為焦慮，<span class="em">打一劑疫苗</span>。',src:'premeditatio malorum',
 gloss:'消極想像：預先溫和地想像最壞情況，焦慮就被馴化（＝預先收聽雜訊，降低它的衝擊）。Amor Fati：擁抱命運，停止對抗，省下功率。斯多葛不是冷漠靜音，是不被雜訊挾持。'},

{ep:2,type:'quote',img:'tao-storm',kicker:'道家 ①',q:'飄風不終朝，<br><span class="em">驟雨不終日</span>。',src:'道德經 · 第二十三章',
 gloss:'狂風颳不過一個早晨，暴雨下不滿一整天。再猛的焦慮，也是會起、會落的狀態——它不會永遠持續。先別跟雜訊搏鬥，讓它自然衰退。'},

{ep:2,type:'quote',img:'tao-water',kicker:'道家 ②',q:'天下莫柔弱於水，<br>而<span class="em">攻堅強者莫之能勝</span>。',src:'道德經 · 第七十八章',
 gloss:'水，是心理的靈活性：讓雜訊流過，而不卡頻。剛者易折，柔者長存。放下「我必須完美、必須堅強」的剛硬信念。'},

{ep:2,type:'quote',img:'zen',kicker:'禪宗',q:'前念著境即煩惱，<br><span class="em">後念離境即菩提</span>。',src:'六祖壇經 · 般若品',
 gloss:'前一念黏住外境，就是煩惱；下一念從外境抽離，就是覺醒。上一秒把末日廣播當成真相，下一秒認出「這只是一個頻道」——你已經開始脫離。<span class="hl-blue">「我有一個焦慮的念頭」，而不是「我就是焦慮」。</span>'},

{ep:2,type:'quote',img:'confucian',kicker:'儒家',q:'喜怒哀樂之未發謂之中，<br><span class="em">發而中節謂之和</span>。',src:'中庸',
 gloss:'情緒不是要靜音，是調到「適切的音量」。曾子「吾日三省吾身」——就是兩千年前的晚間情緒回顧。在關係與責任裡，安身立命。'},

{ep:2,type:'quote',img:'mindfulness',kicker:'正念 · 現代心理學',q:'你不是你的想法，<br>你是<span class="em">那個收聽的人</span>。',src:'Mindfulness · ACT',
 gloss:'正念＝純然地監聽當下，不評判。ACT「樹葉與溪流」：把念頭放上落葉，看它流走。MBSR / MBCT，把這些古老練習系統化、臨床化。'},

{ep:2,type:'ch4',img:'s2-cover',kicker:'互動 5 · 選你的抗噪頻道',badge:'選一個，唸出來',title:'哪一台，最對你的味？',
 options:[
  ['斯多葛台','這不歸我管，我只發射我能控制的。'],
  ['道家台','沒事，這訊號隨風而過。'],
  ['禪宗台','我不等於這段雜訊。'],
  ['儒家台','我正在調頻，這只是過程。']
 ]},

{ep:2,type:'compare',img:'core-radio',kicker:'全片高潮',title:'同一件事，三種語言',
 rows:[
  ['禪「不思善惡」＋斯多葛「看法」','認知重構 / 再評估','降低杏仁核反應性'],
  ['道家「無為」＋斯多葛「二分法」','接納 ACT · 降經驗性迴避','平息大腦警報中心'],
  ['禪「離境」＋道家「致虛守靜」','認知解離 / 正念','情緒習慣化 · 去活化 DMN']
 ],
 foot:'訊號是中立的，雜訊是內建的——而內建的，就能重新調頻。'},

{ep:2,type:'quote',img:'neuro',kicker:'這不是雞湯',q:'這座電台，<br>是<span class="em">練出來的</span>。',src:'Harvard · MBSR 研究',
 gloss:'八週正念之後，海馬迴灰質增加、杏仁核灰質減少。頻率不是天生鎖死的——<span class="hl-blue">你能重新佈線。</span>'},

{ep:2,type:'practice',img:'practice',kicker:'把智慧變成肌肉',title:'一日電台保養',
 items:[
  ['早晨','觀點抽離法','想像飄上太空俯瞰——「這問題，真有那麼大嗎？」'],
  ['工作急救','5-5-5 接地','點名 5 個看到的、5 個聽到的、5 種觸覺，中斷跳針。'],
  ['情緒來襲','接納四步','觀察 → 呼吸 → 擴展 → 允許。讓它流過。'],
  ['睡前','致虛守靜','數位排毒，把雜訊全寫到紙上。'],
  ['回顧','晚間三省','靜心一分 → 三省三分 → 設一個小目標。']
 ],
 lead:'別求全做。挑一個開始，連續做，就會重新佈線。'},

{ep:2,type:'record',img:'practice',kicker:'互動 6 · 反向廣播',badge:'錄給未來的你',title:'成為發射者',
 script:'「這裡是<span class="blank">　　</span>的穩定頻道。現在主要的雜訊是<span class="blank">　　</span>。我無法控制<span class="blank">　　</span>，但我可以選擇<span class="blank">　　</span>。先回到呼吸，再做<span class="blank">　　</span>。」',
 lead:'想一件你反覆擔心、還沒發生的事，用手機錄 30 秒給「下次焦慮的自己」。命名「焦慮時播放」。你不再只是收訊的人——你成了自己的電台。'},

{ep:2,type:'story',img:'ending',kicker:'回到爺爺',title:'好好，送他一程',
 keywords:['他預知了','也安然','我們一起','學會放下'],
 body:'爺爺說「麥克勞」，他知道要下戲了——隔天，在睡夢中平靜離開。那一天，我們全家一起，好好送了他最後一程。<br>他用一生教我們的，正是這堂課的核心：<span class="hl-blue">學會放下</span>。把每一天當成上天多送的禮物；到了該下戲的時候，能溫柔地放下。',
 note:'抗焦慮的最高境界，不是消滅所有雜訊——而是像他那樣，連謝幕，都可以是溫柔的。'},

{ep:2,type:'ending',img:'ending',kicker:'帶走',big:'訊號是中立的，雜訊是內建的——<br><span class="hl-blue">而你，能重新校準那座電台。</span>',
 sub:'不必全部做到。今晚，只挑一個練習、調一次頻。',
 foot:'七日頻率校準卡 · 每天填一列，第七天，回來重新掃描。'}
];

/* ---------- 渲染 ---------- */
const bg = (s)=>{ if(!s.img) return '';
  const src = s.img==='__grandpa__' ? 'assets/grandpa-web.jpg' : IMG(s.img);
  return `<div class="slide-bg ${s.type==='quote'||s.type==='compare'?'dim':''}"><img src="${src}" alt="" loading="lazy" onerror="this.parentNode.style.display='none'"></div>`;
};
const kick = (s)=> s.kicker?`<div class="kicker ${s.ep===2?'blue':'red'}">${s.kicker}</div>`:'';
const badge = (s)=> s.badge?`<span class="act-badge">🎙 ${s.badge}</span>`:'';

function build(s){
  switch(s.type){
   case 'cover': return `<div class="slide-inner"><div class="kicker ${s.ep===2?'blue':'red'}">${s.kicker}</div><div class="ep-no">${s.epno}</div><h2>${s.title}</h2><div class="cover-sub">${s.sub}</div><div class="cover-foot">${s.foot}</div></div>`;
   case 'quote': return `<div class="slide-inner">${kick(s)}<div class="q">${s.q}</div>${s.src?`<div class="src">— ${s.src}</div>`:''}<div class="gloss">${s.gloss}</div></div>`;
   case 'divider': return `<div class="slide-inner"><div class="dno">${s.dno}</div><h2>${s.title}</h2><div class="arc">${s.arc}</div></div>`;
   case 'story': return `<div class="slide-inner">${kick(s)}<h2>${s.title}</h2><div class="keywords">${s.keywords.map(k=>`<span class="kw">${k}</span>`).join('')}</div><div class="lead big">${s.body}</div>${s.note?`<div class="note">${s.note}</div>`:''}</div>`;
   case 'flow': return `<div class="slide-inner">${kick(s)}<h2>${s.title}</h2><div class="flow ${s.nodes.length>3?'row':'row'}">${s.nodes.map(n=>n[0]==='→'||n[0]==='｜'?`<div class="arrow">${n[0]}</div>`:`<div class="node ${n[2]||''}"><div class="nt">${n[0]}</div><div class="nd">${n[1]}</div></div>`).join('')}</div><div class="lead" style="margin-top:18px">${s.lead}</div></div>`;
   case 'reveal': return `<div class="slide-inner" style="text-align:center">${kick(s)}<h2 style="font-size:var(--fs-title)">${s.title}</h2><div class="lead big" style="margin:0 auto">${s.lead}</div></div>`;
   case 'cards': return `<div class="slide-inner">${kick(s)}<h2>${s.title}</h2><div class="cards ${s.cols}">${s.cards.map(c=>`<div class="card"><div class="ch">${c[1]}</div><h3>${c[0]}</h3><p>${c[2]}</p></div>`).join('')}</div>${s.lead?`<div class="lead" style="margin-top:16px">${s.lead}</div>`:''}</div>`;
   case 'compare': return `<div class="slide-inner">${kick(s)}<h2>${s.title}</h2><table class="ctable"><tr><th class="e">東方智慧</th><th class="w">現代心理學</th><th class="n">大腦機制</th></tr>${s.rows.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</table><div class="lead" style="margin-top:14px;text-align:center">${s.foot}</div></div>`;
   case 'practice': return `<div class="slide-inner">${kick(s)}<h2>${s.title}</h2><div class="plist">${s.items.map(i=>`<div class="pitem"><span class="when">${i[0]}</span><div class="pc"><h3>${i[1]}</h3><p>${i[2]}</p></div></div>`).join('')}</div><div class="lead" style="margin-top:14px">${s.lead}</div></div>`;
   case 'ending': return `<div class="slide-inner">${kick(s)}<div class="big-line">${s.big}</div><div class="sub">${s.sub}</div><div class="cover-foot" style="color:var(--gold)">${s.foot}</div></div>`;
   case 'scan': return `<div class="slide-inner">${badge(s)}<h2>${s.title}</h2><div class="lead">${s.desc}</div><div class="scan-channels">${s.channels.map((c,i)=>`<button class="chan" data-i="${i}"><span class="fm">${c[0]}</span><span>${c[1]}｜${c[2]}</span></button>`).join('')}</div><div class="scan-rate"><label>這個頻道，現在多大聲？　<b class="rv">5</b>/10</label><input type="range" min="0" max="10" value="5"></div><div class="scan-out"></div></div>`;
   case 'split': return `<div class="slide-inner">${badge(s)}<h2>${s.title}</h2><div class="split2"><div class="col fact"><h3>${s.fact[0]}</h3><p><b>${s.fact[1]}</b><br>${s.fact[2]}</p></div><div class="col noise"><h3>${s.noise[0]}</h3><p><b>${s.noise[1]}</b><br>${s.noise[2]}</p></div></div><div class="lead" style="margin-top:14px">${s.lead}</div></div>`;
   case 'breath': return `<div class="slide-inner" style="text-align:center">${badge(s)}<h2>${s.title}</h2><div class="breath-wrap"><div class="breath-orb">準備</div><button class="breath-btn">▸ 開始呼吸</button><div class="breath-steps">${s.lead}</div></div></div>`;
   case 'ch4': return `<div class="slide-inner">${badge(s)}<h2>${s.title}</h2><div class="ch4">${s.options.map((o,i)=>`<button class="c" data-i="${i}"><div class="nm">${o[0]}</div><div class="ln">「${o[1]}」</div></button>`).join('')}</div></div>`;
   case 'record': return `<div class="slide-inner">${badge(s)}<h2>${s.title}</h2><div class="rec"><div class="script">${s.script}</div><button class="recbtn"><span class="dot"></span>用你的手機，錄下這段</button></div><div class="lead" style="margin-top:14px">${s.lead}</div></div>`;
   case 'chat': return `<div class="slide-inner"><div class="chat">${kick(s)}<div class="chat-head">${s.head}</div><div class="bubbles">${s.msgs.map((m,i)=>`<div class="bub ${m[0]}" data-i="${i}">${m[1]?`<span class="who">${m[1]}</span>`:''}${m[2]}</div>`).join('')}</div><div class="chat-tap">▸ 點畫面，一則一則往下</div></div></div>`;
   default: return `<div class="slide-inner"><h2>${s.title||''}</h2></div>`;
  }
}

/* ---------- 狀態 / 導航 ---------- */
const stage=document.getElementById('stage');
const app=document.getElementById('app');
let cur=0;
const TYPECLASS={cover:'s-cover',quote:'s-quote',story:'s-story',ending:'s-ending',divider:'s-divider',chat:'s-chat'};

function mount(){
  SLIDES.forEach((s,i)=>{
    const el=document.createElement('section');
    el.className=`slide vignette ${TYPECLASS[s.type]||''}`;
    el.dataset.idx=i; el.dataset.ep=s.ep;
    el.innerHTML=bg(s)+build(s);
    stage.appendChild(el);
  });
  buildDots(); buildMap(); wire();
  go(0,true);
}
const slideEls=()=>[...stage.children];

function go(i,instant){
  i=Math.max(0,Math.min(SLIDES.length-1,i));
  const els=slideEls();
  els[cur]?.classList.remove('is-active');
  cur=i;
  const el=els[cur]; el.classList.add('is-active');
  const ep=SLIDES[cur].ep; app.dataset.ep=ep;
  document.querySelectorAll('.ep-tab').forEach(t=>t.classList.toggle('is-active',+t.dataset.ep===ep));
  updMeter(); updDots(); initInteractions(el,SLIDES[cur]);
  requestAnimationFrame(()=>checkOver(el));
}
function checkOver(el){ const inner=el.querySelector('.slide-inner'); if(inner) el.classList.toggle('is-over', inner.offsetHeight > el.clientHeight-90); }
function next(){ go(cur+1); } function prev(){ go(cur-1); }
function firstOfEp(ep){ return SLIDES.findIndex(s=>s.ep===ep); }

function updMeter(){
  const p=(cur)/(SLIDES.length-1);
  document.getElementById('freqFill').style.setProperty('--p',(8+p*92)+'%');
  document.getElementById('freqLabel').textContent=(88.0+p*20).toFixed(1);
}
function buildDots(){ document.getElementById('pageDots').innerHTML=`<span class="cur">01</span> / ${SLIDES.length}`; }
function updDots(){ const c=document.querySelector('#pageDots .cur'); if(c)c.textContent=String(cur+1).padStart(2,'0'); }

/* 地圖 */
function buildMap(){
  const b=document.getElementById('mapBody');
  const eps=[1,2].map(ep=>{
    const names={1:'EP1 · 偵測：你腦內的末日頻率',2:'EP2 · 發射：成為自己的電台'};
    const nodes=SLIDES.map((s,i)=>({s,i})).filter(x=>x.s.ep===ep);
    return `<div class="map-ep" data-ep="${ep}"><div class="et">${names[ep]}</div><div class="map-nodes">${nodes.map(({s,i})=>{
      const label=s.title?s.title.replace(/<br>/g,''):(s.q?s.q.replace(/<[^>]+>/g,''):s.dno||'');
      const tag=s.badge?'🎙 ':(s.type==='story'?'❤ ':'');
      return `<button class="mnode" data-i="${i}"><span class="mi">${String(i+1).padStart(2,'0')}</span><span>${tag}${label}</span></button>`;
    }).join('')}</div></div>`;
  }).join('');
  b.innerHTML=eps;
  b.querySelectorAll('.mnode').forEach(n=>n.onclick=()=>{go(+n.dataset.i);closeMap();});
}
const mapOv=document.getElementById('mapOverlay');
function openMap(){ mapOv.hidden=false; mapOv.querySelectorAll('.mnode').forEach((n,i)=>n.classList.toggle('act',+n.dataset.i===cur)); }
function closeMap(){ mapOv.hidden=true; }

/* ---------- 互動初始化（每次進頁） ---------- */
function initInteractions(el,s){
  if(s.type==='chat'){
    const bubs=[...el.querySelectorAll('.bub')]; let shown=0;
    const tip=el.querySelector('.chat-tap');
    const reveal=()=>{ if(shown<bubs.length){ bubs[shown].classList.add('show'); shown++; bubs[shown-1].scrollIntoView({block:'nearest',behavior:'smooth'}); }
      if(shown>=bubs.length&&tip) tip.textContent='▸ 訊號，全部收到了'; };
    if(!el.dataset.wired){ el.dataset.wired=1; el.addEventListener('click',(e)=>{ if(e.target.closest('.nav-arrow'))return; reveal(); }); }
    bubs.forEach(b=>b.classList.remove('show')); shown=0; reveal();
  }
  if(s.type==='scan'&&!el.dataset.wired){ el.dataset.wired=1;
    const chans=el.querySelectorAll('.chan'), rng=el.querySelector('input'), rv=el.querySelector('.rv'), out=el.querySelector('.scan-out');
    let pick=null;
    chans.forEach(c=>c.onclick=()=>{ chans.forEach(x=>x.classList.remove('sel')); c.classList.add('sel'); pick=c; upd(); });
    rng.oninput=()=>{ rv.textContent=rng.value; upd(); };
    function upd(){ if(pick){ const lvl=+rng.value; const t=lvl>=7?'訊號很強——但記得，這只是其中一個頻道。':lvl>=4?'收到了。先確認來源，等一下我們學怎麼轉台。':'不錯，雜訊還在可控範圍。'; out.innerHTML=`你鎖定了 <span class="hl-red">${pick.querySelector('.fm').textContent}</span>，音量 ${lvl}/10。<br>${t}`; checkOver(el); } }
  }
  if(s.type==='ch4'&&!el.dataset.wired){ el.dataset.wired=1;
    const cs=el.querySelectorAll('.c'); cs.forEach(c=>c.onclick=()=>{ cs.forEach(x=>x.classList.remove('sel')); c.classList.add('sel'); });
  }
  if(s.type==='breath'&&!el.dataset.wired){ el.dataset.wired=1;
    const orb=el.querySelector('.breath-orb'), btn=el.querySelector('.breath-btn'); let timer=null,running=false;
    btn.onclick=()=>{ if(running){ stop(); return; } running=true; btn.textContent='■ 停止'; cycle(); };
    function cycle(){ let phase=0; const steps=[['吸氣','in',4000],['屏息','',1000],['吐氣','out',6000]];
      const run=()=>{ const[txt,cls,dur]=steps[phase]; orb.textContent=txt; orb.classList.remove('in','out'); if(cls)orb.classList.add(cls); timer=setTimeout(()=>{phase=(phase+1)%steps.length;run();},dur); };
      run(); }
    function stop(){ running=false; clearTimeout(timer); orb.classList.remove('in','out'); orb.textContent='準備'; btn.textContent='▸ 開始呼吸'; }
    el._stopBreath=stop;
  }
  // 離開頁時停止呼吸
  slideEls().forEach(o=>{ if(o!==el&&o._stopBreath) o._stopBreath(); });
}

/* ---------- 綁定 ---------- */
function wire(){
  document.getElementById('nextBtn').onclick=next;
  document.getElementById('prevBtn').onclick=prev;
  document.getElementById('mapBtn').onclick=openMap;
  document.getElementById('mapClose').onclick=closeMap;
  document.querySelectorAll('.ep-tab').forEach(t=>t.onclick=()=>go(firstOfEp(+t.dataset.ep)));
  document.addEventListener('keydown',e=>{
    if(!mapOv.hidden){ if(e.key==='Escape')closeMap(); return; }
    if(e.key==='ArrowRight'||e.key===' '){e.preventDefault();next();}
    if(e.key==='ArrowLeft')prev();
    if(e.key==='Escape')openMap();
  });
  // 觸控滑動
  let x0=null,y0=null;
  stage.addEventListener('touchstart',e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY;},{passive:true});
  stage.addEventListener('touchend',e=>{ if(x0===null)return; const dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;
    if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)){ dx<0?next():prev(); } x0=null; },{passive:true});
}

/* ---------- 啟動 ---------- */
document.getElementById('enterBtn').onclick=()=>{
  const boot=document.getElementById('boot'); boot.classList.add('gone');
  app.hidden=false; setTimeout(()=>{boot.style.display='none';stage.focus();},800);
};
mount();
