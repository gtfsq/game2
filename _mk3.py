# -*- coding: utf-8 -*-
# 三职业各出一张特写：把玩家放在场地正中，镜头钉死，放大截局部
import io, sys
job = sys.argv[1] if len(sys.argv)>1 else 'shou'
zi  = sys.argv[2] if len(sys.argv)>2 else 'claw'
out = sys.argv[3] if len(sys.argv)>3 else '_shot.html'
s = io.open('index.html', encoding='utf-8').read()
PROBE = """
<script>
setTimeout(function(){
  try{ _loopGen++; }catch(e){}
  S.stage=0; startGame();
  S.job=JOB.%(job)s; S.owned=['%(zi)s']; S.zi=ZI['%(zi)s']; S.slots={};
  S.intro=0; S.card=null; S.mode='play'; S.running=true;
  document.getElementById('menu').classList.add('hidden');
  S.player.x=MW*0.5; S.player.y=MH*0.5;
  camX=camTarget().x; camY=camTarget().y;
  S.enemies=[]; S.fury=%(fury)s;
  for(var f=0;f<90;f++){
    if(f%%9===0){ S.atkBtn.cool=0; normalAttack(); }
    update(1/60); render();
    if(S.reward.open){S.reward.open=false;S.reward.stage='done';S.rewardDone=true;}
  }
  document.title='SHOT ok';
},60);
</script>
"""
PROBE = PROBE % {'job':job,'zi':zi,'fury':('70' if job=='shou' else '0')}
i = s.rfind('</body>')
io.open(out,'w',encoding='utf-8').write((s[:i]+PROBE+s[i:]) if i>=0 else s+PROBE)
print('ok '+out)
