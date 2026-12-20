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
 // A single short, non-pitched attack followed by three simultaneous fixed resonances.
 // No pitch bends or staggered notes when stepping through consecutive pages.
 let attack;
 function tick(time,level){
   if(!attack||attack.sampleRate!==ctx.sampleRate){
     attack=ctx.createBuffer(1,Math.ceil(.009*ctx.sampleRate),ctx.sampleRate);
     const data=attack.getChannelData(0);
     let seed=439,prev=0;
     for(let k=0;k<data.length;k++){
       seed=(seed*16807)%2147483647;
       const value=seed/1073741824-1;
       data[k]=(value-prev*.76)*Math.exp(-5.7*k/data.length);
       prev=value;
     }
   }
   const src=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain();
   src.buffer=attack;
   filter.type='bandpass';filter.frequency.value=4200;filter.Q.value=.65;
   gain.gain.value=level;
   src.connect(filter);filter.connect(gain);gain.connect(bus);
   src.onended=()=>{src.disconnect();filter.disconnect();gain.disconnect()};
   src.start(time);
 }
 function resonance(time,freq,duration,level){
   const o=ctx.createOscillator(),volume=ctx.createGain();
   o.frequency.value=freq;
   volume.gain.setValueAtTime(0,time);
   volume.gain.linearRampToValueAtTime(level,time+.0014);
   volume.gain.exponentialRampToValueAtTime(.00006,time+duration);
   o.connect(volume);volume.connect(bus);
   o.onended=()=>{o.disconnect();volume.disconnect()};
   o.start(time);o.stop(time+duration+.002);
 }
 function play(btn){
   if(!enabled||!AudioEngine)return;
   try{
    start();
    const {do:cmd,tab,image}=btn.dataset;
    const back=['out','home','dismiss','close'].includes(cmd);
    const open=image||cmd==='chart'||cmd==='open'||btn.id==='full';
    const [hz,decay,level]=open?[1190,.132,.093]:
      back?[940,.071,.076]:tab!==undefined?[1310,.097,.085]:[1440,.061,.071];
    const t=ctx.currentTime+.003;
    tick(t,open ? .105 : .085);
    resonance(t,hz,decay,level);
    resonance(t,hz*1.87,decay*.63,level*.49);
    resonance(t,hz*3.11,decay*.3,level*.21);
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
