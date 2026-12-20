'use strict';
// Local synthesis keeps the offline exhibit self-contained. One shared bus limits peaks
// when several visitors touch the display at once.
const playCue=(()=>{
 const toggle=document.querySelector('#sound');
 const AudioEngine=window.AudioContext||window.webkitAudioContext;
 let ctx,bus,enabled=true;
 if(!AudioEngine)toggle.hidden=true;
 function start(){
   if(!ctx||ctx.state==='closed'){
    ctx=new AudioEngine({latencyHint:'interactive'});
    bus=ctx.createDynamicsCompressor();
    bus.threshold.value=-15;
    bus.knee.value=10;
    bus.ratio.value=9;
    bus.attack.value=.002;
    bus.release.value=.09;
    bus.connect(ctx.destination);
   }
   if(ctx.state!=='running')ctx.resume().catch(()=>{});
 }
 function tone(hz,to,delay,duration,level,shape='sine'){
   const t=ctx.currentTime+.006+delay;
   const o=ctx.createOscillator(),volume=ctx.createGain();
   o.type=shape;
   o.frequency.setValueAtTime(hz,t);
   o.frequency.exponentialRampToValueAtTime(to,t+duration*.58);
   volume.gain.setValueAtTime(0,t);
   volume.gain.linearRampToValueAtTime(level,t+.004);
   volume.gain.exponentialRampToValueAtTime(.0001,t+duration);
   o.connect(volume);volume.connect(bus);
   o.onended=()=>{o.disconnect();volume.disconnect()};
   o.start(t);o.stop(t+duration+.004);
 }
 function play(btn){
   if(!enabled||!AudioEngine)return;
   try{
    start();
    const {do:cmd,tab,step,image}=btn.dataset;
    const down=['prev','before','out','home','dismiss','close'].includes(cmd);
    const expand=image||cmd==='chart'||cmd==='open'||btn.id==='full';
    const hz=step!==undefined?[523,587,659,784,880,988][+step]:
      tab!==undefined?[523,659,784][+tab]:down?587:expand?440:740;
    tone(hz*(down?1.45:.82),hz,0,.11,.115,'triangle');
    tone(hz*(down?.75:1.5),hz*(down?.66:1.5),.023,expand?.2:.105,.068);
    if(expand||tab==='2')tone(hz*2,hz*2,.068,.215,.049);
   }catch{ /* A disabled audio device must never block touch navigation. */ }
 }
 toggle.addEventListener('click',()=>{
   enabled=!enabled;
   toggle.setAttribute('aria-pressed',String(enabled));
   toggle.title=enabled?'关闭音效':'开启音效';
   if(enabled)play(toggle);
 });
 return play;
})();
