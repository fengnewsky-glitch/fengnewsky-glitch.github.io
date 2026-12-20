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
const small = matchMedia('(max-aspect-ratio: 5/4), (max-width: 1100px) and (max-aspect-ratio: 5/2)');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const path = (d)=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+d+'"/></svg>';
const ring='<span class="orbit-ring" aria-hidden="true"><span class="disc"><i></i><b></b><em></em><span class="rim"></span><span class="sweep"></span></span><span class="satellites"><i></i><i></i></span></span>';
const back=path('M20 12H4M11 5L4 12L11 19');
const close=path('M5 5L19 19M5 19L19 5');
const zoom=path('M4 10V4H10M14 4H20V10M4 14V20H10M14 20H20V14');
const arrow=path('M5 12H19M13 6L19 12L13 18');
const pointIcons=[path('M11 3L1 20H23L13 3Q12 1 11 3ZM12 9V13M12 16V16.5'),path('M9 20H15M10 23H14M9 17C9 14 5 14 5 9A7 7 0 1 1 19 9C19 14 15 14 15 17ZM12 17V12L10 10M12 12L14 10'),path('M3 21V16M9 21V13M15 21V10M21 21V7M2 11L9 6L13 7L20 2M15 2H20V6')];

const keyIndex=[2,2,3,1];
const pains=[
 [['设备各自运行','装备以单元连续为主，两个及以上单元缺少物理连接与集成控制。'],['数据难以利用','数据零散、利用率低，缺少在线分析，管控仍依赖传统模式。']],
 [['过程难监管','生产流程长且复杂，存在信息造假、数据缺失。'],['来源难追溯','缺乏一物一码追溯体系，难以逐件追踪。'],['监管难协同','缺乏全流程上链与多节点监管手段。']],
 [['人工差错多','工艺复杂、自动化水平低，生产效率低，质量不稳定。'],['规格切换慢','换规格耗时，生产线灵活性不足。']],
 [['每天搬运六吨多','干模丸靠手推车逐件搬运，每天两百多桶、六吨多物料。'],['每天处理500余件','包装后段依靠人工入箱、扫码，每天处理500余件。']]
];
const titles=[
 ['智慧园区数据中台','自动化可视化产线','四大核心工艺','三大核心技术','机制丸一体化产线','SCADA 三维可视化'],
 ['三网协同','核心系统上云','一物一码溯源','统一信息化编码'],
 ['高速充填与装盒','自动补袋','一小时内换模','机器人装箱入库'],
 ['智能输送','智能装配','全程追溯','包装后段无人化']
];
// Rows follow the four exhibits. null marks a topic still awaiting its own source photo.
const stepPics=[[1,2,null,3,2,3],[4,null,5,null],[7,null,null,6],[8,9,null,9]];
// Break at phrase boundaries without changing the source wording.
const lineEnds=[
 ['云计算，','流化床、',null,'三维工厂、','制丸连线，','实时上屏，'],
 ['工业有线网＋','EAM','药品溯源：','编码体系，'],
 ['滚筒下料）','生产，','设计，','一体作业，'],
 [['与门禁，','自动识别、'],'影像识别，','物自流，','扫码、']
];
function lines(i,step,body){
 const end=lineEnds[i][step];
 return (Array.isArray(end)?end:[end]).reduce((text,marker)=>marker?text.replace(marker,marker+'<br>'):text,body);
}
const pendingPic='<div class="pending" role="img" aria-label="本处暂时没有图片"><svg viewBox="0 0 48 36" aria-hidden="true"><rect x="2" y="2" width="44" height="32" rx="5"/><circle cx="14" cy="12" r="3"/><path d="M5 29L17 19L23 24L32 14L44 27"/></svg><span>本处暂时没有图片</span></div>';
const figuresText=data.map(d=>[d.image,...d.images]);
const shortCaptions=[['工厂架构','制丸产线','三维监控'],['管控网络','药品溯源'],['包装产线','设备细节'],['智能输送','自动装配']];
const maps={
 1:[['智慧园区数据中台','5G / 物联网 / 大数据 / 云计算'],['自动化产线','一体化制丸 / 数字化流化床 / 数粒内包与码垛'],['工艺集成','全自动连线 / 在线检测 / 数字仓储 / 水蓄冷'],['工厂可视化','三维工厂 / 实时监控 / 异常告警']],
 4:[['三网底座','5G 无线专网 / 工业有线网 / 标识解析节点'],['生产系统上云','MES / APS / LIMS / WMS / EAM'],['药品溯源','物联网 / 区块链 / 多节点监管'],['统一编码','企业信息化编码 / 产业链互联互通']],
 5:[['数据采集','PDA / RFID / 手工录入 / 数据采集器 / 移动应用'],['标识服务','标识注册服务 / 标识解析服务'],['追溯管理','包装赋码 / 分销管理 / 防伪防窜 / 人员管理'],['企业应用','药品溯源 / 物流跟踪 / 全生命周期管理 / 供应链管理']]
};
function diagram(n){
 return '<div class="diagram"><div>'+maps[n].map(([title,detail],j)=>'<div><i>'+pad(j+1)+'</i><div><b>'+title+'</b><p>'+detail+'</p></div></div>').join('')+'</div></div>';
}
const photoSrc=n=>window.PHOTOS?.[n]||'assets/image'+n+'.png';
const pad=n=>String(n).padStart(2,'0');
const control=(act,icon,label)=>'<button class="control '+act+'" data-do="'+act+'" aria-label="'+label+'">'+icon+'</button>';
const pic=(i,n)=>'<button class="photo" data-image="'+n+'" aria-label="查看'+figuresText[i][figures[i].indexOf(n)]+'"><img draggable="false" src="'+photoSrc(n)+'" alt=""><span>'+zoom+'</span></button>';
zones.addEventListener('error',e=>{
 const thumb=e.target.closest('.photo');
 if(thumb)thumb.outerHTML=pendingPic;
},true);
const sections=data.map((d,i)=>{
 const el=document.createElement('section');
 el.className='zone z'+i;
 el.setAttribute('aria-label',names[i]);
 el.style.setProperty('--n',i);
 const label='<span class="name"><i>0'+(i+1)+'</i>'+names[i]+'</span><small>'+en[i]+'</small>';
 el.innerHTML='<button class="portal" aria-label="探索'+d.title+'" data-do="open" aria-expanded="false"><span class="stage">'+ring+'<span class="base"></span>'+emblem(i)+'</span><span class="legend">'+label+'<span class="enter">'+arrow+'</span></span></button><article hidden><div class="orb">'+ring+'<div class="inside"></div></div><div class="viewer" hidden></div><div class="open-label">'+label+'</div></article>';
 zones.append(el);
 const state={i,el,d,panel:el.querySelector('article'),orb:el.querySelector('.orb'),inside:el.querySelector('.inside'),viewer:el.querySelector('.viewer'),portal:el.querySelector('.portal'),view:-1,step:0,image:null,scale:1,x:0,y:0};
 el.addEventListener('click',e=>{
   const btn=e.target.closest('button');
   if(btn&&el.contains(btn))act(state,btn);
 });
 return state;
});
let last=0;
function stats({i,d}){
 const [title,value]=d.results[keyIndex[i]];
 const others=d.results.filter((_,j)=>j!==keyIndex[i]);
 return '<div class="stats"><div class="hero"><span>'+title+'</span><strong>'+value+'</strong></div><div class="metrics">'+others.map(([k,v])=>'<div><b>'+v+'</b><span>'+k+'</span></div>').join('')+'</div></div>';
}
function chapter(s){
 const {i,d,view,step}=s;
 if(view===-1)return '<div class="intro">'+pic(i,figures[i][0])+'<h2>'+d.title.replace('的中药','的<br>中药').replace('（','<br>（')+'</h2><p>'+description[i]+'</p></div>';
 if(view===0)return '<div class="issues">'+pains[i].map(([h,t],j)=>'<div><b>'+pad(j+1)+'</b><div><h2>'+h+'</h2><p>'+t+'</p></div></div>').join('')+'</div>';
 if(view===1){
   const steps=[...d.solution,...(d.supplement||[])];
   const body=steps[step].replace(/^(建智慧园区数据中台|建高精度自动化可视化产线|四大核心工艺|三大核心技术|机制丸一体化产线|数字化工厂SCADA三维可视化|智能输送|智能装配|智能装配·后段无人化)：/,'');
   const n=stepPics[i][step];
   const keys=steps.map((_,k)=>'<button data-step="'+k+'" aria-label="第'+(k+1)+'页 '+titles[i][k]+'" aria-current="'+(step===k)+'">'+(k+1)+'</button>').join('');
   return '<div class="process'+(body.length>54?' dense':'')+'">'+
    '<h2>'+titles[i][step]+'</h2><div class="media">'+(n?pic(i,n):pendingPic)+'</div><p>'+lines(i,step,body)+'</p>'+
    '<div class="pager" role="group" aria-label="选择破题内容">'+control('prev',back,'上一步')+keys+control('next',arrow,'下一步')+'</div></div>';
 }
 return '<button class="result" data-do="chart" aria-label="放大成效数据">'+stats(s)+'<small>'+zoom+' 放大查看</small></button>';
}
function render(s){
 const {i,view,inside,el,orb,panel,viewer,image}=s;
 const opened=!panel.hidden;
 el.classList.toggle('open',opened);
 el.classList.toggle('big',image!==null);
 s.portal.setAttribute('aria-expanded',opened);
 orb.hidden=image!==null;
 viewer.hidden=image===null;
 if(image!==null){ lightbox(s,false);return; }
 viewer.replaceChildren();
 if(!opened){inside.replaceChildren();return}
 orb.dataset.view=view;
 inside.innerHTML='<div class="bar">'+(view>=0?control('home',back,'返回概览'):'<span class="ordinal">0'+(i+1)+'</span>')+'<b>'+names[i]+'</b>'+control('close',close,'关闭'+names[i])+'</div><div class="chapter">'+chapter(s)+'</div><nav>'+labels.map((t,k)=>'<button data-tab="'+k+'" aria-pressed="'+(view===k)+'">'+pointIcons[k]+t+'</button>').join('')+'</nav>';
}
function lightbox(s,showMap=false){
 const {i,image,viewer}=s;
 const chart=image==='stats',index=figures[i].indexOf(image);
 const caption=chart?'成效':figuresText[i][index];
 const switcher=maps[image]?'<button data-do="swap" class="swap">'+(showMap?'查看原图':'查看架构简图')+'</button>':'';
 viewer.innerHTML='<div class="viewer-head"><b>0'+(i+1)+'　'+names[i]+'</b>'+switcher+control('dismiss',close,'返回圆圈')+'</div>'+
 (chart?'<div class="chart">'+stats(s)+'</div>':showMap?diagram(image):'<div class="glass"><img draggable="false" alt="'+caption+'" src="'+photoSrc(image)+'"></div>')+
 '<div class="caption">'+(showMap?shortCaptions[i][index]+' · 架构简图':caption)+'</div><div class="tools">'+(chart?'':control('before',back,'上一张')+'<span>'+(index+1)+' / '+figures[i].length+'</span>'+control('after',arrow,'下一张')+(showMap?'':'<i></i>'+control('out','−','缩小')+'<button class="reset" data-do="reset" aria-label="还原图片">100%</button>'+control('in','＋','放大')))+'<button class="done" data-do="dismiss">返回</button></div>';
 if(!chart)reset(s);
}
function transform(s){
 const pane=s.viewer.querySelector('.glass');
 if(!pane)return;
 const bound=(v,max)=>Math.min(max,Math.max(-max,v));
 const img=pane.firstChild;
 const fit=Math.min(pane.clientWidth/img.naturalWidth,pane.clientHeight/img.naturalHeight);
 if(img.naturalWidth){
  s.x=bound(s.x,Math.max(0,(img.naturalWidth*fit*s.scale-pane.clientWidth)/2));
  s.y=bound(s.y,Math.max(0,(img.naturalHeight*fit*s.scale-pane.clientHeight)/2));
 }
 pane.firstChild.style.transform='translate('+s.x+'px,'+s.y+'px) scale('+s.scale+')';
 s.viewer.querySelector('.reset').textContent=Math.round(s.scale*100)+'%';
}
function reset(s){s.x=s.y=0;s.scale=1;transform(s)}
function magnify(s,factor,dx=0,dy=0){
 const prev=s.scale;
 s.scale=Math.min(5,Math.max(1,prev*factor));
 s.x=dx+(s.x-dx)*s.scale/prev;
 s.y=dy+(s.y-dy)*s.scale/prev;
 transform(s);
}
// Layout is solved per physical panel. A neighbouring open station always keeps its own space.
function layout(){
 if(small.matches){zones.style.removeProperty('grid-template-columns');return}
 const tracks=[];
 for(const i of [0,2]){
  const a=sections[i],b=sections[i+1];
  const single=innerWidth/innerHeight>2.65?27:34;
  let left=25;
  if(a.panel.hidden!==b.panel.hidden){
   const size=(a.panel.hidden?b:a).image!==null?41:single;
   left=a.panel.hidden?50-size:size;
  }
  tracks.push(left+'%',(50-left)+'%');
 }
 zones.style.gridTemplateColumns=tracks.join(' ');
}
function box(s){return s.panel.hidden?s.el.querySelector('.stage'):s.image!==null?s.viewer:s.orb}
function readLabel(s){return s.el.querySelector(s.panel.hidden?'.legend .name':'.open-label .name')}
function animateLayout(fn){
 const labelsBefore=sections.map(s=>readLabel(s).getBoundingClientRect());
 const before=sections.map(s=>box(s).getBoundingClientRect());
 fn();layout();
 if(reduceMotion.matches)return;
 sections.forEach((s,i)=>{
  // Keep the original label visually attached as its exhibit moves or expands.
  const title=readLabel(s),old=labelsBefore[i],block=title.parentElement;
  block.getAnimations().filter(anim=>anim.id==='title-move').forEach(anim=>anim.cancel());
  const now=title.getBoundingClientRect();
  const x=old.left+old.width/2-now.left-now.width/2,y=old.top-now.top;
  if(!small.matches && Math.abs(x)+Math.abs(y)>1){
   block.animate([{transform:'translate('+x+'px,'+y+'px)'},{transform:'none'}],
    {id:'title-move',duration:480,easing:'cubic-bezier(.18,.8,.22,1)'});
  }
  const el=box(s),a=before[i],b=el.getBoundingClientRect();
  el.getAnimations().filter(anim=>anim.id==='reflow').forEach(anim=>anim.cancel());
  if(!a.width||!b.width)return;
  const dx=a.left+a.width/2-b.left-b.width/2,dy=a.top+a.height/2-b.top-b.height/2;
  const scale=Math.min(a.width/b.width,a.height/b.height,1.28);
  if(Math.abs(dx)+Math.abs(dy)<1&&Math.abs(scale-1)<.01)return;
  el.animate([{transform:'translate('+dx+'px,'+dy+'px) scale('+scale+')'},{transform:'none'}],{id:'reflow',duration:430,easing:'cubic-bezier(.2,.78,.22,1)'});
 });
}
function shut(s){s.panel.hidden=true;s.image=null;s.view=-1;s.step=0;render(s)}
function act(s,btn){
 playCue(btn);
 last=s.i;
 const {do:cmd,tab,image,step}=btn.dataset;
 if(cmd==='swap'){lightbox(s,!s.viewer.querySelector('.diagram'));return}
 if(cmd==='in'||cmd==='out'){magnify(s,cmd==='in'?1.5:1/1.5);return}
 if(cmd==='reset'){reset(s);return}
 if(cmd==='before'||cmd==='after'){
  const list=figures[s.i];
  s.image=list[(list.indexOf(s.image)+(cmd==='after'?1:-1)+list.length)%list.length];lightbox(s);return;
 }
 if(cmd==='open'||cmd==='close'||image||cmd==='chart'||cmd==='dismiss'){
  animateLayout(()=>{
   if(cmd==='close'){shut(s);return}
   if(cmd==='open'){
    if(small.matches)sections.forEach(other=>{if(!other.panel.hidden)shut(other)});
    s.panel.hidden=false;
   }
   s.image=image?Number(image):cmd==='chart'?'stats':null;
   render(s);
  });return;
 }
 if(tab!==undefined){s.view=Number(tab);s.step=0}
 else if(cmd==='home')s.view=-1;
 else if(step!==undefined)s.step=Number(step);
 else if(cmd==='prev'||cmd==='next'){
  const count=titles[s.i].length;
  s.step=(s.step+count+(cmd==='next'?1:-1))%count;
 }
 render(s);
}
window.addEventListener('resize',()=>{
 if(small.matches)sections.forEach(s=>{if(s.i!==last&&!s.panel.hidden)shut(s)});
 layout();sections.forEach(transform);
});
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape')return;
 const s=sections[last].panel.hidden?sections.find(o=>!o.panel.hidden):sections[last];
 if(s)act(s,{dataset:{do:s.image!==null?'dismiss':s.view>=0?'home':'close'}});
});
const full=document.querySelector('#full');
if(!document.fullscreenEnabled)full.hidden=true;
full.addEventListener('click',()=>playCue(full));
full.onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();
document.addEventListener('fullscreenchange',()=>full.setAttribute('aria-label',document.fullscreenElement?'退出全屏':'进入全屏'));
// Capture by finger, not by current hit position. Adjacent screens can move before a finger lifts.
const fingers=new Map();
zones.addEventListener('pointerdown',e=>{
 const glass=e.target.closest('.glass'),button=e.target.closest('button');
 if((e.pointerType==='mouse'&&!glass)||(!button&&!glass)||e.button!==0)return;
 e.preventDefault();
 const s=sections.find(s=>s.el.contains(e.target));
 fingers.set(e.pointerId,{s,button,glass,x:e.clientX,y:e.clientY,moved:false});
 zones.setPointerCapture(e.pointerId);
});
zones.addEventListener('pointermove',e=>{
 const t=fingers.get(e.pointerId);
 if(!t)return;
 const dx=e.clientX-t.x,dy=e.clientY-t.y;
 if(Math.hypot(dx,dy)>14)t.moved=true;
 if(!t.glass||!t.glass.isConnected)return;
 const other=[...fingers.values()].find(u=>u!==t&&u.glass===t.glass);
 if(other){
  const d=Math.hypot(t.x-other.x,t.y-other.y),r=t.glass.getBoundingClientRect();
  if(d>5)magnify(t.s,Math.hypot(e.clientX-other.x,e.clientY-other.y)/d,(t.x+other.x)/2-r.x-r.width/2,(t.y+other.y)/2-r.y-r.height/2);
 }else{t.s.x+=dx;t.s.y+=dy;transform(t.s)}
 t.x=e.clientX;t.y=e.clientY;
});
zones.addEventListener('pointerup',e=>{
 const t=fingers.get(e.pointerId);fingers.delete(e.pointerId);
 if(t&&!t.moved&&t.button?.isConnected)t.button.click();
});
for(const event of ['lostpointercapture','pointercancel'])zones.addEventListener(event,e=>fingers.delete(e.pointerId));
zones.addEventListener('click',e=>{if(e.isTrusted&&['touch','pen'].includes(e.pointerType))e.stopPropagation()},true);
layout();
