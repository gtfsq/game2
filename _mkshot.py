# -*- coding: utf-8 -*-
import io, sys
tag = sys.argv[1] if len(sys.argv)>1 else 'a'
s = io.open('index.html', encoding='utf-8').read()
PROBE = """
<script>
setTimeout(function(){
  try{ _loopGen++; }catch(e){}
  S.stage=0; startGame();
  S.job=JOB.shou; S.owned=['claw']; S.zi=ZI.claw; S.slots={};
  S.intro=0; S.card=null; S.mode='play'; S.running=true;
  document.getElementById('menu').classList.add('hidden');
  S.player.x=MW*0.5; S.player.y=MH*0.5;
  camX=camTarget().x; camY=camTarget().y;
  spawnWave();
  for(var i=0;i<S.enemies.length;i++){
    var e=S.enemies[i];
    e.x=S.player.x+70+i*40; e.y=S.player.y-50+(i%3)*50; e.state='chase';
  }
  S.fury=70;
  for(var f=0;f<200;f++){
    if(f%7===0){ S.atkBtn.cool=0; normalAttack(); }
    update(1/60); render();
    if(S.reward.open){S.reward.open=false;S.reward.stage='done';S.rewardDone=true;}
  }
  document.title='SHOT ok';
},60);
</script>
"""
i = s.rfind('</body>')
io.open('_shot.html','w',encoding='utf-8').write((s[:i]+PROBE+s[i:]) if i>=0 else s+PROBE)
print('ok')
