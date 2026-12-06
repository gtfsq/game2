/* ============================================================
 * 字轨 · 音效模块
 * 从 index.html 拆出。顶层函数声明提升，跨脚本共享全局作用域。
 * ============================================================ */
"use strict";

/* ================= 音效 ================= */
let AC=null;
/* 音效总开关。存档里读，菜单里改——tone/noiseBurst/buzz 三个出口统一拦 */
let sfxOn=true;
function audio(){
  if(!AC){ try{ AC=new (window.AudioContext||window.webkitAudioContext)(); }catch(e){ AC=null; } }
  return AC;
}
function noiseBurst(dur,f0,f1,gain){
  if(!sfxOn) return;
  const ac=audio(); if(!ac) return;
  const n=Math.max(1,Math.floor(ac.sampleRate*dur));
  const buf=ac.createBuffer(1,n,ac.sampleRate);
  const d=buf.getChannelData(0);
  for(let i=0;i<n;i++) d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2.2);
  const src=ac.createBufferSource(); src.buffer=buf;
  const bp=ac.createBiquadFilter(); bp.type='bandpass'; bp.Q.value=1.1;
  bp.frequency.setValueAtTime(f0,ac.currentTime);
  bp.frequency.exponentialRampToValueAtTime(Math.max(80,f1),ac.currentTime+dur);
  const g=ac.createGain(); g.gain.setValueAtTime(gain,ac.currentTime);
  g.gain.exponentialRampToValueAtTime(0.0008,ac.currentTime+dur);
  src.connect(bp); bp.connect(g); g.connect(ac.destination); src.start();
}
function tone(freq,dur,gain,type){
  if(!sfxOn) return;
  const ac=audio(); if(!ac) return;
  const o=ac.createOscillator(); o.type=type||'sine';
  o.frequency.setValueAtTime(freq,ac.currentTime);
  o.frequency.exponentialRampToValueAtTime(Math.max(40,freq*0.55),ac.currentTime+dur);
  const g=ac.createGain(); g.gain.setValueAtTime(gain,ac.currentTime);
  g.gain.exponentialRampToValueAtTime(0.0008,ac.currentTime+dur);
  o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime+dur+0.02);
}
function buzz(ms){ if(!sfxOn) return; if(navigator.vibrate) try{navigator.vibrate(ms);}catch(e){} }

/* ================= 音效库 =================
   全部用 tone / noiseBurst 拼，不加载任何外部资源。
   按「什么时候响」命名，不按波形命名 —— 想加新事件照着写一条就行。
   同一个 key 有最小间隔（gate），免得一帧里几十次伤害把声音叠成噪音。 */
const _sfxAt={};
function gate(key,ms){
  const t=(typeof performance!=='undefined'?performance.now():Date.now());
  if(_sfxAt[key]&&t-_sfxAt[key]<ms) return false;
  _sfxAt[key]=t;
  return true;
}
const SFX={
  /* —— 手 —— */
  swing(mode){
    if(!gate('swing',28)) return;
    if(mode==='arrow'){ noiseBurst(0.05,2700,1200,0.026); tone(1600,0.05,0.018,'triangle'); }
    else if(mode==='claw'||mode==='fang'){ noiseBurst(0.08,2300,800,0.045); }
    else if(mode==='thunder'){ noiseBurst(0.10,760,220,0.05); }
    else if(mode==='horn'){ noiseBurst(0.09,900,300,0.05); tone(110,0.10,0.05,'triangle'); }
    else noiseBurst(0.07,1600,650,0.038);
  },
  hit(dmg,kind){
    if(!gate('hit',42)) return;
    const big=dmg>=26;
    // 不同字打中的「材质」不一样：剑脆、雷炸、拳闷、咒发闷响
    if(kind==='thunder'||kind==='burst'){
      tone(big?92:130,0.09,big?0.085:0.055,'square');
      noiseBurst(0.075,2400,360,big?0.065:0.042);
    }else if(kind==='fang'||kind==='horn'||kind==='claw'){
      tone(big?110:165,0.075,big?0.075:0.048,'sawtooth');
      noiseBurst(0.06,900,240,big?0.055:0.034);
    }else if(kind==='wave'||kind==='wind'){
      tone(big?180:260,0.065,big?0.06:0.038,'sine');
      noiseBurst(0.055,1500,520,big?0.045:0.026);
    }else{
      tone(big?140:205,0.06,big?0.075:0.045,'triangle');
      noiseBurst(0.045,big?1200:2100,420,big?0.05:0.028);
    }
  },
  kill(chain){
    const n=Math.min(Math.max(chain||1,1),10);
    const f=430*Math.pow(1.072,n);
    tone(f,0.18,0.07,'sine');
    tone(f*1.5,0.14,0.032,'sine');
  },
  /* —— 挨打 —— */
  hurt(){
    tone(150,0.22,0.09,'sawtooth');
    tone(96,0.26,0.07,'sine');
    noiseBurst(0.18,640,150,0.08);
    buzz(30);
  },
  /* —— 墨 —— */
  inkFull(){ if(gate('inkFull',900)) tone(1240,0.10,0.026,'sine'); },
  noInk(){ if(gate('noInk',260)){ noiseBurst(0.09,330,120,0.05); tone(170,0.10,0.04,'square'); } },
  /* —— 蓄力 —— */
  chargeTick(k){ tone(500+k*820,0.03,0.014+k*0.016,'sine'); },
  chargeFull(){ tone(900,0.10,0.05,'sine'); tone(1350,0.09,0.028,'sine'); },
  /* —— 流程 —— */
  waveStart(w){
    noiseBurst(0.26,420,90,0.06);
    tone(90+w*3,0.30,0.06,'sine');
    tone(180+w*6,0.20,0.03,'sine');
  },
  stageClear(){
    [523,659,784,1047].forEach(function(f,i){ setTimeout(function(){ tone(f,0.22,0.05,'sine'); },i*85); });
  },
  win(){ [523,659,784,1047,1319].forEach(function(f,i){ setTimeout(function(){ tone(f,0.30,0.055,'sine'); },i*130); }); },
  lose(){ [392,330,262,196].forEach(function(f,i){ setTimeout(function(){ tone(f,0.40,0.05,'sine'); },i*170); }); },
  rewardOpen(){ if(gate('rewardOpen',200)) noiseBurst(0.13,1500,620,0.042); },
  uiTap(){ if(gate('uiTap',60)) tone(760,0.05,0.022,'triangle'); },
  heal(){ tone(700,0.20,0.06,'sine'); tone(1050,0.18,0.03,'sine'); },
  teleport(){ noiseBurst(0.09,2600,700,0.04); tone(1200,0.07,0.02,'sine'); },
  curse(){ if(gate('curse',120)){ tone(240,0.16,0.045,'sine'); noiseBurst(0.10,900,300,0.035); } },
  thunder(){ if(gate('thunder',90)){ noiseBurst(0.14,1800,400,0.05); tone(120,0.12,0.05,'square'); } },
  // 真正劈下来的那一下：裂帛般的高频 + 低频闷雷 + 一记迟到的回声
  thunderStrike(){
    if(!gate('thunderStrike',75)) return;
    noiseBurst(0.07,5200,900,0.075);
    noiseBurst(0.24,520,90,0.055);
    tone(74,0.28,0.075,'sawtooth');
    setTimeout(function(){ tone(96,0.22,0.030,'sine'); },95);
  },
  ultCast(){
    noiseBurst(0.32,900,120,0.075);
    tone(84,0.42,0.07,'sawtooth');
    tone(660,0.24,0.035,'sine');
    setTimeout(function(){ tone(880,0.20,0.028,'sine'); },110);
    buzz(26);
  },
  // 汇聚：音高一路往上爬，像剑气被吸进来
  ultGather(){
    if(!sfxOn) return;
    const ac=audio(); if(!ac) return;
    const o=ac.createOscillator(); o.type='sawtooth';
    o.frequency.setValueAtTime(180,ac.currentTime);
    o.frequency.exponentialRampToValueAtTime(1550,ac.currentTime+0.40);
    const g=ac.createGain();
    g.gain.setValueAtTime(0.0008,ac.currentTime);
    g.gain.exponentialRampToValueAtTime(0.045,ac.currentTime+0.34);
    g.gain.exponentialRampToValueAtTime(0.0008,ac.currentTime+0.46);
    o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime+0.47);
    noiseBurst(0.36,600,3200,0.035);
  },
  // 收束 + 齐射：一记闷雷压住，再一片金属爆响
  ultBurst(){
    if(!gate('ultBurst',260)) return;
    tone(62,0.38,0.11,'sawtooth');
    noiseBurst(0.26,5200,600,0.10);
    noiseBurst(0.34,700,110,0.07);
    [0,55,110].forEach(function(d,i){
      setTimeout(function(){ tone(1180+i*260,0.12,0.035,'triangle'); },d);
    });
    buzz(34);
  },
  // 十把字各有自己的「发声材质」，不再全部套同一段剑气上扬音。
  ultSignature(key){
    if(!sfxOn) return;
    if(key==='sword'){
      [920,1280,1740].forEach((f,i)=>setTimeout(()=>tone(f,0.10,0.028,'triangle'),i*55));
    }else if(key==='bow'){
      [0,70,140,210].forEach((d,i)=>setTimeout(()=>{ tone(1500+i*170,0.055,0.022,'sine'); noiseBurst(0.045,2600,1400,0.018); },d));
    }else if(key==='array'){
      [196,247,294].forEach((f,i)=>setTimeout(()=>tone(f,0.26,0.040,'sine'),i*105));
    }else if(key==='cannon'){
      noiseBurst(0.42,260,48,0.11); tone(58,0.46,0.10,'sawtooth');
    }else if(key==='thunder'){
      noiseBurst(0.10,5600,720,0.095); tone(72,0.38,0.08,'square');
    }else if(key==='wind'){
      noiseBurst(0.48,2200,180,0.042); tone(760,0.34,0.026,'sine');
    }else if(key==='hex'){
      tone(174,0.28,0.045,'sine'); setTimeout(()=>tone(233,0.30,0.032,'triangle'),125); noiseBurst(0.22,780,190,0.025);
    }else if(key==='claw'){
      [0,65,130].forEach((d)=>setTimeout(()=>noiseBurst(0.075,3400,620,0.065),d));
    }else if(key==='fang'){
      tone(68,0.48,0.12,'sawtooth'); setTimeout(()=>noiseBurst(0.16,1800,260,0.085),160);
    }else if(key==='horn'){
      tone(55,0.58,0.12,'sawtooth'); tone(82,0.38,0.055,'triangle'); noiseBurst(0.28,420,75,0.08);
    }
  },
  wind(){ if(gate('wind',110)) noiseBurst(0.10,1100,320,0.03); },
  arrayPlace(){ if(gate('arrayPlace',120)){ tone(190,0.22,0.06,'sine'); noiseBurst(0.12,700,240,0.045); } }
};



/* 按当前式直接生成轨迹：不依赖手绘，所以永远打得准 */
function templatePts(kind,ux,uy,L,amp){
  const pts=[];
  const px=-uy, py=ux;
  const off=S.zi.off*0.35;
  const ox=S.player.x+ux*off, oy=S.player.y+uy*off;
  // 直是一条细线，最容易「差一点点」——单独放长一档。
  // 放在这里而不是调用处，是为了让准星和真打出去的长度永远一致
  if(kind==='line') L*=1.28;
  if(kind==='ring'){
    // 环：以自己为心绕一圈，回到起点，刀能顺着圆回来
    const R=Math.max(58,L*0.36), N=30, a0=Math.atan2(uy,ux);
    for(let i=0;i<=N;i++){
      const ang=a0+i/N*Math.PI*2;
      pts.push({x:S.player.x+Math.cos(ang)*R, y:S.player.y+Math.sin(ang)*R});
    }
    return pts;
  }
  const N=24;
  for(let i=0;i<=N;i++){
    const t=i/N;
    let o=0;
    if(kind==='arc') o=4*amp*t*(1-t);
    else if(kind==='wave') o=amp*Math.sin(2*Math.PI*2*t);
    pts.push({x:ox+ux*L*t+px*o, y:oy+uy*L*t+py*o});
  }
  return pts;
}

/* 沿式的振幅：弧是拱高，波是摆幅 */
function shiAmp(kind,L){
  if(kind==='arc') return L*0.30;
  if(kind==='wave') return L*0.17;
  return 0;
}

/* 轨迹上的点不许跑到控制面板底下，也不许出屏 */
function clampToField(q){
  q.x=clamp(q.x,52,W-52);
  q.y=clamp(q.y,52,H-52);
  return q;
}
/* 兽是「人真的站过去」，落点不能压在控制面板底下 */
function clampBody(q){
  q.x=clamp(q.x,52,Math.max(160,Math.min(W-52,ctrlRect().x-26)));
  q.y=clamp(q.y,52,H-52);
  return q;
}

/* ===== 鬼 · 布点 =====
   鬼不掷出任何东西，也不移动。它在线路上「放」点：式决定放几个、摆成什么形状。
   返回的是稀疏的节点数组（不是连续曲线），下游 strike/gustPts/hexMark 会按节点各炸一圈。 */
function nodePts(kind,ux,uy){
  const p=S.player, px=-uy, py=ux;
  const a=aimPoint();
  const L=Math.hypot(a.x-p.x,a.y-p.y)||160;
  const out=[];
  if(kind==='line'){
    // 一点：全压在准星上。最准、最集中
    out.push({x:a.x,y:a.y});
  }else if(kind==='arc'){
    // 三点张手：以准星为心向两侧张开，把一条走廊掐住
    const sp=L*0.66;
    for(let i=-1;i<=1;i++){
      const o=i*sp;
      out.push({x:a.x+px*o-ux*Math.abs(i)*30, y:a.y+py*o-uy*Math.abs(i)*30});
    }
  }else if(kind==='wave'){
    // 五点铺路：从脚下一路铺到准星，左右交替，铺满一条线
    for(let i=0;i<5;i++){
      const t=0.30+i*0.32;                 // 一路铺到准星外头
      const o=(i%2?-1:1)*L*0.36;
      out.push({x:p.x+ux*L*t+px*o, y:p.y+uy*L*t+py*o});
    }
  }else{
    // 六点围身：绕自己一圈，贴脸的东西全都照顾到
    const R=Math.max(120,L*0.70);
    const a0=Math.atan2(uy,ux);
    for(let i=0;i<6;i++){
      const ang=a0+i/6*Math.PI*2;
      out.push({x:p.x+Math.cos(ang)*R, y:p.y+Math.sin(ang)*R});
    }
  }
  // 落点会「咬」住附近的人：鬼是布点，不是盲放，差一点就该点到他身上
  const used=new Set();
  for(const q of out){
    let best=null, bd=140;
    for(const e of S.enemies){
      if(e.dead||used.has(e.id)) continue;
      const d=Math.hypot(e.x-q.x,e.y-q.y);
      if(d<bd){ bd=d; best=e; }
    }
    if(best){ q.x=best.x; q.y=best.y; used.add(best.id); }
  }
  return out.map(clampToField);
}

/* ===== 兽 · 现身 =====
   轨迹就是身体要走的路。一步能到的距离，式决定怎么走：
   直冲穿过 / 绕行侧切 / 三段折跳 / 绕一圈回身。 */
function bodyPts(kind,ux,uy,lvl){
  const p=S.player, px=-uy, py=ux;
  // 一步能走多远：沿用这个字自己的射程，兽才不会被短手憋死
  const r=REACH[S.zi.key]||REACH.sword;
  const R=Math.max(140,W*(lvl>=2?r.b:r.p));
  const out=[];
  const N=kind==='ring'?16:12;
  for(let i=0;i<=N;i++){
    const t=i/N;
    let ax=0, ay=0;   // 沿朝向
    let bx=0, by=0;   // 沿侧向
    if(kind==='line'){
      ax=R*t;                        // 一条直线冲过去
    }else if(kind==='arc'){
      // 先压上再侧切：前半程就是一条直线（正面的敌人照样吃招），
      // 过了半程才往侧面绕。以前一出发就往旁边拐，正面目标整条路都够不着。
      if(t<0.5){ ax=R*(t*2)*0.62; }
      else { ax=R*(0.62+(t-0.5)*2*0.30); bx=R*(t-0.5)*2*0.55; }
    }else if(kind==='wave'){
      // 三段折跳：三个落点，中间是跳过去的直线段
      const seg=Math.min(2,Math.floor(t*3)), f=t*3-seg;
      const dir=(seg%2?-1:1);
      ax=R*(0.34+seg*0.33);
      bx=dir*R*0.30*(1-Math.abs(f-0.5)*2)*1.0;
    }else{
      const ang=t*Math.PI*2;         // 绕一圈回到原地
      ax=R*Math.sin(ang)*0.80;
      bx=R*(1-Math.cos(ang))*0.52;
    }
    out.push({x:p.x+ux*ax+px*bx, y:p.y+uy*ax+py*bx});
  }
  return out.map(clampBody);
}
