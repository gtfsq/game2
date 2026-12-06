# -*- coding: utf-8 -*-
import io, sys
mode = sys.argv[1] if len(sys.argv)>1 else 'test'
s = io.open('index.html', encoding='utf-8').read()
PROBE = """
<script>
setTimeout(function(){
  try{ _loopGen++; }catch(e){}
  S.stage=0; startGame();
  S.job=JOB.shou; S.owned=['claw']; S.zi=ZI.claw; S.slots={};
  S.intro=0; S.card=null; S.mode='play'; S.running=true;
  var out=[];
  out.push('MW='+Math.round(MW)+' MH='+Math.round(MH)+' W='+Math.round(W)+' H='+Math.round(H));
  S.player.x=-500; S.player.y=-500; update(1/60);
  out.push('afterOut p='+Math.round(S.player.x)+','+Math.round(S.player.y));
  S.player.x=MW+999; S.player.y=MH+999; update(1/60);
  out.push('clampHigh p='+Math.round(S.player.x)+','+Math.round(S.player.y)+' MW='+Math.round(MW));
  S.player.x=MW*0.5; S.player.y=MH*0.5; camX=camTarget().x; camY=camTarget().y;
  S.player.x=MW*0.9; S.player.y=MH*0.9;
  for(var f=0;f<60;f++) update(1/60);
  out.push('cam='+Math.round(camX)+','+Math.round(camY)+' max='+Math.round(camMaxX())+','+Math.round(camMaxY()));
  out.push('screen p='+Math.round(S.player.x-camX)+','+Math.round(S.player.y-camY)+' want~'+Math.round(W/2)+','+Math.round(H/2));
  S.player.x=EDGE+10; S.player.y=EDGE+10;
  for(var f2=0;f2<60;f2++) update(1/60);
  out.push('camEdge='+Math.round(camX)+','+Math.round(camY));
  document.title='T '+out.join(' | ');
},60);
</script>
"""
i = s.rfind('</body>')
io.open('_t2.html','w',encoding='utf-8').write((s[:i]+PROBE+s[i:]) if i>=0 else s+PROBE)
print('ok')
