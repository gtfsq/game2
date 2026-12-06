# -*- coding: utf-8 -*-
# 实战全景：兽在场地一角刷怪，镜头跟随，命中出墨溅
import io, sys
job = sys.argv[1] if len(sys.argv)>1 else 'shou'
zi  = sys.argv[2] if len(sys.argv)>2 else 'claw'
out = sys.argv[3] if len(sys.argv)>3 else '_full.html'
s = io.open('index.html', encoding='utf-8').read()
PROBE = """
<script>
setTimeout(function(){
  try{ _loopGen++; }catch(e){}
  S.stage=0; startGame();
  S.job=JOB.%(job)s; S.owned=['%(zi)s']; S.zi=ZI['%(zi)s']; S.slots={};
  S.intro=0; S.card=null; S.mode='play'; S.running=true;
  document.getElementById('menu').classList.add('hidden');
  S.player.x=MW*0.72; S.player.y=MH*0.30;
  camX=camTarget().x; camY=camTarget().y;
  spawnWave();
  for(var i=0;i<S.enemies.length;i++){
    var e=S.enemies[i];
    e.x=S.player.x-150+i*46; e.y=S.player.y+40+(i%%3)*44; e.state='chase';
  }
  S.fury=72;
  for(var f=0;f<150;f++){
    if(f%%6===0){ S.atkBtn.cool=0; normalAttack(); }
    update(1/60); render();
    if(S.reward.open){S.reward.open=false;S.reward.stage='done';S.rewardDone=true;}
  }
  document.title='FULL ok';
},60);
</script>
"""
PROBE = PROBE % {'job':job,'zi':zi}
i = s.rfind('</body>')
io.open(out,'w',encoding='utf-8').write((s[:i]+PROBE+s[i:]) if i>=0 else s+PROBE)
print('ok '+out)
