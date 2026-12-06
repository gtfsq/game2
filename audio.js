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

/* ================= 金属与雷：两个专门合成的音色 =================
   「剑要像剑」不是把音量调大就行——剑是金属，金属的声音靠两件事：
     ① 不成整数比的泛音簇（1 : 2.76 : 5.40 : 8.93…，钟/镲就是这么响的）
     ② 高频衰减比低频快得多，所以听起来是「叮——」然后只剩余韵
   一个正弦无论怎么扫频都做不出这个，必须叠泛音。 */
function metalRing(f0,dur,gain,bright){
  if(!sfxOn) return;
  const ac=audio(); if(!ac) return;
  const now=ac.currentTime;
  const parts=[1,2.76,5.40,8.93,13.34];
  for(let i=0;i<parts.length;i++){
    const o=ac.createOscillator();
    o.type=i<2?'triangle':'sine';
    const f=f0*parts[i];
    if(f>ac.sampleRate*0.45) continue;              // 超过奈奎斯特就别硬上
    o.frequency.setValueAtTime(f,now);
    o.frequency.exponentialRampToValueAtTime(f*0.982,now+dur);
    const g=ac.createGain();
    const a=gain*Math.pow(0.50,i)*(bright===undefined?1:bright);
    g.gain.setValueAtTime(Math.max(0.0008,a),now);
    g.gain.exponentialRampToValueAtTime(0.0006,now+Math.max(0.03,dur*(1-i*0.13)));
    o.connect(g); g.connect(ac.destination);
    o.start(now); o.stop(now+dur+0.03);
  }
}
/* 低频噪声：雷的「轰」。bandpass 做不出那种胸腔感的闷响，要低通。 */
function lowRumble(dur,gain,cut,delay){
  if(!sfxOn) return;
  const ac=audio(); if(!ac) return;
  const t0=ac.currentTime+(delay||0);
  const n=Math.max(1,Math.floor(ac.sampleRate*dur));
  const buf=ac.createBuffer(1,n,ac.sampleRate);
  const d=buf.getChannelData(0);
  for(let i=0;i<n;i++){
    const t=i/n;
    // 前 6% 是起音，之后缓慢衰减——雷不是「砰」一下就没了，是滚很久
    const env=t<0.06?(t/0.06):Math.pow(1-(t-0.06)/0.94,1.5);
    d[i]=(Math.random()*2-1)*env;
  }
  const src=ac.createBufferSource(); src.buffer=buf;
  const lp=ac.createBiquadFilter(); lp.type='lowpass';
  lp.frequency.setValueAtTime(cut,ac.currentTime);
  lp.frequency.exponentialRampToValueAtTime(Math.max(40,cut*0.35),t0+dur);
  lp.Q.value=0.7;
  const g=ac.createGain(); g.gain.setValueAtTime(gain,ac.currentTime);
  src.connect(lp); lp.connect(g); g.connect(ac.destination);
  src.start(t0);
}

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
    else if(mode==='boomerang'||mode==='blade'){
      // 剑：一记「唰」+ 藏在里面的钢音。只给气流声就是挥棒子，不是挥剑。
      noiseBurst(0.11,3600,760,0.048);
      noiseBurst(0.05,6200,2600,0.020);
      metalRing(2450,0.10,0.014,1.0);
    }
    else noiseBurst(0.07,1600,650,0.038);
  },
  hit(dmg,kind){
    if(!gate('hit',42)) return;
    const big=dmg>=26;
    // 不同字打中的「材质」不一样：剑脆、雷炸、拳闷、咒发闷响
    if(kind==='thunder'||kind==='burst'){
      tone(big?92:130,0.09,big?0.085:0.055,'square');
      noiseBurst(0.075,2400,360,big?0.065:0.042);
    }else if(kind==='fang'||kind==='horn'||kind==='claw'||kind==='clawBurst'||kind==='basic'){
      // 兽：皮肉闷响 + 一点点骨头的高频，不是金属
      tone(big?110:165,0.075,big?0.075:0.048,'sawtooth');
      noiseBurst(0.06,900,240,big?0.055:0.034);
    }else if(kind==='wave'||kind==='wind'){
      tone(big?180:260,0.065,big?0.06:0.038,'sine');
      noiseBurst(0.055,1500,520,big?0.045:0.026);
    }else{
      // 剑/弓/阵：金属交击。这是全场最常响的一声，必须脆。
      metalRing(big?1450:2150, big?0.20:0.14, big?0.040:0.030, big?0.86:1.0);
      noiseBurst(big?0.055:0.040, big?3200:4800, big?900:1600, big?0.050:0.032);
      tone(big?150:230,0.055,big?0.048:0.030,'triangle');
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
  // 起手那一声：雷还没落，先有「电荷在攒」的嘶声，别用闷响糊过去
  thunder(){
    if(!gate('thunder',90)) return;
    noiseBurst(0.16,5200,1400,0.030);
    tone(150,0.14,0.038,'sawtooth');
    lowRumble(0.22,0.026,180,0);
  },
  // 真正劈下来的那一下：先「裂」再「轰」。
  // 雷的听感 = 极短的高频裂口 + 长低频轰鸣 + 一记迟到的回声。
  // 三段缺一段就变成「啪」或者「嗡」，都不是雷。
  thunderStrike(){
    if(!gate('thunderStrike',75)) return;
    noiseBurst(0.035,9000,3200,0.105);      // 裂：最前面那一下，极短极亮
    noiseBurst(0.10,4200,700,0.070);        // 撕裂的尾巴
    lowRumble(0.62,0.085,260,0);            // 轰：低频，滚很久
    tone(52,0.34,0.085,'sine');             // 次低频：胸腔那一下
    setTimeout(function(){ lowRumble(0.40,0.030,140,0); },150);  // 回声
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
