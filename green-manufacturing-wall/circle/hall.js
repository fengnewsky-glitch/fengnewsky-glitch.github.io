'use strict';
const data = window.EXHIBIT_CONTENT;
const names = ['数字孪生','质量管控','柔性包装','智能协同'];
const en = ['Digital Twin','Quality Control','Flexible Packaging','Intelligent Collaboration'];
const description = [
 '以智慧园区数据中台连接设备与业务数据，结合自动化产线和三维可视化，构建数字孪生工厂。',
 '围绕中药制剂生产全过程，通过网络、生产管理系统与药品溯源体系，实现质量管控与信息追溯。',
 '围绕丸剂包装的效率、质量与规格切换，通过柔性包装生产线贯通包装、装箱和入库环节。',
 '以智能输送与自动化装配衔接物料搬运和包装后段，减少人工操作，使物料流转全程可追溯。'
];
const figures = [[1,2,3],[4,5],[6,7],[8,9]];
const labels=['痛点','破题','成效'];
const zones = document.querySelector('#zones');
const small = matchMedia('(max-aspect-ratio: 5/4), (max-width: 950px) and (max-aspect-ratio: 5/2)');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const hall = document.querySelector('#hall');
// Keep one independent drag or tap per finger on the exhibition wall.
const fingers=new Map();
zones.addEventListener('pointerdown',e=>{
 if(small.matches||e.pointerType!=='touch')return;
 e.preventDefault();
 const pane=e.target.closest('.story,.zoom');
 fingers.set(e.pointerId,{button:e.target.closest('button'),x:e.clientX,y:e.clientY,pane,
   top:pane?.scrollTop,left:pane?.scrollLeft,moved:false});
 zones.setPointerCapture(e.pointerId);
});
zones.addEventListener('pointermove',e=>{
 const tap=fingers.get(e.pointerId);
 if(!tap)return;
 const dx=e.clientX-tap.x,dy=e.clientY-tap.y;
 if(Math.hypot(dx,dy)>9)tap.moved=true;
 if(tap.pane&&tap.moved)tap.pane.scrollTo(tap.left-dx,tap.top-dy);
});
zones.addEventListener('pointerup',e=>{
 const tap=fingers.get(e.pointerId);
 fingers.delete(e.pointerId);
 if(tap&&!tap.moved&&tap.button?.isConnected&&tap.button.contains(document.elementFromPoint(e.clientX,e.clientY)))tap.button.click();
});
zones.addEventListener('lostpointercapture',e=>fingers.delete(e.pointerId));
zones.addEventListener('click',e=>{
 if(!small.matches&&e.isTrusted&&e.pointerType==='touch')e.stopPropagation();
},true);
const model='<span class="model" aria-hidden="true"></span>';
const path = (d)=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+d+'"/></svg>';
const ring='<span class="disc"><i></i><b></b><em></em><span class="rim"></span></span>';
const back=path('M20 12H4M11 5L4 12L11 19');
const close=path('M5 5L19 19M5 19L19 5');
const zoom=path('M4 10V4H10M14 4H20V10M4 14V20H10M14 20H20V14');
const arrow=path('M5 12H19M13 6L19 12L13 18');
const pointIcons=[path('M11 3L1 20H23L13 3Q12 1 11 3ZM12 9V13M12 16V16.5'),path('M9 20H15M10 23H14M9 17C9 14 5 14 5 9A7 7 0 1 1 19 9C19 14 15 14 15 17ZM12 17V12L10 10M12 12L14 10'),path('M3 21V16M9 21V13M15 21V10M21 21V7M2 11L9 6L13 7L20 2M15 2H20V6')];
let active=-1;
const states=data.map((d,i)=>{
 const el=document.createElement('section');
 el.setAttribute('aria-label',names[i]);
 el.className='zone z'+i;
 el.style.setProperty('--n',i);
 el.innerHTML='<button class="portal" aria-label="探索'+d.title+'"><span class="stage">'+ring+'<span class="base"></span>'+model+'</span><span class="legend"><span class="name"><i>0'+(i+1)+'</i>'+names[i]+ '</span><small>'+en[i]+'</small><span class="enter">'+arrow+'</span></span></button><article hidden></article>';
 zones.append(el);
 const state={i,el,button:el.querySelector('.portal'),panel:el.querySelector('article'),view:-1,photo:null,scroll:0};
 el.addEventListener('click',e=>{
   const target=e.target.closest('button');
   if(!target||!el.contains(target))return;
   active=i;
   if(target.matches('.portal')){open(state);return}
   else if(target.matches('.close')){shut(state);return}
   else if(target.matches('.return')){state.view=-1;}
   else if(target.hasAttribute('data-tab'))state.view=+target.dataset.tab;
   else if(target.hasAttribute('data-photo')){
      state.scroll=state.panel.querySelector('.story').scrollTop;
      state.photo=+target.dataset.photo;
   }
   else if(target.matches('.dismiss')){state.photo=null;draw(state);state.panel.querySelector('.story').scrollTop=state.scroll;return}
   draw(state);
 });
 return state;
});
function open(state){
 const stage=state.button.querySelector('.stage');
 const origin=stage.getBoundingClientRect();
 if(small.matches){
  states.filter(other=>other!==state&&!other.panel.hidden).forEach(other=>shut(other,false));
 }
 active=state.i;
 state.view=-1;
 state.panel.hidden=false;
 state.button.disabled=true;
 state.el.classList.add('open');
 draw(state);
 if(!reduceMotion.matches) revealFromOrbit(state,stage,origin);
}

function revealFromOrbit(state,stage,origin){
 const core=state.panel.querySelector('.orb').getBoundingClientRect();
 const bounds=state.panel.getBoundingClientRect();
 const hallBounds=hall.getBoundingClientRect();
 const originX=origin.left+origin.width/2;
 const originY=origin.top+origin.height/2;
 const targetX=core.left+core.width/2;
 const targetY=core.top+core.height/2;
 const glow=stage.cloneNode(true);
 glow.classList.add('orbit-opening','z'+state.i);
 glow.style.setProperty('--n',state.i);
 glow.style.left=origin.left-hallBounds.left+'px';
 glow.style.top=origin.top-hallBounds.top+'px';
 glow.style.width=origin.width+'px';
 glow.setAttribute('aria-hidden','true');
 hall.append(glow);
 const flash=glow.animate([
  {transform:'translate(0,0) scale(1)',opacity:1},
  {transform:'translate(0,0) scale(1.14)',opacity:1,offset:.38},
  {transform:'translate('+(targetX-originX)+'px,'+(targetY-originY)+'px) scale('+core.width/origin.width+')',opacity:0}
 ],{duration:510,easing:'cubic-bezier(.2,.72,.23,1)'});
 flash.finished.then(()=>glow.remove(),()=>glow.remove());

 const aperture=(radius,x,y)=>'circle('+radius+'px at '+(x-bounds.left)+'px '+(y-bounds.top)+'px)';
 const reveal=state.panel.animate([
  {clipPath:aperture(origin.width*.52,originX,originY),opacity:0},
  {clipPath:aperture(core.width*.58,targetX,targetY),opacity:1,offset:.47},
  {clipPath:aperture(Math.hypot(bounds.width,bounds.height),targetX,targetY),opacity:1}
 ],{duration:640,delay:70,easing:'cubic-bezier(.2,.65,.21,1)',fill:'backwards'});
 state.opening=[flash,reveal];
}

function shut(s,restoreFocus=true){
 s.opening?.forEach(animation=>animation.cancel());
 s.opening=null;
 s.el.classList.remove('open');s.panel.hidden=true;s.photo=null;
 s.button.disabled=false;
 if(restoreFocus)s.button.focus({preventScroll:true});
 if(active===s.i)active=states.findIndex(t=>!t.panel.hidden);
}
function draw(s){
 const {i,view,panel,photo}=s, d=data[i], overview=view<0;
 const heading=d.title.replace(/(中药制剂|柔性包装|（智能输送)/,part=>'<span>'+part+'</span>');
 const captions=[d.image,...d.images];
 const image=k=>'<figure><button data-photo="'+k+'" aria-label="放大'+captions[k]+'"><img src="assets/image'+figures[i][k]+'.png" alt="'+captions[k]+'">'+zoom+'</button><figcaption>'+captions[k]+'</figcaption></figure>';
 const menu='<nav>'+labels.map((label,k)=>'<button data-tab="'+k+'" aria-pressed="'+(view===k)+'">'+pointIcons[k]+label+'</button>').join('')+'</nav>';
 let body='';
 if(overview)body='<div class="intro"><div class="orbit-space"><div class="orb">'+ring+model+'<h2>'+heading+'</h2></div></div><p>'+description[i]+'</p></div>';
 if(view===0)body='<p>'+d.pain+'</p>'+image(0);
 if(view===1)body='<ol>'+d.solution.map((t,k)=>'<li>'+t+'</li>').join('')+'</ol>'+d.images.map((caption,k)=>image(k+1)+(d.supplement?'<p>'+d.supplement[k]+'</p>':'')).join('');
 if(view===2)body='<div class="outcomes">'+d.results.map(([t,m])=>'<div><strong>'+m+'</strong><span>'+t+'</span></div>').join('')+'</div>';
 const closeButton='<button class="close" aria-label="收起'+names[i]+'">'+close+'</button>';
 const panelHead=overview
  ? '<div class="panel-head">'+closeButton+'</div>'
  : '<div class="panel-head"><button class="return" aria-label="返回概览">'+back+'</button><b>'+names[i]+'</b>'+closeButton+'</div>';
 panel.innerHTML=panelHead+(overview?'':menu)+'<div class="story" tabindex="0">'+(overview?'':'<h2>'+heading+'</h2>')+body+'</div>'+(overview?menu:'');
 if(photo!==null)panel.innerHTML='<div class="panel-head"><button class="dismiss">'+back+'返回图文</button><button class="close" aria-label="收起">'+close+'</button></div><div class="zoom"><img src="assets/image'+figures[i][photo]+'.png" alt="'+captions[photo]+'"></div><div class="caption">'+captions[photo]+' · 左右滑动查看</div>';
 panel.className=overview?'overview':'detail';
 const story=panel.querySelector('.story');
 if(story&&!overview){
  const hint=document.createElement('button');
  hint.className='more';
  hint.textContent='向下翻页 ↓';
  hint.hidden=true;
  panel.querySelector('.close').before(hint);
  const check=()=>{hint.hidden=story.scrollHeight-story.clientHeight-story.scrollTop<10};
  hint.onclick=e=>{e.stopPropagation();story.scrollBy({top:story.clientHeight*.8,behavior:'smooth'})};
  story.onscroll=check;
  for(const img of story.querySelectorAll('img'))img.onload=check;
  requestAnimationFrame(check);
 }
 if(!overview&&photo===null) panel.querySelector('[aria-pressed=true]').focus({preventScroll:true});
 else panel.querySelector('button').focus({preventScroll:true});
}
small.addEventListener('change',()=>{
 if(small.matches){
  states.filter(s=>s.i!==active&&!s.panel.hidden).forEach(s=>shut(s,false));
 }
});
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape'||document.fullscreenElement)return;
 const state=states.find(s=>s.el.contains(document.activeElement)&&!s.panel.hidden)||states[active];
 if(state&&!state.panel.hidden){
 if(state.photo!==null)state.panel.querySelector('.dismiss').click();
 else if(state.view>=0)state.panel.querySelector('.return').click();
 else shut(state);
 }
});
const full=document.querySelector('#full');
if(!document.fullscreenEnabled)full.hidden=true;
full.onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{full.hidden=true}};
document.addEventListener('fullscreenchange',()=>{
 full.setAttribute('aria-label',document.fullscreenElement?'退出全屏':'进入全屏');
 full.innerHTML=document.fullscreenElement?path('M3 9H9V3M15 3V9H21M21 15H15V21M9 21V15H3'):zoom;
});
