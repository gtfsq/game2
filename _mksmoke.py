# -*- coding: utf-8 -*-
# 冒烟回归：3 职业 × 每个部首 × 普攻/招一/招二/大招 + 镜头/边界/钳制
import io
s = io.open('index.html', encoding='utf-8').read()
PROBE = """
<script>
var LOG=[];
function L(x){ LOG.push(x); }
setTimeout(function(){
  try{ _loopGen++; }catch(e){}
  try{
    var JOBS=[['ren','sword'],['ren','bow'],['ren','array'],['ren','cannon'],
              ['gui','thunder'],['gui','wind'],['gui','hex'],
              ['shou','claw'],['shou','fang'],['shou','horn']];
    S.stage=0; startGame();
    document.getElementById('menu').classList.add('hidden');
    S.intro=0; S.card=null; S.mode='play'; S.running=true;
    for(var q=0;q<JOBS.length;q++){
      var jk=JOBS[q][0], zk=JOBS[q][1];
      S.job=JOB[jk]; S.owned=[zk]; S.zi=ZI[zk]; S.slots={};
      S.player.x=MW*0.5; S.player.y=MH*0.5;
      S.hp=S.maxHp; S.ink=99;
      var before=JSON.stringify({hp:S.hp,ink:S.ink});
      // 普攻
      for(var a=0;a<40;a++){ S.atkBtn.cool=0; normalAttack(); update(1/60); render();
        if(S.reward.open){S.reward.open=false;S.reward.stage='done';S.rewardDone=true;} }
      // 招一 / 招二
      try{ castSkill(1); }catch(e){ L('SK1 ERR '+jk+'/'+zk+' '+e.message); }
      for(var b=0;b<30;b++){ update(1/60); render(); if(S.reward.open){S.reward.open=false;S.reward.stage='done';S.rewardDone=true;} }
      try{ castSkill(2); }catch(e){ L('SK2 ERR '+jk+'/'+zk+' '+e.message); }
      for(var c=0;c<30;c++){ update(1/60); render(); if(S.reward.open){S.reward.open=false;S.reward.stage='done';S.rewardDone=true;} }
      // 大招
      try{ castUltNow(); }catch(e){ L('ULT ERR '+jk+'/'+zk+' '+e.message); }
      for(var d=0;d<60;d++){ update(1/60); render(); if(S.reward.open){S.reward.open=false;S.reward.stage='done';S.rewardDone=true;} }
      // 边界与镜头
      S.player.x=MW*0.5; S.player.y=MH*0.5;
      for(var e2=0;e2<120;e2++){ update(1/60); render(); }
      var sx=S.player.x-camX, sy=S.player.y-camY;
      var midOk = Math.abs(sx-W/2)<3 && Math.abs(sy-H/2)<3;
      // 越界测试
      S.player.x=-9999; S.player.y=-9999; update(1/60);
      var outLow=[S.player.x,S.player.y];
      S.player.x=99999; S.player.y=99999; update(1/60);
      var outHigh=[S.player.x,S.player.y];
      L(jk+'/'+zk+' mid='+(midOk?'OK':'BAD '+sx.toFixed(0)+','+sy.toFixed(0))+
        ' low='+outLow+' high='+outHigh+
        ' paper='+(paperCv&&paperCv.width===Math.round(MW)&&paperCv.height===Math.round(MH)?'OK':'BAD')+
        ' MW='+Math.round(MW)+' MH='+Math.round(MH)+' camMax='+Math.round(camMaxX())+','+Math.round(camMaxY()));
    }
    L('DONE errors='+LOG.filter(function(x){return x.indexOf('ERR')>=0}).length);
    document.title='SMOKE '+LOG.join(' | ');
  }catch(e){ document.title='SMOKE FATAL '+e.message+' @'+(e.stack||'').split('\\n')[1]; }
},80);
</script>
"""
i = s.rfind('</body>')
io.open('_smoke.html','w',encoding='utf-8').write((s[:i]+PROBE+s[i:]) if i>=0 else s+PROBE)
print('ok')
