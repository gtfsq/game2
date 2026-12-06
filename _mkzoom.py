# -*- coding: utf-8 -*-
# 把画面按倍率放大、居中到角色身上，做「特写」截图，用来看笔触细节
import io, sys
job = sys.argv[1] if len(sys.argv)>1 else 'ren'
zi  = sys.argv[2] if len(sys.argv)>2 else 'sword'
out = sys.argv[3] if len(sys.argv)>3 else '_zoom.html'
s = io.open('index.html', encoding='utf-8').read()
PROBE = """
<style>
#zoomwrap{position:fixed;inset:0;overflow:hidden;background:#d8d0bd;z-index:9999;}
#zoomwrap canvas{position:absolute;left:50%%;top:50%%;transform:translate(-50%%,-50%%) scale(4.2);
  transform-origin:center center;image-rendering:auto;}
</style>
<div id="zoomwrap"><canvas id="zc"></canvas></div>
<script>
setTimeout(function(){
  try{ _loopGen++; }catch(e){}
  S.stage=0; startGame();
  S.job=JOB.%(job)s; S.owned=['%(zi)s']; S.zi=ZI['%(zi)s']; S.slots={};
  S.intro=0; S.card=null; S.mode='play'; S.running=true;
  document.getElementById('menu').classList.add('hidden');
  var cv=document.getElementById('zc');
  var rc=document.getElementById('game');
  cv.width=rc.width; cv.height=rc.height;
  cv.style.width=rc.style.width; cv.style.height=rc.style.height;
  var cx=cv.getContext('2d');
  S.player.x=MW*0.5; S.player.y=MH*0.5;
  camX=camTarget().x; camY=camTarget().y;
  S.enemies=[];
  for(var f=0;f<60;f++){
    if(f%%9===0){ S.atkBtn.cool=0; normalAttack(); }
    update(1/60); render();
    if(S.reward.open){S.reward.open=false;S.reward.stage='done';S.rewardDone=true;}
  }
  // 把主画布的内容搬到放大画布上
  cx.drawImage(rc,0,0);
  document.getElementById('game').style.visibility='hidden';
  document.title='ZOOM ok';
},80);
</script>
"""
PROBE = PROBE % {'job':job,'zi':zi}
i = s.rfind('</body>')
io.open(out,'w',encoding='utf-8').write((s[:i]+PROBE+s[i:]) if i>=0 else s+PROBE)
print('ok '+out)
