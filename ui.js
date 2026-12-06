/* ============================================================
 * 字轨 · 菜单与界面模块
 * 从 index.html 拆出。顶层函数声明提升，跨脚本共享全局作用域。
 * ============================================================ */
"use strict";

/* ================= 菜单 ================= */
function selectStage(i){
  S.stage=i;
  // 关卡只决定「打什么」，不决定「用谁、用什么字」。
  // 角色与字在菜单里自由挑：角色看通关解锁，字看墨玉购买。
  if(!S.job || !jobOpen(S.job.key)) S.job=JOB[jobPickOf()]||JOB.ren;
  refreshOwned();
  if(!S.zi || S.owned.indexOf(S.zi.key)<0) S.zi=ZI[S.owned[0]]||ZI.sword;
  menuZi=S.zi.key;
  S.menuMsg='';
}
function jobPickOf(){ return (S.jobPick && jobOpen(S.jobPick))?S.jobPick:'ren'; }
/* 武器跟着人走：人只用人的四把、鬼只用鬼的三把、兽只用兽的三把。
   关卡不限制角色和字，但角色一选定，字池就锁在他那一套里。 */
function ensureStyle(){
  const list=shiList();
  if(list.indexOf(S.style)<0) S.style=list[0];
}
function refreshOwned(){
  if(!S.job || !jobOpen(S.job.key)) S.job=JOB[jobPickOf()]||JOB.ren;
  const list=S.job.zi;
  S.owned=list.filter(function(k){ return ziOpen(k); });
  ensureStyle();
  if(!S.owned.length){ S.borrow=list[0]; S.owned=[list[0]]; }
  else S.borrow=null;
  if(S.zi && S.owned.indexOf(S.zi.key)<0) S.zi=ZI[S.owned[0]]||ZI.sword;
}
/* ================= 菜单：分页 =================
   一页只放四块：一句说明、一组卡、一块详情、一块状态/提示。
   以后要加东西，先想清楚它归哪一页——放不下就说明这页该再拆。 */
/* 角色·字不再做常驻页签：关卡页只挑关卡，挑好由底部「去 选 人」进那一步。
   pageRole() 保留为流程内的一步，但不占顶部标签。 */
let menuPage='stage';
let menuZi='sword';
let introSel='role:ren';   // 介绍页当前看谁：role:key / zi:key
/* 返回栈：只在页签之间穿行时压栈。「入局」不算一步，所以返回不会退回上一局 */
const menuHistory=[];
const pageIdx={stage:0,role:0,zi:0,se:0,rogue:0,intro:0};
let menuTapKey=null;
function gotoMenuPage(key,record){
  if(menuPage===key) return;
  closeBuyDlg();
  if(record) menuHistory.push(menuPage);
  menuPage=key; S.menuMsg=''; buildMenu();
}
/* 返回：从栈里退一页。栈空就把按钮藏掉，不给人一个点了没反应的键 */
function backMenuPage(){
  if(!menuHistory.length) return;
  closeBuyDlg();
  const k=menuHistory.pop();
  SFX.uiTap(); menuPage=k; S.menuMsg=''; buildMenu();
}
function tapCard(){
  if(!menuTapKey) return;
  const el=document.querySelector('#pageBody [data-sel="'+menuTapKey+'"]');
  if(el){ el.classList.remove('tap'); void el.offsetWidth; el.classList.add('tap'); }
  menuTapKey=null;
}
function paintConfirm(sv){
  const el=document.getElementById('confirmSel'); if(!el) return;
  const st=stageOf(S.stage);
  const stageTxt=st?(st.no?('第 '+st.no+' 关 · '+st.title):('教学 · '+st.title)):'自由练习';
  // 关卡页只管选关卡：点卡片只选中，不跳页；挑好再点「去 选 人」。
  if(menuPage==='stage'){
    el.innerHTML='已选 <b>'+stageTxt+'</b>'+
      (S.menuMsg?('<br><span style="color:#b23a2f">'+S.menuMsg+'</span>'):
        '<br><span class="k">可以继续点卡片换关卡 · 挑好了点下面的「去 选 人」</span>');
    return;
  }
  el.innerHTML='已选 <b>'+stageTxt+'</b>　<span class="k">角色</span> <b>'+S.job.name+'·'+S.job.script+'</b>'+
    '　<span class="k">字</span> <b>'+S.zi.name+'</b>　<span class="k">色</span> <b style="color:'+S.se.hex+'">'+S.se.name+'</b>'+
    (S.menuMsg?('<br><span style="color:#b23a2f">'+S.menuMsg+'</span>'):
      '<br><span class="k">点「入 局」开始 · 页签切换，‹ 返 回 退一页</span>');
}
function paintSfx(){
  const b=document.getElementById('sfxBtn'); if(!b) return;
  b.textContent=sfxOn?'音 效 · 开':'音 效 · 关';
  b.classList.toggle('on',sfxOn); b.classList.toggle('off',!sfxOn);
}
function addPager(body,key,pages){
  if(pages<=1) return;
  const p=pgEl(body,'pager');
  const prev=document.createElement('button');
  prev.className='pg'; prev.textContent='‹'; prev.disabled=pageIdx[key]<=0;
  prev.onclick=()=>{ if(pageIdx[key]>0){ SFX.uiTap(); pageIdx[key]--; buildMenu(); } };
  p.appendChild(prev);
  const dots=document.createElement('div'); dots.className='dots';
  for(let i=0;i<pages;i++){
    const d=document.createElement('i');
    d.className='dot'+(i===pageIdx[key]?' on':'');
    d.title='第 '+(i+1)+' 页';
    d.onclick=()=>{ if(i===pageIdx[key]) return; SFX.uiTap(); pageIdx[key]=i; buildMenu(); };
    dots.appendChild(d);
  }
  p.appendChild(dots);
  const next=document.createElement('button');
  next.className='pg'; next.textContent='›'; next.disabled=pageIdx[key]>=pages-1;
  next.onclick=()=>{ if(pageIdx[key]<pages-1){ SFX.uiTap(); pageIdx[key]++; buildMenu(); } };
  p.appendChild(next);
}

function pgEl(body,cls,html){
  const d=document.createElement('div');
  d.className=cls;
  if(html!==undefined) d.innerHTML=html;
  body.appendChild(d);
  return d;
}
function comboLine(sv){
  const st=stageOf(S.stage);
  const achN=ACH.filter(a=>sv.ach['got_'+a.k]).length;
  return (S.menuMsg?('<b style="color:#b23a2f">'+S.menuMsg+'</b>　'):'')+
    (st?('第 '+st.no+' 关 · '+st.title):'自由练习')+
    '　色 '+S.se.name+'　成就 '+achN+'/'+ACH.length+'　累计破敌 '+sv.kills+
    '<br>点＝普攻（命中回墨，0.16 秒一次）　按住＝蓄力：破式 6墨·伤害×1.4／必杀 20墨·大形态'+
    '<br>技能键＝短按招一 / 长按蓄力放招二　换＝短按换式 / 长按换字　<b style="color:#b23a2f">大招键＝专属大招（'+Math.round(ultCost())+'墨 / '+ULT_CD+'秒）</b>';
}

function buildMenu(){
  // 重建 DOM 前记下滚动位置：点一张卡不该把人弹回顶部。
  // 列容器是 #menu（纵向），横滑行是 .row.scroll（横向），两者都要保。
  const ov=document.getElementById('menu');
  const keepTop=ov?ov.scrollTop:0;
  const keepLefts=Array.prototype.map.call(
    document.querySelectorAll('#pageBody .row.scroll'),function(el){ return el.scrollLeft; });
  const sv=loadSave();
  document.getElementById('jadeNum').textContent=sv.jade;
  sfxOn=sv.sfx!==false; paintSfx();

  const tabs=document.getElementById('tabs');
  tabs.innerHTML='';
  for(const pg of MENU_PAGES){
    const d=document.createElement('div');
    d.className='tab'+(menuPage===pg.key?' on':'');
    d.textContent=pg.name;
    d.onclick=()=>gotoMenuPage(pg.key,true);
    tabs.appendChild(d);
  }

  const body=document.getElementById('pageBody');
  const side=document.getElementById('pageSide');
  body.innerHTML=''; side.innerHTML='';
  if(menuPage==='role'||menuPage==='zi') pageRole(body,side,sv);
  else if(menuPage==='se') pageSe(body,side,sv);
  else if(menuPage==='rogue') pageRogue(body,side,sv);
  else if(menuPage==='intro') pageIntro(body,side,sv);
  else pageStage(body,side,sv);

  document.getElementById('comboTip').innerHTML=comboLine(sv);
  paintConfirm(sv);
  document.getElementById('backBtn').classList.toggle('hidden',menuHistory.length===0);
  // 关卡页不给出「入局」：先挑人和武器，选完那一步才有入局键
  document.getElementById('startBtn').textContent=(menuPage==='stage')?'去 选 人 ›':'入 局';
  tapCard();
  fitMenu();
  function restoreScroll(){
    if(!ov || ov.classList.contains('hidden')) return;
    ov.scrollTop=keepTop;
    const rows=document.querySelectorAll('#pageBody .row.scroll');
    for(let i=0;i<rows.length && i<keepLefts.length;i++) rows[i].scrollLeft=keepLefts[i];
  }
  restoreScroll();
  // 首帧字体/换行还没稳，scrollHeight 会偏小；下一帧再量一次，避免底部被切
  requestAnimationFrame(function(){
    if(!document.getElementById('menu').classList.contains('hidden')){
      fitMenu(); restoreScroll();
    }
  });
}

/* ---------- 页一：关卡 ---------- */
function pageStage(body,side,sv){
  pgEl(body,'pghint','先选关卡定「打什么」，<b>点卡片只是选中，不会跳走</b>；挑好了再点下面的「去 选 人」，到下一步挑人和武器。角色靠通关解锁，字用墨玉买。');
  const cards=[];
  // 教学关永远排第一个，也永远开着：新手进来第一件事就是学会四件事
  {
    const d=document.createElement('div');
    d.className='card mini'+(S.stage===-1?' on':'');
    d.innerHTML='<div class="g">序</div>'+
      '<div class="n">执 笔　<span class="tag">教学</span></div>'+
      '<div class="d">走 打 换 必杀<br>两波 · 一分钟<br><span style="color:#4a463f">从这里开始</span></div>';
    d.setAttribute('data-sel','stage:-1');
    d.onclick=()=>{
      SFX.uiTap(); selectStage(-1); menuTapKey=d.getAttribute('data-sel');
      buildMenu();   // 只选中关卡，留在关卡页继续挑；进选人由底部按钮决定
    };
    cards.push(d);
  }
  for(let i=0;i<=STAGE_DEF.length;i++){
    const st=stageOf(i);
    const open=stageOpen(i);
    const d=document.createElement('div');
    if(!st){
      d.className='card mini'+(S.stage===i?' on':'');
      d.innerHTML='<div class="g">练</div>'+
        '<div class="n">自由练习</div>'+
        '<div class="d">九波连打<br>字按已解锁<br>随便试</div>';
      d.setAttribute('data-sel','stage:'+i);
      d.onclick=()=>{
        SFX.uiTap(); selectStage(i); menuTapKey=d.getAttribute('data-sel');
        buildMenu();   // 只选中关卡，留在关卡页继续挑
      };
      cards.push(d);
      continue;
    }
    const done=sv.cleared[i], best=sv.best[i];
    const feat=st.waves.length+' 波 · '+st.type;
    let stat, sc;
    if(done){ stat='已破　残血 '+(best===null||best===undefined?'—':best); sc='#b23a2f'; }
    else if(open){ stat='可挑战'; sc='#4a463f'; }
    else { stat='需先破 第 '+(st.no-1)+' 关'; sc='#a5a097'; }
    d.className='card stage'+(S.stage===i?' on':'')+(open?'':' locked');
    d.setAttribute('data-sel','stage:'+i);
    d.innerHTML='<div class="g">第 '+st.no+' 关<span>'+st.title+'</span></div>'+
      '<div class="n">'+feat+'</div>'+
      '<div class="d">'+st.sub+'<br><span style="color:'+sc+'">'+stat+'</span></div>';
      d.onclick=()=>{
        if(!open){ SFX.noInk(); S.menuMsg='第 '+st.no+' 关要先破第 '+(st.no-1)+' 关'; buildMenu(); return; }
        SFX.uiTap(); selectStage(i); menuTapKey=d.getAttribute('data-sel');
        buildMenu();   // 只选中关卡，留在关卡页继续挑
      };
    cards.push(d);
  }

  // 一页四张：十张卡全铺开太挤，分页之后一屏能看清每张的状态
  const per=4, pages=Math.max(1,Math.ceil(cards.length/per));
  if(pageIdx.stage>=pages) pageIdx.stage=pages-1;
  const row=pgEl(body,'row');
  for(let i=pageIdx.stage*per;i<Math.min(cards.length,(pageIdx.stage+1)*per);i++) row.appendChild(cards[i]);
  addPager(body,'stage',pages);

  const st=stageOf(S.stage);
  if(st){
    const j=JOB[st.job];
    pgEl(side,'detail',
      '<b>'+(st.no?('第 '+st.no+' 关　'+st.title):('教 学 关　'+st.title))+'</b>　<span class="k">'+st.type+'</span><br>'+
      '波数 <b>'+st.waves.length+'</b>'+

      '<span class="k">这里只定打什么；选好后点「去 选 人」，人和武器在下一步挑。</span><br>'+
      '<span class="k">'+st.tip+'</span>');
  }else{
    pgEl(side,'detail',
      '<b>自由练习</b>　九波连打，用<b>已解锁</b>的字随便试。<br>'+
      '<span class="k">这里不计关卡进度，但一样给墨玉；角色和武器在下一步选。</span>');
  }
  const doneN=sv.cleared.filter(Boolean).length;
  const nextIdx=STAGE_DEF.findIndex((q,idx)=>!sv.cleared[idx]);
  pgEl(side,'detail',
    '<b>进度</b>　已破 '+doneN+' / '+STAGE_DEF.length+' 关'+
    (nextIdx>=0
      ? ('　<span class="k">下一关：第 '+STAGE_DEF[nextIdx].no+' 关 '+STAGE_DEF[nextIdx].title+'</span>')
      : '　<span class="k">全破了，点「去 选 人」把没买的字补齐</span>'));
}

/* ---------- 页二：角色 ---------- */
function pageRole(body,side,sv){
  pgEl(body,'pghint','<b>先点角色，他的字就在下面展开。</b>人只用人的武器，鬼兽同理；角色靠破关解锁，字用墨玉买。');
  const row=pgEl(body,'row');
  for(const k of JOB_ORDER){
    const j=JOB[k];
    const r=jobReq(k);
    const on=(S.job&&S.job.key===k);
    const d=document.createElement('div');
    d.className='card role'+(on?' on':'')+(r.ok?'':' locked');
    d.setAttribute('data-sel','role:'+k);
    d.innerHTML='<div class="g">'+j.name+'<span style="font-size:11px;color:#8c877c;margin-left:5px">'+j.script+'</span></div>'+
      '<div class="n">'+j.tag+'</div>'+
      '<div class="d">'+j.rule+'<br>'+(r.ok?(on?'本局在用':'点一下换他'):r.txt)+'</div>';
    d.onclick=()=>{
      if(!r.ok){ SFX.noInk(); S.menuMsg='「'+j.name+'」要'+r.txt; buildMenu(); return; }
      SFX.uiTap();
      S.jobPick=k; S.job=j; menuTapKey=d.getAttribute('data-sel');
      refreshOwned();
      // 换人后默认看他的第一把字，免得详情还停在别的角色那把
      if(j.zi.indexOf(menuZi)<0) menuZi=j.zi[0];
      S.menuMsg='已换「'+j.name+'」· 下面展开他的字';
      buildMenu();
    };
    row.appendChild(d);
  }

  // 选中角色的字：直接跟着角色展开，不再单独占一个页签
  const j=S.job;
  if(j.zi.indexOf(menuZi)<0) menuZi=j.zi[0];
  pgEl(body,'sec','「'+j.name+'」的武器 · 点一下选用 / 解锁');
  const ziRow=pgEl(body,'row scroll center');
  for(const k of j.zi){
    const z=ZI[k];
    const owned=ziOpen(k);
    const u=ZI_UNLOCK[k]||{cost:0};
    const req=ziReq(k);
    const avail=S.owned.indexOf(k)>=0;
    const canBuy=req.ok&&sv.jade>=(u.cost||0);
    const d=document.createElement('div');
    d.className='chip2'+(owned?'':' locked')+(avail?' on':'')+(canBuy?' buyable':'')+(menuZi===k?' pick':'');
    d.setAttribute('data-sel','zi:'+k);
    const zh=ZI_HEX[k]||'#4a463f';
    d.style.borderColor=rgba(zh,menuZi===k?0.95:0.42);
    d.style.background=menuZi===k?rgba(zh,0.16):'';
    let c3;
    if(owned) c3=(avail?'已买 · 本局可用':'已买 · 点一下换上');
    else if(!req.ok) c3=req.txt;
    else if(canBuy) c3='点我解锁';
    else c3='墨玉不够';
    d.innerHTML='<div class="ziBar" style="background:'+zh+'"></div>'+
      '<div class="c1">'+z.name+'<i>'+z.radical+'　'+z.body+'</i>'+(menuZi===k?'<b class="ziPick">✓</b>':'')+'</div>'+
      '<div class="c2">'+z.tag+'</div>'+
      '<div class="c3'+(owned?' on':'')+'">'+c3+'</div>'+
      (owned?'':'<div class="buy">'+(u.cost?('墨玉 '+u.cost):'免费')+'</div>');
    d.title=z.desc;
    d.onclick=()=>{
      menuZi=k; menuTapKey=d.getAttribute('data-sel');
      if(owned){
        SFX.uiTap();
        if(avail){ S.zi=z; S.menuMsg='已选「'+z.name+'」'; }
        else S.menuMsg='「'+z.name+'」是'+j.name+'的字，点角色卡换他上场';
        buildMenu(); return;
      }
      if(!req.ok){ SFX.noInk(); S.menuMsg='「'+z.name+'」还差：'+req.txt; buildMenu(); return; }
      if(sv.jade<(u.cost||0)){ SFX.noInk(); S.menuMsg='墨玉不够，还差 '+(u.cost-sv.jade); buildMenu(); return; }
      openBuyDlg(k);   // 沿用解锁确认，确认后才扣墨玉
    };
    ziRow.appendChild(d);
  }

  const z=ZI[menuZi]||ZI[j.zi[0]]||ZI.sword;
  const req=ziReq(menuZi), u=ZI_UNLOCK[menuZi]||{cost:0}, owned=ziOpen(menuZi);
  const rr=REACH[menuZi]||{p:0.3,b:0.5};
  pgEl(side,'detail',
    '<b>'+j.name+' · '+j.script+'</b>　'+j.tag+'　<span class="k">'+j.rule+'</span><br>'+
    j.desc+'<br><span class="k">换角色就只能换他这一套字，关卡不干涉。</span>');
  pgEl(side,'detail',
    '<b>'+z.name+'</b>　'+z.radical+'　'+z.body+'身　'+z.tag+'<br>'+
    z.desc+'<br>'+
    '<span class="k">射程 '+Math.round(rr.p*100)+'%（长按 '+Math.round(rr.b*100)+'%）　墨耗 ×'+z.costMul.toFixed(2)+'</span>　'+
    (owned?'<b style="color:#b23a2f">已解锁</b>':('<span class="k">解锁：'+req.txt+'　墨玉 '+u.cost+'</span>')));

  const locked=JOB_ORDER.filter(k=>!jobOpen(k));
  pgEl(side,'detail', locked.length
    ? ('<b>还没开的角色</b>　'+locked.map(k=>JOB[k].name+'（'+jobReq(k).txt+'）').join('　')+
       '<br><span class="k">角色不用花墨玉，破到那一关就有。</span>')
    : ('<b>三个角色都开了</b><br><span class="k">任何关卡都能在这里换人，换完直接入局。</span>'));
}

/* 字库已并入选人那一步：这个别名只为了兼容 ?page=zi 这类旧链接 */
function pageZi(body,side,sv){ pageRole(body,side,sv); }

/* ---------- 页四：色 ---------- */
function pageSe(body,side,sv){
  pgEl(body,'pghint','色<b>改规则，不改数值</b>：朱把穿透按部首数堆起来，青让墨渍越铺越宽，黄让爆点越装越多，墨把命中变成砸晕。');
  const row=pgEl(body,'row');
  for(const k in SE){
    const c=SE[k];
    const d=document.createElement('div');
    d.className='chip2 se'+(k===S.se.key?' on':'');
    d.setAttribute('data-sel','se:'+k);
    d.style.borderColor=(k===S.se.key)?c.hex:'#d9d4c9';
    // 色卡整块染上自己的颜色：以前只有一小块色点，整页看着还是黑白
    d.style.background=rgba(c.hex,(k===S.se.key)?0.22:0.11);
    d.innerHTML='<div class="c1" style="color:'+c.hex+'"><span class="swatch" style="background:'+c.hex+'"></span>'+c.name+'<i>'+c.tag+'</i></div>'+
      '<div class="c2">'+c.desc+'</div>';
    d.onclick=()=>{ SFX.uiTap(); S.se=c; menuTapKey=d.getAttribute('data-sel'); buildMenu(); };
    row.appendChild(d);
  }

  pgEl(side,'detail','<b>共鸣与合体</b><br>'+
    '<b>共鸣</b>＝色×部首，4 色 × 6 部首共 <b>24 对</b>，每对一条新规则：<br>'+
    ['zhu','qing','huang','mo'].map(function(sk){
      const s=SE[sk];
      return '<b style="color:'+s.hex+'">'+s.name+'</b>　'+
        RESONANCE.filter(function(r){return r.se===sk;}).map(function(r){
          return '<span title="'+r.txt+'">'+r.name+'</span>';
        }).join(' · ');
    }).join('<br>')+
    '<br><b>合体</b>＝两味部首凑齐，再长一条规则：'+
    '<br><span class="k">共鸣＋合体＋字，配出来的这一套还有自己的名字（见「当前构筑」）。</span>');

  const RS=resonance();
  const list=radList();
  pgEl(side,'detail','<b>当前构筑</b>　色 · <b style="color:'+S.se.hex+'">'+S.se.name+'</b>'+
    '　部首 '+ (list.length?list.map(k=>'<b style="color:'+RADICALS[k].hex+'">'+RADICALS[k].name+'</b>').join('·') : '<span class="k">（空）</span>')+
    '<br>'+(RS
      ? ('共鸣 <b style="color:'+RADICALS[RESONANCE.filter(r=>r.name===RS.name)[0].rad].hex+'">'+RS.name+'</b>　'+RS.txt)
      : '<span class="k">还没凑成共鸣——色和部首要在局内同时拿到才算。</span>')+
    (buildName()?('<br><b>这套叫「'+buildName()+'」</b>　'+S.se.name+' × '+S.zi.name+'，共鸣凑齐后连招式都换了个名字。'):'')+
    '<br><span class="k">部首是局内长出来的，色是局外选的。</span>');
}

/* ---------- 页五：无尽（无限波 + 每三层字谜碑） ---------- */
function startRogue(){
  closeBuyDlg();
  refreshOwned();                            // 用页内选好的角色与字，不继承上一关
  S.rogue=true; S.stage=STAGE_DEF.length;    // 走自由练习的空 stage，波次/血量由 rogueScale 接管
  document.getElementById('menu').classList.add('hidden');
  document.getElementById('result').classList.add('hidden');
  requestLandscape();
  startGame(); audio();
  SFX.stageClear();
}
function pageRogue(body,side,sv){
  pgEl(body,'pghint','<b>先选角色和字，再入局。</b>无尽没有关卡限制，一直打到死为止；每清一层挑一个部首强化，越深怪越硬。');
  // 角色卡：和选人页同一套，点了直接换人
  const row=pgEl(body,'row');
  for(const k of JOB_ORDER){
    const jb=JOB[k], r=jobReq(k);
    const on=(S.job&&S.job.key===k);
    const d=document.createElement('div');
    d.className='card role'+(on?' on':'')+(r.ok?'':' locked');
    d.setAttribute('data-sel','role:'+k);
    d.innerHTML='<div class="g">'+jb.name+'<span style="font-size:11px;color:#8c877c;margin-left:5px">'+jb.script+'</span></div>'+
      '<div class="n">'+jb.tag+'</div>'+
      '<div class="d">'+jb.rule+'<br>'+(r.ok?(on?'本局在用':'点一下换他'):r.txt)+'</div>';
    d.onclick=()=>{
      if(!r.ok){ SFX.noInk(); S.menuMsg='「'+jb.name+'」要'+r.txt; buildMenu(); return; }
      SFX.uiTap();
      S.jobPick=k; S.job=jb; menuTapKey=d.getAttribute('data-sel');
      refreshOwned();
      if(jb.zi.indexOf(menuZi)<0) menuZi=jb.zi[0];
      S.zi=ZI[menuZi]||ZI[jb.zi[0]];
      S.menuMsg='已换「'+jb.name+'」· 下面展开他的字';
      buildMenu();
    };
    row.appendChild(d);
  }
  // 字：只列当前角色已解锁的，点一下换上
  const jb=S.job;
  if(jb.zi.indexOf(menuZi)<0) menuZi=jb.zi[0];
  pgEl(body,'sec','「'+jb.name+'」的武器 · 点一下换上');
  const ziRow=pgEl(body,'row scroll center');
  for(const k of jb.zi){
    const z=ZI[k], owned=ziOpen(k), avail=S.owned.indexOf(k)>=0;
    const d=document.createElement('div');
    d.className='chip2'+(owned?'':' locked')+(avail?' on':'')+(menuZi===k?' pick':'');
    d.setAttribute('data-sel','zi:'+k);
    const zh=ZI_HEX[k]||'#4a463f';
    d.style.borderColor=rgba(zh,menuZi===k?0.95:0.42);
    d.style.background=menuZi===k?rgba(zh,0.16):'';
    d.innerHTML='<div class="ziBar" style="background:'+zh+'"></div>'+
      '<div class="c1">'+z.name+'<i>'+z.radical+'　'+z.body+'</i>'+(menuZi===k?'<b class="ziPick">✓</b>':'')+'</div>'+
      '<div class="c2">'+z.tag+'</div>'+
      '<div class="c3'+(owned?' on':'')+'">'+(owned?(avail?'本局在用':'点一下换上'):'还没解锁 · 去关卡页买')+'</div>';
    d.title=z.desc;
    d.onclick=()=>{
      if(!owned){ SFX.noInk(); S.menuMsg='「'+z.name+'」还没解锁，去关卡页买'; buildMenu(); return; }
      SFX.uiTap(); menuZi=k; menuTapKey=d.getAttribute('data-sel');
      S.zi=z; S.menuMsg='已选「'+z.name+'」'; buildMenu();
    };
    ziRow.appendChild(d);
  }
  const z=ZI[menuZi]||ZI[jb.zi[0]]||ZI.sword;
  pgEl(side,'detail',
    '<b>'+jb.name+' · '+jb.script+'</b>　'+jb.tag+'<br>'+jb.desc+
    '<br><span class="k">'+jb.rule+'</span>');
  pgEl(side,'detail',
    '<b>'+z.name+'</b>　'+z.radical+'　'+z.body+'身　'+z.tag+'<br>'+z.desc+
    '<br><span class="k">最深纪录：'+sv.rogueBest+' 层　挑战 '+sv.rogueWin+' 次</span>');
  const b=document.createElement('button');
  b.className='btn'; b.textContent='入 局 · 无 尽';
  b.onclick=()=>{ SFX.uiTap(); startRogue(); };
  body.appendChild(b);
}

/* ---------- 页六：介绍（角色与武器，都用大白话） ---------- */
function pageIntro(body,side,sv){
  pgEl(body,'pghint','这里把<b>三个角色</b>和<b>十把武器</b>用大白话讲清楚。点卡片看详细说明。');
  const sel=introSel.split(':');
  const curType=sel[0], curKey=sel[1];

  const rrow=pgEl(body,'row');
  for(const k of JOB_ORDER){
    const j=JOB[k];
    const d=document.createElement('div');
    d.className='card role'+((curType==='role'&&curKey===k)?' on':'');
    d.setAttribute('data-sel','intro:role:'+k);
    d.innerHTML='<div class="g">'+j.name+'<span style="font-size:11px;color:#8c877c;margin-left:5px">'+j.script+'</span></div>'+
      '<div class="n">'+j.tag+'</div>'+
      '<div class="d">'+j.rule+'</div>';
    d.onclick=()=>{ SFX.uiTap(); introSel='role:'+k; menuTapKey=d.getAttribute('data-sel'); buildMenu(); };
    rrow.appendChild(d);
  }

  pgEl(body,'sec','武 器 · 点一下看它怎么打');
  const wrow=pgEl(body,'row scroll');
  for(const jk of JOB_ORDER){
    const jb=JOB[jk];
    const sep=document.createElement('div');
    sep.className='zsep'; sep.style.setProperty('--jc',JOB_HEX[jk]||'#4a463f');
    sep.innerHTML='<div class="jt">'+jb.name+'</div><div class="js">'+jb.script+'</div>';
    wrow.appendChild(sep);
    for(const k of jb.zi){
      const z=ZI[k];
      const d=document.createElement('div');
      d.className='chip2'+((curType==='zi'&&curKey===k)?' on':'');
      d.setAttribute('data-sel','intro:zi:'+k);
      d.innerHTML='<div class="c1">'+z.name+'<i>'+z.radical+'</i></div>'+
        '<div class="c2">'+z.tag+'</div>'+
        '<div class="c3 on">'+jb.name+'的武器</div>';
      d.onclick=()=>{ SFX.uiTap(); introSel='zi:'+k; menuTapKey=d.getAttribute('data-sel'); buildMenu(); };
      wrow.appendChild(d);
    }
  }

  if(curType==='zi'&&ZI[curKey]){
    const z=ZI[curKey];
    const jk=JOB_ORDER.filter(k=>JOB[k].zi.indexOf(curKey)>=0)[0]||'ren';
    pgEl(side,'detail',
      '<b>'+z.name+'</b>　'+z.radical+'　'+JOB[jk].name+'的武器　'+z.body+'身<br>'+
      '<span style="color:#141412">'+z.desc+'</span><br>'+
      '<span class="k">特点：'+z.tag+'　墨耗 ×'+z.costMul.toFixed(2)+'</span>');
  }else{
    const j=JOB[curKey]||JOB.ren;
    pgEl(side,'detail',
      '<b>'+j.name+' · '+j.script+'</b>　'+j.tag+'<br>'+
      '<span style="color:#141412">'+j.desc+'</span><br>'+
      '<span class="k">'+j.rule+'</span><br>'+
      '专属武器：'+j.zi.map(k=>ZI[k].name).join(' · ')+
      '<br><span class="k">破关开出角色，武器还要进选择环节用墨玉买。</span>');
  }
  pgEl(side,'detail',
    '<b>入门三步</b><br>'+
    '① 点＝普攻，命中回墨；按住＝破式／必杀；大招键＝专属大招。<br>'+
    '② 步法轮盘移动，画直线／弧／波／圈四种轨迹，攻击就按你画的形状走。<br>'+
    '③ 部首在局内长出来。装哪个位置决定「什么时候生效」，装哪个部首决定「生效什么」。');
  pgEl(side,'detail',
    '<b>每个角色都是一套技能组：主动 + 被动</b><br>'+
    '主动＝你画的四式轨迹，攻击按形状走；被动＝本能，部首附在身上自己出手，不按键也会打。<br>'+
    '人「盖印」隔一会盖一枚方印；鬼「游魂」一分为二飘去两点；兽「骨刺」贴身自动扑咬、狂兽时更快。<br>'+
    '<span class="k">所以就算你只顾走位，三个职业也会按各自的打法自己输出——不再千篇一律。</span>');
  pgEl(side,'detail',
    '<b>你打的是「写坏的字」</b><br>'+
    '缺笔字（少一画）、叠笔字（堆成一团）、飞白字（丝丝断笔）、破音字（裂成两半）、补笔字（给同伴补笔画）、碑砚字（刻进石头）、重影字（拖着虚影）。<br>'+
    '<span class="k">你用工整的好字，去盖掉这些坏字。</span>');
  pgEl(side,'detail',
    '<b>四个格子，装在哪差别很大</b><br>'+
    SLOT_ORDER.map(function(p){
      return '<b style="color:#b23a2f">'+SLOT_NAME[p]+' · '+SLOT_HINT[p]+'</b>　'+SLOT_DESC[p];
    }).join('<br>'));
}

/* ---------- 解锁武器：二次确认 ---------- */
let buyPending=null;
function closeBuyDlg(){
  buyPending=null;
  document.getElementById('buyDlg').classList.remove('show');
}
function openBuyDlg(k){
  const z=ZI[k], u=ZI_UNLOCK[k]||{cost:0}, sv=loadSave();
  buyPending=k;
  document.getElementById('dlgBody').innerHTML=
    '解锁「<b>'+z.name+'</b>」　'+z.tag+'<br>'+
    '<span class="k">'+z.desc+'</span><br>'+
    '花费 <b>墨玉 '+u.cost+'</b>　你现有 '+sv.jade+'　解锁后剩 '+Math.max(0,sv.jade-u.cost)+
    (u.txt?('<br>条件：'+u.txt):'');
  document.getElementById('buyDlg').classList.add('show');
  SFX.uiTap();
}
document.getElementById('buyNo').onclick=()=>{ SFX.uiTap(); closeBuyDlg(); };
document.getElementById('buyDlg').onclick=(e)=>{ if(e.target.id==='buyDlg') closeBuyDlg(); };
document.getElementById('buyYes').onclick=()=>{
  const k=buyPending; if(!k) return;
  // 确认时重新校验一遍，避免弹窗开着期间状态变了
  const sv=loadSave(), u=ZI_UNLOCK[k]||{cost:0}, r=ziReq(k);
  const u2=ZI_UNLOCK[k]||{};
  const jo=!u2.job||sv.job.indexOf(u2.job)>=0;
  if(!jo){ SFX.noInk(); S.menuMsg='「'+JOB[u2.job].name+'」这一套还没开'; closeBuyDlg(); buildMenu(); return; }
  if(!r.ok){ SFX.noInk(); S.menuMsg='「'+ZI[k].name+'」还差：'+r.txt; closeBuyDlg(); buildMenu(); return; }
  if(sv.jade<(u.cost||0)){ SFX.noInk(); S.menuMsg='墨玉不够，还差 '+((u.cost||0)-sv.jade); closeBuyDlg(); buildMenu(); return; }
  if(unlockZi(k)){
    closeBuyDlg(); SFX.rewardOpen(); refreshOwned();
    S.menuMsg='已解锁「'+ZI[k].name+'」'; buildMenu();
  }
};

document.getElementById('backBtn').onclick=backMenuPage;
document.getElementById('sfxBtn').onclick=()=>{
  const sv=loadSave();
  sv.sfx=(sv.sfx===false);
  writeSave(sv); sfxOn=sv.sfx; paintSfx();
  if(sfxOn) SFX.uiTap();
};
document.getElementById('startBtn').onclick=()=>{
  closeBuyDlg();
  // 关卡页只送人去选择环节，不给「选都没选就开打」留入口
  if(menuPage==='stage'){ SFX.uiTap(); gotoMenuPage('role',true); return; }
  S.rogue=false;   // 普通入局一定退出无尽模式
  document.getElementById('menu').classList.add('hidden');
  document.getElementById('result').classList.add('hidden');
  requestLandscape();
  startGame(); audio();
  SFX.stageClear();
};
function backToMenu(){
  SFX.uiTap();
  document.getElementById('result').classList.add('hidden');
  document.getElementById('battleMenuBtn').classList.add('hidden');
  document.getElementById('menu').classList.remove('hidden');
  S.mode='menu'; S.running=false; S.rogue=false;
  S.reward.open=false;
  S.ultShow=null; S.ultZoom=1;
  // 把局内按住的状态全松掉，否则回菜单后蓄力/摇杆还挂着
  S.atkBtn.hold=null; S.atkBtn.charging=false; S.atkBtn.charge=0;
  S.sw.hold=null; S.sw.longFired=false; S.ultBtn.hold=null;
  S.skillBtn.hold=null; S.skillBtn.t=0; S.skillBtn.longFired=false;
  S.joy.active=false; S.joy.kx=0; S.joy.ky=0;
  menuHistory.length=0; menuPage='stage'; pageIdx.stage=0;
  buildMenu();
}
document.getElementById('againBtn').onclick=backToMenu;
{
  const bb=document.getElementById('battleMenuBtn');
  let armed=0;
  bb.onclick=()=>{
    SFX.uiTap();
    const now=(typeof performance!=='undefined'?performance.now():Date.now());
    if(now-armed<2200){ backToMenu(); armed=0; bb.textContent='‹ 主 页'; return; }
    armed=now;
    bb.textContent='再 点 一 次 退 出';
    setTimeout(function(){
      if((typeof performance!=='undefined'?performance.now():Date.now())-armed>=2100) bb.textContent='‹ 主 页';
    },2200);
  };
}
document.getElementById('retryBtn').onclick=()=>{
  SFX.uiTap();
  document.getElementById('result').classList.add('hidden');
  requestLandscape();
  startGame(); audio();
};
document.getElementById('nextBtn').onclick=()=>{
  SFX.uiTap();
  document.getElementById('result').classList.add('hidden');
  if(S.stage+1<STAGE_DEF.length) selectStage(S.stage+1);
  requestLandscape();
  startGame(); audio();
};
