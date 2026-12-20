'use strict';
// Local synthesis keeps the offline exhibit self-contained. One shared bus limits peaks
// when several visitors touch the display at once.
const playCue=(()=>{
 const toggle=document.querySelector('#sound');
 const AudioEngine=window.AudioContext||window.webkitAudioContext;
 let ctx,bus,enabled=true;
 if(!AudioEngine)toggle.hidden=true;
 const music=document.querySelector('#music');
 let musicOn=true,bed,source,loading,touched=false;
 const mix=.049;
 if(!AudioEngine)music.hidden=true;
 function sync(){
   const state=!musicOn?'muted':source?'playing':loading?'loading':'ready';
   music.dataset.state=state;
   music.setAttribute('aria-pressed',String(state==='playing'||state==='loading'));
   music.title=state==='playing'||state==='loading'?'关闭背景音乐':'播放背景音乐';
   if(bed){
     const gain=bed.gain;
     gain.cancelScheduledValues(ctx.currentTime);
     gain.setTargetAtTime(musicOn&&!document.hidden?mix:0,ctx.currentTime,musicOn ? .29 : .04);
   }
 }
 async function soundtrack(){
   if(window.TRACK64){
     const raw=atob(window.TRACK64),data=new Uint8Array(raw.length);
     for(let i=0;i<raw.length;i++)data[i]=raw.charCodeAt(i);
     return data.buffer;
   }
   const response=await fetch('assets/river-light.mp3');
   if(!response.ok)throw new Error('Music unavailable');
   return response.arrayBuffer();
 }
 function launch(){
   if(!musicOn||source||loading)return;
   const engine=ctx;
   loading=soundtrack().then(bytes=>engine.decodeAudioData(bytes)).then(loop=>{
     if(engine!==ctx)return;
     const player=ctx.createBufferSource();
     player.buffer=loop;
     // Leave one beat of identical music outside each boundary to avoid encoder padding.
     player.loop=true;
     player.loopStart=.6;
     player.loopEnd=77.4;
     player.connect(bed);
     bed.gain.cancelScheduledValues(ctx.currentTime);
     bed.gain.setValueAtTime(0,ctx.currentTime);
     player.start(0,player.loopStart);
     source=player;
   }).catch(err=>{
     if(engine===ctx){musicOn=false;console.warn('配乐加载失败，可轻触音符重试',err)}
   }).finally(()=>{if(engine===ctx){loading=null;sync()}});
   sync();
 }
 function start(){
   if(!ctx||ctx.state==='closed'){
    ctx=new AudioEngine({latencyHint:'interactive'});
    loading=source=null;
    bus=ctx.createDynamicsCompressor();
    bus.threshold.value=-13;
    bus.knee.value=10;
    bus.ratio.value=8;
    bus.attack.value=.002;
    bus.release.value=.09;
    bus.connect(ctx.destination);
    bed=ctx.createGain();
    bed.gain.value=0;
    bed.connect(ctx.destination);
   }
   if(ctx.state!=='running')ctx.resume().catch(()=>{});
   launch();
 }
 // Use a single transport even when four fingers arrive on the same frame.
 function unlock(e){
   if(!AudioEngine||music.contains(e.target)||!e.isTrusted)return;
   if(touched&&ctx?.state==='running')return;
   touched=true;
   try{start()}catch{}
 }
 document.addEventListener('pointerup',unlock,true);
 document.addEventListener('keydown',unlock,true);
 document.addEventListener('visibilitychange',sync);
 music.addEventListener('click',()=>{
    musicOn=!(musicOn&&(source||loading));
    touched=true;
    if(musicOn){try{start()}catch{}}
    sync();
 });
 sync();
 let attack;
 function tick(time,level,cutoff=4200){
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
   filter.type='bandpass';filter.frequency.value=cutoff;filter.Q.value=.65;
   gain.gain.value=level;
   src.connect(filter);filter.connect(gain);gain.connect(bus);
   src.onended=()=>{src.disconnect();filter.disconnect();gain.disconnect()};
   src.start(time);
 }
 function resonance(time,freq,duration,level,rise=.0014){
   const o=ctx.createOscillator(),volume=ctx.createGain();
   o.frequency.value=freq;
   volume.gain.setValueAtTime(0,time);
   volume.gain.linearRampToValueAtTime(level,time+rise);
   volume.gain.exponentialRampToValueAtTime(.00006,time+duration);
   o.connect(volume);volume.connect(bus);
   o.onended=()=>{o.disconnect();volume.disconnect()};
   o.start(time);o.stop(time+duration+.002);
 }
 function play(btn){
   if(!AudioEngine)return;
   try{
    start();
    if(!enabled)return;
    const {do:cmd,tab,image,step}=btn.dataset;
    const zone=Number(btn.closest?.('.zone')?.style.getPropertyValue('--n')||0);
    const t=ctx.currentTime+.003;
    const key=Number(step??btn.closest?.('.zone')?.querySelector('[aria-current="true"]')?.dataset.step??0);
    const note=(delay,f,d,v,r)=>resonance(t+delay,f,d,v,r);
    // Focused attacks, then a second material and a light reflection. No pitch slides.
    if(cmd==='open'||btn.id==='full'){
      const f=[587.33,739.99,880,659.25][zone];
      tick(t,.108,3700);
      note(0,f*2,.108,.076);
      note(.002,f*3.01,.14,.033);
      note(.009,f/2,.195,.055,.013);
      note(.039,f*1.5,.23,.054,.008);
      note(.095,f*2,.22,.027,.016);
    }else if(tab!==undefined){
      // Distinct textures for obstacle, solution and outcome.
      if(tab==='0'){
       tick(t,.116,2600);note(0,831,.11,.095);note(0,1911,.083,.038);
       note(.027,415,.142,.056,.007);tick(t+.035,.044,3050);
      }else if(tab==='1'){
       tick(t,.103,5100);note(0,1318.5,.146,.088);note(.008,2637,.067,.028);
       note(.045,1760,.17,.048,.003);note(.003,659.25,.168,.042);
      }else{
       tick(t,.092);note(0,880,.188,.074);note(.004,2217,.107,.028);
       note(.018,1108.73,.215,.046,.006);note(.048,1318.5,.26,.045,.01);
       note(.097,1760,.218,.021,.013);
      }
    }else if(image||cmd==='chart'){
      tick(t,.096,3100);note(0,1174.66,.156,.081);note(.001,2780,.094,.026);
      note(.013,440,.29,.066,.027);note(.045,880,.295,.046,.03);
      note(.083,1760,.205,.023,.018);
    }else if(['dismiss','close','home'].includes(cmd)){
      tick(t,.088,3200);note(0,1108.73,.095,.063);note(.001,1987,.076,.039);
      note(.025,554.36,.158,.075,.005);note(.046,277.18,.151,.033,.008);
    }else{
      const backward=['prev','before','out'].includes(cmd);
      const f=step!==undefined?[1175,1319,1109,1480,1245,1397][key%6]:
        cmd==='in'?1568:cmd==='out'?1046:backward?1109:1397;
      tick(t,.102,backward?3400:4800);
      note(0,f,.083,.089);note(.001,f*1.93,.053,.029);
      note(.017,f/2,.096,.038,.004);
      if(['before','after','swap'].includes(cmd))note(.042,f*1.5,.128,.027);
    }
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
