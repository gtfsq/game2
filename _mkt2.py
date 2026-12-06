# -*- coding: utf-8 -*-
import io
s = io.open('index.html', encoding='utf-8').read()
PROBE = """
<script>
setTimeout(function(){
  try{ _loopGen++; }catch(e){}
  S.stage=0; startGame();
  S.job=JOB.shou; S.owned=['claw']; S.zi=ZI.claw; S.slots={};
  S.intro=0; S.card=null; S.mode='play'; S.running=true;
  var out=[];
  // 场地正中
  S.player.x=MW*0.5; S.player.y=MH*0.5;
  for(var f=0;f<40;f++) update(1/60);
  out.push('mid screen='+Math.round(S.player.x-camX)+','+Math.round(S.player.y-camY)+' want'+Math.round(W/2)+','+Math.round(H/2));
  // 四分之一处
  S.player.x=MW*0.25; S.player.y=MH*0.25;
  for(var f2=0;f2<40;f2++) update(1/60);
  out.push('q screen='+Math.round(S.player.x-camX)+','+Math.round(S.player.y-camY));
  // 四分之三处
  S.player.x=MW*0.75; S.player.y=MH*0.75;
  for(var f3=0;f3<40;f3++) update(1/60);
  out.push('t screen='+Math.round(S.player.x-camX)+','+Math.round(S.player.y-camY));
  document.title='T '+out.join(' | ');
},60);
</script>
"""
i = s.rfind('</body>')
io.open('_t3.html','w',encoding='utf-8').write((s[:i]+PROBE+s[i:]) if i>=0 else s+PROBE)
print('ok')
