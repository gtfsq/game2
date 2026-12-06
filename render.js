/* ============================================================
 * 字轨 · 渲染模块
 * 从 index.html 拆出。顶层函数声明提升，跨脚本共享全局作用域。
 * ============================================================ */
"use strict";

/* ================= 渲染 ================= */
/* 飞出去的那个部首 */
function drawRadicalHead(a,alpha){
  const p=a.head;
  ctx.save();
  ctx.globalAlpha=alpha;
  if(a.mode==='arrow'){
    const ang=Math.atan2(a.uy,a.ux);
    ctx.translate(p.x,p.y); ctx.rotate(ang);
    ctx.fillStyle=a.hex;
    ctx.beginPath(); ctx.roundRect(-15,-2.4,26,4.8,2.4); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(13,-5.4); ctx.lineTo(21,0); ctx.lineTo(13,5.4);
    ctx.closePath(); ctx.fill();
    ctx.restore();
    return;
  }
  if(a.mode==='boomerang'){
    const sNow=(a.phase==='out')?a.s:a.retS;
    const p0=pointAt(a,Math.max(0,sNow-22));
    let dx=p.x-p0.x, dy=p.y-p0.y, dm=Math.hypot(dx,dy);
    const ang=dm>0.6?Math.atan2(dy,dx):Math.atan2(a.uy,a.ux);
    const sc=clamp((a.width||10)/11,0.88,1.28);
    drawSwordArt(p.x-Math.cos(ang)*55*sc,p.y-Math.sin(ang)*55*sc,ang,sc,alpha,a.hex,true);
    ctx.restore();
    return;
  }
  // 其余八把字各有自己的器形，不再一律一个「部首墨块」
  const headKind=a.mode;
  const ang=Math.atan2(a.uy,a.ux);
  ctx.translate(p.x,p.y); ctx.rotate(ang);
  drawWeaponHead(headKind,a.hex,a.rad||S.zi.radical,S.t);
  ctx.restore();
}

/* 八把字的飞行头：全部水墨实笔 + 朱砂点缀，和剑同一套语言但器形各异 */
function drawWeaponHead(kind,hex,rad,t){
  const C=hex||SEAL;
  ctx.lineCap='round'; ctx.lineJoin='round';
  if(kind==='cannon'){
    // 炮：一颗带火尾的石弹，前面有引线火星
    ctx.globalAlpha=0.22; ctx.fillStyle=C;
    ctx.beginPath(); ctx.arc(-16,0,13,0,6.2832); ctx.fill();
    ctx.globalAlpha=1; ctx.fillStyle=INK;
    ctx.beginPath(); ctx.arc(0,0,11,0,6.2832); ctx.fill();
    ctx.fillStyle=C; ctx.beginPath(); ctx.arc(2,-2,5.2,0,6.2832); ctx.fill();
    ctx.strokeStyle=PAPER; ctx.lineWidth=1.1;
    ctx.beginPath(); ctx.arc(0,0,11,0,6.2832); ctx.stroke();
    for(let i=0;i<3;i++){
      ctx.globalAlpha=0.55-i*0.16; ctx.fillStyle=C;
      ctx.beginPath(); ctx.arc(-13-i*5,Math.sin(t*9+i)*4,3.2-i*0.7,0,6.2832); ctx.fill();
    }
    ctx.globalAlpha=1; return;
  }
  if(kind==='array'){
    // 阵：一枚旋转的方印，四角各一点朱
    ctx.rotate(t*2.6);
    ctx.fillStyle=PAPER; ctx.strokeStyle=INK; ctx.lineWidth=2.2;
    ctx.beginPath(); ctx.rect(-12,-12,24,24); ctx.fill(); ctx.stroke();
    ctx.strokeStyle=C; ctx.lineWidth=1.6;
    ctx.beginPath(); ctx.moveTo(-6,-6); ctx.lineTo(6,6); ctx.moveTo(6,-6); ctx.lineTo(-6,6); ctx.stroke();
    ctx.fillStyle=C;
    for(let i=0;i<4;i++){ ctx.beginPath(); ctx.arc(i%2?11:-11,i<2?-11:11,2.1,0,6.2832); ctx.fill(); }
    return;
  }
  if(kind==='thunder'){
    // 雷：一道折线雷纹压在符纸上
    ctx.fillStyle=PAPER; ctx.strokeStyle=INK; ctx.lineWidth=1.8;
    ctx.beginPath(); ctx.roundRect(-9,-14,18,28,3); ctx.fill(); ctx.stroke();
    ctx.strokeStyle=C; ctx.lineWidth=2.6;
    ctx.beginPath();
    ctx.moveTo(1,-11); ctx.lineTo(-5,-1); ctx.lineTo(2,-1); ctx.lineTo(-4,11);
    ctx.stroke();
    ctx.globalAlpha=0.35+0.25*Math.sin(t*16);
    ctx.strokeStyle=C; ctx.lineWidth=5;
    ctx.beginPath(); ctx.moveTo(1,-11); ctx.lineTo(-5,-1); ctx.lineTo(2,-1); ctx.lineTo(-4,11); ctx.stroke();
    ctx.globalAlpha=1; return;
  }
  if(kind==='wind'){
    // 风：三片旋叶，转起来才像风
    ctx.rotate(t*5);
    ctx.strokeStyle=C; ctx.lineWidth=2.6;
    for(let i=0;i<3;i++){
      ctx.rotate(2.094);
      ctx.beginPath();
      ctx.moveTo(0,0); ctx.quadraticCurveTo(9,-6,16,-2); ctx.quadraticCurveTo(9,2,0,0);
      ctx.stroke();
    }
    ctx.fillStyle=INK; ctx.beginPath(); ctx.arc(0,0,2.6,0,6.2832); ctx.fill();
    return;
  }
  if(kind==='hex'){
    // 咒：一张朱符，中间写部首
    ctx.fillStyle=PAPER; ctx.strokeStyle=C; ctx.lineWidth=1.8;
    ctx.beginPath(); ctx.roundRect(-9,-13,18,26,2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle=INK; ctx.lineWidth=1;
    ctx.beginPath(); ctx.moveTo(-6,-8); ctx.lineTo(6,-8); ctx.moveTo(-6,9); ctx.lineTo(6,9); ctx.stroke();
    ctx.fillStyle=C; ctx.font='13px "Songti SC","STSong",serif';
    ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText(rad||'咒',0,0);
    return;
  }
  if(kind==='claw'){
    // 爪：三道前探的利痕，是「抓」不是「飞」
    ctx.strokeStyle=INK; ctx.lineWidth=3.4;
    for(let i=-1;i<=1;i++){
      ctx.beginPath();
      ctx.moveTo(-10,i*6); ctx.quadraticCurveTo(2,i*7,17,i*3);
      ctx.stroke();
    }
    ctx.strokeStyle=C; ctx.lineWidth=1.5;
    for(let i=-1;i<=1;i++){
      ctx.beginPath(); ctx.moveTo(-4,i*6); ctx.lineTo(15,i*3); ctx.stroke();
    }
    return;
  }
  if(kind==='fang'){
    // 牙：一对交错的獠牙
    ctx.fillStyle=PAPER; ctx.strokeStyle=INK; ctx.lineWidth=2;
    for(let i=-1;i<=1;i+=2){
      ctx.beginPath();
      ctx.moveTo(-6,i*7); ctx.lineTo(16,i*2); ctx.lineTo(-2,i*1); ctx.closePath();
      ctx.fill(); ctx.stroke();
    }
    ctx.fillStyle=C; ctx.beginPath(); ctx.arc(0,0,3,0,6.2832); ctx.fill();
    return;
  }
  if(kind==='horn'){
    // 角：一支向前挑起的尖角，带一道朱色裂线
    ctx.fillStyle=PAPER; ctx.strokeStyle=INK; ctx.lineWidth=2.2;
    ctx.beginPath();
    ctx.moveTo(-12,-7); ctx.quadraticCurveTo(2,-9,18,0); ctx.quadraticCurveTo(2,9,-12,7);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle=C; ctx.lineWidth=1.4;
    ctx.beginPath(); ctx.moveTo(-8,0); ctx.lineTo(13,0); ctx.stroke();
    return;
  }
  // 兜底：部首墨块（阵法落点这类没有飞行头的也走这里）
  ctx.fillStyle=INK; ctx.beginPath(); ctx.arc(0,0,14,0,6.2832); ctx.fill();
  ctx.strokeStyle=C; ctx.lineWidth=2; ctx.stroke();
  ctx.fillStyle=PAPER; ctx.font='14px "Songti SC","STSong",serif';
  ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText(rad||'',0,1);
}

/* ================= 攻击预告 =================
   近战：地上铺一片扇形，刀锋扫到哪就亮到哪。
   突刺：地上拉一条收尖的轨道，越接近出手越实。
   判定和预告读的是同一张 EATK 表，所以「画多大就打多大」。
   注意：名字不能叫 drawTelegraphs，那个名字被玩家轨迹预热占着。 */
/* 关底：字碑不动，所以它的预告必须把「刻到哪 / 震多大」整片铺出来。
   刻字：一条会一路长出去的刻轨（半透明带 + 等距刻齿 + 尖端 + 落点「刻」）。
   震碑：以碑为心的圆，半径一路涨到真正会打到的位置，外圈虚线是安全线。 */
function drawEnemyTelegraphs(){
  for(const e of S.enemies){
    if(e.dead || e.state!=='windup') continue;
    const prof=EATK[e.type];
    if(!prof) continue;
    const k=clamp(1-e.timer/(e.wind||0.55),0,1);
    ctx.save();
    ctx.translate(e.x,e.y);
    if(prof.kind==='swing'){
      const a0=e.aim-prof.arc/2, a1=e.aim+prof.arc/2;
      // 整片扇形先铺出来：一开始就要看得见「他够得到这么远」
      ctx.globalAlpha=0.09+0.15*k;
      ctx.fillStyle=SEAL;
      ctx.beginPath(); ctx.moveTo(0,0); ctx.arc(0,0,prof.range,a0,a1); ctx.closePath(); ctx.fill();
      // 已经扫过的角度压深一层，剩下的浅着——一眼看出还剩多少
      ctx.globalAlpha=0.06+0.11*k;
      ctx.beginPath(); ctx.moveTo(0,0); ctx.arc(0,0,prof.range,a0,a0+(a1-a0)*k); ctx.closePath(); ctx.fill();
      ctx.globalAlpha=0.30+0.45*k;
      ctx.strokeStyle=SEAL; ctx.lineWidth=2.2;
      ctx.beginPath(); ctx.arc(0,0,prof.range,a0,a1); ctx.stroke();
      // 刀锋扫到哪了：一条亮边从起手角转到收手角
      const cur=a0+(a1-a0)*k;
      ctx.globalAlpha=0.34+0.52*k; ctx.lineWidth=3.0; ctx.lineCap='round';
      ctx.beginPath();
      ctx.moveTo(Math.cos(cur)*e.r*0.55,Math.sin(cur)*e.r*0.55);
      ctx.lineTo(Math.cos(cur)*prof.range,Math.sin(cur)*prof.range);
      ctx.stroke();
      // 快出手时刀锋发亮，这是「闪光提示」
      if(k>0.6){
        ctx.globalAlpha=(k-0.6)/0.4*0.9;
        ctx.strokeStyle=HOT; ctx.lineWidth=1.4;
        ctx.beginPath();
        ctx.moveTo(Math.cos(cur)*e.r*0.55,Math.sin(cur)*e.r*0.55);
        ctx.lineTo(Math.cos(cur)*prof.range,Math.sin(cur)*prof.range);
        ctx.stroke();
      }
    }else if(prof.kind==='shoot'){
      // 鼓：不拉一条 360 的长线（太糊），改成短瞄线 + 一圈往里收的蓄力环
      ctx.rotate(e.aim);
      const L=86+34*k;
      ctx.globalAlpha=0.16+0.30*k;
      ctx.strokeStyle=SEAL; ctx.lineWidth=1.2; ctx.setLineDash([5,6]);
      ctx.beginPath(); ctx.moveTo(e.r*0.8,0); ctx.lineTo(L,0); ctx.stroke();
      ctx.setLineDash([]);
      ctx.globalAlpha=0.20+0.45*k;
      ctx.lineWidth=1.8; ctx.lineCap='round';
      ctx.beginPath();
      ctx.moveTo(L-9,-5); ctx.lineTo(L,0); ctx.lineTo(L-9,5);
      ctx.stroke();
      ctx.restore(); ctx.save(); ctx.translate(e.x,e.y);
      ctx.globalAlpha=0.18+0.42*k;
      ctx.strokeStyle=SEAL; ctx.lineWidth=2;
      ctx.beginPath(); ctx.arc(0,0,e.r+22-14*k,0,6.2832); ctx.stroke();
    }else{
      // 突刺：一条收尖的轨道，轮廓也要描出来，不然在纸上一片淡红看不出边界
      const L=prof.range*Math.max(0.16,k), w=prof.lane;
      ctx.rotate(e.aim);
      ctx.globalAlpha=0.09+0.14*k;
      ctx.fillStyle=SEAL;
      ctx.beginPath();
      ctx.moveTo(0,-w); ctx.lineTo(L*0.84,-w*0.5); ctx.lineTo(L,0);
      ctx.lineTo(L*0.84,w*0.5); ctx.lineTo(0,w); ctx.closePath(); ctx.fill();
      ctx.globalAlpha=0.24+0.42*k;
      ctx.strokeStyle=SEAL; ctx.lineWidth=1.4;
      ctx.stroke();
      // 中轴虚线：方向读得最准
      ctx.globalAlpha=0.22+0.40*k;
      ctx.lineWidth=1.1; ctx.setLineDash([6,7]);
      ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(L,0); ctx.stroke();
      ctx.setLineDash([]);
      // 尖端一个实心三角，锋不锋利就看这个
      ctx.globalAlpha=0.40+0.50*k;
      ctx.fillStyle=SEAL;
      ctx.beginPath();
      ctx.moveTo(L+2,0); ctx.lineTo(L-13,-6.5); ctx.lineTo(L-13,6.5); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }
}

/* 敌人是「写坏的字」：在剪影正中叠一个残字，每类的坏法不同——
   缺笔少一画、叠笔堆成一团、飞白丝丝断开、破音字裂成两半、
   补笔旁边一支笔在描、碑砚刻进石头、重影拖三道虚影。
   剪影照旧（预警/朝向还能读），病字只是把主题坐实。 */
function drawBadGlyph(e,r){
  const t=e.type;
  if(t==='bei'||t==='zhuang') return;
  const g=ETYPE[t]&&ETYPE[t].glyph; if(!g) return;
  const hurt=e.hurt>0;
  ctx.save();
  ctx.textAlign='center'; ctx.textBaseline='middle';
  /* 病字画在躯干上：纸色字压在深色剪影上，一眼可读，也不需要垫底。
     以前是给每个怪垫一枚纸色圆片，再给「缺笔」盖一道纸色横条——
     远看就是怪身上糊了一块白，一排怪排开全是白条。
     「缺笔」「飞白」的断口现在是用 evenodd 裁剪真挖掉一条，
     让躯干自己透出来，而不是往上盖一块浅色。 */
  ctx.font=Math.round(r*0.95)+'px "Songti SC","STSong",serif';
  const face=hurt?SEAL:PAPER;
  // 字落在躯干正中：躯干从 -0.42r 到 0.86r，中心偏下。
  // 字号压在 0.95r：再大，字的顶横就会溢出躯干，浅色笔画落在纸面上等于糊了一块
  const gy=r*0.22;
  const put=function(txt,dx,dy,al,holes){
    ctx.save();
    ctx.beginPath();
    ctx.rect(-r*3,-r*3,r*6,r*6);
    if(holes) for(let i=0;i<holes.length;i++) ctx.rect(holes[i][0],holes[i][1],holes[i][2],holes[i][3]);
    ctx.clip('evenodd');
    ctx.globalAlpha=al; ctx.fillStyle=face;
    ctx.fillText(txt,dx,dy);
    ctx.restore();
  };
  if(t==='zu'){
    // 缺笔：中间横着挖掉一条——同一个字，只是少了一画
    put(g,0,gy,0.94,[[-r*0.58,gy-r*0.07,r*1.16,r*0.14]]);
  }else if(t==='jia'){
    // 叠笔：同一个字错开叠三遍，堆成厚重的一团
    put(g,-r*0.15,gy-r*0.13,0.34);
    put(g,r*0.15,gy+r*0.11,0.34);
    put(g,0,gy,0.94);
  }else if(t==='que'){
    // 飞白：整字照写，横着挖三道细缝——笔里的墨没吃满，丝丝断开
    put(g,0,gy,0.94,[
      [-r*0.62,gy-r*0.24,r*1.24,r*0.045],
      [-r*0.62,gy-r*0.04,r*1.24,r*0.040],
      [-r*0.62,gy+r*0.17,r*1.24,r*0.045]
    ]);
  }else if(t==='ying'){
    // 重影：整字拖两道虚影，本体偏实——「虚的」一眼可读
    for(let q=2;q>=0;q--){
      put(g,q*r*0.42,gy+q*r*0.16, q?(0.26/q):0.86);
    }
  }else if(t==='gu'){
    // 破音：字从中间裂开，两半各错开一点，中间一道朱缝
    ctx.save(); ctx.beginPath(); ctx.rect(-r,-r,r,r*2); ctx.clip();
    put(g,-r*0.10,gy-r*0.06,0.86);
    ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.rect(0,-r,r,r*2); ctx.clip();
    put(g,r*0.10,gy+r*0.06,0.86);
    ctx.restore();
    ctx.globalAlpha=0.72; ctx.strokeStyle=SEAL; ctx.lineWidth=1.5;
    ctx.beginPath(); ctx.moveTo(0,gy-r*0.7); ctx.lineTo(-r*0.12,gy); ctx.lineTo(r*0.10,gy+r*0.7); ctx.stroke();
  }else if(t==='yao'){
    // 补笔：字偏淡，旁边一支朱笔正描上去，呼应它给别的怪「补笔画」回血
    put(g,-r*0.08,gy,0.60+0.10*Math.sin(S.t*4+e.ph));
    const a=S.t*2.2+e.ph;
    ctx.save(); ctx.translate(r*0.52,gy-r*0.1); ctx.rotate(a*0.4-0.5);
    ctx.globalAlpha=0.8; ctx.strokeStyle=SEAL; ctx.lineWidth=2.2; ctx.lineCap='round';
    ctx.beginPath(); ctx.moveTo(0,r*0.5); ctx.lineTo(0,-r*0.45); ctx.stroke();
    ctx.fillStyle=INK; ctx.beginPath(); ctx.moveTo(0,-r*0.55); ctx.lineTo(-2,-r*0.4); ctx.lineTo(2,-r*0.4); ctx.closePath(); ctx.fill();
    ctx.restore();
  }else if(t==='duan'){
    // 断笔：字真的断成两截，各自错开——中间那一道缝露出的是躯干本色，
    // 不是盖上去的浅色，所以远看是一道「墨裂」，不是一块白斑。
    // 和「破音」的区别：破音是裂开还连着（缝里塞一道朱），断笔是真断开、各走各的。
    const gap=r*0.085;
    ctx.save(); ctx.beginPath(); ctx.rect(-r*3,-r*3,r*3-gap,r*6); ctx.clip();
    put(g,-r*0.14,gy-r*0.06,0.92);
    ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.rect(gap,-r*3,r*3,r*6); ctx.clip();
    put(g,r*0.16,gy+r*0.10,0.92);
    ctx.restore();
  }else if(t==='shi'){
    // 碑砚：字刻进石头，深墨 + 浅色描边像凿痕（石头本身是浅的，这里反过来用）
    ctx.globalAlpha=0.88; ctx.fillStyle=hurt?SEAL:'#262522';
    ctx.fillText(g,0,0);
    ctx.globalAlpha=0.7; ctx.strokeStyle='#a5a097'; ctx.lineWidth=0.8; ctx.strokeText(g,0,0);
  }
  ctx.restore();
}

function drawEnemy(e){
  if(e.dead) return;
  const bob=Math.sin(e.ph)*1.6;
  const r=e.r;
  const c=e.hurt>0?SEAL:INK;
  ctx.save();
  const wnd=(e.state==='windup')?clamp(1-e.timer/(e.wind||0.55),0,1):0;
  const shk=wnd>0?wnd*wnd*(e.type==='shi'?1.6:3.0):0;
  ctx.translate(e.x+(shk?Math.sin(S.t*63+e.ph)*shk:0),
                e.y+bob+(shk?Math.cos(S.t*57+e.ph)*shk*0.8:0));
  // 怪物先落一团淡墨影，再用焦墨画形；所有单位共享同一张宣纸材质。
  ctx.globalAlpha=0.10; ctx.fillStyle=INK;
  ctx.beginPath(); ctx.ellipse(2,r*0.82,r*1.35,r*0.44,-0.08,0,6.2832); ctx.fill();
  ctx.globalAlpha=1;
  ctx.lineCap='round'; ctx.lineJoin='round';

  // 咒：身上挂着一圈转动的咒文，越弱越暗
  if(e.curse){
    const ck=clamp(e.curse.t/1.2,0,1);
    ctx.save();
    ctx.globalAlpha=0.45*ck;
    ctx.strokeStyle=e.curse.hex; ctx.lineWidth=1.3;
    ctx.setLineDash([3,5]);
    ctx.beginPath(); ctx.arc(0,0,r+9,0,6.2832); ctx.stroke();
    ctx.setLineDash([]);
    ctx.globalAlpha=0.55*ck;
    ctx.fillStyle=e.curse.hex;
    ctx.font='11px "Songti SC","STSong",serif';
    ctx.textAlign='center'; ctx.textBaseline='middle';
    ctx.fillText('咒',r+16,-r-6);
    ctx.restore();
  }

  // 火：身上还挂着火，火苗跟着人一起动
  if(e.burn>0){
    const bk=clamp(e.burn/1.1,0,1);
    ctx.save();
    for(let q=0;q<3;q++){
      const a=-1.15+q*0.86+Math.sin(S.t*7+q*2)*0.28;
      const rr=r*(0.55+0.30*Math.abs(Math.sin(S.t*10+q*1.7)));
      const fx=Math.cos(a)*rr, fy=Math.sin(a)*rr*0.8;
      ctx.globalAlpha=0.50*bk;
      ctx.fillStyle='#5a4840';
      flameAt(fx,fy,8+4*bk);
      ctx.globalAlpha=0.34*bk;
      ctx.fillStyle='#6b665f';
      flameAt(fx,fy+1,4.5+2*bk);
    }
    ctx.restore();
  }

  // 爪痕叠层：头上一到两道朱痕，叠得越多越亮，满三道就是「裂帛」在即
  if(e.clawStack>0){
    ctx.save();
    const n=e.clawStack;
    for(let i=0;i<n;i++){
      ctx.globalAlpha=0.55+0.18*i;
      ctx.strokeStyle=SEAL; ctx.lineWidth=2.1; ctx.lineCap='round';
      const yy=-r-8-i*4.5, xx=(i-(n-1)/2)*7;
      ctx.beginPath(); ctx.moveTo(xx-6,yy-4); ctx.lineTo(xx+6,yy+4); ctx.stroke();
    }
    ctx.restore();
  }

  if(e.state==='windup'){
    const k=clamp(1-e.timer/(e.wind||0.55),0,1);
    ctx.save();
    ctx.globalAlpha=0.10+0.26*k;
    ctx.strokeStyle=SEAL; ctx.lineWidth=2;
    ctx.beginPath(); ctx.arc(0,0,r*(1.15+k*0.85),0,6.2832); ctx.stroke();
    ctx.restore();
  }

  ctx.strokeStyle=c;

  if(e.type==='bei'){
    // 字碑：一方石碑，碑面刻着这个字，裂痕随血掉
    const k=e.hp/e.maxHp;
    const rage=!!e.rage;
    const bw=r*1.35, bh=r*2.3;
    ctx.save();
    if(e.born<1){ ctx.globalAlpha=Math.max(0,e.born); const s=0.6+0.4*e.born; ctx.scale(1,s); }
    // 碑影
    ctx.globalAlpha=0.10; ctx.fillStyle=INK;
    ctx.beginPath(); ctx.ellipse(0,bh*0.52,bw*0.9,10,0,0,6.2832); ctx.fill();
    ctx.globalAlpha=1;
    // 碑身
    ctx.beginPath();
    ctx.moveTo(-bw/2,bh*0.5);
    ctx.lineTo(-bw/2,-bh*0.34);
    ctx.quadraticCurveTo(-bw/2,-bh*0.58,0,-bh*0.58);
    ctx.quadraticCurveTo(bw/2,-bh*0.58,bw/2,-bh*0.34);
    ctx.lineTo(bw/2,bh*0.5);
    ctx.closePath();
    ctx.fillStyle='#a5a097'; ctx.fill();
    // 被打中：碑面浮一层朱，边框也跟着跳一下，手感全靠这个
    if(e.hurt>0){
      ctx.globalAlpha=Math.min(0.5,e.hurt*2.4);
      ctx.fillStyle=SEAL; ctx.fill();
      ctx.globalAlpha=1;
    }
    ctx.strokeStyle=e.hurt>0?SEAL:INK; ctx.lineWidth=2.6; ctx.stroke();
    // 狂刻：碑身外罩一层朱色呼吸，远处一眼看出「它要发疯了」
    if(rage){
      const pu=0.5+0.5*Math.sin(S.t*6);
      ctx.globalAlpha=0.10+0.10*pu;
      ctx.fillStyle=SEAL; ctx.fill();
      ctx.globalAlpha=0.30+0.25*pu;
      ctx.strokeStyle=SEAL; ctx.lineWidth=3.4; ctx.stroke();
      ctx.globalAlpha=1;
    }
    // 碑面竖字：字谜 Boss 刻的是谜面（焚/冻/墨），不是「碑」
    ctx.fillStyle=SEAL;
    ctx.font=(e.glyph&&e.glyph!=='碑'?'21px':'17px')+' "Songti SC","STSong",serif';
    ctx.textAlign='center'; ctx.textBaseline='middle';
    ctx.fillText(e.glyph||'碑',0,-bh*0.16);
    ctx.fillStyle=INK;
    ctx.font='11px "Songti SC","STSong",serif';
    ctx.fillText(e.sealed?'封':(rage?'狂':'字'),0,bh*0.06);
    // 未破字：碑外一圈朱砂封印环，远处也能看出「这碑还没解」
    if(e.sealed){
      const pu=0.5+0.5*Math.sin(S.t*3.2);
      ctx.globalAlpha=0.30+0.22*pu;
      ctx.strokeStyle=SEAL; ctx.lineWidth=2.2;
      ctx.setLineDash([5,4]);
      ctx.beginPath(); ctx.ellipse(0,0,bw*0.92,bh*0.72,0,0,6.2832); ctx.stroke();
      ctx.setLineDash([]);
      ctx.globalAlpha=1;
    }
    // 破字瞬间：整块碑炸一圈朱
    if(e.sealFx>0){
      ctx.globalAlpha=Math.min(1,e.sealFx);
      ctx.strokeStyle=SEAL; ctx.lineWidth=4;
      ctx.beginPath(); ctx.ellipse(0,0,bw*(1+ (1-e.sealFx)*0.6),bh*(0.8+(1-e.sealFx)*0.5),0,0,6.2832); ctx.stroke();
      ctx.globalAlpha=1;
    }
    // 裂痕
    if(k<0.66){
      ctx.strokeStyle=INK; ctx.lineWidth=1.4; ctx.globalAlpha=0.65;
      ctx.beginPath();
      ctx.moveTo(-bw*0.28,-bh*0.40); ctx.lineTo(-bw*0.05,-bh*0.16);
      ctx.lineTo(-bw*0.22,bh*0.10); ctx.lineTo(bw*0.06,bh*0.34);
      ctx.stroke();
      if(k<0.33){
        ctx.beginPath();
        ctx.moveTo(bw*0.30,-bh*0.30); ctx.lineTo(bw*0.08,-bh*0.02);
        ctx.lineTo(bw*0.26,bh*0.22);
        ctx.stroke();
      }
      ctx.globalAlpha=1;
    }
    // 起手：碑面泛红 + 一道亮笔在碑上走
    if(e.state==='carve'){
      const p=clamp(1-e.timer/(e.stDur||0.78),0,1);
      ctx.globalAlpha=0.06+0.10*p;
      ctx.fillStyle=SEAL;
      ctx.fillRect(-bw/2,-bh*0.58,bw,bh*1.08);
      // 一道朱笔沿碑面右侧往下走：这是「它正在刻」的进度，别压在字上
      ctx.globalAlpha=0.55+0.35*p;
      ctx.fillStyle=SEAL;
      const top=-bh*0.50, len=bh*0.94;
      ctx.fillRect(bw*0.34,top,3,len*p);
      ctx.globalAlpha=1;
    }
    if(e.state==='quake'){
      ctx.globalAlpha=0.30; ctx.strokeStyle=SEAL; ctx.lineWidth=3;
      ctx.beginPath(); ctx.arc(0,0,r*(1.2+0.5*Math.sin(S.t*22)),0,6.2832); ctx.stroke();
      ctx.globalAlpha=1;
    }
    ctx.restore();
    ctx.restore();   // 外层 save：提前 return 前必须还掉，否则 translate 泄漏到整帧
    return;
  }

  /* 人形躯干：卒 / 甲 / 断 共用一套骨。抽成函数是为了「断」能把它
     分两截各画一次——同一个身体，只是断了，不是另一个造型。 */
  const manBody=function(){
    ctx.globalAlpha=0.45; ctx.lineWidth=2.2;
    ctx.beginPath(); ctx.moveTo(0,-r*1.05); ctx.lineTo(0,r*1.0); ctx.stroke();
    ctx.globalAlpha=0.65; ctx.lineWidth=2.6;
    ctx.beginPath(); ctx.moveTo(-r*0.92,-r*0.22); ctx.lineTo(r*0.92,-r*0.22); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0,-r*0.42);
    ctx.quadraticCurveTo(-r*0.78,r*0.35,-r*0.5,r*0.86);
    ctx.lineTo(r*0.5,r*0.86);
    ctx.quadraticCurveTo(r*0.78,r*0.35,0,-r*0.42);
    ctx.closePath();
    ctx.globalAlpha=0.66; ctx.fillStyle='#403d38'; ctx.fill();
    ctx.globalAlpha=0.82; ctx.strokeStyle=INK; ctx.lineWidth=1.8; ctx.stroke();
    ctx.beginPath(); ctx.arc(0,-r*0.92,r*0.40,0,6.2832);
    ctx.globalAlpha=0.68; ctx.fillStyle='#4a463f'; ctx.fill();
    ctx.globalAlpha=0.84; ctx.strokeStyle=INK; ctx.lineWidth=1.8; ctx.stroke();
    ctx.globalAlpha=0.85; ctx.fillStyle=SEAL;
    ctx.beginPath();
    ctx.moveTo(0,r*0.08); ctx.lineTo(r*0.13,r*0.24);
    ctx.lineTo(0,r*0.40); ctx.lineTo(-r*0.13,r*0.24);
    ctx.closePath(); ctx.fill();
  };

  if(e.type==='zhuang'){
    // 桩：一截立在地上的木，贴着一张符。它不打人——所以可以放心贴着练
    ctx.save();
    ctx.globalAlpha=0.12; ctx.fillStyle=INK;
    ctx.beginPath(); ctx.ellipse(0,r*0.95,r*1.02,7,0,0,6.2832); ctx.fill();
    ctx.globalAlpha=1;
    const post=function(){
      ctx.beginPath();
      ctx.moveTo(-r*0.60,-r*0.92); ctx.lineTo(r*0.60,-r*0.92);
      ctx.lineTo(r*0.74,r*0.94); ctx.lineTo(-r*0.74,r*0.94); ctx.closePath();
    };
    post();
    ctx.fillStyle='#8c877c'; ctx.fill();
    ctx.strokeStyle=INK; ctx.lineWidth=2; ctx.stroke();
    // 两道箍
    ctx.globalAlpha=0.45;
    ctx.beginPath(); ctx.moveTo(-r*0.66,-r*0.28); ctx.lineTo(r*0.66,-r*0.28); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-r*0.70,r*0.38); ctx.lineTo(r*0.70,r*0.38); ctx.stroke();
    ctx.globalAlpha=1;
    // 符
    ctx.fillStyle=SEAL;
    ctx.fillRect(-r*0.30,-r*0.74,r*0.60,r*0.60);
    ctx.fillStyle=PAPER;
    ctx.font='11px "Songti SC","STSong",serif';
    ctx.textAlign='center'; ctx.textBaseline='middle';
    ctx.fillText('练',0,-r*0.44);
    // 挨打时整根桩泛一层朱
    if(e.hurt>0){
      post();
      ctx.globalAlpha=Math.min(0.5,e.hurt*2.4);
      ctx.fillStyle=SEAL; ctx.fill();
    }
    ctx.restore();
    ctx.restore();   // 外层 save：木桩常驻教学关，漏一次整局人都被推出屏幕
    return;
  }

  if(e.type==='yao'){
    // 药：一枚小葫芦，绿线勾边，一直在轻轻鼓
    const pulse=0.5+0.5*Math.sin(S.t*4+e.ph);
    ctx.save();
    ctx.globalAlpha=0.28+0.08*pulse;
    ctx.fillStyle='#6b665f';
    ctx.beginPath(); ctx.moveTo(0,-r*1.02);
    ctx.bezierCurveTo(r*0.58,-r*0.95,r*0.56,-r*0.28,r*0.27,-r*0.04);
    ctx.bezierCurveTo(r*0.98,r*0.34,r*0.83,r*1.04,0,r*1.10);
    ctx.bezierCurveTo(-r*0.83,r*1.04,-r*0.98,r*0.34,-r*0.27,-r*0.04);
    ctx.bezierCurveTo(-r*0.56,-r*0.28,-r*0.58,-r*0.95,0,-r*1.02); ctx.fill();
    ctx.globalAlpha=0.88; ctx.strokeStyle='#55504a'; ctx.lineWidth=1.7; ctx.stroke();
    ctx.globalAlpha=0.34; ctx.strokeStyle='#b8b2a6'; ctx.lineWidth=1.0;
    ctx.beginPath(); ctx.moveTo(0,-r*0.82); ctx.lineTo(0,r*0.72); ctx.stroke();
    ctx.globalAlpha=0.9;
    ctx.fillStyle='#55504a';
    ctx.font='11px "Songti SC","STSong",serif';
    ctx.textAlign='center'; ctx.textBaseline='middle';
    ctx.fillText('药',0,r*0.44);
    ctx.restore();
    ctx.strokeStyle=c;
  }else if(e.type==='que'){
    // 雀：一只燕。分叉的尾巴是它的记号——和影那种尖头一眼分得开
    const ang=e.state==='dash'?e.aim:Math.atan2(S.player.y-e.y,S.player.x-e.x);
    ctx.save();
    ctx.rotate(ang);
    if(e.state==='dash'){
      ctx.globalAlpha=0.10; ctx.fillStyle=SEAL;
      ctx.beginPath();
      ctx.moveTo(-r*3.0,0); ctx.lineTo(-r*0.2,-r*0.55);
      ctx.lineTo(-r*0.2,r*0.55); ctx.closePath(); ctx.fill();
    }
    ctx.globalAlpha=1;
    ctx.beginPath();
    ctx.moveTo(r*1.55,0);              // 喙
    ctx.lineTo(-r*0.15,-r*0.40);
    ctx.lineTo(-r*0.98,-r*0.95);       // 上尾叉
    ctx.lineTo(-r*0.52,0);             // 尾中凹
    ctx.lineTo(-r*0.98,r*0.95);        // 下尾叉
    ctx.lineTo(-r*0.15,r*0.40);
    ctx.closePath();
    ctx.globalAlpha=0.72; ctx.fillStyle=c; ctx.fill();
    ctx.globalAlpha=0.62; ctx.lineWidth=1.5; ctx.strokeStyle=INK; ctx.stroke();
    // 一只眼：有眼睛才像活物
    ctx.globalAlpha=0.9; ctx.fillStyle=SEAL;
    ctx.beginPath(); ctx.arc(r*0.52,-r*0.10,r*0.13,0,6.2832); ctx.fill();
    ctx.restore();
  }else if(e.type==='gu'){
    // 鼓：一面鼓，蓄力时会鼓起来
    const puff=e.state==='windup'?1+0.10*Math.sin(S.t*20):1;
    ctx.beginPath(); ctx.arc(0,0,r*0.88*puff,0,6.2832);
    ctx.globalAlpha=0.82; ctx.fillStyle='#33302c'; ctx.fill();
    ctx.globalAlpha=0.84; ctx.strokeStyle='#6b665f'; ctx.lineWidth=2.4; ctx.stroke();
    ctx.beginPath(); ctx.arc(0,0,r*0.62*puff,0,6.2832);
    ctx.globalAlpha=0.52; ctx.strokeStyle='#a5a097'; ctx.lineWidth=1.4; ctx.stroke();
    ctx.beginPath(); ctx.arc(0,0,r*0.42*puff,0,6.2832);
    ctx.globalAlpha=0.48; ctx.strokeStyle=INK; ctx.lineWidth=1.6; ctx.stroke();
    ctx.globalAlpha=0.90; ctx.fillStyle=SEAL;
    ctx.beginPath(); ctx.arc(0,0,r*0.14,0,6.2832); ctx.fill();
  }else if(e.type==='shi'){
    // 石：一块沉石。硬边多边形 + 一道裂纹，砸不动这件事要一眼看出来
    ctx.save();
    ctx.globalAlpha=0.12; ctx.fillStyle=INK;
    ctx.beginPath(); ctx.ellipse(0,r*0.96,r*0.95,8,0,0,6.2832); ctx.fill();
    ctx.globalAlpha=1;
    ctx.beginPath();
    const n=7;
    for(let i=0;i<n;i++){
      const a=i/n*6.2832-0.4;
      const rr=r*(0.86+0.16*Math.sin(i*2.3+e.ph));
      const px=Math.cos(a)*rr, py=Math.sin(a)*rr*0.94;
      i?ctx.lineTo(px,py):ctx.moveTo(px,py);
    }
    ctx.closePath();
    ctx.globalAlpha=0.74; ctx.fillStyle='#6b665f'; ctx.fill();
    ctx.globalAlpha=0.86; ctx.strokeStyle=INK; ctx.lineWidth=2.2; ctx.stroke();
    ctx.globalAlpha=0.74; ctx.strokeStyle='#a5a097'; ctx.lineWidth=1.35;
    ctx.beginPath();
    ctx.moveTo(-r*0.42,-r*0.52); ctx.lineTo(-r*0.10,-r*0.04);
    ctx.lineTo(-r*0.34,r*0.38);
    ctx.stroke();
    ctx.restore();
  }else if(e.type==='ying'){
    // 影：一枚细长的菱形，中间是空的，后面拖两道残影。
    // 故意用灰线而不是墨线——「虚的」这件事要在颜色上就看出来
    const ang=Math.atan2(S.player.y-e.y,S.player.x-e.x);
    ctx.save();
    ctx.rotate(ang);
    ctx.strokeStyle=MID;
    for(let g=2;g>=1;g--){
      ctx.globalAlpha=0.09*g;
      ctx.strokeStyle=c; ctx.lineWidth=1.6;
      ctx.beginPath();
      ctx.moveTo(-r*(0.9+g*0.75),-r*0.30);
      ctx.lineTo(-r*(1.7+g*0.75),0);
      ctx.lineTo(-r*(0.9+g*0.75),r*0.30);
      ctx.stroke();
    }
    ctx.strokeStyle=MID;
    ctx.globalAlpha=0.92; ctx.lineWidth=1.9;
    ctx.beginPath();
    ctx.moveTo(r*1.45,0); ctx.lineTo(0,-r*0.66);
    ctx.lineTo(-r*1.30,0); ctx.lineTo(0,r*0.66);
    ctx.closePath();
    ctx.globalAlpha=0.56; ctx.fillStyle='#403d38'; ctx.fill();
    ctx.globalAlpha=0.72; ctx.strokeStyle=INK; ctx.stroke();
    // 中轴一道虚线：空心的
    ctx.globalAlpha=0.48; ctx.strokeStyle='#b8b2a6'; ctx.lineWidth=1.1;
    ctx.setLineDash([3,4]);
    ctx.beginPath(); ctx.moveTo(r*0.9,0); ctx.lineTo(-r*0.8,0); ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }else if(e.type==='duan'){
    /* 断：人形，从腰上齐齐断开。
       上半截往上错一点、下半截往下错一点，中间留一道**真空**——
       透出来的是躯干后面那张纸，不是盖上去的浅色块。
       所以它远看是一道墨裂，不是一条白带。 */
    const cut=r*0.05, gap=r*0.105;
    ctx.save(); ctx.beginPath(); ctx.rect(-r*3,-r*3,r*6,r*3+cut); ctx.clip();
    ctx.save(); ctx.translate(-r*0.09,-r*0.07); manBody(); ctx.restore();
    ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.rect(-r*3,cut+gap,r*6,r*3); ctx.clip();
    ctx.save(); ctx.translate(r*0.11,r*0.09); manBody(); ctx.restore();
    ctx.restore();
  }else{
    // 卒 / 甲：人形。甲多一圈甲片，读起来更沉
    manBody();
    if(e.type==='jia'){
      ctx.globalAlpha=0.50; ctx.strokeStyle=c; ctx.lineWidth=3;
      ctx.beginPath(); ctx.arc(0,-r*0.10,r*1.04,Math.PI*0.18,Math.PI*0.82); ctx.stroke();
      ctx.globalAlpha=0.32; ctx.lineWidth=2;
      ctx.beginPath(); ctx.moveTo(-r*0.60,r*0.52); ctx.lineTo(r*0.60,r*0.52); ctx.stroke();
    }
  }

  // 石：被打中之后头顶转小圈
  if(e.stun>0){
    ctx.globalAlpha=0.60; ctx.strokeStyle=SEAL; ctx.lineWidth=1.6;
    for(let i=0;i<2;i++){
      const a=S.t*7+i*Math.PI;
      ctx.beginPath();
      ctx.arc(Math.cos(a)*r*0.55,-r*1.52+Math.sin(a)*3,2.4,0,6.2832);
      ctx.stroke();
    }
  }

  // 病字叠在剪影上：主题坐实，但剪影仍是主角，攻击预警照旧可读
  drawBadGlyph(e,r);

  /* 血条：只在掉过血以后出现，细一道、不带白底也不带红框。
     以前满血也挂一条横杠，压在身体上，看着就是怪身上贴了个「白条」，
     而且一排怪一起挂，画面全是横线。 */
  // 关底的字碑照旧一直显示：一场只有它一个，血条是这场仗的进度
  if(e.hp<e.maxHp-0.01 || e.type==='bei'){
    const hpw=r*1.9, hh=3, hy=r*1.06;
    const k=clamp(e.hp/e.maxHp,0,1);
    // 血槽：极淡的一道墨底，只用来托住剩下的那一截
    ctx.globalAlpha=0.16;
    ctx.fillStyle=INK;
    ctx.fillRect(-hpw/2,hy,hpw,hh);
    ctx.globalAlpha=0.86;
    ctx.fillStyle=e.hurt>0?SEAL:INK;
    ctx.fillRect(-hpw/2,hy,hpw*k,hh);
  }
  ctx.restore();
}

/* 鼓的墨弹：一颗带尾巴的墨点 */
function drawShots(){
  for(const s of S.shots){
    const m=Math.hypot(s.vx,s.vy)||1;
    const ux=s.vx/m, uy=s.vy/m;
    ctx.save();
    ctx.globalAlpha=0.20;
    ctx.strokeStyle=INK; ctx.lineWidth=s.r*1.5; ctx.lineCap='round';
    ctx.beginPath(); ctx.moveTo(s.x-ux*22,s.y-uy*22); ctx.lineTo(s.x,s.y); ctx.stroke();
    ctx.globalAlpha=0.88;
    ctx.fillStyle=INK;
    ctx.beginPath(); ctx.arc(s.x,s.y,s.r,0,6.2832); ctx.fill();
    ctx.globalAlpha=0.55;
    ctx.fillStyle=SEAL;
    ctx.beginPath(); ctx.arc(s.x,s.y,s.r*0.42,0,6.2832); ctx.fill();
    ctx.restore();
  }
}

/* 落雷：先在地上亮出落点，再从天上劈一道有分叉的折线下来。
   三层描边（色晕 → 色芯 → 白芯）+ 触地放射，才像真的雷，不是一根线。
   起点不写死 -26：场地比屏幕高，镜头往下走以后 -26 就跑到画面外，
   闪电只剩一截尾巴，「劈」的感觉全没了。改成从「镜头顶上方」起笔。 */
function boltPath(b,seed){
  // 连锁电弧：两点之间一道抖动的折线。没有它，几道雷各劈各的，
  // 「链」就只是「好几个圈」——横向这一笔才是「跳过去」的读法。
  if(b.x2!==undefined){
    const N=9, pts=[{x:b.x,y:b.y}];
    const dx=b.x2-b.x, dy=b.y2-b.y, m=Math.hypot(dx,dy)||1;
    const nx=-dy/m, ny=dx/m;
    for(let i=1;i<N;i++){
      const t=i/N;
      const amp=Math.sin(t*Math.PI)*(8+7*Math.abs(Math.sin(i*3.1+seed)));
      const o=Math.sin(i*2.7+seed*1.3)*amp;
      pts.push({x:b.x+dx*t+nx*o, y:b.y+dy*t+ny*o});
    }
    pts.push({x:b.x2,y:b.y2});
    return pts;
  }
  const top=camY-40;                       // 镜头顶上方：永远从画面外劈进来
  const pts=[{x:b.x,y:top}];
  const N=9;
  for(let i=1;i<=N;i++){
    const t=i/N, spread=(1-t)*26+4;        // 越靠近地面越收，像被落点「吸」下去
    pts.push({x:b.x+Math.sin(i*2.13+seed)*spread+Math.sin(i*5.1+seed*0.7)*spread*0.42,
      y:lerp(top,b.y,t)});
  }
  pts[pts.length-1]={x:b.x,y:b.y};
  return pts;
}
function strokePts(pts){
  ctx.beginPath(); ctx.moveTo(pts[0].x,pts[0].y);
  for(let i=1;i<pts.length;i++) ctx.lineTo(pts[i].x,pts[i].y);
  ctx.stroke();
}
function drawBolts(){
  for(const b of S.bolts){
    ctx.save();
    if(!b.fired){
      // 落点预告：圈 + 内圈刻度 + 一道往下的虚线，告诉玩家「这里要挨雷」
      const pulse=0.5+0.5*Math.sin(S.t*13+b.x*0.03);
      ctx.globalAlpha=0.16+0.16*pulse;
      ctx.fillStyle=b.hex;
      ctx.beginPath(); ctx.arc(b.x,b.y,b.r*0.72,0,6.2832); ctx.fill();
      ctx.globalAlpha=0.52;
      ctx.strokeStyle=b.hex; ctx.lineWidth=1.6;
      ctx.setLineDash([5,4]);
      ctx.beginPath(); ctx.arc(b.x,b.y,b.r*0.72,0,6.2832); ctx.stroke();
      ctx.beginPath(); ctx.arc(b.x,b.y,b.r*0.42,-Math.PI/2,
        -Math.PI/2+6.2832*(0.25+0.55*pulse)); ctx.stroke();
      ctx.setLineDash([]);
      ctx.globalAlpha=0.30+0.25*pulse;
      ctx.strokeStyle=b.hex; ctx.lineWidth=1;
      ctx.beginPath(); ctx.moveTo(b.x,b.y-72); ctx.lineTo(b.x,b.y-b.r*0.6); ctx.stroke();
      ctx.globalAlpha=0.55;
      ctx.fillStyle=INK;
      ctx.font='12px "Songti SC","STSong",serif';
      ctx.textAlign='center'; ctx.textBaseline='middle';
      ctx.fillText('雷',b.x,b.y);
    }else{
      const k=clamp(1-b.fade/BOLT_FX.life,0,1);
      const seed=b.x*0.13+b.y*0.07;
      const pts=boltPath(b,seed);
      // 雷是「闪」出来的，不是「淡」出来的：前 40% 保持满亮，之后才衰减
      const hot=k>0.6?1:(k/0.6);
      // 连锁电弧比落雷细一档：它是「连接」，不是「劈下来」，粗细要有主次
      const wf=b.thin?0.52:1;
      ctx.lineCap='round'; ctx.lineJoin='round';
      // 外晕：宽而淡，把雷从纸面上顶起来
      ctx.globalAlpha=hot*0.16; ctx.strokeStyle=b.hex; ctx.lineWidth=BOLT_FX.halo*wf;
      strokePts(pts);
      ctx.globalAlpha=hot*0.40; ctx.lineWidth=BOLT_FX.glow*wf;
      strokePts(pts);
      // 墨描边：白芯在浅色纸面上也会读得出来
      ctx.globalAlpha=hot*0.62; ctx.strokeStyle=INK; ctx.lineWidth=BOLT_FX.ink*wf;
      strokePts(pts);
      // 白芯：真正的雷光
      ctx.globalAlpha=hot*1.0; ctx.strokeStyle='#f2ede1'; ctx.lineWidth=BOLT_FX.core*wf;
      strokePts(pts);
      // 电弧不加分叉、不画触地：它的两端本来就是两个落点，再加就糊成一片
      if(b.thin){ ctx.restore(); continue; }
      // 分叉：只从「下半段」甩出去。画在高处会和旁边那道雷的折线连成一片，
      // 四道雷并排时看着像一张横着的网，反而糊了「一竖劈下来」的读法。
      ctx.globalAlpha=hot*0.66; ctx.strokeStyle=b.hex; ctx.lineWidth=1.9;
      for(let fi=0;fi<BOLT_FX.forks;fi++){
        const q=pts[5+fi]; if(!q) continue;
        const side=fi%2?-1:1;
        const len=14+fi*5;
        ctx.beginPath(); ctx.moveTo(q.x,q.y);
        ctx.lineTo(q.x+side*len,q.y+len*1.1);
        ctx.lineTo(q.x+side*len*0.5,q.y+len*1.9);
        ctx.stroke();
      }
      // 触地：白爆芯 + 扩散环 + 放射焦痕
      ctx.globalAlpha=hot*0.30; ctx.fillStyle=b.hex;
      ctx.beginPath(); ctx.arc(b.x,b.y,b.r*0.92,0,6.2832); ctx.fill();
      ctx.globalAlpha=hot*0.98; ctx.fillStyle='#fffdf6';
      ctx.beginPath(); ctx.arc(b.x,b.y,6+13*(1-k),0,6.2832); ctx.fill();
      ctx.globalAlpha=hot*0.80; ctx.strokeStyle=b.hex; ctx.lineWidth=2.6;
      ctx.beginPath(); ctx.arc(b.x,b.y,b.r*(0.66+0.72*(1-k)),0,6.2832); ctx.stroke();
      ctx.globalAlpha=hot*0.62; ctx.lineWidth=1.9;
      for(let i=0;i<8;i++){
        const a=i*0.785+seed*0.1;
        const r0=b.r*0.26, r1=b.r*(0.58+0.5*(1-k));
        ctx.beginPath();
        ctx.moveTo(b.x+Math.cos(a)*r0,b.y+Math.sin(a)*r0*0.62);
        ctx.lineTo(b.x+Math.cos(a)*r1,b.y+Math.sin(a)*r1*0.62);
        ctx.stroke();
      }
    }
    ctx.restore();
  }
}

/* 轨迹预热：出招的一瞬间整条线亮起来，告诉玩家「雷/牙/角就是顺着这条线走的」 */
function drawTelegraphs(){
  for(const tg of S.telegraphs){
    const k=clamp(tg.life/tg.max,0,1);
    if(tg.nodes){
      // 布点：画一串「要炸的点」，不是一条线
      ctx.save();
      for(const q of tg.pts){
        ctx.globalAlpha=0.07*k;
        ctx.fillStyle=tg.hex;
        ctx.beginPath(); ctx.arc(q.x,q.y,46,0,6.2832); ctx.fill();
        ctx.globalAlpha=0.62*k;
        ctx.strokeStyle=tg.hex; ctx.lineWidth=1.6;
        ctx.setLineDash([5,5]);
        ctx.beginPath(); ctx.arc(q.x,q.y,46,0,6.2832); ctx.stroke();
        ctx.setLineDash([]);
        ctx.globalAlpha=0.85*k;
        ctx.lineWidth=2.2;
        ctx.beginPath();
        ctx.moveTo(q.x-7,q.y); ctx.lineTo(q.x+7,q.y);
        ctx.moveTo(q.x,q.y-7); ctx.lineTo(q.x,q.y+7);
        ctx.stroke();
      }
      ctx.restore();
      continue;
    }
    if(tg.pts.length<2) continue;
    ctx.save();
    ctx.globalAlpha=0.30*k;
    ctx.strokeStyle=tg.hex;
    ctx.lineWidth=7; ctx.lineCap='round'; ctx.lineJoin='round';
    ctx.beginPath();
    ctx.moveTo(tg.pts[0].x,tg.pts[0].y);
    for(let i=1;i<tg.pts.length;i++) ctx.lineTo(tg.pts[i].x,tg.pts[i].y);
    ctx.stroke();
    ctx.globalAlpha=0.55*k;
    ctx.lineWidth=1.4;
    ctx.setLineDash([6,7]);
    ctx.beginPath();
    ctx.moveTo(tg.pts[0].x,tg.pts[0].y);
    for(let i=1;i<tg.pts.length;i++) ctx.lineTo(tg.pts[i].x,tg.pts[i].y);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }
}

/* 准星：三种职业各画各的「预告」，九字一律都有，不许有的有一片空白
   人＝这条线要飞出去的整条路（线有多长，判定就有多长，得让人先看见）
   鬼＝要炸的那几个点；兽＝身体要走的路 */
/* 剑技能准星：直接按 swordSkillShape 画，所见即所打 */
function drawSwordSkillReticle(sh,ready){
  const p=S.player, f=p.face;
  ctx.save();
  ctx.lineCap='round'; ctx.lineJoin='round';
  ctx.strokeStyle=S.se.hex;
  if(sh.kind==='ring'){
    // 剑沿圆周绕一圈的轨迹：招一一个圆，蓄满两个同心圆
    const Rs=sh.Rs||[sh.R];
    for(const R of Rs){
      ctx.globalAlpha=ready?0.10:0.04;
      ctx.fillStyle=S.se.hex;
      ctx.beginPath(); ctx.arc(p.x,p.y,R,0,Math.PI*2); ctx.fill();
      ctx.globalAlpha=ready?0.72:0.22;
      ctx.lineWidth=1.8; ctx.setLineDash([6,7]);
      ctx.beginPath(); ctx.arc(p.x,p.y,R,0,Math.PI*2); ctx.stroke();
      ctx.setLineDash([]);
      ctx.globalAlpha=ready?0.5:0.16;
      ctx.beginPath(); ctx.arc(p.x+R,p.y,5,0,6.2832); ctx.stroke();
    }
  }else{
    const pts=wavePts(f.x,f.y,sh.L,sh.amp,sh.cycles);
    ctx.globalAlpha=ready?0.20:0.07;
    ctx.lineWidth=10;
    ctx.beginPath(); ctx.moveTo(pts[0].x,pts[0].y);
    for(let i=1;i<pts.length;i++) ctx.lineTo(pts[i].x,pts[i].y);
    ctx.stroke();
    ctx.globalAlpha=ready?0.72:0.18;
    ctx.lineWidth=1.5; ctx.setLineDash([5,6]); ctx.stroke(); ctx.setLineDash([]);
    const e=pts[pts.length-1];
    ctx.globalAlpha=ready?0.45:0.12;
    ctx.beginPath(); ctx.arc(e.x,e.y,5,0,6.2832); ctx.stroke();
  }
  ctx.restore();
}

function drawReticle(){
  const ready=S.atkBtn.cool<=0;
  if(S.zi.mode==='array'){
    return drawArrayReticle(ready);
  }
  const tj=trajKind();
  if(tj==='ren'){
    // 剑的招式跟式变（波/环），准星必须画真实招式形状，不能老用 templatePts
    if(S.zi.key==='sword' && (S.style==='wave'||S.style==='ring')){
      const charging=S.skillBtn.hold!==null &&
        S.skillBtn.t>=SKILL_KEY.holdAt*0.72 && !S.skillBtn.longFired;
      return drawSwordSkillReticle(swordSkillShape(charging),ready);
    }
    const r=REACH[S.zi.key]||REACH.sword;
    const big=S.atkBtn.charging&&S.atkBtn.charge>=1;
    const L=Math.max(120,W*(big?r.b:r.p));
    const pts=templatePts(S.style,S.player.face.x,S.player.face.y,L,shiAmp(S.style,L));
    if(pts&&pts.length>1){
      ctx.save();
      // 先铺一层粗的淡墨：让「这条线有多长、扫到哪」一眼看见
      ctx.globalAlpha=ready?0.22:0.07;
      ctx.strokeStyle=S.se.hex;
      ctx.lineWidth=10; ctx.lineCap='round'; ctx.lineJoin='round';
      ctx.beginPath(); ctx.moveTo(pts[0].x,pts[0].y);
      for(let i=1;i<pts.length;i++) ctx.lineTo(pts[i].x,pts[i].y);
      ctx.stroke();
      // 再压一条细虚线，标出轨迹本身
      ctx.globalAlpha=ready?0.62:0.16;
      ctx.lineWidth=1.5; ctx.setLineDash([5,6]);
      ctx.stroke();
      ctx.setLineDash([]);
      // 末端：武器会飞到这里（剑到此折返）
      const e=pts[pts.length-1];
      ctx.globalAlpha=ready?0.45:0.12;
      ctx.beginPath(); ctx.arc(e.x,e.y,5,0,6.2832); ctx.stroke();
      ctx.restore();
    }
    return;
  }
  if(tj==='gui'){
    // 鬼的三招瞄准方式完全不同，准星也必须跟着变。
    // 以前三招共用「一排/一圈的点」，看到的是同一张图，打出来却是三招——
    // 「看着一样、打起来不一样」正是同质化最伤人的那一层。
    const big=(S.skillBtn.hold!==null);
    const key=S.zi.key;
    ctx.save();
    ctx.strokeStyle=S.se.hex;
    ctx.lineCap='round';
    if(key==='thunder'){
      // 雷：把整条连锁画出来——准星/第一只 → 跳到谁 → 再跳到谁
      const cfg=ghostCfg('thunder',big);
      const chain=ghostChainTargets(cfg);
      ctx.setLineDash([4,5]); ctx.globalAlpha=ready?0.26:0.09; ctx.lineWidth=1.2;
      ctx.beginPath();
      for(let i=0;i<chain.length;i++){
        const q=chain[i];
        if(i) ctx.lineTo(q.x,q.y); else ctx.moveTo(q.x,q.y);
      }
      ctx.stroke();
      ctx.setLineDash([]);
      for(let i=0;i<chain.length;i++){
        const q=chain[i];
        ctx.globalAlpha=(ready?0.34:0.12)*(i?0.8:1.3);
        ctx.lineWidth=i?1.2:1.8;
        ctx.beginPath(); ctx.arc(q.x,q.y,cfg.r*(i?0.80:1),0,6.2832); ctx.stroke();
      }
      // 主落点：一个十字，标出「第一下劈这里」
      const q0=chain[0];
      ctx.globalAlpha=ready?0.55:0.18; ctx.lineWidth=1.6;
      ctx.beginPath();
      ctx.moveTo(q0.x-8,q0.y); ctx.lineTo(q0.x+8,q0.y);
      ctx.moveTo(q0.x,q0.y-8); ctx.lineTo(q0.x,q0.y+8);
      ctx.stroke();
    }else if(key==='wind'){
      // 风：风场圈 + 三圈螺旋，一眼看出「这里会往里吸」
      const cfg=ghostCfg('wind',big);
      for(const q of ghostWindSpots(cfg)){
        ctx.globalAlpha=ready?0.30:0.10;
        ctx.setLineDash([4,5]); ctx.lineWidth=1.3;
        ctx.beginPath(); ctx.arc(q.x,q.y,cfg.r,0,6.2832); ctx.stroke();
        ctx.setLineDash([]);
        ctx.globalAlpha=ready?0.20:0.07;
        for(let k=1;k<=3;k++){
          ctx.beginPath(); ctx.arc(q.x,q.y,cfg.r*k/4,0,4.7); ctx.stroke();
        }
      }
    }else{
      // 咒：圈出范围，再把「会被挂上的人」一只只标上符
      const cfg=ghostCfg('hex',big);
      const list=ghostHexTargets(cfg);
      if(cfg.r>0){
        const a=aimPoint();
        ctx.globalAlpha=ready?0.24:0.09;
        ctx.setLineDash([4,5]); ctx.lineWidth=1.3;
        ctx.beginPath(); ctx.arc(a.x,a.y,cfg.r,0,6.2832); ctx.stroke();
        ctx.setLineDash([]);
      }
      for(const e of list){
        const R=e.r+8;
        ctx.globalAlpha=ready?0.50:0.16; ctx.lineWidth=1.5;
        ctx.beginPath(); ctx.arc(e.x,e.y,R,0,6.2832); ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(e.x,e.y-R*0.78); ctx.lineTo(e.x,e.y+R*0.78);
        ctx.moveTo(e.x-R*0.44,e.y-R*0.28); ctx.lineTo(e.x+R*0.44,e.y-R*0.28);
        ctx.moveTo(e.x-R*0.34,e.y+R*0.34); ctx.lineTo(e.x+R*0.34,e.y+R*0.34);
        ctx.stroke();
      }
    }
    ctx.restore();
    return;
  }
  if(tj==='shou'){
    const pts=bodyPts(S.style,S.player.face.x,S.player.face.y,(S.atkBtn.charging&&S.atkBtn.charge>=1)?2:1);
    ctx.save();
    ctx.globalAlpha=ready?0.28:0.10;
    ctx.strokeStyle=S.se.hex; ctx.lineWidth=1.4;
    ctx.lineCap='round';
    ctx.setLineDash([5,6]);
    ctx.beginPath(); ctx.moveTo(pts[0].x,pts[0].y);
    for(let i=1;i<pts.length;i++) ctx.lineTo(pts[i].x,pts[i].y);
    ctx.stroke();
    ctx.setLineDash([]);
    // 终点：爪/牙会站到那里，角是顶到那里
    const e=pts[pts.length-1];
    ctx.globalAlpha=ready?0.40:0.14;
    ctx.beginPath(); ctx.arc(e.x,e.y,5,0,6.2832); ctx.stroke();
    ctx.restore();
  }
}

/* 阵的准星：落点永远就是准星那一点，看得见、不随机 */
function drawArrayReticle(ready){
  const a=aimPoint();
  const sh=ARRAY_SHAPE[S.style]||ARRAY_SHAPE.line;
  const big=S.atkBtn.charging&&S.atkBtn.charge>=1;
  const R=sh.R*(big?1.22:1);
  const ang=Math.atan2(S.player.face.y,S.player.face.x);
  const ca=Math.cos(ang), sa=Math.sin(ang);
  ctx.save();
  ctx.translate(a.x,a.y);
  ctx.globalAlpha=ready?0.34:0.14;
  ctx.strokeStyle=S.se.hex; ctx.lineWidth=1.2;
  ctx.setLineDash([5,6]);
  if(sh.mode==='wall'){
    const nx=-sa, ny=ca, half=(sh.len||172)*0.5*(big?1.2:1);
    ctx.beginPath(); ctx.moveTo(-nx*half,-ny*half); ctx.lineTo(nx*half,ny*half); ctx.stroke();
    ctx.setLineDash([]);
    ctx.globalAlpha=ready?0.20:0.08;
    for(const sgn of [-1,1]){
      ctx.beginPath();
      ctx.moveTo(nx*half*sgn-ca*13,ny*half*sgn-sa*13);
      ctx.lineTo(nx*half*sgn+ca*13,ny*half*sgn+sa*13);
      ctx.stroke();
    }
  }else if(sh.mode==='scoop'){
    const a0=ang+Math.PI*0.5, a1=ang+Math.PI*1.5;
    ctx.beginPath(); ctx.arc(0,0,R,a0,a1); ctx.stroke();
    ctx.setLineDash([]);
    ctx.globalAlpha=ready?0.18:0.07;
    ctx.beginPath(); ctx.moveTo(Math.cos(a0)*R,Math.sin(a0)*R);
    ctx.lineTo(Math.cos(a1)*R,Math.sin(a1)*R); ctx.stroke();
  }else if(sh.mode==='rings'){
    ctx.beginPath(); ctx.arc(0,0,R,0,6.2832); ctx.stroke();
    ctx.globalAlpha=ready?0.20:0.08;
    ctx.beginPath(); ctx.arc(0,0,R*0.60,0,6.2832); ctx.stroke();
    ctx.setLineDash([]);
  }else{
    ctx.beginPath(); ctx.arc(0,0,R,0,6.2832); ctx.stroke();
    ctx.setLineDash([]);
  }
  ctx.globalAlpha=ready?0.34:0.14;
  ctx.beginPath();
  ctx.moveTo(-7,0); ctx.lineTo(7,0);
  ctx.moveTo(0,-7); ctx.lineTo(0,7);
  ctx.stroke();
  ctx.restore();

  ctx.save();
  ctx.globalAlpha=ready?0.16:0.07;
  ctx.strokeStyle=S.se.hex; ctx.lineWidth=1.1;
  ctx.beginPath();
  ctx.moveTo(S.player.x,S.player.y); ctx.lineTo(a.x,a.y); ctx.stroke();
  ctx.restore();
}

/* 阵：四种形态四种画法，一眼能看出这次布的是什么 */
function drawArrays(){
  for(const g of S.arrays){
    const k=clamp(g.life/0.55,0,1)*g.born;
    if(k<=0.01) continue;
    ctx.save();
    ctx.translate(g.x,g.y);
    ctx.strokeStyle=g.hex;
    const ca=Math.cos(g.ang), sa=Math.sin(g.ang);

    if(g.mode==='wall'){
      // 阵墙：一道横在你身前的粗线，两端各一个短竖
      const nx=-sa, ny=ca, half=g.len*0.5;
      ctx.globalAlpha=0.10*k;
      ctx.fillStyle=g.hex;
      ctx.beginPath();
      ctx.rect(-nx*half-ca*13,-ny*half-sa*13,nx*half*2+ca*26,ny*half*2+sa*26);
      ctx.fill();
      ctx.globalAlpha=0.52*k;
      ctx.lineWidth=3.4; ctx.lineCap='round';
      ctx.beginPath();
      ctx.moveTo(-nx*half,-ny*half); ctx.lineTo(nx*half,ny*half);
      ctx.stroke();
      ctx.lineWidth=1.6;
      for(const sgn of [-1,1]){
        const bx=nx*half*sgn, by=ny*half*sgn;
        ctx.beginPath();
        ctx.moveTo(bx-ca*14,by-sa*14); ctx.lineTo(bx+ca*14,by+sa*14);
        ctx.stroke();
      }
      ctx.globalAlpha=0.30*k;
      ctx.setLineDash([5,6]);
      ctx.lineWidth=1.2;
      ctx.beginPath();
      ctx.moveTo(-nx*half,-ny*half); ctx.lineTo(nx*half,ny*half);
      ctx.stroke();
      ctx.setLineDash([]);
    }else if(g.mode==='scoop'){
      // 半月：只画朝着你的那一半
      const a0=g.ang+Math.PI*0.5, a1=g.ang+Math.PI*1.5;
      ctx.globalAlpha=0.09*k;
      ctx.fillStyle=g.hex;
      ctx.beginPath(); ctx.arc(0,0,g.r,a0,a1); ctx.closePath(); ctx.fill();
      ctx.globalAlpha=0.50*k;
      ctx.lineWidth=1.8;
      ctx.beginPath(); ctx.arc(0,0,g.r,a0,a1); ctx.stroke();
      ctx.globalAlpha=0.34*k;
      ctx.lineWidth=1.2;
      ctx.beginPath(); ctx.moveTo(Math.cos(a0)*g.r,Math.sin(a0)*g.r);
      ctx.lineTo(Math.cos(a1)*g.r,Math.sin(a1)*g.r); ctx.stroke();
      ctx.globalAlpha=0.22*k;
      for(let i=0;i<5;i++){
        const a=a0+(i+1)/6*(a1-a0);
        ctx.beginPath();
        ctx.moveTo(Math.cos(a)*g.r*0.62,Math.sin(a)*g.r*0.62);
        ctx.lineTo(Math.cos(a)*g.r*0.92,Math.sin(a)*g.r*0.92);
        ctx.stroke();
      }
    }else if(g.mode==='rings'){
      // 双环：外环慢转、内环快转，中间是空的
      ctx.globalAlpha=0.09*k;
      ctx.fillStyle=g.hex;
      ctx.beginPath(); ctx.arc(0,0,g.r*0.60,0,6.2832); ctx.fill();
      ctx.globalAlpha=0.46*k;
      ctx.lineWidth=1.6;
      ctx.setLineDash([9,7]);
      ctx.beginPath(); ctx.arc(0,0,g.r,0,6.2832); ctx.stroke();
      ctx.setLineDash([]);
      ctx.globalAlpha=0.52*k;
      ctx.lineWidth=1.6;
      ctx.setLineDash([4,5]);
      ctx.beginPath(); ctx.arc(0,0,g.r*0.60,0,6.2832); ctx.stroke();
      ctx.setLineDash([]);
      ctx.globalAlpha=0.34*k;
      ctx.lineWidth=1.2;
      for(let i=0;i<3;i++){
        const a=g.spin*1.4+i*2.094;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a)*g.r*0.66,Math.sin(a)*g.r*0.66);
        ctx.lineTo(Math.cos(a)*g.r*0.94,Math.sin(a)*g.r*0.94);
        ctx.stroke();
      }
    }else{
      // 圆阵：整圈 + 旋转方框 + 八道刻度
      ctx.globalAlpha=0.09*k;
      ctx.fillStyle=g.hex;
      ctx.beginPath(); ctx.arc(0,0,g.r,0,6.2832); ctx.fill();
      ctx.globalAlpha=0.52*k;
      ctx.lineWidth=1.6;
      ctx.setLineDash([7,6]);
      ctx.beginPath(); ctx.arc(0,0,g.r,0,6.2832); ctx.stroke();
      ctx.setLineDash([]);
      ctx.globalAlpha=0.26*k;
      ctx.lineWidth=1;
      ctx.beginPath(); ctx.arc(0,0,g.r*0.52,0,6.2832); ctx.stroke();
      ctx.save();
      ctx.rotate(g.spin);
      ctx.globalAlpha=0.40*k;
      ctx.lineWidth=1.3;
      const sd=g.r*0.50;
      ctx.beginPath();
      ctx.moveTo(0,-sd); ctx.lineTo(sd,0); ctx.lineTo(0,sd); ctx.lineTo(-sd,0);
      ctx.closePath(); ctx.stroke();
      ctx.restore();
      ctx.globalAlpha=0.34*k;
      ctx.lineWidth=1.2;
      for(let i=0;i<8;i++){
        const a=g.spin*0.6+i*0.7854;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a)*g.r*0.86,Math.sin(a)*g.r*0.86);
        ctx.lineTo(Math.cos(a)*g.r*0.97,Math.sin(a)*g.r*0.97);
        ctx.stroke();
      }
    }
    ctx.restore();
  }
}

/* 风：三道顺着风向的弧，飘着走；「点」风是一圈向外鼓的气浪 */
function drawGusts(){
  for(const g of S.gusts){
    const k=clamp(g.life/g.max,0,1);
    ctx.save();
    ctx.translate(g.x,g.y);
    if(g.ring){
      // 点：一圈向外膨胀的虚线，告诉你「这一圈都被掀开」
      const grow=g.r*(0.42+0.58*(1-k));
      ctx.globalAlpha=0.34*k;
      ctx.strokeStyle=g.hex; ctx.lineWidth=1.8;
      ctx.setLineDash([6,6]);
      ctx.beginPath(); ctx.arc(0,0,grow,0,6.2832); ctx.stroke();
      ctx.setLineDash([]);
      ctx.globalAlpha=0.16*k;
      ctx.beginPath(); ctx.arc(0,0,grow*0.62,0,6.2832); ctx.stroke();
      ctx.restore();
      continue;
    }
    ctx.rotate(Math.atan2(g.uy,g.ux));
    ctx.globalAlpha=0.28*k;
    ctx.strokeStyle=g.hex; ctx.lineWidth=1.3; ctx.lineCap='round';
    for(let i=0;i<3;i++){
      const off=(i-1)*9;
      const ph=Math.sin(g.t*9+i*2.1)*3;
      ctx.beginPath();
      ctx.moveTo(-g.r*0.62, off+ph);
      ctx.quadraticCurveTo(0, off-7+ph, g.r*0.72, off*0.4+ph);
      ctx.stroke();
    }
    ctx.restore();
  }
}

/* 剑的剑气飞出去之后，人还是拿着剑的——不再有「空手」状态 */
/* 锁了方向就画一条细箭头：随时知道自己下一刀往哪打 */
function drawAimLine(){
  if(!S.aimLock) return;
  const p=S.player, f=p.face;
  const L=58;
  ctx.save();
  ctx.globalAlpha=0.24;
  ctx.strokeStyle=S.se.hex; ctx.lineWidth=1.3; ctx.setLineDash([4,5]);
  ctx.beginPath(); ctx.moveTo(p.x+f.x*24,p.y+f.y*24); ctx.lineTo(p.x+f.x*L,p.y+f.y*L); ctx.stroke();
  ctx.setLineDash([]);
  const ex=p.x+f.x*L, ey=p.y+f.y*L;
  ctx.globalAlpha=0.38; ctx.fillStyle=S.se.hex;
  ctx.beginPath();
  ctx.moveTo(ex,ey);
  ctx.lineTo(ex-f.x*8+f.y*5, ey-f.y*8-f.x*5);
  ctx.lineTo(ex-f.x*8-f.y*5, ey-f.y*8+f.x*5);
  ctx.closePath(); ctx.fill();
  ctx.restore();
}

/* 当前的字不是套在圆上的贴图：职业先决定身体轮廓，字与武器再落在身体上。 */
function drawHeroWeaponMark(key,hex,alpha){
  const f=S.player.face, a=Math.atan2(f.y,f.x);
  ctx.save(); ctx.translate(18,0); ctx.rotate(a);
  ctx.globalAlpha=alpha;
  if(key==='sword'){
    drawSwordArt(0,0,0,0.36,alpha,hex,false);
  }else if(key==='bow'){
    ctx.strokeStyle=INK; ctx.lineWidth=2.7; ctx.lineCap='round';
    ctx.beginPath(); ctx.moveTo(3,-13); ctx.quadraticCurveTo(20,0,3,13); ctx.stroke();
    ctx.strokeStyle='#8c877c'; ctx.lineWidth=1.3; ctx.beginPath(); ctx.moveTo(3,-13); ctx.lineTo(3,13); ctx.stroke();
    ctx.strokeStyle=hex; ctx.lineWidth=1.2; ctx.beginPath(); ctx.moveTo(3,0); ctx.lineTo(24,0); ctx.stroke();
  }else if(key==='cannon'){
    ctx.fillStyle=INK; ctx.beginPath(); ctx.roundRect(3,-6,21,12,2); ctx.fill();
    ctx.fillStyle='#7d776e'; ctx.beginPath(); ctx.moveTo(20,-4); ctx.lineTo(30,-2); ctx.lineTo(30,2); ctx.lineTo(20,4); ctx.closePath(); ctx.fill();
    ctx.strokeStyle=hex; ctx.lineWidth=1.2; ctx.beginPath(); ctx.moveTo(8,-8); ctx.lineTo(8,8); ctx.stroke();
  }else if(key==='array'){
    ctx.strokeStyle=INK; ctx.lineWidth=1.7; ctx.beginPath(); ctx.arc(10,0,13,0,6.2832); ctx.stroke();
    ctx.strokeStyle=hex; ctx.beginPath(); ctx.arc(10,0,7,0,6.2832); ctx.stroke();
    for(let i=0;i<3;i++){ const q=i*2.094; ctx.fillStyle=SEAL; ctx.beginPath(); ctx.arc(10+Math.cos(q)*13,Math.sin(q)*13,2.1,0,6.2832); ctx.fill(); }
  }else if(key==='thunder'){
    ctx.strokeStyle=INK; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(17,-14); ctx.lineTo(7,-2); ctx.lineTo(15,0); ctx.lineTo(5,14); ctx.stroke();
    ctx.strokeStyle=hex; ctx.lineWidth=1.4; ctx.beginPath(); ctx.moveTo(17,-14); ctx.lineTo(7,-2); ctx.lineTo(15,0); ctx.lineTo(5,14); ctx.stroke();
  }else if(key==='wind'){
    ctx.strokeStyle=INK; ctx.lineWidth=2.2; ctx.beginPath(); ctx.arc(7,0,14,-1.05,1.7); ctx.arc(12,0,7,1.8,4.7); ctx.stroke();
  }else if(key==='hex'){
    ctx.fillStyle='#b8b2a6'; ctx.fillRect(6,-13,15,26); ctx.strokeStyle=SEAL; ctx.lineWidth=1.4; ctx.strokeRect(6,-13,15,26);
    ctx.fillStyle=INK; ctx.font='12px "Songti SC","STSong",serif'; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText('咒',13.5,0);
  }else if(key==='claw'){
    ctx.strokeStyle=INK; ctx.lineWidth=3.4; ctx.lineCap='round';
    for(let i=0;i<3;i++){ ctx.beginPath(); ctx.moveTo(5,-9+i*8); ctx.quadraticCurveTo(14,-14+i*8,25,-15+i*8); ctx.stroke(); }
    ctx.strokeStyle=hex; ctx.lineWidth=1.1;
    for(let i=0;i<3;i++){ ctx.beginPath(); ctx.moveTo(7,-9+i*8); ctx.lineTo(24,-15+i*8); ctx.stroke(); }
  }else if(key==='fang'){
    ctx.fillStyle=INK; ctx.beginPath(); ctx.moveTo(4,-11); ctx.quadraticCurveTo(23,-10,27,0); ctx.quadraticCurveTo(23,10,4,11); ctx.quadraticCurveTo(12,0,4,-11); ctx.fill();
    ctx.fillStyle=BONE; ctx.beginPath(); ctx.moveTo(12,-7); ctx.lineTo(17,0); ctx.lineTo(12,7); ctx.closePath(); ctx.fill();
  }else if(key==='horn'){
    ctx.strokeStyle=INK; ctx.lineWidth=4; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(4,-8); ctx.quadraticCurveTo(17,-18,28,-4); ctx.moveTo(4,8); ctx.quadraticCurveTo(17,18,28,4); ctx.stroke();
    ctx.strokeStyle=BONE; ctx.lineWidth=1.2; ctx.beginPath(); ctx.moveTo(5,-8); ctx.quadraticCurveTo(17,-17,27,-4); ctx.moveTo(5,8); ctx.quadraticCurveTo(17,17,27,4); ctx.stroke();
  }
  ctx.restore();
}
/* 技能键蓄力：角色身周浮出一圈剑气，尖端指向当前朝向——瞄得准，也看得出在蓄。 */
function drawChargeBladeAura(){
  const b=S.skillBtn;
  if(b.hold===null || b.t<0.06) return;
  // 蓄满之后剑气还要再留一小会儿：tier2 的余辉就画在这里，
  // 以前 longFired 一律直接 return，于是「满了」那一瞬间反而什么都没有。
  if(b.longFired && !(b.tier2>0)) return;
  const p=S.player, f=p.face, ang=Math.atan2(f.y,f.x);
  const k=clamp(b.t/SKILL_KEY.holdAt,0,1);
  const R=p.r+20+k*16;
  const cfg=SKILL_KEY.blades;
  ctx.save();
  ctx.translate(p.x,p.y);
  ctx.rotate(ang);
  ctx.strokeStyle=S.se.hex;
  ctx.lineCap='round';
  // 内外两圈剑气：外圈长、内圈短，正前方那支最长最亮，明确指向
  for(const layer of [cfg.inner,cfg.outer]){
    const outer=layer===cfg.outer;
    const base=R+(outer?layer.gap:0);
    for(let i=0;i<layer.n;i++){
      const a=(i/layer.n)*Math.PI*2+(outer?Math.PI/layer.n:0);
      const front=Math.abs(a)<0.12 || a>Math.PI*2-0.12;
      const len=front?(outer?26+k*16:16+k*10):(outer?11+k*7:7+k*4);
      ctx.lineWidth=front?2.6:1.3;
      ctx.globalAlpha=(front?0.55:outer?0.24:0.16)+0.42*k;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a)*base, Math.sin(a)*base);
      ctx.lineTo(Math.cos(a)*(base+len), Math.sin(a)*(base+len));
      ctx.stroke();
    }
  }
  // 蓄满临界：一圈朱砂收束，提示松手就放招二
  if(k>0.86){
    ctx.globalAlpha=(k-0.86)*4;
    ctx.strokeStyle=SEAL; ctx.lineWidth=2;
    ctx.beginPath(); ctx.arc(0,0,R-8,0,Math.PI*2); ctx.stroke();
  }
  // 收束弧：从 0 绕到满，和按钮上那圈同一条进度，但画在角色身上——
  // 手按在按钮上时，这是唯一看得见「蓄到哪了」的地方。
  ctx.globalAlpha=0.18+0.42*k;
  ctx.strokeStyle=SEAL; ctx.lineWidth=1.8;
  ctx.beginPath(); ctx.arc(0,0,R+9,-Math.PI/2,-Math.PI/2+Math.PI*2*k); ctx.stroke();
  // 蓄满余辉：身周再荡两圈，配合脚下那圈地面波纹，把「满了」钉死
  if(b.tier2>0){
    for(let i=0;i<2;i++){
      const t=1-b.tier2+i*0.20;
      if(t<0||t>1) continue;
      ctx.globalAlpha=b.tier2*0.55*(1-i*0.35);
      ctx.strokeStyle=SEAL; ctx.lineWidth=2.4-i*0.9;
      ctx.beginPath(); ctx.arc(0,0,R+10+t*48,0,Math.PI*2); ctx.stroke();
    }
  }
  ctx.restore();
}

/* 轨迹残影上的偏旁：一笔写过去，四个偏旁按「起手→沿路→收尾→落点」的顺序依次浮出。
   位置从残影的折线上按弧长取，所以形状怎么变（直冲/回勾/蛇形/绕圈）都跟着走。
   出场时间错开 45ms：写一个字本来就是一画接一画，一起蹦出来像贴图。 */
function drawRadTrails(){
  if(!S.radTrails || !S.radTrails.length) return;
  const cuts=RAD_ART.cuts, sl=slotsOf(), T=RAD_ART.trail;
  for(const rt of S.radTrails){
    const k=clamp(1-rt.t/rt.life,0,1);
    if(k<=0.02) continue;
    for(let c=0;c<cuts.length;c++){
      const rk=sl[cuts[c][2]];
      if(!rk) continue;
      const d=T.start+c*T.gap;
      if(d>rt.total) continue;
      const q=pointAt(rt,d);
      // 出场错开 25ms：一笔写下来本来就是一画接一画。
      // 错开太多（45ms）在一记 0.2 秒的普攻里，后面两个偏旁根本来不及出现。
      const a=clamp((rt.t-c*0.025)/0.04,0,1)*k*0.95;
      if(a<=0.02) continue;
      drawRadOnTrail(q,rk,a,0);
    }
  }
}

/* 部首范围圈：画在地面预告层，淡色填充 + 墨线外沿 */
function drawRadRings(){
  for(const rg of S.radRings){
    if(!rg || rg.life<=0) continue;
    const k=clamp(rg.life/rg.max,0,1);
    const grow=1+0.16*(1-k);
    ctx.save();
    if(rg.solid){
      // 剑气圆环：一道实心剑气带向外扩，环上敌人被斩
      const wd=rg.width||30;
      ctx.globalAlpha=0.18+0.55*k;
      ctx.strokeStyle=rg.hex; ctx.lineWidth=wd*0.55;
      ctx.beginPath(); ctx.arc(rg.x,rg.y,rg.r*grow,0,Math.PI*2); ctx.stroke();
      ctx.globalAlpha=0.5+0.4*k;
      ctx.strokeStyle=INK; ctx.lineWidth=1.6;
      ctx.beginPath(); ctx.arc(rg.x,rg.y,rg.r*grow-wd*0.25,0,Math.PI*2); ctx.stroke();
      ctx.beginPath(); ctx.arc(rg.x,rg.y,rg.r*grow+wd*0.25,0,Math.PI*2); ctx.stroke();
      // 圆环上的剑：剑尖朝外，随环一起扩，剑形一眼可辨
      if(rg.swords){
        for(let i=0;i<rg.swords;i++){
          const a=i/rg.swords*Math.PI*2;
          const sx=rg.x+Math.cos(a)*rg.r*grow, sy=rg.y+Math.sin(a)*rg.r*grow;
          drawMiniSword(sx,sy,a,Math.min(15,wd*0.42),0.55+0.4*k,rg.hex);
        }
      }
    }else{
      ctx.globalAlpha=0.09+0.18*k;
      ctx.fillStyle=rg.hex;
      ctx.beginPath(); ctx.arc(rg.x,rg.y,rg.r*grow,0,Math.PI*2); ctx.fill();
      ctx.globalAlpha=0.36+0.32*k;
      ctx.strokeStyle=rg.hex; ctx.lineWidth=1.8;
      ctx.setLineDash([5,4]);
      ctx.beginPath(); ctx.arc(rg.x,rg.y,rg.r*grow,0,Math.PI*2); ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.restore();
  }
}

/* ================= 角色质感层 =================
   角色本体一直是「实心墨块」——形对了，但没有笔意：边缘齐得像剪刀裁的，
   面上也没有纸。这里补两笔：
     ① 散锋：沿轮廓外扫一圈抖动的短线，像毛笔在宣纸上洇开的毛边；
     ② 飞白：墨体内部点几处纸色，让「墨」是刷上去的而不是填色的。
   都是纯程序化，逐帧用 S.t 做极缓的呼吸，不动形状，只加质感。 */
/* 沿一条路径的「法线向外」扫出散锋。
   pathFn(a) 返回该方向上的 {x0,y0,x1,y1}：x0y0 是轮廓上的点，x1y1 是往外一撇的毛尖。
   角色形状各不相同（方印 / 墨团 / 兽首），毛边必须贴着各自的轮廓走，
   不然圆的毛边贴在方块上会露馅。 */
function drawInkHalo(pathFn,seed,alpha,color){
  const n=26;
  ctx.save();
  ctx.strokeStyle=color||INK;
  ctx.lineCap='round';
  for(let i=0;i<n;i++){
    const a=i/n*6.2832;
    const jitter=Math.sin(a*5.7+seed*3.1)*0.5+0.5;
    const p=pathFn(a);
    if(!p) continue;
    ctx.globalAlpha=alpha*(0.22+0.34*(1-jitter));
    ctx.lineWidth=2.4-jitter*1.5;   // 笔锋：起笔重、收笔轻
    ctx.beginPath();
    ctx.moveTo(p.x0,p.y0);
    ctx.lineTo(p.x1,p.y1);
    ctx.stroke();
  }
  ctx.restore();
}
/* 飞白：干笔擦过纸面留下的白色残痕。
   不是白圆点——点是「破洞」，笔画残痕才像飞白。
   每一道都带方向（斜擦），长短不一，边缘还带一点毛。
   注意：飞白必须绕开正中央——那儿压着字，糊了字就认不出部首了。 */
function drawInkDry(r,seed,alpha){
  const n=6;
  ctx.save();
  ctx.fillStyle=PAPER;
  for(let i=0;i<n;i++){
    const a=(i/n)*6.2832+seed*2.3;
    const d=r*(0.52+0.30*((i*0.37+seed)%1));   // 半径下限抬高：只在「外围一圈」飞白
    const px=Math.cos(a)*d, py=Math.sin(a)*d*0.82;
    const rr=r*(0.10+0.08*((i*0.61+seed)%1));
    // 干笔是斜着擦的：方向大致一致，角度随位置微偏
    const ang=-0.72+Math.sin(a*2.1+seed)*0.34;
    ctx.globalAlpha=alpha*(0.20+0.22*((i*0.43+seed)%1));
    // 用一道扁椭圆当笔痕：长轴顺着擦的方向
    ctx.save();
    ctx.translate(px,py);
    ctx.rotate(ang);
    ctx.beginPath();
    ctx.ellipse(0,0,rr*1.7,rr*0.40,0,0,6.2832);
    ctx.fill();
    // 笔痕边缘再补一点点纸色，让它有毛边而不是一个规整椭圆
    ctx.globalAlpha=alpha*0.14;
    ctx.beginPath();
    ctx.ellipse(rr*0.6,-rr*0.14,rr*0.8,rr*0.22,0,0,6.2832);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

/* 轨迹上浮现的偏旁：一段轨迹走到哪，那个偏旁的字就浮在哪。
   底下垫一条导入的飞白笔触（assets/fx/ink_stroke.png），字才像写在墨上，
   而不是飘在半空。素材没加载出来就只画字，颜色照样在。 */
/* 两色混合，用于「把偏旁色往纸色提亮一点」。
   轨迹本身是深墨，深墨色的偏旁（石 #4a4741、木 #4a6b45）压上去等于隐形，
   所以轨迹上的偏旁统一往纸色掺 28%，既保住各自的色相，又永远比底下的墨亮一档。 */
function mixHex(hex,to,t){
  const pr=function(h){
    return [parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
  };
  const a=pr(hex), b=pr(to);
  const c=[0,1,2].map(function(i){ return Math.round(a[i]+(b[i]-a[i])*t); });
  return 'rgb('+c[0]+','+c[1]+','+c[2]+')';
}

/* 轨迹上浮现的偏旁。
   位置由调用方给（笔画的某一段中点），字形保持正立——汉字不跟着笔画转，
   转了就成了花纹而不是字。底下垫一层导入的横扫笔触，是「这一笔写出来的」的底。 */
function drawRadOnTrail(p,rk,alpha,ang){
  if(!p) return;
  const T=RAD_ART.trail, rd=RADICALS[rk];
  if(!rd) return;
  ctx.save();
  blitFx('stroke',p.x,p.y,T.size*T.strokeW,T.size*0.95,ang,alpha*T.strokeA);
  ctx.globalAlpha=clamp(alpha*T.alpha,0,1);
  // 笔触是中灰墨，深色的偏旁（石/木/彡）压上去会糊成一片，
  // 所以：① 颜色往纸色掺 28% 提亮 ② 一圈纸色柔光把字从笔触上「揭」出来
  ctx.shadowColor=RAD_ART.halo.hex; ctx.shadowBlur=T.halo;
  ctx.fillStyle=mixHex(rd.hex,'#f4f1e9',0.30);
  ctx.font=Math.round(T.size)+'px "Songti SC","STSong",serif';
  ctx.textAlign='center'; ctx.textBaseline='middle';
  ctx.fillText(rd.name,p.x,p.y);
  ctx.restore();
}

/* 把已装的偏旁长到角色身上那个字上，合体成一个字。
   坐标系是「已经 rotate(-ang) 回来、以字心为原点」的平面，所以直接用正负偏移。
   主字留在躯干正中，偏旁落在躯干外的纸上（躯干只有 28px，五个字塞进去谁也读不出），
   每个偏旁再从字心方向挑出一小笔「接笔」连回主字——这一笔才是「长在字上」的来源。 */
function drawRadicalsOnZi(fs,alpha){
  const sl=slotsOf(), A=RAD_ART;
  if(!SLOT_ORDER.some(function(k){ return !!sl[k]; })) return;
  const rs=Math.round(fs*A.size), LK=A.link, HL=A.halo;
  ctx.save();
  ctx.textAlign='center'; ctx.textBaseline='middle';
  ctx.font=rs+'px "Songti SC","STSong",serif';
  for(const pos of SLOT_ORDER){
    const k=sl[pos]; if(!k) continue;
    const rd=RADICALS[k], o=A.off[pos];
    if(!rd||!o) continue;
    const dx=o.x*fs, dy=o.y*fs;
    // 刚装上的那一个会亮一下（slotFlash 由拾取时写入）
    const fl=S.slotFlash?clamp(S.slotFlash[pos]||0,0,1):0;
    const al=clamp(alpha*(0.90+fl*0.9),0,1);
    // ① 留白：纸色径向渐变，中心实、边缘散，压在焦墨上把纸面「透」出来
    const hr=rs*HL.r;
    const g=ctx.createRadialGradient(dx,dy,0,dx,dy,hr);
    g.addColorStop(0,rgba(HL.hex,HL.a0*al));
    g.addColorStop(0.58,rgba(HL.hex,HL.a1*al));
    g.addColorStop(1,rgba(HL.hex,0));
    ctx.fillStyle=g;
    ctx.beginPath(); ctx.arc(dx,dy,hr,0,6.2832); ctx.fill();
    // ② 接笔：从字心方向往外挑，把偏旁「焊」在主字上
    ctx.globalAlpha=al*LK.a;
    ctx.strokeStyle=rd.hex; ctx.lineWidth=LK.w; ctx.lineCap='round';
    ctx.beginPath();
    ctx.moveTo(dx*LK.from,dy*LK.from);
    ctx.lineTo(dx*LK.to,dy*LK.to);
    ctx.stroke();
    // ③ 偏旁本身
    ctx.globalAlpha=al;
    ctx.shadowColor=HL.hex; ctx.shadowBlur=HL.blur;
    ctx.fillStyle=mixHex(rd.hex,'#f4f1e9',A.lift);
    ctx.fillText(rd.name,dx,dy+1);
    ctx.shadowBlur=0;
  }
  ctx.restore();
}

function drawPlayer(){  const p=S.player, job=S.job&&S.job.key||'ren';
  const f=p.face, ang=Math.atan2(f.y,f.x);
  const base=S.invuln>0?(0.48+0.28*Math.abs(Math.sin(S.invuln*22))):1;
  const pulse=0.5+0.5*Math.sin(S.t*4.6);
  ctx.save(); ctx.globalAlpha=base;
  // 落地墨影：不再是实心椭圆，而是三层叠出来的「湿影」——芯实、边虚、外有一圈洇。
  const shY=p.y+p.r*0.80;
  ctx.save();
  ctx.fillStyle='rgba(28,23,18,0.20)';
  ctx.beginPath(); ctx.ellipse(p.x+3,shY,p.r*1.44,p.r*0.46,-0.08,0,6.2832); ctx.fill();
  ctx.fillStyle='rgba(28,23,18,0.10)';
  ctx.beginPath(); ctx.ellipse(p.x+5,shY+1,p.r*1.86,p.r*0.62,-0.08,0,6.2832); ctx.fill();
  ctx.globalAlpha=base*0.06;
  ctx.fillStyle=INK;
  ctx.beginPath(); ctx.ellipse(p.x+6,shY+2,p.r*2.30,p.r*0.78,-0.08,0,6.2832); ctx.fill();
  ctx.restore();
  ctx.globalAlpha=base;
  ctx.translate(p.x,p.y); ctx.rotate(ang);
  // 散锋毛边：贴着各自的轮廓往外扫，角色就不是「剪贴」的了
  const pr=p.r;
  const outline = job==='ren'
    ? (function(a){          // 人：一方印胚，是方角
        const r=pr*1.02, w=r*0.88, h=r*0.93;
        const ax=Math.abs(Math.cos(a)), ay=Math.abs(Math.sin(a));
        const m=Math.max(ax,ay); if(m<0.001) return null;
        return {x:Math.cos(a)/m*w, y:Math.sin(a)/m*h};
      })
    : job==='gui'
    ? (function(a){          // 鬼：扁圆墨团
        const r=pr*1.04;
        return {x:Math.cos(a)*r, y:Math.sin(a)*r*0.85};
      })
    : (function(a){           // 兽：兽首，前宽后窄
        const r=pr;
        return {x:Math.cos(a)*r*1.05, y:Math.sin(a)*r*0.88};
      });
  drawInkHalo(function(a){
    const o=outline(a);
    if(!o) return null;
    const m=Math.hypot(o.x,o.y)||1;
    // 毛尖沿半径往外一撇，长短随位置起伏：像散锋，不像刺
    const j=0.5+0.5*Math.sin(a*5.7+S.t*0.9+ang);
    const len=pr*(0.045+0.075*j);
    return {x0:o.x,y0:o.y,x1:o.x+o.x/m*len,y1:o.y+o.y/m*len};
  }, S.t*0.10+ang*0.7, base*(0.30+0.10*pulse), job==='shou'?INK_LIGHT:INK);
  ctx.globalAlpha=base;
  if(job==='ren'){
    // 人：一方楷书印胚，四角略有缺口，像压在纸上的墨印。
    const r=p.r*1.02;
    // 印钮：印章顶上那个把手。加上它，「方印」才是个拿在手里的物件，
    // 而不是一块贴在地上的方块——这是人和另外两个职业最直观的分界。
    // 上槽装了偏旁时让位：那一位现在是偏旁的座位（「放在上就安在字上方」），
    // 两个都画会在同一处叠成一块黑，偏旁直接被把手盖掉。
    if(!slotsOf().top){
      ctx.globalAlpha=base*0.90; ctx.fillStyle=INK;
      ctx.beginPath();
      ctx.moveTo(-r*0.24,-r*1.00); ctx.lineTo(r*0.24,-r*1.00);
      ctx.lineTo(r*0.17,-r*1.24); ctx.lineTo(-r*0.17,-r*1.24);
      ctx.closePath(); ctx.fill();
    }
    ctx.globalAlpha=base;
    ctx.fillStyle=INK; ctx.beginPath();
    ctx.moveTo(-r*0.78,-r*0.92); ctx.lineTo(r*0.72,-r*0.90);
    ctx.lineTo(r*0.94,-r*0.70); ctx.lineTo(r*0.91,r*0.76);
    ctx.lineTo(r*0.70,r*0.94); ctx.lineTo(-r*0.74,r*0.90);
    ctx.lineTo(-r*0.94,r*0.68); ctx.lineTo(-r*0.90,-r*0.72); ctx.closePath(); ctx.fill();
    ctx.strokeStyle='#8c877c'; ctx.lineWidth=1.25; ctx.strokeRect(-r*0.66,-r*0.66,r*1.32,r*1.32);
    ctx.globalAlpha=base*0.48; ctx.strokeStyle='#b8b2a6'; ctx.lineWidth=0.8;
    ctx.beginPath(); ctx.moveTo(-r*0.48,-r*0.47); ctx.lineTo(r*0.48,r*0.47); ctx.moveTo(r*0.48,-r*0.47); ctx.lineTo(-r*0.48,r*0.47); ctx.stroke();
    // 朱文边：印面外再走一圈细朱线。真印章「朱文」就是把字与边一起刻出来，
    // 一圈红线比一圈灰线更像印，也是人唯一的暖色。
    ctx.globalAlpha=base*0.62; ctx.strokeStyle=SEAL; ctx.lineWidth=1.3;
    ctx.strokeRect(-r*0.74,-r*0.74,r*1.48,r*1.48);
    ctx.globalAlpha=base;
    ctx.fillStyle=SEAL; ctx.fillRect(-r*0.76,-r*0.76,5.2,5.2);
  }else if(job==='gui'){
    // 鬼：篆符卷轴与游魂墨团，不用圆环描边堆成机械光圈。
    // 飘带先画在墨团后面：两条随时间摆的长曲线，鬼的「魂」就靠这两条线读出来。
    // 没有它，鬼只是「一个椭圆」；有了它，才像有东西在后面拖着走。
    ctx.globalAlpha=base*0.30; ctx.strokeStyle=INK; ctx.lineCap='round';
    for(let i=0;i<2;i++){
      const sgn=i?-1:1, ph=S.t*2.4+i*2.1;
      // 两道粗细不同的笔：一道是带子，一道是带子上的浓墨边，
      // 单根等粗的线读起来像「腿」，一粗一细才像飘着的布。
      const draw=function(w,al){
        ctx.globalAlpha=base*al; ctx.lineWidth=w;
        ctx.beginPath();
        ctx.moveTo(sgn*p.r*0.50,p.r*0.30);
        ctx.bezierCurveTo(
          sgn*p.r*(1.08+0.12*Math.sin(ph)), p.r*(0.90+0.20*Math.cos(ph)),
          sgn*p.r*(0.46+0.26*Math.sin(ph*1.3)), p.r*(1.90+0.24*Math.sin(ph*0.8)),
          sgn*p.r*(1.02+0.20*Math.cos(ph)), p.r*(2.55+0.16*Math.sin(ph*1.1)));
        ctx.stroke();
      };
      draw(3.4,0.16);
      draw(1.5,0.30);
    }
    ctx.globalAlpha=base;
    ctx.fillStyle=INK; ctx.beginPath(); ctx.ellipse(0,0,p.r*1.04,p.r*0.88,-0.12,0,6.2832); ctx.fill();
    ctx.globalAlpha=base*0.56; ctx.fillStyle='#6b665f';
    ctx.beginPath(); ctx.ellipse(-p.r*0.17,p.r*0.12,p.r*0.62,p.r*0.48,-0.35,0,6.2832); ctx.fill();
    ctx.globalAlpha=base; ctx.strokeStyle=SEAL; ctx.lineWidth=1.4;
    ctx.beginPath(); ctx.moveTo(-p.r*0.68,-p.r*0.68); ctx.lineTo(-p.r*0.98,-p.r*1.15); ctx.lineTo(-p.r*0.34,-p.r*0.84); ctx.stroke();
    ctx.strokeStyle='#a5a097'; ctx.lineWidth=1.0;
    ctx.beginPath(); ctx.moveTo(-p.r*0.76,p.r*0.45); ctx.quadraticCurveTo(-p.r*1.2,p.r*1.0,-p.r*1.05,p.r*1.25); ctx.stroke();
    for(let i=0;i<3;i++){
      const a=S.t*1.25+i*2.094;
      ctx.globalAlpha=base*(0.35+0.35*pulse); ctx.fillStyle=i===0?SEAL:'#6b665f';
      ctx.beginPath(); ctx.ellipse(Math.cos(a)*(p.r+11),Math.sin(a)*(p.r+8),3.2,5.2,a,0,6.2832); ctx.fill();
    }
  }else{
    // 兽：甲骨兽首，额骨、双角与獠牙构成明显的兽形剪影。
    const r=p.r;
    ctx.fillStyle=INK; ctx.beginPath();
    ctx.moveTo(-r*1.05,-r*0.26); ctx.lineTo(-r*0.72,-r*0.78);
    ctx.lineTo(-r*0.34,-r*0.64); ctx.lineTo(0,-r*0.95);
    ctx.lineTo(r*0.34,-r*0.64); ctx.lineTo(r*0.72,-r*0.78);
    ctx.lineTo(r*1.05,-r*0.26); ctx.lineTo(r*0.82,r*0.56);
    ctx.lineTo(r*0.34,r*0.92); ctx.lineTo(0,r*0.72);
    ctx.lineTo(-r*0.34,r*0.92); ctx.lineTo(-r*0.82,r*0.56); ctx.closePath(); ctx.fill();
    ctx.fillStyle='#6b665f'; ctx.beginPath();
    ctx.moveTo(-r*0.62,-r*0.58); ctx.quadraticCurveTo(-r*1.02,-r*1.42,-r*0.90,-r*1.48);
    ctx.quadraticCurveTo(-r*0.52,-r*1.28,-r*0.24,-r*0.66); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(r*0.62,-r*0.58); ctx.quadraticCurveTo(r*1.02,-r*1.42,r*0.90,-r*1.48);
    ctx.quadraticCurveTo(r*0.52,-r*1.28,r*0.24,-r*0.66); ctx.closePath(); ctx.fill();
    ctx.fillStyle=BONE;
    ctx.beginPath(); ctx.moveTo(-r*0.58,r*0.22); ctx.lineTo(-r*0.25,r*0.60); ctx.lineTo(-r*0.34,r*0.02); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(r*0.58,r*0.22); ctx.lineTo(r*0.25,r*0.60); ctx.lineTo(r*0.34,r*0.02); ctx.closePath(); ctx.fill();
    ctx.strokeStyle='#b8b2a6'; ctx.lineWidth=1.1; ctx.globalAlpha=base*(0.58+0.2*pulse);
    for(let i=-1;i<=1;i++){ ctx.beginPath(); ctx.moveTo(-7,i*7); ctx.lineTo(0,i*7-2); ctx.lineTo(7,i*7); ctx.stroke(); }
    // 额骨裂纹：甲骨是「烧裂了再刻」的，额头上这一道折线是兽的「骨」味所在，
    // 也是和人的印、鬼的墨团拉开距离的第三个特征。
    ctx.globalAlpha=base*0.62; ctx.strokeStyle=BONE; ctx.lineWidth=1.2; ctx.lineCap='round';
    ctx.beginPath();
    ctx.moveTo(-r*0.16,-r*0.66);
    ctx.lineTo(-r*0.04,-r*0.40);
    ctx.lineTo(-r*0.13,-r*0.20);
    ctx.lineTo(r*0.02,r*0.02);
    ctx.stroke();
    // 颈后的骨刺：三根，越往外越短
    ctx.globalAlpha=base*0.72; ctx.fillStyle=BONE;
    for(let i=-1;i<=1;i++){
      const bx=i*r*0.34;
      ctx.beginPath();
      ctx.moveTo(bx-r*0.075,-r*0.62);
      ctx.lineTo(bx+r*0.075,-r*0.62);
      ctx.lineTo(bx+i*r*0.13,-r*(0.98-Math.abs(i)*0.16));
      ctx.closePath(); ctx.fill();
    }
    ctx.globalAlpha=base;
  }
  // 浓墨核心：压在剪影下半部，把「墨」的重量坐住。
  // 放在本体之后、字之前——字要浮在最上层，不能被墨吞掉。
  // 兽首本来就是焦墨，再压就成一坨了，所以给兽减弱。
  const coreA = job==='shou' ? 0.16 : 0.34;
  ctx.globalAlpha=base*coreA;
  ctx.fillStyle=INK;
  ctx.beginPath(); ctx.ellipse(0,p.r*0.22,p.r*0.70,p.r*0.56,0,0,6.2832); ctx.fill();
  ctx.globalAlpha=base;
  // 飞白：压在浓墨之上，字之下。墨是刷上去的，所以要有干笔擦过的白。
  // 人（拓印）最明显，鬼（湿墨）最淡，兽（焦墨）居中。
  if(job==='ren')      drawInkDry(p.r*1.00,0.31,base*1.25);
  else if(job==='gui') drawInkDry(p.r*1.02,0.77,base*0.80);
  else                 drawInkDry(p.r*1.02,0.53,base*1.05);
  // 书体字仍是识别核心，使用旧纸色而非纯白。
  // 已装的偏旁直接长在这个字上：上槽在上方、左槽在左边，四个槽位对应汉字四种结构。
  // 这才是「部首」第一次在画面里变成看得见的结构，而不只是 HUD 里四个格子。
  /* 武器标记先画、压在合体字下面。
     它固定在身侧 18px 处，而右槽的偏旁落在 1.14×17≈19px——两者正好同一块地方。
     以前武器后画，面对面朝右时刀身直接把「彡」切掉一半，看着像偏旁丢了。
     武器是「手上拿着什么」的提示，偏旁是「身上长了什么」的结构，后者更重要。 */
  ctx.save(); ctx.rotate(-ang); drawHeroWeaponMark(S.zi.key,S.se.hex,0.96); ctx.restore();
  const sc=1+0.14*Math.sin(S.morph*Math.PI);
  ctx.save(); ctx.rotate(-ang); ctx.scale(sc,sc);
  // 主字与偏旁用同一套字号（RAD_ART.zi），偏旁才能按比例咬在主字外框上。
  // 兽的本体是横宽的兽首，主字比人鬼收 1px，四个偏旁才不会压到角上。
  const fsn=(job==='shou'?RAD_ART.zi-1:RAD_ART.zi);
  ctx.fillStyle='#eee9dd'; ctx.font=fsn+'px "Songti SC","STSong",serif';
  ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText(S.zi.name,0,1);
  drawRadicalsOnZi(fsn,base);
  ctx.restore();
  if(job==='ren'){
    ctx.globalAlpha=base*0.60; ctx.strokeStyle=SEAL; ctx.lineWidth=1.4;
    ctx.beginPath(); ctx.moveTo(p.r*0.88,-p.r*0.55); ctx.lineTo(p.r*1.16,-p.r*0.35); ctx.stroke();
  }else if(job==='shou'){
    ctx.globalAlpha=base*0.62; ctx.strokeStyle=BONE; ctx.lineWidth=1.5;
    ctx.beginPath(); ctx.moveTo(-p.r*0.4,p.r*0.68); ctx.lineTo(0,p.r*1.0); ctx.lineTo(p.r*0.4,p.r*0.68); ctx.stroke();
  }
  if(S.morph>0){
    ctx.globalAlpha=base*S.morph*0.38; ctx.strokeStyle=SEAL; ctx.lineWidth=1.5;
    ctx.beginPath(); ctx.arc(0,0,p.r+12+(1-S.morph)*12,0,6.2832); ctx.stroke();
  }
  // 蓄力到位：身上浮一圈朱砂气，蓄满比破式更亮更急——一眼看出「这一下不一样」
  if(S.atkBtn.charging && S.atkBtn.charge>=HEAVY_AT){
    const full=S.atkBtn.charge>=1;
    ctx.globalAlpha=base*(full?(0.28+0.18*Math.abs(Math.sin(S.t*14))):0.16);
    ctx.strokeStyle=SEAL; ctx.lineWidth=full?2.6:1.6;
    ctx.beginPath(); ctx.arc(0,0,p.r+(full?15:10)+(full?2*Math.sin(S.t*10):0),0,6.2832); ctx.stroke();
  }
  ctx.restore();
}

/* 带纸色描边的文字，保证压在墨迹上也读得清 */
/* 纸色描边 + 填色。
   描边粗细必须跟着字号走：固定 1.8px 在 26px 的大字上只是提亮，
   在 14px 的小字上会把字腔糊死（汉字笔画间隙本来就只有 1px 上下）。
   0.07 倍字号正好让 26px 还是 1.8，小字自动收到 1.0。 */
function haloText(txt,x,y,font,color){
  ctx.font=font;
  const m=/(\d+(?:\.\d+)?)px/.exec(font);
  const fs=m?parseFloat(m[1]):16;
  ctx.lineWidth=Math.max(0.85,Math.min(1.9,fs*0.07));
  ctx.lineJoin='round';
  ctx.strokeStyle='rgba(205,190,160,0.48)';
  ctx.strokeText(txt,x,y);
  ctx.fillStyle=color;
  ctx.fillText(txt,x,y);
}

function drawGlyph(kind,cx,cy,s,color,lw){
  ctx.save();
  ctx.strokeStyle=color; ctx.lineWidth=lw; ctx.lineCap='round'; ctx.lineJoin='round';
  ctx.beginPath();
  if(kind==='line'){
    ctx.moveTo(cx-s,cy+s*0.42); ctx.lineTo(cx+s,cy-s*0.42);
  }else if(kind==='arc'){
    ctx.moveTo(cx-s,cy+s*0.55);
    ctx.quadraticCurveTo(cx,cy-s*1.15,cx+s,cy+s*0.55);
  }else if(kind==='wave'){
    for(let i=0;i<=14;i++){
      const t=i/14;
      const x=cx-s+t*2*s;
      const y=cy+Math.sin(t*Math.PI*2)*s*0.62;
      if(i) ctx.lineTo(x,y); else ctx.moveTo(x,y);
    }
  }else{
    ctx.arc(cx,cy,s*0.74,0,6.2832);
  }
  ctx.stroke();
  ctx.restore();
}

/* 四式常驻在手边：点一下就换，普攻的形状立刻跟着变 */
/* 换键：人兽点一下转式、按住转字；鬼点了切技能组。
   两排按钮撤掉以后，屏幕右下一大片让给了战场，手指还是那两根。 */

/* 技能键：短按招一，长按蓄满招二；外圈显示当前招式名与墨耗 */
/* ================= 按钮 =================
   三个键（普攻/技能/大招/换式）原来是「半透明圆」，看着像调试用的占位符。
   统一改成一枚宣纸圆牌：纸面带毛边、墨圈是手画的（起收笔有轻重）、
   右下角压一枚朱印，底下有一道投影让它浮起来。
   全部程序化绘制，一张图都不用。 */
function inkCircle(x,y,r,seed){
  // 手绘感：半径按角度轻微起伏，起笔收笔处略重
  const n=26, wob=0.026+0.012*Math.sin(seed*7.13);
  ctx.beginPath();
  for(let i=0;i<=n;i++){
    const a=i/n*6.2832;
    const rr=r*(1+Math.sin(a*3+seed)*wob+Math.sin(a*7+seed*2.1)*wob*0.45);
    const px=x+Math.cos(a)*rr, py=y+Math.sin(a)*rr;
    if(i===0) ctx.moveTo(px,py); else ctx.lineTo(px,py);
  }
  ctx.closePath();
}
/* 纸牌：外圈墨线 + 内圈淡墨 + 一枚朱印 + 底部投影 */
function paperBtn(x,y,r,opt){
  const o=opt||{};
  const ink=o.ink||INK, seal=o.seal||SEAL;
  ctx.save();
  // 投影：往下压一点，牌就有厚度
  ctx.globalAlpha=0.13;
  ctx.fillStyle='#3a352e';
  ctx.beginPath(); ctx.ellipse(x+2.5,y+4,r*0.94,r*0.90,0,0,6.2832); ctx.fill();
  // 纸面：不是纯色，中心亮边缘暗，像一张压平的宣纸
  const g=ctx.createRadialGradient(x-r*0.22,y-r*0.26,r*0.12,x,y,r*1.02);
  g.addColorStop(0,'rgba(250,247,238,0.98)');
  g.addColorStop(0.62,'rgba(236,230,214,0.94)');
  g.addColorStop(1,'rgba(206,197,178,0.90)');
  ctx.globalAlpha=o.alpha===undefined?1:o.alpha;
  ctx.fillStyle=g;
  inkCircle(x,y,r,o.seed||0); ctx.fill();
  // 墨边：外圈一道粗墨（重按的那种），内圈一道极淡的飞白
  ctx.globalAlpha=(o.alpha===undefined?1:o.alpha)*(o.lineAlpha===undefined?1:o.lineAlpha);
  ctx.strokeStyle=ink; ctx.lineWidth=o.lw||1.9; ctx.lineJoin='round';
  inkCircle(x,y,r,o.seed||0); ctx.stroke();
  ctx.globalAlpha=(o.alpha===undefined?1:o.alpha)*0.30;
  ctx.strokeStyle='#8c877c'; ctx.lineWidth=0.9;
  inkCircle(x,y,r*0.80,(o.seed||0)+1.7); ctx.stroke();
  // 朱印：右下角一枚小小的方印，是整块画面里唯一的暖色
  if(o.stamp!==false){
    ctx.globalAlpha=(o.alpha===undefined?1:o.alpha)*(o.stampAlpha===undefined?0.80:o.stampAlpha);
    ctx.fillStyle=seal;
    const sz=Math.max(3,r*0.20);
    ctx.translate(x+r*0.60,y+r*0.62); ctx.rotate(-0.16);
    ctx.fillRect(-sz*0.5,-sz*0.5,sz,sz);
    // 印泥不匀：右下角缺一小块
    ctx.globalCompositeOperation='destination-out';
    ctx.fillRect(sz*0.16,sz*0.18,sz*0.34,sz*0.32);
    ctx.globalCompositeOperation='source-over';
    ctx.setTransform(DPR,0,0,DPR,0,0);
  }
  ctx.restore();
}

/* 圆牌外面再罩一层光：就绪时微微发亮，冷却时暗下去 */
function btnGlow(x,y,r,color,amount){
  if(amount<=0.001) return;
  ctx.save();
  ctx.globalAlpha=amount;
  const g=ctx.createRadialGradient(x,y,r*0.72,x,y,r*1.45);
  g.addColorStop(0,'rgba(0,0,0,0)');
  g.addColorStop(0.55,rgba(color,0.42));
  g.addColorStop(1,'rgba(0,0,0,0)');
  ctx.fillStyle=g;
  ctx.beginPath(); ctx.arc(x,y,r*1.45,0,6.2832); ctx.fill();
  ctx.restore();
}

function drawSkillBtn(){
  const b=S.skillBtn, jk=(S.job&&S.job.key)||'ren';
  const sk=skillOf();
  const cur=sk.s1;
  const held=b.hold!==null, ready=skillReady(1);
  ctx.save();
  // 就绪时罩一层朱光，一眼看出「这一下能放」
  btnGlow(b.x,b.y,b.r,SEAL,ready?0.34:0);
  // 纸牌：就绪时用本命的药色做边，不就绪退回墨色
  paperBtn(b.x,b.y,b.r,{
    seed:1.3,
    ink:ready?S.se.hex:INK,
    seal:ready?SEAL:'#8c877c',
    alpha:held?0.72:0.94,
    stampAlpha:ready?0.85:0.32
  });
  // 未就绪：整块压暗，并且虚线提示「在回墨」
  if(!ready){
    ctx.globalAlpha=0.44;
    ctx.fillStyle='#3a352e';
    inkCircle(b.x,b.y,b.r,1.3); ctx.fill();
    ctx.globalAlpha=0.30; ctx.strokeStyle=SEAL; ctx.lineWidth=1.4;
    ctx.setLineDash([4,4]);
    inkCircle(b.x,b.y,b.r-3,1.3); ctx.stroke();
    ctx.setLineDash([]);
  }
  // 长按进度：朱砂绕满＝招二
  if(held && !b.longFired){
    const k=clamp(b.t/SKILL_KEY.holdAt,0,1);
    ctx.globalAlpha=0.92; ctx.strokeStyle=SEAL; ctx.lineWidth=3.4; ctx.lineCap='round';
    ctx.beginPath(); ctx.arc(b.x,b.y,b.r+4,-Math.PI/2,-Math.PI/2+6.2832*k); ctx.stroke();
    // 最后两成：圈变粗、往外扩一点。手指压着按钮也能从边缘余光看出「快满了」
    if(k>0.8){
      const p2=(k-0.8)/0.2;
      ctx.globalAlpha=0.26+0.5*p2;
      ctx.lineWidth=3.4+4.2*p2;
      ctx.beginPath(); ctx.arc(b.x,b.y,b.r+4+3*p2,-Math.PI/2,-Math.PI/2+6.2832*k); ctx.stroke();
    }
  }
  // 蓄满那一刻的余辉：一圈朱砂从按钮上炸开再收掉，和角色脚下那圈同时发生
  if(b.tier2>0){
    const t=1-b.tier2;
    ctx.globalAlpha=b.tier2*0.9;
    ctx.strokeStyle=SEAL; ctx.lineWidth=0.8+2.8*b.tier2;
    ctx.beginPath(); ctx.arc(b.x,b.y,b.r+5+26*t,0,6.2832); ctx.stroke();
    ctx.globalAlpha=b.tier2*0.35;
    ctx.fillStyle=SEAL;
    ctx.beginPath(); ctx.arc(b.x,b.y,b.r+2,0,6.2832); ctx.fill();
  }
  if(b.flash>0){
    ctx.globalAlpha=b.flash*0.5;
    ctx.beginPath(); ctx.arc(b.x,b.y,b.r+3+8*(1-b.flash),0,6.2832);
    ctx.strokeStyle=SEAL; ctx.lineWidth=2; ctx.stroke();
  }
  ctx.globalAlpha=0.97; ctx.fillStyle=INK;
  ctx.font='17px "Songti SC","STSong",serif';
  ctx.textAlign='center'; ctx.textBaseline='middle';
  ctx.fillText(cur.name.charAt(0),b.x,b.y-5);
  ctx.globalAlpha=0.78; ctx.fillStyle=ready?MID:SEAL;
  ctx.font='9px "Songti SC","STSong",serif';
  // 补一个「技」字：这个键以前只写招名首字 + 墨耗，读起来像个武器名，
  // 看不出它是技能键（短按招一、长按招二）。
  ctx.fillText(ready?('技 '+skillCost(1)+'墨'):('缺'+(skillCost(1)-Math.floor(S.ink))),b.x,b.y+12);
  ctx.restore();
}

function drawSwitchKey(){
  const b=S.sw, jk=(S.job&&S.job.key)||'ren';
  const lab=SHI_LABEL[S.style]||'波';
  const held=b.hold!==null;
  ctx.save();
  // 换式键最小，用一枚小纸牌，别跟三个主键抢注意力
  paperBtn(b.x,b.y,b.r,{
    seed:3.9,
    ink:'#6b665f',
    seal:'#a5a097',
    alpha:held?0.88:0.74,
    lw:1.5,
    stampAlpha:0.42
  });
  // 长按进度：一圈朱砂绕满就是换字
  if(held && !b.longFired){
    const k=clamp(b.t/0.45,0,1);
    ctx.globalAlpha=0.88;
    ctx.beginPath(); ctx.arc(b.x,b.y,b.r+4.5,-Math.PI/2,-Math.PI/2+6.2832*k);
    ctx.strokeStyle=SEAL; ctx.lineWidth=2.8; ctx.lineCap='round'; ctx.stroke();
  }
  // 刚换过：往外扩一圈，确认「切了」
  if(b.flash>0){
    ctx.globalAlpha=b.flash*0.55;
    ctx.beginPath(); ctx.arc(b.x,b.y,b.r+3+7*(1-b.flash),0,6.2832);
    ctx.strokeStyle=SEAL; ctx.lineWidth=1.8; ctx.stroke();
  }
  ctx.globalAlpha=0.94;
  ctx.fillStyle=S.se.hex;
  ctx.font='17px "Songti SC","STSong",serif';
  ctx.textAlign='center'; ctx.textBaseline='middle';
  // 这个键一个键干两件事（短按换式、长按换字），所以主字写「换」，
  // 下面一行才是「式·字」的当前值。以前主字直接写式名（波），
  // 看起来就像这个键叫「波」，没人知道它还能换字。
  ctx.fillText('换',b.x,b.y-7);
  ctx.globalAlpha=0.62;
  ctx.fillStyle=MID;
  ctx.font='9px "Songti SC","STSong",serif';
  ctx.fillText(lab+'·'+S.zi.name,b.x,b.y+11);
  // 左右两个小箭头：不用解释也知道这键是「转着换」
  ctx.globalAlpha=0.42;
  ctx.strokeStyle=MID; ctx.lineWidth=1.2; ctx.lineCap='round'; ctx.lineJoin='round';
  for(const sg of [-1,1]){
    const px=b.x+sg*(b.r-6.5);
    ctx.beginPath();
    ctx.moveTo(px+sg*2.4,b.y-4.2);
    ctx.lineTo(px-sg*1.6,b.y);
    ctx.lineTo(px+sg*2.4,b.y+4.2);
    ctx.stroke();
  }
  ctx.restore();
}

/* 开大演出：一瞬朱闪 → 三圈墨浪从脚下推开 → 十二道放射墨线 → 一个字砸在画面中央。
   全部用 alpha 衰减，不新增任何一张图，纸还是那张纸。 */
/* 万剑归宗：一把小剑的画法，汇聚阶段朝心、齐射阶段朝外 */
function drawMiniSword(x,y,ang,size,alpha,hex){
  drawSwordArt(x,y,ang,Math.max(0.28,size/19),alpha,hex,false);
}

function ultArrow(x,y,a,len,hex,alpha){
  ctx.save(); ctx.translate(x,y); ctx.rotate(a); ctx.globalAlpha=alpha;
  ctx.strokeStyle=hex; ctx.fillStyle=hex; ctx.lineWidth=1.7; ctx.lineCap='round';
  ctx.beginPath(); ctx.moveTo(-len*0.72,0); ctx.lineTo(len*0.22,0); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(len*0.22,-4); ctx.lineTo(len*0.58,0); ctx.lineTo(len*0.22,4); ctx.closePath(); ctx.fill();
  ctx.restore();
}
function ultBolt(x,y,seed,hex,alpha){
  const pts=[{x,y:-8}];
  for(let i=1;i<8;i++){
    const t=i/8;
    pts.push({x:x+Math.sin(seed+i*2.3)*(1-t)*17+Math.sin(seed*0.7+i*4.1)*5,y:lerp(-8,y,t)});
  }
  pts.push({x,y});
  ctx.save(); ctx.globalAlpha=alpha; ctx.lineCap='round'; ctx.lineJoin='round';
  ctx.strokeStyle=hex; ctx.lineWidth=7; ctx.beginPath(); ctx.moveTo(pts[0].x,pts[0].y); for(let i=1;i<pts.length;i++)ctx.lineTo(pts[i].x,pts[i].y); ctx.stroke();
  ctx.strokeStyle=INK; ctx.lineWidth=3.1; ctx.stroke();
  ctx.strokeStyle='#b8b2a6'; ctx.lineWidth=1.0; ctx.stroke(); ctx.restore();
}
function ultClaw(x,y,a,scale,hex,alpha){
  ctx.save(); ctx.translate(x,y); ctx.rotate(a); ctx.globalAlpha=alpha; ctx.lineCap='round'; ctx.lineJoin='round';
  for(let i=-1;i<=1;i++){
    ctx.strokeStyle=INK; ctx.lineWidth=5*scale; ctx.beginPath(); ctx.moveTo(-18*scale,i*13*scale); ctx.quadraticCurveTo(4*scale,i*11*scale,27*scale,i*19*scale); ctx.stroke();
    ctx.strokeStyle=hex; ctx.lineWidth=1.5*scale; ctx.stroke();
  }
  ctx.restore();
}
/* 大招地面预告：画的形状就是判定的形状，一格不多一格不少。
   以前这里按一张手写的半径表画扇/圆，和真正算伤害的数值各写各的，
   于是「圈里站着却打不到」「圈外挨了打」两头都有。
   现在几何全部来自 U.geo（ULT_GEO → ultGeo()），和伤害结算同源。
   只在起手到爆发之间显形，落地后就交给真正的卦点/轨迹场自己画。 */
function drawUltRangeTell(U,k){
  const G=U.geo; if(!G) return;
  const ox=U.x0, oy=U.y0, dx=U.dir.x, dy=U.dir.y;
  const ang=Math.atan2(dy,dx);
  const burst=clamp(U.burstAt||0.42,0.1,0.9);
  const grow=clamp(k/burst,0,1);
  // 爆发之后淡出：那时候地上已经有真的雷点/轨迹场，再压一层预告就是重影
  const fade=k>burst?clamp(1-(k-burst)/0.34,0,1):1;
  if(fade<=0.001) return;
  const fa=(0.09+0.20*grow)*fade, sa=(0.26+0.40*grow)*fade;
  ctx.save();
  ctx.lineCap='round'; ctx.lineJoin='round';
  // 当前路径：先铺一层淡色，再用朱线收边
  const paint=function(){
    if(fa>0){ ctx.globalAlpha=fa; ctx.fillStyle=U.hex; ctx.fill(); }
    if(sa>0){ ctx.globalAlpha=sa; ctx.strokeStyle=SEAL; ctx.lineWidth=1.4; ctx.stroke(); }
  };
  /* 地上洇一层墨：用导入的墨团图铺在范围里。
     预告以前是「一圈虚线 + 一层淡色」，读起来像 UI；铺上真墨之后才像
     「墨已经渗进纸里，那里马上要出事」。素材缺失时 blitFx 直接返回，虚线照旧。 */
  const wash=function(cx,cy,rr,al){
    if(al<=0.012) return;
    blitFx('bloom',cx,cy,rr*2,rr*2,0,al);
  };
  // 长条形状不能只铺一个墨团（会被拉成一条橡皮），沿轴摆一串，间距按半径走
  const washAlong=function(x0,x1,rr,al){
    if(al<=0.012) return;
    const step=Math.max(rr*1.25,24);
    const n=Math.max(1,Math.round((x1-x0)/step));
    for(let i=0;i<=n;i++) wash(x0+(x1-x0)*i/n,0,rr,al*(1-0.35*Math.abs(i/n-0.5)*2));
  };
  if(G.shape==='corridor'){
    // 走廊：从脚下沿朝向 reach 长、2×halfW 宽——剑和爪都是这一种
    ctx.translate(ox,oy); ctx.rotate(ang);
    // 判定用的是「点到线段距离 < halfW」（sweepPts），所以真实形状是
    // 两头各带一个半圆的长条。以前从 x=0 起画，起点那个半圆没画出来，
    // 于是贴着背后站的人会白挨一下——现在从 -halfW 起画，跟判定一模一样。
    // 先在地上洇一串墨团（导入素材），让预告像「墨已经渗进纸」，不是一圈虚线
    washAlong(-G.halfW,G.reach+G.halfW,G.halfW*1.45,fa*1.05);
    ctx.beginPath();
    ctx.roundRect(-G.halfW,-G.halfW,G.reach+G.halfW*2,G.halfW*2,G.halfW);
    paint();
    // 爪的末段还有一下聚怪+裂帛，半径落在 endAt 处：不画出来就是「圈外挨打」
    if(G.endBoom>0){
      wash(G.reach*(G.endAt||0.875),0,G.endBoom*1.15,fa*1.2);
      ctx.beginPath(); ctx.arc(G.reach*(G.endAt||0.875),0,G.endBoom,0,6.2832); paint();
    }
  }else if(G.shape==='capsule'){
    // 冲撞带：牙/角沿路扫掠，半宽就是抓取半径，终点再补一个爆圈。
    // 同样要从 -halfW 起画：起手那一下也会把身边的东西一起叼走。
    ctx.translate(ox,oy); ctx.rotate(ang);
    washAlong(-G.halfW,G.reach+G.halfW,G.halfW*1.35,fa*1.05);
    ctx.beginPath();
    ctx.roundRect(-G.halfW,-G.halfW,G.reach+G.halfW*2,G.halfW*2,G.halfW);
    paint();
    if(G.endBoom>0){
      wash(G.reach,0,G.endBoom*1.15,fa*1.2);
      ctx.beginPath(); ctx.arc(G.reach,0,G.endBoom,0,6.2832); paint();
    }
  }else if(G.shape==='spot'){
    // 落点圆：圆心在身前 at 处，不是脚下
    const cx=ox+dx*G.at, cy=oy+dy*G.at;
    wash(cx,cy,G.r*1.12,fa*1.25);
    ctx.beginPath(); ctx.arc(cx,cy,G.r+(G.pad||0),0,6.2832); paint();
    // 一条引线，说明「打的是前面那一片」
    ctx.globalAlpha=sa*0.7; ctx.strokeStyle=SEAL; ctx.lineWidth=1.2;
    ctx.beginPath(); ctx.moveTo(ox,oy); ctx.lineTo(cx,cy); ctx.stroke();
  }else if(G.shape==='ring'){
    // 自身圆：以人为心
    wash(ox,oy,G.r*1.08,fa*1.25);
    ctx.beginPath(); ctx.arc(ox,oy,G.r,0,6.2832); paint();
  }else if(G.shape==='turret'){
    // 炮台没有固定射程（自动索敌），只圈出它自己站的那一小块
    wash(ox,oy,G.r*1.7,fa*1.25);
    ctx.beginPath(); ctx.arc(ox,oy,G.r,0,6.2832); paint();
  }else if(G.shape==='nodes'){
    // 点阵：每个卦点各画一圈，圈的位置就是雷/咒真正落下的位置
    const spots=ultNodeSpots(G,ox,oy,dx,dy);
    for(const s of spots) wash(s.x,s.y,G.r*1.15,fa*1.25);
    for(const s of spots){
      ctx.beginPath(); ctx.arc(s.x,s.y,G.r,0,6.2832); paint();
    }
  }
  ctx.restore();
}

function drawUltShow(){
  const U=S.ultShow; if(!U) return;
  const k=clamp(U.t/U.dur,0,1), dx=U.dir.x, dy=U.dir.y;
  const ang=Math.atan2(dy,dx), px=-dy, py=dx;
  const hex=U.hex, ox=U.x0, oy=U.y0;
  const point=(d,s=0)=>({x:ox+dx*d+px*s,y:oy+dy*d+py*s});
  // 这一发的真实几何。演出里所有「打到哪」的距离都从它来，不再写死 500/340/285 这些数。
  const G=U.geo||{shape:'corridor',reach:320,halfW:34,r:130,at:230,endBoom:0,n:0};
  drawUltRangeTell(U,k);
  ctx.save(); ctx.lineCap='round'; ctx.lineJoin='round';

  if(U.kind==='sword'){
    // 万剑归宗：刃从四方回鞘，随后排成扇面向前齐射。
    const cx=ox+dx*42, cy=oy+dy*42, base=ang;
    for(const sh of U.shards){
      if(U.t<0.50){
        const v=clamp((U.t-sh.delay)/0.42,0,1), e=1-Math.pow(1-v,3), r=lerp(sh.R,22,e);
        const x=cx+Math.cos(sh.a)*r, y=cy+Math.sin(sh.a)*r;
        if(v>0) drawMiniSword(x,y,sh.a+Math.PI,10*sh.sz,(v<0.08?v/0.08:1)*0.9,hex);
      }else{
        // 刃飞到走廊尽头就停：以前飞 500+，看着能打穿半个屏，其实只判到 320
        const q=U.t-0.52, a=base+sh.spread*0.88, d=q*G.reach*1.04*(0.86+0.14*sh.sp);
        if(q>=0){ const x=cx+Math.cos(a)*d, y=cy+Math.sin(a)*d; drawMiniSword(x,y,a,12*sh.sz,clamp(1-q/0.72,0,1),hex); }
      }
    }
    const sweep=clamp((U.t-0.42)/0.72,0,1);
    ctx.save(); ctx.translate(cx,cy); ctx.rotate(base);
    const sw=Math.max(0,G.reach-36);
    for(let i=0;i<5;i++){ ctx.globalAlpha=(1-sweep)*0.48; ctx.strokeStyle=i%2?INK:hex; ctx.lineWidth=7-i; ctx.beginPath(); ctx.ellipse(36+sweep*sw,0,50+sweep*sw*0.38,26+i*15,0,-1.15,1.15); ctx.stroke(); }
    ctx.restore();
  }
  else if(U.kind==='bow'){
    // 落星千羽：先在目标上方张开天幕，再连续落下箭簇。
    const c=point(G.at,0), open=clamp(U.t/0.42,0,1);
    const er=G.r*1.19, eh=G.r*0.81;   // 天幕略大于撒箭半径：圈里才是真落点
    ctx.globalAlpha=0.24*(1-open*0.35); ctx.fillStyle=hex; ctx.beginPath(); ctx.ellipse(c.x,c.y,er*open,eh*open,0,0,6.2832); ctx.fill();
    ctx.globalAlpha=0.58; ctx.strokeStyle=hex; ctx.lineWidth=1.5; ctx.setLineDash([7,6]); ctx.beginPath(); ctx.ellipse(c.x,c.y,er*open,eh*open,0,0,6.2832); ctx.stroke(); ctx.setLineDash([]);
    for(let i=0;i<17;i++){
      const a=i*2.39996, rr=18+Math.sqrt((i+1)/17)*(G.r*1.0);
      const tx=c.x+Math.cos(a)*rr, ty=c.y+Math.sin(a)*rr*0.72;
      const fall=clamp((U.t-0.22-(i%5)*0.035)/0.58,0,1);
      if(fall<=0) continue;
      const sy=ty-180*(1-fall);
      ultArrow(tx,sy,Math.PI/2,26,hex,clamp(fall*1.5,0,1));
      if(fall>0.92){ ctx.globalAlpha=(1-k)*0.35; ctx.strokeStyle=hex; ctx.beginPath(); ctx.arc(tx,ty,8+(fall-0.92)*90,0,6.2832); ctx.stroke(); }
    }
    ctx.globalAlpha=0.56*(1-k); ctx.fillStyle=INK; ctx.font='14px "Songti SC","STSong",serif'; ctx.textAlign='center'; ctx.fillText('羽',c.x,c.y+5);
  }
  else if(U.kind==='array'){
    // 三才镇界：天、地、人三枚阵印先分立，随后三角合围成井。
    const c=point(0,0), r=lerp(G.r,G.r*0.64,clamp(U.t/0.68,0,1)), spin=U.t*1.45;
    const labels=['天','地','人'];
    ctx.globalAlpha=0.16*(1-k*0.5); ctx.fillStyle=hex; ctx.beginPath(); ctx.arc(c.x,c.y,r*0.72,0,6.2832); ctx.fill();
    for(let ring=0;ring<3;ring++){
      ctx.globalAlpha=0.42*(1-k*0.55); ctx.strokeStyle=ring===1?INK:hex; ctx.lineWidth=ring===1?2.2:1.1;
      ctx.setLineDash(ring===1?[]:[5+ring*2,7]); ctx.beginPath(); ctx.arc(c.x,c.y,r*(0.45+ring*0.23),spin*(ring%2?1:-1)+ring,spin*(ring%2?1:-1)+ring+6.2832); ctx.stroke();
    }
    ctx.setLineDash([]); const tri=[];
    for(let i=0;i<3;i++){ const a=spin+i*2.094; tri.push({x:c.x+Math.cos(a)*r*0.72,y:c.y+Math.sin(a)*r*0.72}); }
    ctx.globalAlpha=0.7*(1-k*0.25); ctx.strokeStyle=hex; ctx.lineWidth=2.2; ctx.beginPath(); ctx.moveTo(tri[0].x,tri[0].y); tri.slice(1).forEach(q=>ctx.lineTo(q.x,q.y)); ctx.closePath(); ctx.stroke();
    tri.forEach((q,i)=>{ ctx.globalAlpha=0.84; ctx.fillStyle=INK; ctx.beginPath(); ctx.arc(q.x,q.y,17,0,6.2832); ctx.fill(); ctx.fillStyle=PAPER; ctx.font='13px "Songti SC","STSong",serif'; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText(labels[i],q.x,q.y); });
    ctx.globalAlpha=0.72; ctx.strokeStyle=SEAL; ctx.lineWidth=2.4; ctx.beginPath(); ctx.arc(c.x,c.y,Math.max(8,r*(1-clamp((U.t-0.55)/0.6,0,1))),0,6.2832); ctx.stroke();
  }
  else if(U.kind==='cannon'){
    /* 陨火天垒：巨弹砸向「炮台真正会打的那一只」，炮台随后架在脚下。
       以前陨弹固定砸身前 285，可实际判定是脚下炮台自动索敌——打到哪算哪。
       陨弹砸的位置和真正挨打的位置根本不是一个地方，看着就假。 */
    const lk=lockedEnemy();
    const c=lk?{x:lk.x,y:lk.y}:point(G.at,0);
    const flight=clamp(U.t/0.72,0,1), bx=lerp(ox,c.x,flight), by=lerp(oy,c.y,flight)-Math.sin(flight*Math.PI)*126;
    ctx.globalAlpha=0.24; ctx.strokeStyle=hex; ctx.lineWidth=2; ctx.setLineDash([6,7]);
    ctx.beginPath(); ctx.moveTo(ox,oy-10);
    ctx.quadraticCurveTo((ox+c.x)/2+px*100,(oy+c.y)/2-180,c.x,c.y); ctx.stroke(); ctx.setLineDash([]);
    ctx.globalAlpha=0.16+0.12*Math.sin(U.t*18); ctx.fillStyle=hex; ctx.beginPath(); ctx.ellipse(bx,by+12,20,8,0,0,6.2832); ctx.fill();
    ctx.globalAlpha=0.9; ctx.fillStyle=INK; ctx.beginPath(); ctx.arc(bx,by,15+4*Math.sin(U.t*22),0,6.2832); ctx.fill(); ctx.strokeStyle=hex; ctx.lineWidth=2.5; ctx.stroke();
    ctx.globalAlpha=0.9; ctx.fillStyle=SEAL; ctx.beginPath(); ctx.arc(bx-4,by-5,4,0,6.2832); ctx.fill();
    if(U.t>0.66){ const b=clamp((U.t-0.66)/0.5,0,1); ctx.globalAlpha=(1-b)*0.48; ctx.strokeStyle=hex; ctx.lineWidth=5*(1-b)+1; for(let i=0;i<3;i++){ ctx.beginPath(); ctx.ellipse(c.x,c.y,20+b*(90+i*35),12+b*(55+i*24),ang,0,6.2832); ctx.stroke(); } }
    ctx.globalAlpha=0.68*(1-k); ctx.fillStyle=INK; ctx.font='12px "Songti SC","STSong",serif'; ctx.textAlign='center'; ctx.fillText('坠',c.x,c.y+4);
    // 炮台本体：脚下这一小块才是它真正站的地方
    ctx.globalAlpha=0.34*(1-k*0.5); ctx.strokeStyle=SEAL; ctx.lineWidth=1.6;
    ctx.beginPath(); ctx.arc(ox,oy,G.r,0,6.2832); ctx.stroke();
    ctx.globalAlpha=0.62*(1-k); ctx.fillStyle=INK; ctx.font='11px "Songti SC","STSong",serif'; ctx.textAlign='center'; ctx.textBaseline='middle';
    ctx.fillText('炮',ox,oy+1);
  }
  else if(U.kind==='thunder'){
    // 九霄雷狱：七个雷门先亮起，随后七道天雷以错拍落下。
    // 雷门就画在 ultNodeSpots 上：和真正埋下去的七个雷点一一对应
    const spots=ultNodeSpots(G,ox,oy,dx,dy);
    for(let i=0;i<spots.length;i++){
      const q=spots[i], delay=i*0.055;
      const land=clamp((U.t-0.16-delay)/0.48,0,1);
      ctx.globalAlpha=0.32+0.22*Math.sin(U.t*18+i); ctx.strokeStyle=hex; ctx.lineWidth=1.5; ctx.beginPath(); ctx.arc(q.x,q.y,18+land*12,0,6.2832); ctx.stroke();
      ctx.globalAlpha=0.55; ctx.fillStyle=hex; ctx.font='12px "Songti SC","STSong",serif'; ctx.textAlign='center'; ctx.fillText('雷',q.x,q.y+4);
      if(land>0){ ultBolt(q.x,q.y, i*1.7,hex,clamp((1-land)*1.6,0,1)); ctx.globalAlpha=(1-land)*0.65; ctx.strokeStyle='#8c877c'; ctx.beginPath(); ctx.arc(q.x,q.y,12+land*58,0,6.2832); ctx.stroke(); }
    }
  }
  else if(U.kind==='wind'){
    // 无相风眼：多股气流由外围拧成旋涡，箭头始终朝向风眼。
    // 风眼落在四个风点的中心：它卷的就是那几个点
    const ws=ultNodeSpots(G,ox,oy,dx,dy);
    let sx=0,sy=0; for(const q of ws){ sx+=q.x; sy+=q.y; }
    const c={x:sx/ws.length,y:sy/ws.length}, spin=U.t*7.5, open=clamp(U.t/0.42,0,1);
    ctx.globalAlpha=0.10*(1-k*0.3); ctx.fillStyle=hex; ctx.beginPath(); ctx.arc(c.x,c.y,G.r*open,0,6.2832); ctx.fill();
    for(let i=0;i<7;i++){
      const a=i*0.897+spin, r0=140, r1=18+clamp((U.t-0.35)/0.8,0,1)*22;
      ctx.globalAlpha=0.52*(1-k*0.45); ctx.strokeStyle=i%2?INK:hex; ctx.lineWidth=i%2?1.6:2.7;
      ctx.beginPath(); ctx.moveTo(c.x+Math.cos(a)*r0,c.y+Math.sin(a)*r0);
      ctx.bezierCurveTo(c.x+Math.cos(a+1.5)*r0*0.7,c.y+Math.sin(a+1.5)*r0*0.7,c.x+Math.cos(a+2.8)*r1*2,c.y+Math.sin(a+2.8)*r1*2,c.x+Math.cos(a+3.6)*r1,c.y+Math.sin(a+3.6)*r1); ctx.stroke();
      const tip={x:c.x+Math.cos(a+3.6)*r1,y:c.y+Math.sin(a+3.6)*r1}; ultArrow(tip.x,tip.y,a+3.6+Math.PI,18,hex,0.7);
    }
    ctx.globalAlpha=0.72; ctx.strokeStyle=hex; ctx.lineWidth=2; ctx.beginPath(); ctx.arc(c.x,c.y,24+8*Math.sin(U.t*12),0,6.2832); ctx.stroke();
    ctx.globalAlpha=0.84; ctx.fillStyle=INK; ctx.font='17px "Songti SC","STSong",serif'; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText('風',c.x,c.y);
  }
  else if(U.kind==='hex'){
    // 百鬼敕令：五道符箓从玩家身侧飞出，钉在地面后依次亮咒。
    // 符钉在 ultNodeSpots 上：和真正埋下去的五个咒点一一对应
    const spots=ultNodeSpots(G,ox,oy,dx,dy);
    let cx=0,cy=0; for(const q of spots){ cx+=q.x; cy+=q.y; }
    const c={x:cx/spots.length,y:cy/spots.length};
    for(let i=0;i<spots.length;i++){
      const side=(i-(spots.length-1)/2)*10, q=spots[i];
      const rise=clamp((U.t-0.10-i*0.055)/0.45,0,1), rot=(i-(spots.length-1)/2)*0.22+Math.sin(U.t*4+i)*0.08;
      ctx.save(); ctx.translate(lerp(ox+px*side,q.x,rise),lerp(oy+py*side,q.y,rise)-Math.sin(rise*Math.PI)*44); ctx.rotate(rot);
      ctx.globalAlpha=0.8*(1-k*0.25); ctx.fillStyle='#eee9dd'; ctx.fillRect(-9,-20,18,40); ctx.strokeStyle=SEAL; ctx.lineWidth=1.5; ctx.strokeRect(-9,-20,18,40);
      ctx.fillStyle=SEAL; ctx.font='16px "Songti SC","STSong",serif'; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText('咒',0,1);
      ctx.strokeStyle=INK; ctx.lineWidth=0.8; ctx.beginPath(); ctx.moveTo(-5,-14); ctx.lineTo(5,-14); ctx.moveTo(-5,14); ctx.lineTo(5,14); ctx.stroke(); ctx.restore();
      if(rise>0.85){ ctx.globalAlpha=0.35*(1-k); ctx.strokeStyle=SEAL; ctx.beginPath(); ctx.arc(q.x,q.y,22+U.t*24,0,6.2832); ctx.stroke(); }
    }
    ctx.globalAlpha=0.30*(1-k); ctx.strokeStyle=SEAL; ctx.lineWidth=1.2; ctx.beginPath(); ctx.arc(c.x,c.y,80+U.t*26,0,6.2832); ctx.stroke();
  }
  else if(U.kind==='claw'){
    // 裂空百爪：四段爪痕由近及远依次划开，每段三道，最后一整片交叉裂网
    const stages=[0.10,0.23,0.36,0.49];
    const reach=G.reach;
    for(let i=0;i<4;i++){
      const local=clamp((U.t-stages[i])/0.30,0,1);
      if(local<=0) continue;
      const d0=reach*i/4, d1=reach*(i+1)/4;
      for(let s=-1;s<=1;s++){
        const off=s*13, bend=(i%2?1:-1)*10;
        const a=point(d0,off), c=point(d1,off*0.6), b=point((d0+d1)*0.5,off+bend);
        ctx.save();
        ctx.globalAlpha=0.72*(1-local*0.7);
        ctx.lineCap='round'; ctx.lineJoin='round';
        ctx.strokeStyle=hex; ctx.lineWidth=5*(1-local*0.5)+1;
        ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.lineTo(c.x,c.y); ctx.stroke();
        ctx.globalAlpha=0.5*(1-local*0.7); ctx.strokeStyle='#b9aa8d'; ctx.lineWidth=1.3; ctx.stroke();
        ctx.restore();
      }
      ctx.globalAlpha=0.24*(1-k); ctx.strokeStyle=hex; ctx.lineWidth=1.2;
      ctx.setLineDash([3,6]); ctx.beginPath(); ctx.moveTo(ox,oy); ctx.lineTo(point(d1,0).x,point(d1,0).y); ctx.stroke(); ctx.setLineDash([]);
    }
    // 收束：末段的朱色横向裂口，宣告叠痕引爆
    if(U.t>0.58){
      const c=point(reach*0.5,0);
      ctx.globalAlpha=0.5*(1-k); ctx.strokeStyle=SEAL; ctx.lineWidth=3;
      ctx.beginPath(); ctx.moveTo(c.x-px*70,c.y-py*70); ctx.lineTo(c.x+px*70,c.y+py*70); ctx.stroke();
    }
  }
  else if(U.kind==='fang'){
    // 吞月：巨颚张开，随后沿冲锋方向合拢；齿列与黑腔形成清晰轮廓。
    // 巨颚沿冲锋路线走完全程：扑多远，它就张到多远
    const c=point(G.reach*clamp(U.t/0.72,0,1),0), open=1-clamp((U.t-0.34)/0.62,0,1), jaw=lerp(0.22,0.92,open);
    ctx.save(); ctx.translate(c.x,c.y); ctx.rotate(ang);
    ctx.globalAlpha=0.70*(1-k*0.35); ctx.fillStyle=INK; ctx.beginPath(); ctx.ellipse(0,0,92,24+36*open,0,0,6.2832); ctx.fill();
    ctx.globalAlpha=0.95; ctx.strokeStyle=hex; ctx.lineWidth=4; ctx.beginPath(); ctx.ellipse(0,0,98,28+39*open,0,-1.0,1.0); ctx.stroke();
    for(let i=0;i<7;i++){
      const x=-62+i*20, h=(10+(i%3)*5)*jaw;
      ctx.fillStyle='#f4f1e9'; ctx.beginPath(); ctx.moveTo(x,-(18+32*open)); ctx.lineTo(x+7,-(18+32*open)+h); ctx.lineTo(x+14,-(18+32*open)); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(x,18+32*open); ctx.lineTo(x+7,18+32*open-h); ctx.lineTo(x+14,18+32*open); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }
  else if(U.kind==='horn'){
    // 崩山断岳：兽角剪影先压低，冲击锥推进，地面裂开并向两侧翻起。
    const front=clamp(U.t/0.86,0,1)*G.reach, c=point(front,0);
    ctx.globalAlpha=0.17*(1-k*0.4); ctx.fillStyle=hex; ctx.beginPath(); ctx.moveTo(ox,oy); ctx.lineTo(c.x+px*64,c.y+py*64); ctx.lineTo(c.x-px*64,c.y-py*64); ctx.closePath(); ctx.fill();
    ctx.globalAlpha=0.76*(1-k*0.25); ctx.strokeStyle=INK; ctx.lineWidth=3.2; ctx.beginPath(); ctx.moveTo(ox+dx*25+px*12,oy+dy*25+py*12); ctx.lineTo(c.x,c.y); ctx.lineTo(ox+dx*25-px*12,oy+dy*25-py*12); ctx.stroke();
    for(let i=-2;i<=2;i++){
      const q=point(front*0.76,i*18); ctx.globalAlpha=0.58*(1-k*0.4); ctx.strokeStyle=i%2?hex:INK; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(q.x,q.y); ctx.lineTo(q.x+dx*36+px*(i*13+12),q.y+dy*36+py*(i*13+12)); ctx.lineTo(q.x+dx*72+px*(i*22),q.y+dy*72+py*(i*22)); ctx.stroke();
    }
    ctx.globalAlpha=0.48*(1-k); ctx.strokeStyle=hex; ctx.lineWidth=4; ctx.beginPath(); ctx.arc(c.x,c.y,20+k*115,-1.2,1.2); ctx.stroke();
    ctx.save(); ctx.translate(ox,oy); ctx.rotate(ang); ctx.strokeStyle='#b8b2a6'; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(18,-11); ctx.quadraticCurveTo(44,-30,58,-13); ctx.moveTo(18,11); ctx.quadraticCurveTo(44,30,58,13); ctx.stroke(); ctx.restore();
  }
  ctx.restore();
}
function drawUltFx(){
  const f=S.ultFx; if(!f) return;
  const k=clamp(f.t/f.dur,0,1), a=Math.atan2(f.dir.y,f.dir.x);
  ctx.save();
  // 开招不再统一盖一层全屏朱光；只在角色落下对应职业的「法印」。
  const fl=clamp(1-f.t/0.28,0,1), x=f.x+f.dir.x*28, y=f.y+f.dir.y*28;
  ctx.translate(x,y); ctx.rotate(a);
  ctx.globalAlpha=fl*0.66; ctx.strokeStyle=f.hex; ctx.lineWidth=2.2;
  if(f.kind==='sword'||f.kind==='claw'||f.kind==='horn'){
    for(let i=0;i<3;i++){ ctx.beginPath(); ctx.moveTo(-10,-12+i*12); ctx.lineTo(20,(-18+i*12)); ctx.stroke(); }
  }else if(f.kind==='bow'||f.kind==='cannon'){
    ctx.beginPath(); ctx.arc(0,0,16,-1.1,1.1); ctx.stroke(); ctx.beginPath(); ctx.moveTo(4,-15); ctx.lineTo(4,15); ctx.stroke();
  }else if(f.kind==='thunder'){
    ctx.beginPath(); ctx.moveTo(9,-16); ctx.lineTo(-2,-1); ctx.lineTo(7,0); ctx.lineTo(-4,16); ctx.stroke();
  }else if(f.kind==='wind'){
    ctx.beginPath(); ctx.arc(0,0,16,-1.4,2.0); ctx.arc(4,0,8,2.0,5.0); ctx.stroke();
  }else{
    ctx.strokeRect(-13,-13,26,26); ctx.beginPath(); ctx.moveTo(-8,-8); ctx.lineTo(8,8); ctx.moveTo(8,-8); ctx.lineTo(-8,8); ctx.stroke();
  }
  ctx.globalAlpha=fl*0.88; ctx.fillStyle=INK; ctx.font='11px "Songti SC","STSong",serif'; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText(f.glyph,0,1);
  ctx.globalAlpha=fl*0.55; ctx.font='9px "Songti SC","STSong",serif'; ctx.fillText(f.name,0,31);
  ctx.restore();
}

/* 大招键：就绪时朱色呼吸，不然灰着，中间写「大招」，下面写招式名／冷却／差多少墨 */
function drawUltBtn(){
  const b=S.ultBtn, ready=ultReady(), cost=ultCost(), U=ultOf();
  ctx.save();
  // 大招是全场最重的键：就绪时给一圈很明显的朱光，还带呼吸
  if(ready) btnGlow(b.x,b.y,b.r,SEAL,0.50+0.22*Math.sin(S.t*5.2));
  paperBtn(b.x,b.y,b.r,{
    seed:2.7,
    ink:ready?SEAL:INK,
    seal:SEAL,
    alpha:ready?1:0.68,
    lw:ready?2.4:1.6,
    stampAlpha:ready?0.95:0.30
  });
  // 冷却：外圈一段朱砂慢慢长回来
  if(S.ultCool>0){
    const k=1-S.ultCool/ULT_CD;
    ctx.globalAlpha=0.62; ctx.strokeStyle=SEAL;
    ctx.lineWidth=3.4; ctx.lineCap='round';
    ctx.beginPath(); ctx.arc(b.x,b.y,b.r+5,-Math.PI/2,-Math.PI/2+6.2832*k); ctx.stroke();
    // 冷却时整块压暗
    ctx.globalAlpha=0.46; ctx.fillStyle='#3a352e';
    inkCircle(b.x,b.y,b.r,2.7); ctx.fill();
  }
  ctx.textAlign='center'; ctx.textBaseline='middle';
  ctx.globalAlpha=ready?0.98:0.34;
  ctx.fillStyle=ready?SEAL:INK;
  ctx.font='15px "Songti SC","STSong",serif';
  ctx.fillText('大招',b.x,b.y-9);
  ctx.globalAlpha=ready?0.78:0.28;
  ctx.fillStyle=MID;
  ctx.font='10px "Songti SC","STSong",serif';
  const sub=S.ultCool>0?(S.ultCool.toFixed(1)+'s'):(S.ink<cost?(Math.round(cost)+'墨'):U.name);
  ctx.fillText(sub,b.x,b.y+11);
  ctx.restore();
}

/* 所有画在角色之后的面板都登记在这里。
   以前只记了教学牌，左上血条底板（0.78 不透明度）会把人和字压到几乎看不见——
   教学第二步一边走一边点普攻，最容易撞上这个区域。 */
const uiBlocks=[];
/* 兽的三段连击：角色脚下三个点，走到哪一段亮到哪一段，第三段转朱砂并跳动。
   放在脚下而不是按钮旁边——打起来眼睛盯的是角色，不是右下角。 */
function drawBeastCombo(){
  if(S.mode!=='play' || S.reward.open) return;
  if(!(S.job && S.job.key==='shou')) return;
  const n=BEAST.combo.steps.length;
  const cur=(S.bcomboT>0)?S.bcombo:0;
  if(cur===0 && S.bcomboT<=0) return;      // 没连起来就不占地方
  const p=S.player;
  // 放在脚下而不是头顶：头顶是飘字（伤害/裂帛/狂兽）的地盘，会打架
  const gap=10, y0=p.y+p.r+13, x0=p.x-(n-1)*gap/2;
  ctx.save();
  for(let i=0;i<n;i++){
    const last=(i===n-1);
    const on=i<=cur;
    const pulse=last&&cur===n-1?(0.55+0.45*Math.sin(S.t*9)):1;
    ctx.beginPath();
    ctx.arc(x0+i*gap,y0,last?4:3,0,6.2832);
    if(on){
      ctx.fillStyle=last?SEAL:INK;
      ctx.globalAlpha=(last?0.9:0.72)*pulse; ctx.fill();
    }else{
      ctx.globalAlpha=0.5; ctx.strokeStyle=rgba(INK,0.5); ctx.lineWidth=1.1; ctx.stroke();
    }
  }
  if(cur===n-1){
    ctx.globalAlpha=0.95;
    ctx.fillStyle=SEAL;
    ctx.font='10px "Songti SC","STSong",serif';
    ctx.textAlign='center'; ctx.textBaseline='middle';
    ctx.fillText('裂帛',p.x,y0+12);
  }
  ctx.restore();
}
function drawPlayerAboveUI(){
  if(S.mode!=='play' || S.reward.open) return;
  const P=S.player, pad=P.r+7;
  let covered=false;
  for(let i=0;i<uiBlocks.length;i++){
    const b=uiBlocks[i];
    // uiBlocks 是屏幕坐标，所以这里必须先把人换算到屏幕再比。
    // 拿世界坐标直接比，HUD 在左上角、人在场地中央时也会「判定为被遮住」，
    // 于是每帧都多画一个影子。
    if(P.x-camX+pad>=b.x && P.x-camX-pad<=b.x+b.w &&
       P.y-camY+pad>=b.y && P.y-camY-pad<=b.y+b.h){ covered=true; break; }
  }
  if(!covered) return;
  // 补画用的是世界坐标（drawPlayer 走的是世界层），所以这里要自己套一次镜头变换，
  // 否则那个影子会被画到屏幕右下角——和「大招炸在右下角」是同一个错。
  ctx.save(); ctx.translate(-camX,-camY);
  // 纸色垫底 + 墨描边：压在血条/教学牌上也读得出白字
  ctx.save();
  ctx.globalAlpha=0.96;
  ctx.fillStyle=PAPER;
  ctx.beginPath(); ctx.arc(P.x,P.y,P.r+6,0,6.2832); ctx.fill();
  ctx.strokeStyle=rgba(INK,0.62); ctx.lineWidth=1.4; ctx.stroke();
  ctx.restore();
  drawPlayer();
  ctx.restore();
}

/* 左上角 HUD 底板透明度：
   以前只对触屏半透明（0.28），桌面仍是 0.84 近乎不透明——所以在电脑浏览器里
   看着就像"根本没改"。现在桌面/手机一律半透明；角色一旦走进这块区域，
   底板再淡到 0.06，把视野彻底让出来，人和字永远压在最上面。 */
function hudPlateAlpha(){
  if(S.mode==='play' && S.player && S.player.x<250 && S.player.y<180) return 0.06;
  return 0.18;
}
function drawUI(){
  const sl=insetPx('--sal'), sr=insetPx('--sar');
  uiBlocks.length=0;
  // HUD 紧凑排版：血墨条缩短、四格收紧、大招条上移并进底板，
  // 整块从 258×169 压到 214×134，少挡约三成视野；字号保持不变，读数依旧清楚。
  const bw=Math.min(150,W*0.26), bx=40+sl;
  // 左上角整块躲开刘海
  ctx.save();
  ctx.translate(sl,0);
  // HUD 底板：手机上半透明，不挡战斗视野
  ctx.save();
  ctx.fillStyle='rgba(224,211,186,'+hudPlateAlpha()+')';
  ctx.beginPath(); ctx.roundRect(12,20,214,116,10); ctx.fill();
  uiBlocks.push({x:12+sl,y:20,w:214,h:116});
  ctx.restore();

  // 血条的「总长」跟着体格走：薄身的字一眼就短一截
  const bl=bw*clamp(S.maxHp/125,0.44,1);
  ctx.save();
  ctx.fillStyle='rgba(27,26,23,0.10)';
  ctx.beginPath(); ctx.roundRect(bx,32,bl,7,3.5); ctx.fill();
  ctx.fillStyle=SEAL;
  ctx.beginPath(); ctx.roundRect(bx,32,Math.max(3,bl*(S.hp/S.maxHp)),7,3.5); ctx.fill();
  // 残血：血条外面套一圈朱砂虚线。兽在这个血线以下会加伤，得让人看得见
  if(S.job && S.job.key==='shou' && S.maxHp>0 && S.hp/S.maxHp<=BEAST.lowHp.below){
    ctx.save();
    ctx.globalAlpha=0.55+0.35*Math.sin(S.t*7);
    ctx.strokeStyle=SEAL; ctx.lineWidth=1.4; ctx.setLineDash([3,3]);
    ctx.beginPath(); ctx.roundRect(bx-3,29,bl+6,13,6); ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }
  ctx.fillStyle=rgba(MID,0.75); ctx.font='9px "Songti SC","STSong",serif';
  ctx.textAlign='left'; ctx.textBaseline='middle';
  ctx.fillText(S.maxHp,bx+bl+7,35);
  ctx.fillStyle=MID; ctx.font='12px "Songti SC","STSong",serif';
  ctx.fillText('血',19,35);

  ctx.fillStyle='rgba(27,26,23,0.10)';
  ctx.beginPath(); ctx.roundRect(bx,50,bw,6,3); ctx.fill();
  const ratio=S.ink/S.maxInk;
  if(S.inkPulse>0.02){
    // 回墨：条子外面套一层光晕，打一下就能看见墨涨了
    ctx.save();
    ctx.globalAlpha=S.inkPulse*0.42;
    ctx.strokeStyle=S.se.hex; ctx.lineWidth=1.6;
    ctx.beginPath(); ctx.roundRect(bx-2.5,47.5,bw+5,11,4); ctx.stroke();
    ctx.restore();
  }
  ctx.fillStyle=ratio<0.22?SEAL:INK;
  ctx.beginPath(); ctx.roundRect(bx,50,Math.max(3,bw*ratio),6,3); ctx.fill();
  ctx.fillStyle=MID; ctx.textBaseline='middle';
  ctx.fillText('墨',19,53);
  // 墨量数值：条子只给「大概还剩多少」，给不了「够不够放这一招」。
  // 技能要 20 墨、大招要 60 墨，差 1 点就是放不出来——所以这里必须是数。
  // 右对齐到 HUD 内沿，先量「/上限」的宽，再把当前值摆在它左边，不会互相压字。
  {
    const cur=Math.floor(S.ink), RX=220;
    ctx.textAlign='right';
    ctx.font='7px "Songti SC","STSong",serif';
    const mx='/'+Math.round(S.maxInk);
    const mw=ctx.measureText(mx).width;
    ctx.fillStyle=rgba(MID,0.55);
    ctx.fillText(mx,RX,54);
    ctx.font='11px "Songti SC","STSong",serif';
    ctx.fillStyle=ratio<0.22?SEAL:rgba(INK,0.80);
    ctx.fillText(cur,RX-mw-1,53);
    ctx.textAlign='left';
  }
  ctx.restore();

  // 部首四格：左/右/上/下，装了谁就画谁，空着的写位置名
  ctx.save();
  ctx.fillStyle=MID; ctx.font='12px "Songti SC","STSong",serif';
  ctx.textAlign='left'; ctx.textBaseline='middle';
  ctx.fillText('部',19,79);
  const sl4=slotsOf();
  for(let i=0;i<4;i++){
    const pos=SLOT_ORDER[i];
    const k=sl4[pos];
    const x=40+i*42, y=66, w=36, h=26;
    const over=i>=(S.job.slots||3);
    const fl=S.slotFlash?clamp(S.slotFlash[pos],0,1):0;
    if(k && fl>0.01){
      ctx.save();
      ctx.globalAlpha=fl*0.55;
      ctx.strokeStyle=RADICALS[k].hex; ctx.lineWidth=3;
      ctx.beginPath(); ctx.roundRect(x-2,y-2,w+4,h+4,8); ctx.stroke();
      ctx.restore();
    }
    ctx.beginPath(); ctx.roundRect(x,y,w,h,6);
    if(k){
      const rd=RADICALS[k];
      ctx.fillStyle=rgba(rd.hex,0.28); ctx.fill();
      ctx.strokeStyle=rgba(rd.hex,0.95); ctx.lineWidth=1.6; ctx.stroke();
      ctx.fillStyle=rd.hex;
      ctx.font='17px "Songti SC","STSong",serif';
      ctx.textAlign='center';
      ctx.fillText(rd.name,x+w/2,y+h/2+1);
      ctx.textAlign='left';
      ctx.fillStyle=rgba(rd.hex,0.9);
      ctx.font='8px "Songti SC","STSong",serif';
      ctx.fillText(SLOT_NAME[pos],x+3,y+h-5);
      // 倍率写在格子上：人 ×1.0 / 鬼 ×1.2 / 兽 ×1.6，装上去到底强多少一眼看得到
      ctx.textAlign='right';
      ctx.fillStyle=rgba(rd.hex,0.72);
      ctx.font='7.5px "Songti SC","STSong",serif';
      ctx.fillText('×'+radMul(k).toFixed(2),x+w-3,y+h-5);
      ctx.textAlign='left';
    }else{
      ctx.setLineDash([3,3]);
      ctx.strokeStyle=rgba(INK,over?0.09:0.20); ctx.lineWidth=1; ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle=rgba(INK,over?0.12:0.30);
      ctx.font='10px "Songti SC","STSong",serif';
      ctx.textAlign='center';
      ctx.fillText(SLOT_NAME[pos],x+w/2,y+h/2+1);
      ctx.textAlign='left';
    }
  }
  // 职业角标：兽多写一行兽性进度，颜色随狂兽状态从墨转朱
  ctx.fillStyle=rgba(INK,0.55);
  ctx.font='9px "Songti SC","STSong",serif';
  ctx.fillText(S.job.name+'·'+S.job.script+'　'+radCount()+'/'+S.job.slots,40,106);
  if(S.job && S.job.key==='shou'){
    const on=S.furyOn>0;
    const bonus=Math.round(furyBonus()*100);
    const hurt=S.maxHp>0 && S.hp/S.maxHp<=BEAST.lowHp.below;
    ctx.fillStyle=on?SEAL:rgba(INK,0.55);
    ctx.font=(on?'10px':'9px')+' "Songti SC","STSong",serif';
    const line=on?('狂兽 '+S.furyOn.toFixed(1)+'s · 伤害+'+bonus+'%')
                  :('兽性 '+Math.round(S.fury)+'/100 · 伤害+'+bonus+'%');
    ctx.fillText(line,40,118);
    // 残血那截加伤原本只有血条上的虚线在暗示，数字上看不出来；
    // 接在后面补一句，让「越残越凶」变成看得见的数
    if(hurt){
      ctx.fillStyle=SEAL;
      ctx.fillText(' · 残血+'+Math.round(BEAST.lowHp.dmg*100)+'%',
                   40+ctx.measureText(line).width,118);
    }
    // 兽性细条：狂兽时是倒计时，平时是蓄积进度；一眼知道自己离爆发多远
    ctx.fillStyle=rgba(INK,0.10);
    ctx.beginPath(); ctx.roundRect(19,146,200,3,1.5); ctx.fill();
    ctx.fillStyle=on?SEAL:rgba(INK,0.55);
    const fr=on?(S.furyOn/BEAST.fury.dur):(S.fury/100);
    ctx.beginPath(); ctx.roundRect(19,146,Math.max(2,200*Math.max(0,fr)),3,1.5); ctx.fill();
  }else{
    // 共鸣：凑成了就写在下面，颜色用那味药的颜色
    const RS=resonance();
    if(RS){
      const rr=RESONANCE.filter(r=>r.name===RS.name)[0];
      ctx.fillStyle=RADICALS[rr.rad].hex;
      ctx.font='10px "Songti SC","STSong",serif';
      const bn=buildName();
      ctx.fillText(bn?(bn+' · '+RS.name):('共鸣 · '+RS.name),40,118);
    }
  }
  // 大招：并进主底板底部一条分隔线，不再单独铺一块纸——少挡一块视野
  const U=ultOf(), uc=ultCost(), uReady=ultReady();
  ctx.save();
  ctx.strokeStyle=rgba(INK,0.14); ctx.lineWidth=1;
  ctx.beginPath(); ctx.moveTo(18,128); ctx.lineTo(220,128); ctx.stroke();
  uiBlocks.push({x:12+sl,y:128,w:214,h:24});
  ctx.textAlign='left'; ctx.textBaseline='middle';
  ctx.fillStyle=rgba(INK,0.50); ctx.font='9px "Songti SC","STSong",serif';
  ctx.fillText('大招',19,140);
  ctx.fillStyle=uReady?INK:rgba(INK,0.42);
  ctx.font='13px "Songti SC","STSong",serif';
  ctx.fillText(U.name,43,140);
  ctx.textAlign='right';
  if(uReady){
    ctx.fillStyle=SEAL; ctx.font='9px "Songti SC","STSong",serif';
    ctx.fillText('大招键·'+Math.round(uc)+'墨',219,140);
  }else if(S.ultCool>0){
    ctx.fillStyle=rgba(INK,0.45); ctx.font='9px "Songti SC","STSong",serif';
    ctx.fillText('冷却 '+S.ultCool.toFixed(1)+'s',219,140);
    // 兽职业 y=146 是兽性条，冷却条挪到 151，避免两条叠在一起看不清
    const coolY=(S.job&&S.job.key==='shou')?151:148;
    ctx.fillStyle=rgba(INK,0.12);
    ctx.beginPath(); ctx.roundRect(19,coolY,200,2,1); ctx.fill();
    ctx.fillStyle=rgba(S.se.hex,0.55);
    ctx.beginPath(); ctx.roundRect(19,coolY,200*(1-S.ultCool/ULT_CD),2,1); ctx.fill();
  }else{
    ctx.fillStyle=SEAL; ctx.font='9px "Songti SC","STSong",serif';
    ctx.fillText('墨不足·要'+Math.round(uc),219,140);
  }
  ctx.restore();

  ctx.restore();
  ctx.restore();   // 结束刘海偏移

  // 控件不再铺整块纸底：三个键都半透明，敌人走到跟前也不会被糊住
  drawSwitchKey();
  drawSkillBtn();
  drawUltBtn();

  ctx.save();
  ctx.fillStyle='rgba(224,211,186,0.84)';
  ctx.beginPath(); ctx.roundRect(W-152-sr,22,138,50,10); ctx.fill();
  uiBlocks.push({x:W-152-sr,y:22,w:138,h:50});
  ctx.restore();

  ctx.save();
  ctx.textAlign='right'; ctx.textBaseline='top';
  ctx.fillStyle=INK; ctx.font='13px "Songti SC","STSong",serif';
  ctx.fillText(S.tut
    ? ('教 学 · 第 '+Math.min(S.tut.i+1,TUT_STEPS.length)+' / '+TUT_STEPS.length+' 步')
    : ('第 '+localWave()+' / '+localWaves()+' 波'),W-26-sr,32);

  ctx.fillStyle=MID; ctx.font='12px "Songti SC","STSong",serif';
  ctx.fillText('破 '+S.kills,W-26-sr,52);
  ctx.restore();

  if(S.chain>=2){
    const k=clamp(S.chainT/1.6,0,1);
    ctx.save();
    ctx.globalAlpha=0.45+0.55*k;
    ctx.textAlign='center'; ctx.textBaseline='middle';
    haloText('×'+S.chain,W*0.5,H*0.19,'32px "Songti SC","STSong",serif',SEAL);
    haloText('连 破',W*0.5,H*0.19+26,'11px "Songti SC","STSong",serif',MID);
    ctx.restore();
  }

  if(S.hintT>0){
    ctx.save();
    ctx.globalAlpha=Math.min(1,S.hintT*2.2);
    ctx.fillStyle=INK;
    ctx.font='15px "Songti SC","STSong",serif';
    ctx.textAlign='center'; ctx.textBaseline='bottom';
    ctx.fillText(S.hint,W/2,H-52);
    ctx.restore();
  }

  const j=S.joy;
  ctx.save();
  // 摇杆底座：半张纸，压在纸上像一枚石镇纸
  ctx.globalAlpha=0.24;
  ctx.fillStyle='#e6dfcd';
  ctx.beginPath(); ctx.arc(j.bx,j.by,j.r,0,6.2832); ctx.fill();
  ctx.globalAlpha=0.30;
  ctx.strokeStyle=INK; ctx.lineWidth=1.5;
  ctx.beginPath(); ctx.arc(j.bx,j.by,j.r,0,6.2832); ctx.stroke();
  ctx.globalAlpha=0.16;
  ctx.strokeStyle='#8c877c'; ctx.lineWidth=0.9;
  ctx.beginPath(); ctx.arc(j.bx,j.by,j.r*0.62,0,6.2832); ctx.stroke();
  // 把手：一枚小墨珠，压在纸上有一道浅浅的影
  ctx.globalAlpha=0.16; ctx.fillStyle='#3a352e';
  ctx.beginPath(); ctx.ellipse(j.bx+j.kx+1.5,j.by+j.ky+2,j.knob*0.92,j.knob*0.86,0,0,6.2832); ctx.fill();
  ctx.globalAlpha=0.62; ctx.fillStyle=INK;
  ctx.beginPath(); ctx.arc(j.bx+j.kx,j.by+j.ky,j.knob,0,6.2832); ctx.fill();
  ctx.globalAlpha=0.30; ctx.fillStyle='#f4f1e9';
  ctx.beginPath(); ctx.arc(j.bx+j.kx-j.knob*0.30,j.by+j.ky-j.knob*0.34,j.knob*0.34,0,6.2832); ctx.fill();
  ctx.restore();

  const a=S.atkBtn;
  ctx.save();
  // 普攻是主力键：给最结实的一枚牌
  if(a.cool<=0) btnGlow(a.x,a.y,a.r,S.se.hex,0.26+0.10*Math.sin(S.t*3.4));
  paperBtn(a.x,a.y,a.r,{
    seed:0.6,
    ink:a.cool>0?'#6f6a61':INK,
    seal:a.cool>0?'#9d968b':SEAL,
    alpha:a.cool>0?0.90:1,
    lw:a.cool>0?1.5:2.1,
    stampAlpha:a.cool>0?0.30:0.88
  });
  // 冷却中：不是「整个键变灰」，而是「墨还没干透」——
  // 纸面照旧，扇形按剩余冷却罩一层淡墨，读得出还差多少，又不会变成一块死灰。
  if(a.cool>0){
    const BASIC=BASIC_CD[S.zi.key]||BASIC_ATK.cd;
    const k=clamp(1-a.cool/(BASIC/furyHaste()),0,1);
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(a.x,a.y);
    ctx.arc(a.x,a.y,a.r*0.96,-Math.PI/2,-Math.PI/2+6.2832*k);
    ctx.closePath();
    ctx.fillStyle='rgba(58,53,46,0.30)';
    ctx.fill();
    // 扇形前沿压一道淡墨边，像墨在纸上停住的那条线
    ctx.strokeStyle='rgba(40,37,32,0.34)';
    ctx.lineWidth=1.4;
    ctx.stroke();
    ctx.restore();
  }
  ctx.globalAlpha=a.cool>0?0.42:0.96;
  drawGlyph(S.zi.key,a.x,a.y-11,13,a.cool>0?MID:S.se.hex,2.2);
  ctx.fillStyle=INK;
  ctx.globalAlpha=a.cool>0?0.40:0.80;
  ctx.font='12px "Songti SC","STSong",serif';
  ctx.textAlign='center'; ctx.textBaseline='middle';
  const lab='普攻';
  ctx.fillText(lab,a.x,a.y+21);
  ctx.restore();

  // 操作图例：放在摇杆和控件区中间那条空当里，居中，两头都不压
  ctx.save();
  ctx.globalAlpha=0.42;
  ctx.fillStyle=MID;
  ctx.font=(W<700?'10px':'11px')+' "Songti SC","STSong",serif';
  ctx.textAlign='center'; ctx.textBaseline='bottom';
  ctx.fillText('点＝普攻（固定·回墨）　技能键：点＝招一／蓄满＝招二　大招键＝专属大招　·　换键改招式（波/环）',W*0.5,H-14-insetPx('--sab'));
  ctx.restore();
}

function wrapChars(txt,maxW,font){
  ctx.font=font;
  const lines=[]; let cur='';
  for(const ch of txt){
    if(cur && ctx.measureText(cur+ch).width>maxW){ lines.push(cur); cur=ch; }
    else cur+=ch;
  }
  if(cur) lines.push(cur);
  return lines;
}

/* 拾部首：三选一，选完继续打 */
function drawReward(){
  const R=S.reward, t=R.t;
  ctx.save();
  ctx.fillStyle='rgba(224,211,186,0.96)';
  ctx.fillRect(0,0,W,H);
  ctx.textAlign='center'; ctx.textBaseline='middle';

  if(R.stage==='slot'){
    const k=RADICALS[R.pendingRad];
    const sl=slotsOf();
    ctx.fillStyle=INK;
    ctx.font='19px "Songti SC","STSong",serif';
    ctx.fillText('装　在　哪　一　格',W/2,H/2-78);
    ctx.fillStyle=k.hex;
    ctx.font='30px "Songti SC","STSong",serif';
    ctx.fillText(k.name,W/2,H/2-40);
    ctx.fillStyle=MID;
    ctx.font='11px "Songti SC","STSong",serif';
    ctx.fillText('位置决定「什么时候生效」，部首决定「生效什么」　·　'+k.desc,W/2,H/2-8);

    const srs=slotRects();
    for(const r of srs){
      const cur=sl[r.pos];
      const locked=!!cur && S.job.lock;
      ctx.save();
      ctx.beginPath(); ctx.roundRect(r.x,r.y,r.w,r.h,9);
      ctx.fillStyle=cur?'#e4dfd3':'#f7f5ef'; ctx.fill();
      ctx.strokeStyle=locked?rgba(INK,0.12):rgba(INK,0.55);
      ctx.lineWidth=locked?1:1.3; ctx.stroke();
      ctx.textAlign='center';
      ctx.fillStyle=locked?rgba(INK,0.30):INK;
      ctx.font='13px "Songti SC","STSong",serif';
      ctx.fillText(SLOT_NAME[r.pos]+'·'+SLOT_HINT[r.pos],r.x+r.w/2,r.y+17);
      ctx.font='10px "Songti SC","STSong",serif';
      ctx.fillStyle=locked?rgba(MID,0.35):MID;
      ctx.fillText(cur?(RADICALS[cur].name+' 已占'):'点这里装',r.x+r.w/2,r.y+38);
      ctx.restore();
    }
    ctx.fillStyle=MID; ctx.font='10px "Songti SC","STSong",serif';
    const used=radCount(), cap=S.job.slots;
    ctx.fillText(S.job.name+'　槽 '+used+'/'+cap+(S.job.lock?'　兽的部首卸不下来':''),W/2,H/2+112);
    ctx.restore();
    return;
  }

  const rects=rewardRects();
  const top=rects[0]?rects[0].y:0;
  const isZi=(R.kind==='zi');
  ctx.fillStyle=INK;
  ctx.font='19px "Songti SC","STSong",serif';
  ctx.fillText(isZi?'得　字':'拾　部　首',W/2,top-58);
  ctx.fillStyle=MID;
  ctx.font='11px "Songti SC","STSong",serif';
  ctx.fillText(isZi?'过关。三选一，从此多一种打法':'三 选 一　·　下一步选装在字的哪一格',W/2,top-34);

  for(let i=0;i<rects.length;i++){
    const r=rects[i];
    const item=isZi?ZI[R.opts[i]]:RADICALS[R.opts[i]];
    const hex=isZi?INK:item.hex;
    const ap=clamp((t-i*0.07)/0.22,0,1);
    if(ap<=0) continue;
    const e=1-Math.pow(1-ap,3);
    ctx.save();
    ctx.globalAlpha=e;
    ctx.translate(r.x+r.w/2,r.y+r.h/2);
    ctx.scale(0.94+0.06*e,0.94+0.06*e);
    ctx.translate(-(r.x+r.w/2),-(r.y+r.h/2));

    ctx.beginPath(); ctx.roundRect(r.x,r.y,r.w,r.h,10);
    ctx.fillStyle='#f7f5ef'; ctx.fill();
    ctx.strokeStyle=rgba(hex,0.55); ctx.lineWidth=1.4; ctx.stroke();

    ctx.save();
    ctx.beginPath(); ctx.roundRect(r.x,r.y,r.w,r.h,10); ctx.clip();
    ctx.fillStyle=rgba(hex,0.10);
    ctx.fillRect(r.x,r.y,r.w,76);
    ctx.restore();

    ctx.textAlign='center'; ctx.textBaseline='middle';
    ctx.fillStyle=hex;
    ctx.font='38px "Songti SC","STSong",serif';
    ctx.fillText(item.name,r.x+r.w/2,r.y+42);
    ctx.font='11px "Songti SC","STSong",serif';
    ctx.fillText(item.tag,r.x+r.w/2,r.y+72);
    if(!isZi){
      // 选之前就告诉玩家：这个部首配我现在这把字合不合、这一关掉出来有多强
      const kk=R.opts[i], fit=radFitName(kk), sc=stageRadPower()*radFit(kk);
      ctx.fillStyle=fit==='相合'?SEAL:(fit==='相滞'?rgba(INK,0.40):MID);
      ctx.font='9px "Songti SC","STSong",serif';
      ctx.fillText('与'+S.zi.name+' '+fit+' ×'+sc.toFixed(2),r.x+r.w/2,r.y+84);
    }

    ctx.strokeStyle=rgba(hex,0.26); ctx.lineWidth=1;
    ctx.beginPath(); ctx.moveTo(r.x+16,r.y+88); ctx.lineTo(r.x+r.w-16,r.y+88); ctx.stroke();

    const font='10px "Songti SC","STSong",serif';
    const lines=wrapChars(item.desc,r.w-26,font);
    ctx.fillStyle='#605c55'; ctx.font=font;
    for(let j=0;j<lines.length;j++) ctx.fillText(lines[j],r.x+r.w/2,r.y+106+j*15);
    ctx.restore();
  }
  ctx.restore();
}


/* 一簇火苗：底宽上尖，笔尖挑出来的那种 */
function flameAt(x,y,s){
  ctx.beginPath();
  ctx.moveTo(x,y-s*1.55);
  ctx.quadraticCurveTo(x+s*0.92,y-s*0.30,x,y+s*0.55);
  ctx.quadraticCurveTo(x-s*0.92,y-s*0.30,x,y-s*1.55);
  ctx.closePath(); ctx.fill();
}

/* 屏幕外还有怪：在屏幕边缘给一个小墨三角，指向它的方向。
   场地是屏幕的 1.94 倍，怪常常在画面外——以前没有任何提示，
   玩家只能干等，手感就是「找不到怪」。这是屏幕层，不跟镜头走。 */
function drawOffscreenMarks(){
  if(!S.running || S.mode!=='play') return;
  const m=52;                      // 离屏幕边的内缩，别压到界栏
  let drawn=0;
  for(const e of S.enemies){
    if(e.dead) continue;
    if(drawn>=8) break;
    const sx0=e.x-camX, sy0=e.y-camY;
    if(sx0>10 && sx0<W-10 && sy0>10 && sy0<H-10) continue;
    const sx=clamp(sx0,m,W-m), sy=clamp(sy0,m,H-m);
    const dx=sx0-sx, dy=sy0-sy;
    const d=Math.hypot(dx,dy);
    if(d<1) continue;
    ctx.save();
    ctx.translate(sx,sy);
    ctx.rotate(Math.atan2(dy,dx));
    // 越远越显眼：远处的怪才是「找不到」的那一只
    ctx.globalAlpha=0.26+Math.min(0.38,d/560);
    ctx.fillStyle=SEAL;
    ctx.beginPath();
    ctx.moveTo(11,0); ctx.lineTo(-7,6.4); ctx.lineTo(-7,-6.4);
    ctx.closePath(); ctx.fill();
    ctx.restore();
    drawn++;
  }
  ctx.globalAlpha=1;
}

/* 本帧的震屏偏移：世界层和大招演出层必须用同一份，
   否则演出会和场地错开（震屏是随机数，各算一次就各震各的）。 */
let _shx=0, _shy=0;
function render(){
  // 每帧硬复位一次画布矩阵：攻击/震屏/异常恢复只要漏一次 restore，
  // 后面所有帧都会整体偏移，看起来就是「打完画面错位」。
  ctx.setTransform(DPR,0,0,DPR,0,0);
  ctx.globalAlpha=1;
  const bb=document.getElementById('battleMenuBtn');
  if(bb) bb.classList.toggle('hidden',!(S.mode==='play'&&S.running&&!S.reward.open&&!portraitBlocked));
  ctx.save();
  // 开大时镜头推近再回弹：只作用于世界层，UI 在 restore 之后画，不受影响
  if(S.ultZoom>1.001){
    ctx.translate(W*0.5,H*0.5);
    ctx.scale(S.ultZoom,S.ultZoom);
    ctx.translate(-W*0.5,-H*0.5);
  }
  if(S.shake>0.2){ _shx=rand(-S.shake,S.shake)*0.5; _shy=rand(-S.shake,S.shake)*0.5; }
  else { _shx=0; _shy=0; }
  if(_shx||_shy) ctx.translate(_shx,_shy);
  // ---- 从这里往下都是「世界坐标」：场地是 0..MW × 0..MH，镜头把它挪到屏幕上 ----
  ctx.translate(-camX,-camY);
  // 场地外的底：万一人被推到边上，屏幕边缘不能是透明的
  ctx.fillStyle='#d8d0bd';
  ctx.fillRect(camX-4,camY-4,W+8,H+8);
  // 纸：纤维、米字格、暗角都烤在整张场地大小的纸上（比屏幕大，跟着镜头走）
  if(paperCv && paperCv.width===Math.round(MW) && paperCv.height===Math.round(MH)){
    ctx.drawImage(paperCv,0,0);
  }
  // 山石：烤好的一张图，直接贴。静止的东西不该每帧重画。
  if(rockCv && rockCv.width===Math.round(MW) && rockCv.height===Math.round(MH)){
    ctx.drawImage(rockCv,0,0);
  }else{
    drawRocks();
  }
  drawFieldBorder();
  for(const b of S.blots){
    ctx.globalAlpha=b.a;
    ctx.beginPath(); ctx.arc(b.x,b.y,b.r,0,6.2832);
    ctx.fillStyle=INK; ctx.fill();
  }
  ctx.globalAlpha=1;

  for(let i=0;i<S.trails.length;i++){
    const tr=S.trails[i], k=clamp(tr.life/tr.max,0,1);
    if(tr.type==='fire'){
      const fl=0.5+0.5*Math.sin(S.t*13+i*1.9);
      // 底光：两圈暖色，给火一点「热」的体积（原来 0.05 几乎看不见）
      ctx.fillStyle='#5a4840';
      ctx.globalAlpha=0.11*k;
      ctx.beginPath(); ctx.arc(tr.x,tr.y,tr.r*1.26,0,6.2832); ctx.fill();
      ctx.globalAlpha=0.18*k*(0.62+0.38*fl);
      ctx.beginPath(); ctx.arc(tr.x,tr.y,tr.r*0.76,0,6.2832); ctx.fill();
      // 火舌：三簇往上窜，比一个圆点更像火
      ctx.fillStyle='#b8503a';
      ctx.globalAlpha=0.36*k;
      for(let q=0;q<3;q++){
        const a=-1.35+q*0.64+Math.sin(S.t*5+i*1.3+q)*0.24;
        flameAt(tr.x+Math.cos(a)*tr.r*0.34, tr.y+Math.sin(a)*tr.r*0.20, 11+5*fl);
      }
      ctx.fillStyle='#6b665f';
      ctx.globalAlpha=0.30*k;
      for(let q=0;q<2;q++){
        flameAt(tr.x+(q?1:-1)*tr.r*0.22, tr.y+2, 7+3*fl);
      }
    }else if(tr.type==='ink'){
      /* 墨痕：命中/擦过的地方在纸上留一道淡墨。
         水墨是「写」出来的，每一下都该留下痕迹——不然画面看着像贴图在动。 */
      ctx.save();
      ctx.globalAlpha=0.13*k;
      ctx.fillStyle=tr.hex||INK;
      ctx.beginPath();
      ctx.ellipse(tr.x,tr.y,tr.r*(1+(1-k)*0.5),tr.r*0.72*(1+(1-k)*0.4),
                  (tr.x*0.03+tr.y*0.017),0,6.2832);
      ctx.fill();
      // 边缘飞白：墨块边缘不是硬的，是纸吃进去的毛边
      ctx.globalAlpha=0.08*k;
      ctx.strokeStyle=tr.hex||INK; ctx.lineWidth=1.4;
      ctx.beginPath();
      ctx.ellipse(tr.x,tr.y,tr.r*(1+(1-k)*0.5)*1.12,tr.r*0.72*(1+(1-k)*0.4)*1.12,0,0,6.2832);
      ctx.stroke();
      ctx.restore();
    }else if(tr.type==='residue'){
      const rd=RADICALS[tr.rad]||RADICALS.huo;
      ctx.globalAlpha=0.12*k;
      ctx.fillStyle=rd.hex;
      ctx.beginPath(); ctx.arc(tr.x,tr.y,tr.r,0,6.2832); ctx.fill();
      ctx.globalAlpha=0.28*k;
      ctx.strokeStyle=rd.hex; ctx.lineWidth=1.1;
      ctx.setLineDash([4,5]);
      ctx.beginPath(); ctx.arc(tr.x,tr.y,tr.r*0.92,0,6.2832); ctx.stroke();
      ctx.setLineDash([]);
      ctx.globalAlpha=0.22*k;
      for(let q=0;q<6;q++){
        const a=q*1.0472+tr.life*0.7;
        ctx.beginPath();
        ctx.moveTo(tr.x+Math.cos(a)*tr.r*0.55,tr.y+Math.sin(a)*tr.r*0.55);
        ctx.lineTo(tr.x+Math.cos(a)*tr.r*0.86,tr.y+Math.sin(a)*tr.r*0.86);
        ctx.stroke();
      }
    }else if(tr.type==='water'){
      // 水洼：椭圆水面 + 一圈往外扩的涟漪 + 一点高光。
      // 原来只是一个淡圆，站在上面根本看不出「脚下滑」
      ctx.save();
      ctx.translate(tr.x,tr.y);
      ctx.globalAlpha=0.13*k;
      ctx.fillStyle='#6b665f';
      ctx.beginPath(); ctx.ellipse(0,0,tr.r,tr.r*0.72,0,0,6.2832); ctx.fill();
      // 涟漪只给三分之一的水洼画：每个都画就成了一片圈圈，糊成气泡膜
      if(i%3===0){
        const rip=(S.t*0.8+i*0.29)%1;
        ctx.globalAlpha=(1-rip)*0.34*k;
        ctx.strokeStyle='#6b665f'; ctx.lineWidth=1.3;
        ctx.beginPath();
        ctx.ellipse(0,0,tr.r*(0.45+rip*0.72),tr.r*0.72*(0.45+rip*0.72),0,0,6.2832);
        ctx.stroke();
      }
      ctx.globalAlpha=0.55*k;
      ctx.fillStyle='#8fb5b2';
      ctx.beginPath(); ctx.ellipse(-tr.r*0.30,-tr.r*0.22,tr.r*0.17,tr.r*0.09,0,0,6.2832); ctx.fill();
      ctx.restore();
    }else{
      ctx.globalAlpha=0.10*k;
      ctx.fillStyle=tr.hex;
      ctx.beginPath(); ctx.arc(tr.x,tr.y,tr.r,0,6.2832); ctx.fill();
    }
  }
  ctx.globalAlpha=1;

  /* 一道爪痕：不是「一串爪印」，而是一笔带锋的墨。
     起笔略顿、三成处最厚、收笔出锋；笔身里两道断续飞白，笔尖一点朱砂。
     以前是沿痕每隔 22px 落一只「一掌三趾」的掌印——一条痕七八只掌、
     一只四个墨点，密得像一片卵，看着难受。现在整条痕只有一个形状。 */
  function drawClawStroke(mk,k){
    const pts=mk.pts, hex=mk.hex;
    if(!pts || pts.length<2) return;
    // 折线的点距忽大忽小，直接拿来算宽度会一截粗一截细：先按等弧长重采样
    const cum=[0];
    for(let i=1;i<pts.length;i++) cum.push(cum[i-1]+Math.hypot(pts[i].x-pts[i-1].x,pts[i].y-pts[i-1].y));
    const len=cum[cum.length-1];
    if(len<4) return;
    const n=Math.max(3,Math.min(56,Math.round(len/9)));
    const P=[];
    let seg=1;
    for(let i=0;i<=n;i++){
      const target=len*i/n;
      while(seg<pts.length-1 && cum[seg]<target) seg++;
      const a=pts[seg-1], b=pts[seg];
      const f=(target-cum[seg-1])/((cum[seg]-cum[seg-1])||1);
      let tx=b.x-a.x, ty=b.y-a.y;
      const m=Math.hypot(tx,ty)||1;
      P.push({x:lerp(a.x,b.x,f), y:lerp(a.y,b.y,f), tx:tx/m, ty:ty/m});
    }
    // 笔身半宽：入笔 0.55 → 三成处最厚 1.0 → 收笔出锋收成尖
    // 半宽：爪是「割」不是「刷」，整条痕只有十来个像素宽。
    // 以前按 mk.w 直接放大到三倍多，画出来是一片黑叶子，不像爪。
    const W0=Math.max(3.2,(mk.w||3)*1.75);
    const half=function(t){
      const w=t<0.26 ? 0.30+0.70*(t/0.26) : Math.pow(Math.max(0,1-(t-0.26)/0.74),0.55);
      return W0*w;
    };
    const L=[],R=[];
    for(let i=0;i<P.length;i++){
      const p=P[i], w=half(i/(P.length-1));
      L.push({x:p.x-p.ty*w, y:p.y+p.tx*w});
      R.push({x:p.x+p.ty*w, y:p.y-p.tx*w});
    }
    ctx.lineCap='round'; ctx.lineJoin='round';
    // 墨身：一笔实心的撇
    ctx.beginPath();
    ctx.moveTo(L[0].x,L[0].y);
    for(let i=1;i<L.length;i++) ctx.lineTo(L[i].x,L[i].y);
    for(let i=R.length-1;i>=0;i--) ctx.lineTo(R[i].x,R[i].y);
    ctx.closePath();
    ctx.globalAlpha=0.90*k; ctx.fillStyle=INK; ctx.fill();
    // 飞白：笔身里一道断续的纸色浅痕——干笔擦过，墨没吃满。
    // 只留一道：两道并排会被看成「缝线」，比不加还吵。
    ctx.strokeStyle=PAPER; ctx.lineWidth=Math.max(0.8,W0*0.16);
    ctx.setLineDash([W0*1.3,W0*2.0]);
    ctx.globalAlpha=0.22*k;
    ctx.beginPath();
    for(let i=0;i<P.length;i++){
      const p=P[i], t=i/(P.length-1);
      const d=0.30*half(t);
      const x=p.x-p.ty*d, y=p.y+p.tx*d;
      if(i) ctx.lineTo(x,y); else ctx.moveTo(x,y);
    }
    ctx.stroke();
    ctx.setLineDash([]);
    // 笔尖一点朱砂：只走最后一小截，贴着出锋的一侧——是「爪尖的锋」，不是一道红线
    const i0=Math.max(1,Math.round(P.length*0.88));
    ctx.globalAlpha=0.60*k; ctx.strokeStyle=hex; ctx.lineWidth=Math.max(1.2,W0*0.16);
    ctx.beginPath();
    for(let i=i0;i<P.length;i++){
      const p=P[i], t=i/(P.length-1);
      const d=half(t)*0.48;
      const x=p.x-p.ty*d, y=p.y+p.tx*d;
      if(i>i0) ctx.lineTo(x,y); else ctx.moveTo(x,y);
    }
    ctx.stroke();
  }

  // 箭痕 / 爪痕
  for(const mk of S.marks){
    const k=mk.life/mk.max;
    ctx.save();
    if(mk.clawMark){
      drawClawStroke(mk,k);
      ctx.restore();
      continue;
    }
    if(mk.cut){
      // 爪的刀口：一道亮实的切口，中间是纸色，两边是墨色
      ctx.lineCap='round'; ctx.lineJoin='round';
      ctx.beginPath();
      ctx.moveTo(mk.pts[0].x,mk.pts[0].y);
      for(let i=1;i<mk.pts.length;i++) ctx.lineTo(mk.pts[i].x,mk.pts[i].y);
      ctx.globalAlpha=0.30+0.55*k;
      ctx.strokeStyle=mk.hex; ctx.lineWidth=5.2; ctx.stroke();
      ctx.globalAlpha=0.55+0.45*k;
      ctx.strokeStyle='#b9aa8d'; ctx.lineWidth=1.2; ctx.stroke();
      ctx.restore();
      continue;
    }
    ctx.globalAlpha=0.22+0.42*k;
    ctx.strokeStyle=mk.hex;
    ctx.lineWidth=1.6;
    ctx.setLineDash([5,4]);
    ctx.lineCap='round';
    ctx.beginPath();
    ctx.moveTo(mk.pts[0].x,mk.pts[0].y);
    for(let i=1;i<mk.pts.length;i++) ctx.lineTo(mk.pts[i].x,mk.pts[i].y);
    ctx.stroke();
    ctx.restore();
  }

  drawEnemyTelegraphs();
  drawTelegraphs();
  drawReticle();
  drawArrays();
  drawShots();
  drawBolts();
  // 字碑刻在地上的笔画：先铺一层淡朱，再压一道细的刻痕
  // 叠到四道以上时，老的只画细线——30px 的粗笔一趟趟刷是手机上的大开销


  for(const e of S.enemies) drawEnemy(e);
  drawLock();
  drawGusts();

  for(const w of S.walls){
    const k=clamp(w.life/w.maxLife,0,1);
    const fade=w.life<0.45?(w.life/0.45):1;
    drawInkPath(w.pts,w.width,(0.50+0.35*k)*fade,w.hex,false);
    // 竖纹，让它读起来是"墙"而不是一道粗墨线
    ctx.save();
    ctx.globalAlpha=0.26*fade;
    ctx.strokeStyle=w.hex; ctx.lineWidth=1.5; ctx.lineCap='round';
    for(let i=1;i<w.pts.length;i+=3){
      const a0=w.pts[i-1], b0=w.pts[i];
      let dx=b0.x-a0.x, dy=b0.y-a0.y;
      const m=Math.hypot(dx,dy)||1; dx/=m; dy/=m;
      const hh=w.width*0.62;
      ctx.beginPath();
      ctx.moveTo(b0.x+dy*hh,b0.y-dx*hh);
      ctx.lineTo(b0.x-dy*hh,b0.y+dx*hh);
      ctx.stroke();
    }
    ctx.restore();
  }

  // 炮弹：地上一道影，天上一颗黑球；撞到人立刻消失，只剩爆开的墨花
  for(const sh of S.shells){
    if(sh.hit) continue;
    const t=clamp(sh.t,0,1);
    let bx=lerp(sh.x0,sh.x1,t), by=lerp(sh.y0,sh.y1,t);
    let z=Math.sin(Math.PI*t)*52;
    if(sh.mode==='direct') z=Math.sin(Math.PI*t)*10;
    else if(sh.mode==='lob') z=Math.sin(Math.PI*t)*(sh.arc||90);
    else if(sh.mode==='serpent'){
      const perp=Math.sin(t*Math.PI*4)*22;
      const dx=sh.x1-sh.x0, dy=sh.y1-sh.y0, m=Math.hypot(dx,dy)||1;
      bx+=-dy/m*perp; by+=dx/m*perp; z=Math.sin(Math.PI*t)*14;
    }
    else if(sh.mode==='orbit'){
      const dx=sh.x1-sh.x0, dy=sh.y1-sh.y0, m=Math.hypot(dx,dy)||1;
      const swirl=Math.sin(t*Math.PI*2)*30;
      bx+=-dy/m*swirl; by+=dx/m*swirl; z=Math.sin(Math.PI*t)*26;
    }
    ctx.save();
    ctx.globalAlpha=0.16; ctx.fillStyle=INK;
    ctx.beginPath(); ctx.ellipse(bx,by,10-z*0.05,4,0,0,6.2832); ctx.fill();
    // 落点预告圈：越接近落地越清楚
    ctx.globalAlpha=0.08+0.16*t;
    ctx.strokeStyle=sh.hex; ctx.lineWidth=2;
    ctx.beginPath(); ctx.arc(sh.x1,sh.y1,sh.r*(0.45+0.55*t),0,6.2832); ctx.stroke();
    ctx.globalAlpha=0.90; ctx.fillStyle=sh.hex;
    ctx.beginPath(); ctx.arc(bx,by-z,6.5,0,6.2832); ctx.fill();
    ctx.globalAlpha=0.40; ctx.strokeStyle=INK; ctx.lineWidth=1.2;
    ctx.beginPath(); ctx.arc(bx,by-z,6.5,0,6.2832); ctx.stroke();
    ctx.restore();
  }

  for(const a of S.attacks){
    const alpha=a.done?clamp(1-a.fade/0.5,0,1):1;
    const seg=(a.phase==='out')?partial(a,a.s):partial(a,a.retS);
    ctx.save();
    // 彡 的镜像那条更淡更细，还偏一点，一眼能看出是「影子」
    if(a.mirror){ ctx.globalAlpha=0.44; ctx.translate(5,-4); }
    drawStrokeTinted(a,seg,alpha);
    // 金：刃口一道反光，贴着墨脊的边，不是把墨盖住
    if(hasRad('jin') && seg.length>2){
      ctx.globalAlpha=(a.mirror?0.30:0.85)*alpha;
      ctx.strokeStyle='#d8b64a'; ctx.lineWidth=1.7; ctx.lineCap='round';
      const off=a.width*0.40;
      ctx.beginPath();
      for(let i=0;i<seg.length;i++){
        const p0=seg[Math.max(0,i-1)], p1=seg[Math.min(seg.length-1,i+1)];
        let dx=p1.x-p0.x, dy=p1.y-p0.y;
        const m=Math.hypot(dx,dy)||1;
        const x=seg[i].x-dy/m*off, y=seg[i].y+dx/m*off;
        if(i) ctx.lineTo(x,y); else ctx.moveTo(x,y);
      }
      ctx.stroke();
    }
    ctx.restore();
    if(!a.done) drawRadicalHead(a,alpha*(a.mirror?0.55:1));
  }

  for(const g of S.rings){
    const alpha=g.done?clamp(1-g.fade/0.45,0,1):1;
    ctx.save();
    ctx.globalAlpha=alpha*0.16; ctx.strokeStyle=g.hex; ctx.lineWidth=11;
    ctx.beginPath(); ctx.arc(g.x,g.y,g.r,0,6.2832); ctx.stroke();
    ctx.globalAlpha=alpha*0.88; ctx.lineWidth=2.6;
    ctx.beginPath(); ctx.arc(g.x,g.y,g.r,0,6.2832); ctx.stroke();
    ctx.restore();
  }

  /* 十把字的点按特效：每一把画自己的器形，末端一律落一个「命中点」墨钉，
     让人一眼看出这一记往哪打、打到哪。返回 false 时交回通用波头兜底。 */
  function mark(x,y,hex,r){
    ctx.globalAlpha=0.95; ctx.strokeStyle=hex||SEAL; ctx.lineWidth=1.4;
    ctx.beginPath(); ctx.arc(x,y,r,0,6.2832); ctx.stroke();
    ctx.globalAlpha=0.85; ctx.fillStyle=hex||SEAL;
    ctx.beginPath(); ctx.arc(x,y,2.6,0,6.2832); ctx.fill();
  }
  function drawWeaponFx(s,k){
    const w=s.wk, hex=s.hex||S.se.hex, a=1-k;
    const L=s.len||150, front=L*(0.42+0.58*k);
    ctx.translate(s.x,s.y); ctx.rotate(s.ang);
    ctx.lineCap='round'; ctx.lineJoin='round';
    if(w==='bow'){
      // 弓：一道绷紧的弓弦 + 一支离弦的箭，箭头就是命中点
      ctx.globalAlpha=a*0.55; ctx.strokeStyle=INK; ctx.lineWidth=2.4;
      ctx.beginPath(); ctx.arc(6,0,30,-1.15,1.15); ctx.stroke();
      ctx.globalAlpha=a*0.32; ctx.lineWidth=8;
      ctx.beginPath(); ctx.moveTo(8,-26); ctx.lineTo(8,26); ctx.stroke();
      ctx.globalAlpha=a*0.95; ctx.strokeStyle=hex; ctx.lineWidth=2.8;
      ctx.beginPath(); ctx.moveTo(10,0); ctx.lineTo(front,0); ctx.stroke();
      ctx.globalAlpha=a*0.95; ctx.fillStyle=INK;
      ctx.beginPath(); ctx.moveTo(front+9,0); ctx.lineTo(front-2,-6); ctx.lineTo(front-2,6); ctx.closePath(); ctx.fill();
      mark(front,0,hex,6);
    }else if(w==='array'){
      // 阵：落点一枚方印，四角定点，一条引线从手连到阵心
      ctx.globalAlpha=a*0.34; ctx.strokeStyle=hex; ctx.lineWidth=1.4;
      ctx.setLineDash([4,5]); ctx.beginPath(); ctx.moveTo(8,0); ctx.lineTo(front,0); ctx.stroke(); ctx.setLineDash([]);
      const q=front*0.18, c=front*0.10;
      ctx.globalAlpha=a*0.92; ctx.strokeStyle=hex; ctx.lineWidth=2.4;
      ctx.beginPath(); ctx.rect(front-q,c*0.6,q*2,c*1.2); ctx.stroke();
      for(const px of [front-q,front+q]) for(const py of [-c*0.6,c*0.6]){
        ctx.globalAlpha=a*0.8; ctx.beginPath(); ctx.arc(px,py,2.4,0,6.2832); ctx.fillStyle=INK; ctx.fill();
      }
      mark(front,0,hex,c*0.7);
    }else if(w==='cannon'){
      // 炮：炮口一团火 + 抛物线虚线 + 落点十字准星
      ctx.globalAlpha=a*0.7; ctx.fillStyle=hex;
      ctx.beginPath(); ctx.ellipse(9,0,16,7,0,0,6.2832); ctx.fill();
      const z=Math.sin(Math.PI*k)*Math.min(46,front*0.3);
      ctx.globalAlpha=a*0.42; ctx.strokeStyle=INK; ctx.lineWidth=1.6; ctx.setLineDash([5,6]);
      ctx.beginPath(); ctx.moveTo(12,-2); ctx.quadraticCurveTo(front*0.5,-z,front,0); ctx.stroke(); ctx.setLineDash([]);
      ctx.globalAlpha=a*0.95; ctx.strokeStyle=hex; ctx.lineWidth=2;
      ctx.beginPath(); ctx.moveTo(front-11,0); ctx.lineTo(front+11,0);
      ctx.moveTo(front,-11); ctx.lineTo(front,11); ctx.stroke();
      mark(front,0,hex,9);
    }else if(w==='thunder'){
      // 雷：一道锯齿状的落雷，从上砸到命中点
      ctx.globalAlpha=a*0.9; ctx.strokeStyle=hex; ctx.lineWidth=2.6;
      ctx.beginPath(); ctx.moveTo(front-4,-40);
      let bx=front-4, by=-40;
      for(let i=0;i<5;i++){ by+=8; bx+=((i%2)?7:-7); ctx.lineTo(bx,by); }
      ctx.lineTo(front,0); ctx.stroke();
      ctx.globalAlpha=a*0.4; ctx.lineWidth=6; ctx.strokeStyle=hex; ctx.stroke();
      mark(front,0,hex,8);
    }else if(w==='wind'){
      // 风：三道牙形风痕，沿方向一层层卷出去，头一道最远
      for(let i=0;i<3;i++){
        const d=front-i*20;
        if(d<20) continue;
        ctx.globalAlpha=a*(0.82-i*0.2); ctx.strokeStyle=i===0?hex:INK; ctx.lineWidth=i===0?3:1.8;
        ctx.beginPath(); ctx.moveTo(d-26,-13); ctx.quadraticCurveTo(d+6,0,d-26,13); ctx.stroke();
      }
      ctx.globalAlpha=a*0.5; ctx.strokeStyle=INK; ctx.lineWidth=1.3;
      ctx.beginPath(); ctx.moveTo(10,-6); ctx.lineTo(front-16,-6);
      ctx.moveTo(10,6); ctx.lineTo(front-16,6); ctx.stroke();
      mark(front,0,hex,6);
    }else if(w==='hex'){
      // 咒：命中点一枚符箓，竖着叠两道朱印
      ctx.globalAlpha=a*0.85; ctx.strokeStyle=hex; ctx.lineWidth=2;
      ctx.beginPath(); ctx.rect(front-9,-14,18,28); ctx.stroke();
      ctx.globalAlpha=a*0.9; ctx.strokeStyle=INK; ctx.lineWidth=1.6;
      ctx.beginPath(); ctx.moveTo(front,-9); ctx.lineTo(front,9);
      ctx.moveTo(front-5,-4); ctx.lineTo(front+5,-4);
      ctx.moveTo(front-4,4); ctx.lineTo(front+4,4); ctx.stroke();
      mark(front,0,hex,7);
    }else if(w==='claw'){
      // 兽爪普攻：**三道偏扇形爪痕**。
      // 以前画的是「一只三趾爪」——三根趾从掌根张成一个掌印，
      // 看着像在敌人脸上按了个手印，不像被割了三道。
      // 这里直接复用地上爪痕那套「一笔带锋的墨」（drawClawStroke）：
      // 空中这三道和落在地上的爪痕是同一支笔画的，风格自然统一。
      // 三道各偏一个角度 + 各错一点横向位置，才有「扇形」而不是三条平行线。
      const u=clamp(k*2.6,0,1);                 // 张开进度：出手即张满，不等
      const reach=front;                        // 与判定同一条线：伸到哪、判到哪
      const alpha=1-k;
      for(let i=-1;i<=1;i++){
        const ang=i*0.115*u, ca=Math.cos(ang), sa=Math.sin(ang);
        const off=i*6.0*u;
        const r0=reach*0.14, r1=reach*0.86;
        const pts=[];
        for(let j=0;j<=6;j++){
          const t=j/6, d=r0+(r1-r0)*t;
          // 略向外弓：爪是「掠」出去的，不是直线刺出去
          const bow=-2.6*Math.sin(Math.PI*t);
          const lat=off*(0.55+t*1.35)+bow;
          pts.push({x:d*ca-sa*lat, y:d*sa+ca*lat});
        }
        drawClawStroke({pts:pts, w:(i===0?4.2:3.4)*(s.heavy?1.28:1),
                        hex:hex, life:1, max:1}, alpha*(i===0?1:0.86));
      }
      mark(front+6,0,hex,7);
    }else if(w==='fang'){
      // 牙：上下两排獠牙合拢成 V，咬口就是命中点
      ctx.globalAlpha=a*0.92; ctx.fillStyle=hex;
      for(let i=-1;i<=1;i++){
        ctx.beginPath(); ctx.moveTo(front-24+i*9,-3); ctx.lineTo(front-17+i*9,-17); ctx.lineTo(front-11+i*9,-3); ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.moveTo(front-24+i*9,3); ctx.lineTo(front-17+i*9,17); ctx.lineTo(front-11+i*9,3); ctx.closePath(); ctx.fill();
      }
      mark(front,0,hex,7);
    }else if(w==='horn'){
      // 角：一支楔形尖角顶出去，两侧带撞击气痕
      ctx.globalAlpha=a*0.95; ctx.fillStyle=hex;
      ctx.beginPath(); ctx.moveTo(front-26,-11); ctx.lineTo(front+12,0); ctx.lineTo(front-26,11); ctx.closePath(); ctx.fill();
      ctx.globalAlpha=a*0.6; ctx.strokeStyle=INK; ctx.lineWidth=1.8;
      ctx.beginPath(); ctx.moveTo(front-30,-16); ctx.lineTo(front-6,-9);
      ctx.moveTo(front-30,16); ctx.lineTo(front-6,9); ctx.stroke();
      mark(front,0,hex,8);
    }else if(w==='sword'||s.sword){
      // 剑：一笔横扫的长剑锋，锋尖收细，末端一道挑锋
      const h=(18+10*k)*(1-k*0.35);
      ctx.globalAlpha=a*0.72; ctx.strokeStyle=INK; ctx.lineWidth=7.5*(1-k*0.35);
      ctx.beginPath(); ctx.moveTo(8,-h*0.25); ctx.quadraticCurveTo(L*0.42,-h*1.05,L,0); ctx.quadraticCurveTo(L*0.42,h*1.05,8,h*0.25); ctx.stroke();
      ctx.globalAlpha=a*0.68; ctx.strokeStyle=hex; ctx.lineWidth=2.2;
      ctx.beginPath(); ctx.moveTo(12,-h*0.12); ctx.quadraticCurveTo(L*0.46,-h*0.72,L,0); ctx.quadraticCurveTo(L*0.46,h*0.72,12,h*0.12); ctx.stroke();
      ctx.globalAlpha=a*0.8; ctx.strokeStyle=INK; ctx.lineWidth=2;
      ctx.beginPath(); ctx.moveTo(L-13,-h*0.72); ctx.lineTo(L+5,0); ctx.lineTo(L-13,h*0.72); ctx.stroke();
      mark(L,0,hex,5);
    }else return false;
    return true;
  }

  for(const s of S.slashes){
    const k=s.t/s.life;
    ctx.save();
    // 十把字各自独立的点按特效：每把字都有专属器形 + 明确的命中点标记
    if(s.wk && drawWeaponFx(s,k)){ ctx.restore(); continue; }
    if(s.foe){
      // 怪的挥砍：顺着扇形扫一大片，中间一道亮白刃。
      // 这一下是「打出来了」的反馈，和起手的淡红预告必须长得不一样
      const a0=s.ang-s.arc/2, a1=s.ang+s.arc/2;
      const cur=a0+(a1-a0)*Math.min(1,k*2.2);
      ctx.lineCap='round';
      // 外层：扫过的范围，迅速淡掉
      ctx.globalAlpha=(1-k)*0.30;
      ctx.strokeStyle=SEAL; ctx.lineWidth=16;
      ctx.beginPath(); ctx.arc(s.x,s.y,s.rng*0.86,a0,cur); ctx.stroke();
      // 内层：亮刃
      ctx.globalAlpha=(1-k)*0.95;
      ctx.strokeStyle='#8f3d31'; ctx.lineWidth=2.8*(1-k*0.4);
      ctx.beginPath(); ctx.arc(s.x,s.y,s.rng*0.86,a0,cur); ctx.stroke();
      // 刃头一点浓墨：刀真正砍到的位置（纸上白色看不见，用墨点）
      ctx.globalAlpha=(1-k)*0.9;
      ctx.fillStyle=INK;
      ctx.beginPath();
      ctx.arc(s.x+Math.cos(cur)*s.rng*0.86,s.y+Math.sin(cur)*s.rng*0.86,3.6,0,6.2832);
      ctx.fill();
      ctx.restore();
      continue;
    }
    if(s.sword){
      // 剑式普攻：一笔横扫的长剑锋，墨重在中段、锋尖两端收细。
      const L=(s.len||150)*(0.62+0.38*k), h=(18+10*k)*(1-k*0.35);
      ctx.translate(s.x,s.y); ctx.rotate(s.ang);
      ctx.globalAlpha=(1-k)*0.70; ctx.strokeStyle=INK; ctx.lineWidth=7.5*(1-k*0.35); ctx.lineCap='round';
      ctx.beginPath(); ctx.moveTo(8,-h*0.25); ctx.quadraticCurveTo(L*0.42,-h*1.05,L,0); ctx.quadraticCurveTo(L*0.42,h*1.05,8,h*0.25); ctx.stroke();
      ctx.globalAlpha=(1-k)*0.60; ctx.strokeStyle=s.hex||SEAL; ctx.lineWidth=2.2;
      ctx.beginPath(); ctx.moveTo(12,-h*0.12); ctx.quadraticCurveTo(L*0.46,-h*0.72,L,0); ctx.quadraticCurveTo(L*0.46,h*0.72,12,h*0.12); ctx.stroke();
      // 末端挑出一道短锋，明确这不是圆形冲击波。
      ctx.globalAlpha=(1-k)*0.72; ctx.strokeStyle=INK; ctx.lineWidth=2.0;
      ctx.beginPath(); ctx.moveTo(L-13,-h*0.72); ctx.lineTo(L+5,0); ctx.lineTo(L-13,h*0.72); ctx.stroke();
      ctx.restore();
      continue;
    }
    if(s.thrust){
      // 突刺改用焦墨收锋，不再是白色激光线。
      const L=(s.len||120)*(0.55+0.45*k);
      ctx.globalAlpha=(1-k)*0.85;
      ctx.strokeStyle=INK; ctx.lineWidth=3.0*(1-k*0.5); ctx.lineCap='round';
      ctx.beginPath();
      ctx.moveTo(s.x+Math.cos(s.ang)*8,s.y+Math.sin(s.ang)*8);
      ctx.lineTo(s.x+Math.cos(s.ang)*L,s.y+Math.sin(s.ang)*L);
      ctx.stroke();
      ctx.globalAlpha=(1-k)*0.22; ctx.lineWidth=8;
      ctx.beginPath();
      ctx.moveTo(s.x+Math.cos(s.ang)*8,s.y+Math.sin(s.ang)*8);
      ctx.lineTo(s.x+Math.cos(s.ang)*L*0.7,s.y+Math.sin(s.ang)*L*0.7);
      ctx.stroke();
      ctx.restore();
      continue;
    }
    // 点按普攻的冲击波：不是以人为心的一圈波纹，而是沿攻击方向推出去的
    // 「拉长的波头 + 横向亮刃 + 三道顺风气」，一眼能看出这一刀往哪去了。
    const ca=Math.cos(s.ang), sa=Math.sin(s.ang);
    const ox=s.x+ca*10, oy=s.y+sa*10;
    const reach=s.len||150, front=reach*(0.22+0.78*k);
    const halfW=(15+24*k)*(1-k*0.42);
    ctx.translate(ox,oy); ctx.rotate(s.ang);
    // 起手那一下的墨团：瞬间冲击感，0.08 秒内收掉
    if(k<0.22){
      ctx.globalAlpha=(1-k/0.22)*0.62;
      ctx.fillStyle=S.se.hex;
      ctx.beginPath(); ctx.ellipse(10,0,32,14,0,0,6.2832); ctx.fill();
    }
    // 三道沿 x 拉长的波面，最前一道最亮；椭圆的横轴就是攻击方向
    for(let i=0;i<3;i++){
      const d=front-i*17;
      if(d<=14) continue;
      ctx.globalAlpha=(1-k)*(0.72-i*0.13);
      ctx.strokeStyle=i===0?S.se.hex:INK;
      ctx.lineWidth=i===0?4.2:1.8;
      ctx.beginPath();
      ctx.ellipse(d,0,d*0.42,halfW*(1+i*0.16),0,-1.15,1.15);
      ctx.stroke();
    }
    // 波头亮刃：横切一道纸色弧，明确「锋到这里」
    ctx.lineCap='round';
    ctx.beginPath();
    ctx.moveTo(front-11,-halfW*0.92);
    ctx.quadraticCurveTo(front+9,0,front-11,halfW*0.92);
    ctx.globalAlpha=(1-k)*0.45; ctx.strokeStyle=INK; ctx.lineWidth=5.4; ctx.stroke();
    ctx.globalAlpha=(1-k)*0.98; ctx.strokeStyle=SEAL; ctx.lineWidth=2.8; ctx.stroke();
    // 顺风气：三条从手边拉向波头的细线，补足方向性
    ctx.globalAlpha=(1-k)*0.66;
    ctx.strokeStyle=INK; ctx.lineWidth=1.6;
    for(const sy of [-1,0,1]){
      ctx.beginPath();
      ctx.moveTo(12,sy*halfW*0.40);
      ctx.lineTo(front-10,sy*halfW*0.72);
      ctx.stroke();
    }
    ctx.restore();
  }

  // 火苗单独一层，压在墨迹之上：地上在烧，刃上也在烧
  for(let i=0;i<S.trails.length;i++){
    const tr=S.trails[i];
    if(tr.type!=='fire') continue;
    const k=clamp(tr.life/tr.max,0,1);
    const fl=0.5+0.5*Math.sin(S.t*13+i*1.9);
    const fs=8+4*fl;
    ctx.fillStyle='#5a4840';
    ctx.globalAlpha=0.52*k;
    flameAt(tr.x,tr.y,fs);
    ctx.fillStyle='#6b665f';
    ctx.globalAlpha=0.34*k;
    flameAt(tr.x,tr.y+2,fs*0.50);
  }
  ctx.globalAlpha=1;

  drawZones(); drawMines(); drawPounce(); drawClawFlurry();
  drawAimLine();
  drawChargeBladeAura();
  drawRadRings();
  drawRadTrails();
  drawPlayer();
  drawInstinctOrbit();
  drawFuryAura();
  drawBeastCombo();
  drawInstinctShots();

  for(const p of S.parts){
    const k=1-p.t/p.life;
    if(p.splat){
      /* 墨溅：命中处炸开的一小片点厾。
         水墨画里「点厾」是点出来的，不是画出来的——所以这里用许多大小不一的墨点，
         沿一个扁扇形往外散，越远越淡、越小。命中越重，点越多越大。 */
      const sp=p.splat;
      ctx.save();
      ctx.translate(p.x,p.y);
      ctx.rotate(sp.ang||0);
      ctx.globalAlpha=k*sp.a;
      ctx.fillStyle=sp.hex||INK;
      for(let i=0;i<sp.n;i++){
        // 每个点的位置是固定的（生成时算好），这里只随时间往外散
        const q=sp.pts[i];
        const d=q.d*(0.35+0.65*k);
        const px=Math.cos(q.a)*d, py=Math.sin(q.a)*d*0.62;
        ctx.globalAlpha=k*sp.a*(1-q.f*0.72);
        const rr=q.r*(0.55+0.45*k);
        ctx.beginPath();
        // 不规则的墨点：稍微扁一点、边缘带一点毛
        ctx.ellipse(px,py,rr,rr*0.78,q.a,0,6.2832);
        ctx.fill();
      }
      ctx.restore();
      continue;
    }
    if(p.impact){
      // 命中爆芯：白色亮点 + 六道放射墨刺，重击更粗更长
      ctx.save();
      ctx.translate(p.x,p.y); ctx.rotate(p.ang||0);
      ctx.globalAlpha=k*0.82;
      ctx.strokeStyle=p.hex||SEAL; ctx.lineWidth=p.big?2.6:1.7; ctx.lineCap='round';
      for(let i=0;i<6;i++){
        const a=i*1.047;
        const r0=p.rr*0.34, r1=p.rr*(1+(1-k)*0.55);
        ctx.beginPath();
        ctx.moveTo(Math.cos(a)*r0,Math.sin(a)*r0);
        ctx.lineTo(Math.cos(a)*r1,Math.sin(a)*r1);
        ctx.stroke();
      }
      ctx.globalAlpha=k*0.9;
      ctx.fillStyle='#b9a787';
      ctx.beginPath(); ctx.arc(0,0,(p.big?5:3.4)*(0.6+k*0.4),0,6.2832); ctx.fill();
      // 命中形状跟随字的语义：刃、箭、炮、阵、雷、风、咒、爪、牙、角不再共用星爆。
      ctx.save(); ctx.rotate(p.ang||0); ctx.globalAlpha=k*0.92;
      const sig=p.signature, rr=p.rr;
      if(sig==='boomerang'||sig==='claw'){
        ctx.strokeStyle=p.hex; ctx.lineWidth=sig==='claw'?2.7:2.2;
        for(let j=-1;j<=1;j++){ ctx.beginPath(); ctx.moveTo(-rr*0.8,j*rr*0.36); ctx.quadraticCurveTo(0,j*rr*0.16,rr*0.95,j*rr*0.72); ctx.stroke(); }
      }else if(sig==='arrow'){
        ctx.strokeStyle=INK; ctx.lineWidth=1.7; ctx.beginPath(); ctx.moveTo(-rr,0); ctx.lineTo(rr,0); ctx.moveTo(rr*0.45,-rr*0.42); ctx.lineTo(rr,0); ctx.lineTo(rr*0.45,rr*0.42); ctx.stroke();
      }else if(sig==='cannon'||sig==='horn'){
        ctx.strokeStyle=INK; ctx.lineWidth=2.2;
        for(let j=0;j<5;j++){ const a=j*1.256; ctx.beginPath(); ctx.moveTo(Math.cos(a)*rr*0.2,Math.sin(a)*rr*0.2); ctx.lineTo(Math.cos(a+0.24)*rr*1.2,Math.sin(a+0.24)*rr*0.72); ctx.stroke(); }
      }else if(sig==='array'){
        ctx.strokeStyle=p.hex; ctx.lineWidth=1.6; ctx.strokeRect(-rr*0.62,-rr*0.62,rr*1.24,rr*1.24); ctx.beginPath(); ctx.arc(0,0,rr*0.42,0,6.2832); ctx.stroke();
      }else if(sig==='thunder'){
        ctx.strokeStyle='#b8a47f'; ctx.lineWidth=2.2; ctx.beginPath(); ctx.moveTo(rr*0.18,-rr); ctx.lineTo(-rr*0.28,-rr*0.12); ctx.lineTo(rr*0.12,0); ctx.lineTo(-rr*0.22,rr); ctx.stroke();
      }else if(sig==='wind'){
        ctx.strokeStyle=p.hex; ctx.lineWidth=2; ctx.beginPath(); ctx.arc(0,0,rr*0.7,-1.8,1.2); ctx.arc(rr*0.10,0,rr*0.36,1.3,4.8); ctx.stroke();
      }else if(sig==='hex'){
        ctx.strokeStyle=SEAL; ctx.lineWidth=1.8; ctx.strokeRect(-rr*0.55,-rr*0.82,rr*1.1,rr*1.64); ctx.fillStyle=SEAL; ctx.font=Math.round(rr*1.05)+'px "Songti SC","STSong",serif'; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText('咒',0,1);
      }else if(sig==='fang'){
        ctx.fillStyle='#f4f1e9'; ctx.beginPath(); ctx.moveTo(-rr,-rr*0.8); ctx.lineTo(0,-rr*0.1); ctx.lineTo(rr,-rr*0.8); ctx.lineTo(rr*0.6,rr*0.75); ctx.lineTo(0,rr*0.18); ctx.lineTo(-rr*0.6,rr*0.75); ctx.closePath(); ctx.fill();
      }
      ctx.restore();
      ctx.restore();
    }else if(p.ring){
      const rr=lerp(p.r,p.max,1-k);
      ctx.save();
      ctx.globalAlpha=k*0.5;
      ctx.strokeStyle=p.hex||INK; ctx.lineWidth=2.4;
      ctx.beginPath(); ctx.arc(p.x,p.y,rr,0,6.2832); ctx.stroke();
      ctx.restore();
    }else if(p.spark){
      // 金的火星：一小段亮线，顺着速度方向
      const m=Math.hypot(p.vx,p.vy)||1;
      ctx.save();
      ctx.globalAlpha=k*0.9;
      ctx.strokeStyle=p.hex; ctx.lineWidth=1.6; ctx.lineCap='round';
      ctx.beginPath();
      ctx.moveTo(p.x,p.y);
      ctx.lineTo(p.x-p.vx/m*7,p.y-p.vy/m*7);
      ctx.stroke();
      ctx.restore();
    }else if(p.crack){
      // 石：地面裂纹，八条放射短线，随时间收短
      ctx.save();
      ctx.lineCap='round';
      for(let q=0;q<9;q++){
        const a=q*0.698+(p.r||0);
        // 每条裂纹长短不一，才像地面裂开，不像一圈星芒
        const jag=0.50+0.50*((q*37%11)/11);
        const r0=p.rad0||6, r1=(p.rad1||34)*jag*(0.55+0.45*k);
        // 竖向压扁到 0.42：贴着地面铺开，才像地裂
        const x0=p.x+Math.cos(a)*r0, y0=p.y+Math.sin(a)*r0*0.42;
        const x1=p.x+Math.cos(a)*r1, y1=p.y+Math.sin(a)*r1*0.42;
        // 先铺一道纸色，再压墨线：不管底下是纸是墨，裂纹都看得见
        ctx.globalAlpha=k*0.42; ctx.strokeStyle='#b7a88a'; ctx.lineWidth=3.0;
        ctx.beginPath(); ctx.moveTo(x0,y0); ctx.lineTo(x1,y1); ctx.stroke();
        ctx.globalAlpha=k*0.92; ctx.strokeStyle=INK; ctx.lineWidth=2;
        ctx.beginPath(); ctx.moveTo(x0,y0); ctx.lineTo(x1,y1); ctx.stroke();
      }
      ctx.restore();
    }else if(p.fx){
      /* 位图特效层：泼墨 / 墨团 / 笔触。
         点厾（p.splat）负责「颗粒」，这一层负责「整片墨」，两层叠起来才是真的一摊墨。
         缩放从 r0 长到 r1，透明度随寿命收到 0——k 是「还剩多少寿命」，所以 (1-k) 才是进度。 */
      const im=FXIMG[p.fx];
      if(im){
        const pr=(p.r0||10)+(p.r1||60)*(1-k);
        ctx.save();
        ctx.globalAlpha=k*(p.a===undefined?1:p.a);
        ctx.translate(p.x,p.y);
        if(p.rot) ctx.rotate(p.rot);
        const hh=pr*(p.hr||1);
        ctx.drawImage(im,-pr*0.5,-hh*0.5,pr,hh);
        ctx.restore();
      }
    }else if(p.leaf){
      // 木的新墨：一片小椭圆，边飘边转
      ctx.save();
      ctx.globalAlpha=k*0.85;
      ctx.translate(p.x,p.y);
      ctx.rotate(p.t*5+p.r);
      ctx.fillStyle=p.hex;
      ctx.beginPath(); ctx.ellipse(0,0,p.r*k*0.6,p.r*k,0,0,6.2832); ctx.fill();
      ctx.restore();
    }else{
      ctx.save();
      ctx.globalAlpha=k;
      ctx.fillStyle=p.hex||INK;
      ctx.beginPath(); ctx.arc(p.x,p.y,p.r*k,0,6.2832); ctx.fill();
      ctx.restore();
    }
  }

  for(const f of S.floats){
    const k=1-f.t/f.life;
    ctx.save();
    ctx.globalAlpha=Math.min(1,k*1.8);
    ctx.textAlign='center'; ctx.textBaseline='middle';
    /* 部首冒字。
       以前是 26px + 一块 30×27 的纸色圆角底，那是「偏旁在画面上没有任何其他露脸机会」
       的年代留下的：它得自己扛住辨识度。现在偏旁已经长在字的四方位、还浮在轨迹上，
       这块大底就只剩一个作用——盖住那个合体字。所以收成 14px、去掉底板，
       只留 haloText 的纸色描边保证压在墨上也读得清。 */
    if(f.radGlyph){
      const P=RAD_ART.pop;
      ctx.globalAlpha=Math.min(1,k*2.2)*0.9;
      if(P.plate>0.01){
        ctx.globalAlpha=Math.min(1,k*2.2)*0.9*P.plate;
        ctx.fillStyle=PAPER;
        ctx.beginPath(); ctx.roundRect(f.x-15,f.y-14,30,27,7); ctx.fill();
        ctx.strokeStyle=f.hex||SEAL; ctx.lineWidth=1.6; ctx.stroke();
      }
      ctx.globalAlpha=Math.min(1,k*1.8);
      haloText(f.txt,f.x,f.y,P.size+'px "Songti SC","STSong",serif',f.hex||SEAL);
      ctx.restore();
      continue;
    }
    haloText(f.txt,f.x,f.y,
      (f.seal?'26px':(f.big?'21px':'16px'))+' "Songti SC","STSong",serif',
      f.hex||(f.heal?'#55504a':(f.seal?SEAL:INK)));
    ctx.restore();
  }
  ctx.restore();

  // 屏幕外还有怪：边缘给一个小墨三角指方向
  drawOffscreenMarks();

  // 场地界栏画在屏幕层：它是「纸的边」，不该跟着镜头跑
  drawPaperFrame();

  if(S.flash>0){
    ctx.save();
    ctx.globalAlpha=Math.min(0.15,S.flash*0.15);
    ctx.fillStyle=SEAL; ctx.fillRect(0,0,W,H);
    ctx.restore();
  }

  // 大招演出与演出光效画的是**世界坐标**（以角色为原点），必须套同一份世界变换。
  // 以前这一块被挪到了屏幕层、外面那层 translate(-camX,-camY) 丢了：
  // 坐标是世界的、画布是屏幕的，人站在场地中央（世界 1241,690）时，
  // 大招就「在屏幕右下角炸」——右下角正是角色世界坐标在屏幕上的位置。
  // 震屏偏移用本帧缓存下来的那一份，跟世界层同一个数，否则演出会和场地错开几像素。
  ctx.save();
  if(S.ultZoom>1.001){
    ctx.translate(W*0.5,H*0.5); ctx.scale(S.ultZoom,S.ultZoom); ctx.translate(-W*0.5,-H*0.5);
  }
  if(_shx||_shy) ctx.translate(_shx,_shy);
  ctx.translate(-camX,-camY);
  drawUltFx();
  drawUltShow();
  ctx.restore();
  drawUI();
  drawStageCard();
  drawTutCard();
  // HUD / 教学牌 / 关名卡都是后画的，人钻到下面会连字一起消失。
  // 统一补画一次，任何遮挡层都兜住。
  drawPlayerAboveUI();
  if(S.reward.open) drawReward();
  // 再复位一次：任何绘制分支漏了 restore 都不会污染下一帧
  ctx.setTransform(DPR,0,0,DPR,0,0);
  ctx.globalAlpha=1;
  // 诊断面板最后画，压在一切之上（?diag=1 才有，平时是空函数）
  drawDiag();
}

/* 场地边界：一条「纸边」，不是墙。
   只画在真正看得见的那几面上——人贴在场地左边时，界栏就在屏幕左边；
   人在场地中间时，四面界栏都在屏幕外，不该画，画了就是凭空多出几道线。 */
/* ================= 地形：山石 =================
   地形以前只是背景上的一道皴，人从山体里穿过去也没事。
   现在石头是真挡路的，画法就得从「远山的一笔」换成「立在场地里的石头」：
   有投影、有皴、有受光的顶面，看着才知道这块地方不能走。 */
function rockPoly(k){
  const n=15, pts=[];
  const squash=k.h/k.r;
  for(let i=0;i<n;i++){
    const a=i/n*6.2832;
    // 半径按角度起伏：石头有棱有面，不是个正圆
    const wob=1+0.15*Math.sin(a*3+k.seed)+0.085*Math.sin(a*5.3+k.seed*2.1)
               +0.045*Math.sin(a*8.7+k.seed*3.3);
    const r=k.r*wob;
    pts.push({x:k.x+Math.cos(a)*r, y:k.y+Math.sin(a)*r*squash*0.94});
  }
  return pts;
}
/* 山石是静止的：每关烤一次到离屏画布，之后每帧只 drawImage 一张图。
   以前每帧要重算 7 块石头的渐变 + 多边形 + 裁剪 + pattern 填充，光这一项就吃掉大半帧。 */
let rockCv=null;
function bakeRocks(){
  /* 护栏：MW/MH 还是 0 就说明尺寸还没量过。
     这是真机上「MW is not defined」的收尾——那次的直接原因是纹理 onload 抢在主脚本
     之前跑（本地包图片瞬间命中），现在 MW 已经用 var 提前声明成 0，
     这里再挡住「拿 0 去烤一张 2×2 山石图」，等 resize()/buildRocks() 再来烤。 */
  if(!(MW>1)||!(MH>1)) return;
  const w=Math.max(2,Math.round(MW)), h=Math.max(2,Math.round(MH));
  if(!rockCv) rockCv=document.createElement('canvas');
  if(rockCv.width!==w || rockCv.height!==h){ rockCv.width=w; rockCv.height=h; }
  const c=rockCv.getContext('2d');
  c.setTransform(1,0,0,1,0,0);
  c.clearRect(0,0,w,h);
  drawRocks(c);
}
function drawRocks(c){
  // 允许传进来：烤图时用离屏画布，不污染主画布。
  // 注意不能写 window.ctx——顶层 const 是词法绑定，不挂在 window 上，
  // 那样取到的是 undefined，启动首帧就会在这里抛异常（画面变成「这一帧出错」）。
  const cc=c||ctx;
  if(!S.rocks || !S.rocks.length) return;
  for(const k of S.rocks){
    const pts=rockPoly(k);
    cc.save();
    // 投影：石头是立在地上的
    cc.globalAlpha=0.15; cc.fillStyle=INK;
    cc.beginPath();
    cc.ellipse(k.x+k.r*0.09,k.y+k.h*0.70,k.r*1.08,k.h*0.38,0,0,6.2832);
    cc.fill();
    // 石身：上淡下浓，像一遍墨从顶上泼下来
    const g=cc.createLinearGradient(k.x,k.y-k.h,k.x,k.y+k.h);
    g.addColorStop(0,'#9a948a');
    g.addColorStop(0.40,'#605c55');
    g.addColorStop(1,'#2e2c28');
    cc.globalAlpha=0.93; cc.fillStyle=g;
    cc.beginPath();
    pts.forEach((p,i)=> i?cc.lineTo(p.x,p.y):cc.moveTo(p.x,p.y));
    cc.closePath(); cc.fill();
    // 墨边：压住轮廓，石头才「实」
    cc.globalAlpha=0.52; cc.strokeStyle=INK; cc.lineWidth=1.7; cc.stroke();
    // 皴：几道顺着石头走向的短笔
    cc.globalAlpha=0.28; cc.strokeStyle=INK; cc.lineWidth=1.15; cc.lineCap='round';
    for(let i=0;i<5;i++){
      const y=k.y-k.h*0.52+k.h*1.02*((i+1)/6);
      const w=k.r*(0.28+0.24*Math.sin(i*2.1+k.seed));
      const x0=k.x-w*0.66+Math.sin(i*1.7+k.seed)*k.r*0.12;
      cc.beginPath();
      cc.moveTo(x0,y);
      cc.quadraticCurveTo(x0+w*0.5,y-3.2,x0+w,y+1.8);
      cc.stroke();
    }
    // 顶面受光：纸色沿上缘扫一道，石头就有体积了
    cc.globalAlpha=0.24; cc.strokeStyle=PAPER; cc.lineWidth=2.6;
    cc.beginPath();
    cc.ellipse(k.x,k.y-k.h*0.16,k.r*0.62,k.h*0.50,0,Math.PI*1.10,Math.PI*1.90);
    cc.stroke();
    // 皴面：把导入的石头纹理裁进这块石头的轮廓里。
    // 注意先 translate 到石头中心再填一个足够大的矩形——
    // 如果在世界坐标里直接 fillRect，平移会把填充区一起挪走，石头就会一半有纹一半没有。
    const ps=patOf('stone',cc);
    if(ps){
      cc.save();
      cc.beginPath();
      pts.forEach((p,i)=> i?cc.lineTo(p.x,p.y):cc.moveTo(p.x,p.y));
      cc.closePath(); cc.clip();
      cc.globalAlpha=0.30;
      cc.globalCompositeOperation='overlay';
      cc.translate(k.x-k.seed*6.3, k.y-k.seed*3.9);
      cc.fillStyle=ps;
      cc.fillRect(-k.r*2.2,-k.h*2.2,k.r*4.4,k.h*4.4);
      cc.restore();
    }
    // 落地的一线深色：把石头「坐」进纸里
    cc.globalAlpha=0.20; cc.strokeStyle=INK; cc.lineWidth=2.2;
    cc.beginPath();
    cc.ellipse(k.x,k.y+k.h*0.55,k.r*0.78,k.h*0.20,0,Math.PI*0.12,Math.PI*0.88);
    cc.stroke();
    cc.restore();
  }
}

/* ================= 导入的水墨素材 =================
   assets/ink.png（墨晕）与 assets/stone.png（皴面）是生成好之后导进来的位图，
   不再靠代码一笔一笔画。用法只有两种：平铺当纸面水渍、裁剪后当石头表面。
   加载失败不影响任何玩法——只是少一层质感，所以不抛错、不阻塞启动。 */
const TEX={ink:null, stone:null};
const _pat={ink:null, stone:null};
(function loadTex(){
  const mk=function(src,key){
    const im=new Image();
    im.onload=function(){
      TEX[key]=im; _pat[key]=null;
      /* 素材是异步到的：到货以后要把已经烤好的那两层重烤一遍，
         否则开局第一帧烤的图里永远没有纹理。
         ===== 必须包 try =====
         这两个 onload 挂在 render.js **顶层**，图片又来自本地安装包、瞬间命中，
         所以完全可能抢在主脚本执行之前触发。那时候 W/MW 还是 0（护栏会直接 return），
         但万一以后有人把护栏去掉、或加了别的初始化依赖，这里就会抛一个
         与「加载纹理」毫无关系的 ReferenceError，把整局卡在第一帧。
         包一层 try，最坏情况也只是「这次没烤上」，下一关/下次 resize 会补。 */
      try{
        if(key==='ink' && typeof buildPaper==='function') buildPaper();
        if(key==='stone' && typeof bakeRocks==='function') bakeRocks();
      }catch(e){}
    };
    im.onerror=function(){ TEX[key]=null; };
    im.src=src;
  };
  mk('assets/ink.png','ink');
  mk('assets/stone.png','stone');
})();
function patOf(key,c){
  if(_pat[key]) return _pat[key];
  const im=TEX[key];
  if(!im) return null;
  const p=(c||ctx).createPattern(im,'repeat');
  _pat[key]=p;
  return p;
}

/* ================= 三张水墨特效素材 =================
   assets/fx/ 下三张：墨团晕染（bloom）、横扫飞白笔触（stroke）、泼墨爆溅（splat）。
   原始图是白底 RGB，导出时做了白场校正（亮度≥238 归零），所以现在是干净的 RGBA，
   白色部分真的透明，不需要 multiply 混合——叠在纸面上、叠在深色敌人身上都对。
   和 TEX 一样：异步加载、失败静默，缺图就退回原来的纯矢量画法，玩法一点不受影响。 */
const FXIMG={bloom:null, stroke:null, splat:null};
(function loadFxImg(){
  const mk=function(src,key){
    const im=new Image();
    im.onload=function(){ FXIMG[key]=im; };
    im.onerror=function(){ FXIMG[key]=null; };
    im.src=src;
  };
  mk('assets/fx/ink_bloom.png','bloom');
  mk('assets/fx/ink_stroke.png','stroke');
  mk('assets/fx/ink_splat.png','splat');
})();
/* 贴一张特效图：以 (x,y) 为中心，宽 w、高 h，可旋转。没有图就什么也不画。
   调用方一律在世界坐标里调用（外面已经 translate(-camX,-camY)），
   千万别在屏幕层用它——那正是以前大招炸到右下角的原因。 */
function blitFx(key,x,y,w,h,rot,alpha){
  const im=FXIMG[key];
  if(!im||alpha<=0.004) return false;
  ctx.save();
  ctx.globalAlpha=alpha;
  ctx.translate(x,y);
  if(rot) ctx.rotate(rot);
  ctx.drawImage(im,-w*0.5,-h*0.5,w,h);
  ctx.restore();
  return true;
}

function drawFieldBorder(){
  const bx0=EDGE, bx1=MW-EDGE, by0=EDGE, by1=MH-EDGE;
  ctx.save();
  ctx.lineCap='round';
  // 界栏：外侧一道粗墨（这是「地图到头了」的信号），内侧一道细朱（像裱画的边）
  const edge=(x0,y0,x1,y1)=>{
    // 外墨：先描一条粗的，末端略收——像笔锋扫过
    ctx.strokeStyle=rgba(INK,0.82); ctx.lineWidth=6;
    ctx.beginPath(); ctx.moveTo(x0,y0); ctx.lineTo(x1,y1); ctx.stroke();
    ctx.strokeStyle=rgba(INK,0.34); ctx.lineWidth=10;
    ctx.beginPath(); ctx.moveTo(x0,y0); ctx.lineTo(x1,y1); ctx.stroke();
    // 内朱：贴着墨线内侧一点点
    const dx=(x1-x0), dy=(y1-y0), m=Math.hypot(dx,dy)||1;
    const nx=-dy/m*4.2, ny=dx/m*4.2;
    ctx.strokeStyle=rgba(SEAL,0.50); ctx.lineWidth=1.6;
    ctx.beginPath();
    ctx.moveTo(x0+nx,y0+ny); ctx.lineTo(x1+nx,y1+ny); ctx.stroke();
  };
  const showL=camX<bx0, showR=camX+W>bx1, showT=camY<by0, showB=camY+H>by1;
  // 场外：压一层淡墨，像纸压在石案上——「这边没有路了」
  // 但左上角 HUD 那一块不能压暗，否则血条读数会变得看不清
  const hudSafe=()=>{
    const sl=insetPx('--sal');
    ctx.save();
    ctx.beginPath();
    ctx.rect(camX-6,camY-6,W+12,H+12);
    ctx.rect(12+sl,20,214,116);
    ctx.clip('evenodd');
    ctx.fillStyle='rgba(52,48,42,0.28)';
    if(showL) ctx.fillRect(camX-6,camY-6,bx0-camX+6,H+12);
    if(showR) ctx.fillRect(bx1,camY-6,camX+W-bx1+6,H+12);
    if(showT) ctx.fillRect(camX-6,camY-6,W+12,by0-camY+6);
    if(showB) ctx.fillRect(camX-6,by1,W+12,camY+H-by1+6);
    ctx.restore();
  };
  hudSafe();
  // 场外再压一层纸纹的横线，暗示「那边不是场地」
  if(showL||showR||showT||showB){
    ctx.strokeStyle='rgba(27,26,23,0.10)'; ctx.lineWidth=1;
    ctx.beginPath();
    if(showL){ ctx.moveTo(camX-6,camY); ctx.lineTo(bx0,camY); }
    if(showR){ ctx.moveTo(bx1,camY); ctx.lineTo(camX+W+6,camY); }
    ctx.stroke();
  }
  if(showL) edge(bx0,by0,bx0,by1);
  if(showR) edge(bx1,by0,bx1,by1);
  if(showT) edge(bx0,by0,bx1,by0);
  if(showB) edge(bx0,by1,bx1,by1);
  // 界栏上每隔一段压一枚小小的朱印，像骑缝章：告诉玩家「这里有框」
  const seal=(x,y)=>{
    ctx.save();
    ctx.globalAlpha=0.55; ctx.fillStyle=SEAL;
    ctx.translate(x,y); ctx.rotate(0.2);
    ctx.fillRect(-3,-3,6,6);
    ctx.restore();
  };
  if(showL){ for(let y=by0+70;y<by1-40;y+=190) seal(bx0,y); }
  if(showR){ for(let y=by0+70;y<by1-40;y+=190) seal(bx1,y); }
  if(showT){ for(let x=bx0+70;x<bx1-40;x+=190) seal(x,by0); }
  if(showB){ for(let x=bx0+70;x<bx1-40;x+=190) seal(x,by1); }
  ctx.restore();
}

/* 屏幕层的界栏：书页的内框，永远跟着屏幕，不跟着镜头 */
function drawPaperFrame(){
  ctx.save();
  ctx.strokeStyle='rgba(27,26,23,0.16)'; ctx.lineWidth=1;
  ctx.strokeRect(12.5,12.5,W-25,H-25);
  ctx.strokeStyle='rgba(27,26,23,0.07)';
  ctx.strokeRect(18.5,18.5,W-37,H-37);
  ctx.restore();
}

/* 教学牌：顶上挂一张小签，写着「这一步做什么」。
   做到就自己换下一条——不弹窗、不拦人，玩家一直在动。 */
function drawTutCard(){
  const T=S.tut; if(!T) return;
  const st=TUT_STEPS[T.i]; if(!st) return;
  const n=TUT_STEPS.length;
  // 左边那块「血 / 墨 / 部」是定宽 258，右边缘到 272 —— 牌子不许压上去
  const w=Math.min(W*0.56,392,W-296), h=74;
  const x=clamp((W-w)/2,280,W-w-10);
  // 关名卡还在的时候就挪到它下面，不挡字也不让人干等两秒
  const y=S.card?clamp(H*0.10+116,120,H-92):H*0.045;
  S.tutCardRect={x,y,w,h};
  uiBlocks.push(S.tutCardRect);
  const isClear=(st.k==='clear');
  const prog=isClear?0:clamp(st.goal()/st.need,0,1);
  const done=T.doneT>0;
  ctx.save();
  // 半透明：人走到牌子后面还能看见轮廓，不会「移动着移动着人没了」
  ctx.globalAlpha=0.86;
  ctx.fillStyle='#f4f1e9';
  ctx.fillRect(x,y,w,h);
  ctx.globalAlpha=1;
  ctx.strokeStyle=done?SEAL:INK; ctx.lineWidth=done?2.2:1.6;
  ctx.strokeRect(x+0.5,y+0.5,w-1,h-1);
  ctx.strokeStyle='rgba(27,26,23,0.28)'; ctx.lineWidth=1;
  ctx.strokeRect(x+4.5,y+4.5,w-9,h-9);
  // 左上朱印
  ctx.fillStyle=SEAL;
  ctx.fillRect(x+13,y+13,20,20);
  ctx.fillStyle=PAPER;
  ctx.font='12px "Songti SC","STSong",serif';
  ctx.textAlign='center'; ctx.textBaseline='middle';
  ctx.fillText('教',x+23,y+24);
  // 序号 + 标题
  ctx.textAlign='left';
  ctx.fillStyle=MID;
  ctx.font='10px "Songti SC","STSong",serif';
  ctx.fillText('第 '+(T.i+1)+' / '+n+' 步',x+41,y+18);
  ctx.fillStyle=INK;
  ctx.font='17px "Songti SC","STSong",serif';
  ctx.fillText(st.t,x+41,y+37);
  // 一句说明
  ctx.fillStyle=MID;
  ctx.font=(W<720?10:11)+'px "Songti SC","STSong",serif';
  ctx.fillText(st.d,x+13,y+58);
  // 底部一条进度：做到哪儿了
  if(isClear){
    ctx.fillStyle='rgba(27,26,23,0.10)';
    ctx.fillRect(x+10,y+h-7,w-20,3);
    ctx.textAlign='right';
    ctx.fillStyle=MID; ctx.font='9px "Songti SC","STSong",serif';
    ctx.fillText('打 完 为 止',x+w-12,y+h-12);
  }else{
    ctx.fillStyle='rgba(27,26,23,0.12)';
    ctx.fillRect(x+10,y+h-7,w-20,3);
    ctx.fillStyle=done?SEAL:INK;
    ctx.fillRect(x+10,y+h-7,(w-20)*prog,3);
  }
  // 刚做到：右侧盖一个「好」
  if(done){
    ctx.globalAlpha=Math.min(1,T.doneT*1.6);
    ctx.fillStyle=SEAL;
    ctx.fillRect(x+w-42,y+13,22,22);
    ctx.fillStyle=PAPER;
    ctx.font='12px "Songti SC","STSong",serif';
    ctx.textAlign='center'; ctx.textBaseline='middle';
    ctx.fillText('好',x+w-31,y+24);
    ctx.globalAlpha=1;
  }
  // 人躲到教学牌后面时，在牌底边留一个朱色小标，位置一眼还能找到
  const P=S.player;
  if(P.y<y+h+P.r && P.x>x && P.x<x+w){
    ctx.globalAlpha=0.85;
    ctx.fillStyle=SEAL;
    ctx.beginPath();
    const mx=clamp(P.x,x+10,x+w-10);
    ctx.moveTo(mx-5,y+h+1); ctx.lineTo(mx+5,y+h+1); ctx.lineTo(mx,y+h+8);
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

/* 关名卡：一张「签」，关名 + 本关三把字 + 一句说明 */
function drawStageCard(){
  const c=S.card;
  if(!c) return;
  const k=c.t/c.dur;
  // 进得快、出得慢
  const a=k<0.16?(k/0.16):(k>0.72?clamp((1-k)/0.28,0,1):1);
  if(a<=0.01) return;
  const ziN=c.zi.map(function(x){ return ZI[x].name; }).join('　');
  const w=Math.min(W*0.58,350), h=108;
  const x=(W-w)/2, y=H*0.10;
  uiBlocks.push({x:x,y:y,w:w,h:h});
  ctx.save();
  ctx.globalAlpha=a;
  // 纸底 + 墨框 + 朱印角
  ctx.fillStyle='#f4f1e9';
  ctx.fillRect(x,y,w,h);
  ctx.strokeStyle=INK; ctx.lineWidth=1.6;
  ctx.strokeRect(x+0.5,y+0.5,w-1,h-1);
  ctx.strokeStyle='rgba(27,26,23,0.30)'; ctx.lineWidth=1;
  ctx.strokeRect(x+5.5,y+5.5,w-11,h-11);
  ctx.fillStyle=SEAL;
  ctx.fillRect(x+w-30,y+11,12,12);

  ctx.textAlign='center'; ctx.textBaseline='middle';
  ctx.fillStyle=SEAL;
  ctx.font='11px "Songti SC","STSong",serif';
  // 教学关不是「试玩」：这里要写明身份和角色，不然玩家不知道自己用的是谁
  const kindTxt=c.kind==='tutorial'?'教 学':(c.kind==='free'?'自 由':'第 '+c.no+' 关');
  ctx.fillText(kindTxt+(c.role?('　·　'+c.role):''),x+w/2,y+21);
  ctx.fillStyle=INK;
  ctx.font='24px "Songti SC","STSong",serif';
  ctx.fillText(c.title,x+w/2,y+45);
  ctx.strokeStyle='rgba(27,26,23,0.25)'; ctx.lineWidth=1;
  ctx.beginPath(); ctx.moveTo(x+44,y+63); ctx.lineTo(x+w-44,y+63); ctx.stroke();
  ctx.fillStyle=INK;
  ctx.font='14px "Songti SC","STSong",serif';
  ctx.fillText(ziN,x+w/2,y+77);
  ctx.fillStyle=MID;
  ctx.font='10px "Songti SC","STSong",serif';
  ctx.fillText(c.tip,x+w/2,y+94);
  ctx.restore();
}

/* 兜底：任何一处算出 NaN / Infinity，整局都会「看着像卡死」——
   人不见了、怪不动、血条不动、什么都不响应。每帧收尾统一修一遍。
   字碑那一关最容易踩到：震碑要把人按法线推出去，法线一坏人就飞没了。 */
function guardState(){
  const P=S.player;
  // 字本身也要兜底：一旦 S.zi / S.morph 坏了，玩家身上就什么都没有
  if(!S.zi || !S.zi.name) S.zi=ZI.sword;
  if(!isFinite(S.morph)) S.morph=0;
  if(!isFinite(P.x)||!isFinite(P.y)){ P.x=MW*0.5; P.y=MH*0.5; }
  if(!isFinite(P.face.x)||!isFinite(P.face.y)||(P.face.x===0&&P.face.y===0)) P.face={x:1,y:0};
  P.x=clamp(P.x,EDGE+4,MW-EDGE-4); P.y=clamp(P.y,EDGE+4,MH-EDGE-4);
  if(!isFinite(S.hp)) S.hp=1;
  if(!isFinite(S.ink)) S.ink=0;
  if(!isFinite(S.t)) S.t=0;
  for(const e of S.enemies){
    if(!isFinite(e.x)||!isFinite(e.y)){ e.x=MW*0.62; e.y=MH*0.46; }
    if(!isFinite(e.hp)) e.hp=0;
    if(!isFinite(e.timer)) e.timer=0.6;
  }
  if(!isFinite(S.shake)) S.shake=0;
  if(!isFinite(S.hitstop)) S.hitstop=0;
  if(!isFinite(S.ultZoom)||S.ultZoom<1) S.ultZoom=1;
  // 数字飘字以前没有上限，长时间对轰会越攒越多，一笔一笔描边很贵
  if(S.floats.length>40) S.floats.splice(0,S.floats.length-40);
}
