# -*- coding: utf-8 -*-
# 镜头/边界截图探针：?mode=center|edge_l|edge_t|edge_br
import io, sys
mode = sys.argv[1] if len(sys.argv) > 1 else 'center'
s = io.open('index.html', encoding='utf-8').read()
PROBE = """
<script>
setTimeout(function(){
  try{ _loopGen++; }catch(e){}
  S.stage=0;
  startGame();
  S.job=JOB.shou; S.owned=['claw']; S.zi=ZI.claw; S.slots={};
  S.intro=0; S.card=null; S.pendingSpawn=false;
  S.mode='play'; S.running=true;
  var M='__MODE__';
  document.getElementById('menu').classList.add('hidden');
  if(M==='center'){ S.player.x=MW*0.5; S.player.y=MH*0.5; }
  if(M==='edge_l'){ S.player.x=EDGE+20; S.player.y=MH*0.5; }
  if(M==='edge_t'){ S.player.x=MW*0.5; S.player.y=EDGE+20; }
  if(M==='edge_br'){ S.player.x=MW-EDGE-20; S.player.y=MH-EDGE-20; }
  camX=camTarget().x; camY=camTarget().y;
  spawnWave();
  for(var i=0;i<S.enemies.length;i++){
    var e=S.enemies[i];
    e.x=clamp(S.player.x+90+ (i%3)*46,EDGE+20,MW-EDGE-20);
    e.y=clamp(S.player.y-40+ (i%2)*80,EDGE+20,MH-EDGE-20);
    e.state='chase';
  }
  for(var f=0;f<40;f++){ update(1/60); render(); }
  for(var k=0;k<3;k++){ update(1/60); render(); }
  document.title='CAM W='+Math.round(W)+' H='+Math.round(H)+' MW='+Math.round(MW)+' MH='+Math.round(MH)
    +' cam='+Math.round(camX)+','+Math.round(camY)+' p='+Math.round(S.player.x)+','+Math.round(S.player.y);
}, 60);
</script>
"""
PROBE = PROBE.replace('__MODE__', mode)
i = s.rfind('</body>')
s = (s[:i] + PROBE + s[i:]) if i >= 0 else s + PROBE
io.open('_cam.html', 'w', encoding='utf-8').write(s)
print('ok', mode)
