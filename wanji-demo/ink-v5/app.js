const $=s=>document.querySelector(s),frame=$('#frame'),art=$('#stage'),content=$('#content');
const ink='#12354c', r='#ac3029', bone='#fff9eb', brass='#ae8247', tan='var(--tan)', fg='var(--fg)', red='var(--red)';
const topics=['老号并立','手工成型','经验判定'], xx=[270,810,1350];
const T=(x,y,size,t,color=fg,cls='',spacing=0,w=600)=>`<text x="${x+spacing*.5}" y="${y}" font-size="${size}" font-weight="${w}" letter-spacing="${spacing}" class="${cls}" fill="${color}">${t}</text>`;
const G=(x,y,body,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`;
const line=(d,c=tan,sw=2,o=1)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`;
const dot=(x,y,rad,c='url(#pill)')=>`<circle cx="${x}" cy="${y}" r="${rad}" fill="${c}"/>`;
const R=(x,y,w,h,rx,fill,stroke='none',sw=2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
const U=(id,x=0,y=0,s=1)=>G(x,y,`<use href="#${id}"/>`,s);
const brush=(x,y,w,h,col=ink)=>`<use href="#blackbrush" fill="${col}" transform="translate(${x} ${y}) scale(${w/400} ${h/74})"/>`;
const B=(id,label,x,y,w,h,view,attr='')=>`<g role="button" tabindex="0" class="btn" aria-label="${label}" data-id="${id}" transform="translate(${x} ${y})" ${attr}><rect class="hit" x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="16"/><g class="over" pointer-events="none">${view}</g></g>`;
const arrive=(v,d=0)=>`<g class="arrive" style="--delay:${d}ms">${v}</g>`;
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
function divider(x,y,w){return G(x,y,line(`M-${w/2} 0H-14M14 0H${w/2}`,tan,1.8)+dot(0,0,5))}
function sign(x,y,w,t,size,c=ink){return brush(x,y,w,68,c)+T(x,y+12,size,t,bone,'kai',4)}
function tag(x,y,w,t,size=26){return R(x-w/2,y-25,w,52,26,bone,'#b29565',1.6)+T(x,y+10,size,t,ink)}
let state=-2,step=1,run=0,timers=[],bg=0;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const steps=['起模','成型','盖面','干燥'];
const desc=[['竹匾刷水撒粉','手搓 0.5–1 mm 丸模'],['四团两撞一翻身','摇至丸圆'],['清水盖面，细粉封面','丸色匀净'],['簸箕摊薄日晒','或入土炕烘房']];
function stepArt(i){
 let s=U('trayMini',0,8);
 let beads=repeat(i===0?11:19,k=>dot(Math.cos(k*2.4)*Math.sqrt(k+1)*14,8+Math.sin(k*2.4)*Math.sqrt(k+1)*4.3,i===0?3.5:7,i===2?'#b55d34':'url(#pill)'));
 if(i===0)s+=`<g transform="translate(13 -42) rotate(32)"><rect x="-7" y="-63" width="14" height="66" rx="6" fill="#98532b"/><path d="M-20 -7H20V16L26 26H-26L-20 16Z" fill="#eeb769" stroke="#724523" stroke-width="3"/><path d="M-20 -7H20V4H-20Z" fill="#314f62"/></g>`+repeat(8,j=>dot(-36+j*9,-9-j%3*5,2.3,brass));
 if(i===1)s+=line('M-87-24Q-24-86 76-43',r,5)+`<path fill="#af3227" d="M61-64L86-37L46-35L64-44Z"/>`;
 if(i===2)s+=`<g transform="translate(19 -71) rotate(-12)"><path d="M-39 0L-31 14Q0 25 31 14L39 0Z" fill="#cf8a3e" stroke="#7c4124" stroke-width="3"/><ellipse rx="39" ry="10" fill="#f6e8b9" stroke="#80532d" stroke-width="3"/></g>`+repeat(16,j=>dot(-24+(j*23)%54,-51+(j*7)%38,2.3,brass));
 if(i===3)s+='<g class="twinkle">'+U('sun',0,-61,.83)+'</g>';
 return s+`<g class="${i===1?'roll':''}">${beads}</g>`
}
function senseIcon(i){
 const d=['M-33 0 Q0 -39 33 0 Q0 39 -33 0Z M-10 0A10 10 0 1 0 10 0A10 10 0 1 0 -10 0',
 'M-6 28Q-16 22-26 6Q-30-3-23-5Q-19-6-12 3V-19Q-12-28-5-26Q-1-25-1-19V-6V-26Q-1-33 5-32Q10-32 10-24V-6V-20Q10-27 16-26Q21-26 21-19V-2V-11Q24-19 30-14V5Q30 20 18 28Z',
 'M-34 -4Q-18-9-10-14Q-5-16 0-12Q6-16 12-14Q28-6 34-4Q15 18 0 18Q-16 18-34-4Z M-31-4Q0 5 31-4'][i];
 return line(d,ink,3.6)+(i===0?dot(0,0,5,r):'')
}
const navX=[102,270,438];
function smallTag(t,w=180){
 return R(-w/2,-23,w,46,23,bone,'#aa8b61',1.5)+T(0,7.5,20,t,ink,'',.5,550)
}
function bottom(){
 return B('close','收起本阶段',state>=0?390:270,899,200,71,smallTag('收起本阶段  ︿'))+
  (state>=0?B('back','返回阶段介绍',150,899,200,71,smallTag('‹  阶段介绍')):'')
}
function menu(){
 const illustration=G(270,580,`<g clip-path="url(#arch)"><use href="#master" x="-210" y="-137"/></g>`+line('M-190 109V-10C-190-166 190-166 190-10V109Z',brass,3),.79);
 return illustration+brush(270,771,465,144,'#fff8e7')+
 T(270,740,21,'在早期的“前店后坊”阶段，',ink)+
 T(270,774,21,'并未将“药丸”作为独立剂型单列，',ink)+
 T(270,808,21,'但丸剂生产的基础工艺——泛制法已经存在。',ink);
}
function history(){
 const names=['黄中璜','保滋堂','贵宁堂马伯良'],years=['1662','1669','1820'];
 let h='<use href="#street" transform="translate(7 562) scale(.346 .396)"/>';
 h+=line('M23 550H574',tan,2)+dot(23,550,3,brass)+dot(574,550,3,brass);
 return h+[99,279,456].map((x,i)=>{
 const w=i===2?150:120;
 const board=R(-w/2,-18,w,36,2,'#3e2318','#6e3f23',2)+R(-w/2+3,-15,w-6,30,1,'#123338','#efc779',1.3)+T(0,7.6,i===2?21:23,names[i],'#fff0b9','kai',1.2);
 return arrive(G(x,530,T(-7,0,36,years[i],red,'song',1)+T(46,0,15,'年',fg)+dot(0,20,9,bone)+dot(0,20,5.5))+G([107,285,446][i],[654,651,654][i],board),i*90)
 }).join('')+brush(270,816,426,52)+T(270,823,20,'前店后作坊，膏丹丸散手工制售。',bone,'',1)
}
function stepGroup(i){
 const a=i===step;
 return B('s'+i,steps[i],81+i*126,558,119,142,G(0,-5,i===1?'<g class="motion" id="movingTray">'+stepArt(i)+'</g>':stepArt(i),.52)+
 (a?brush(0,48,101,43,r):'')+T(0,56,22,steps[i],a?bone:fg,'',1),`aria-pressed="${a}"`)
}
function flow(){
 return repeat(3,i=>G(144+i*126,546,line('M-13 0H11M5 -6L11 0L5 6',brass,2.8)))+'<g id="steps">'+steps.map((_,i)=>stepGroup(i)).join('')+'</g><g id="explain"></g>'
}
function explainStep(){
 const t=$('#explain');if(!t)return;
 const phrases=['竹匾刷水撒粉，手搓 0.5–1 mm 丸模。','摇至丸圆','清水盖面，细粉封面，丸色匀净。','簸箕摊薄日晒，或入土炕烘房。'];
 t.innerHTML=arrive(brush(270,666,457,55,'#fff8e7')+T(270,674,21,phrases[step],ink))+
 navX.map((x,i)=>G(x,745,`<g id="beat${i}">`+brush(0,0,137,50)+T(0,10,26,['四团','两撞','一翻身'][i],bone,'kai',2)+'</g>'+repeat([4,2,1][i],n=>`<circle id="beat${i}dot${n}" cx="${(n-([4,2,1][i]-1)/2)*21}" cy="43" r="5.1" fill="#c6a477"/>`))).join('')+
 B('play','重播口诀',270,835,211,58,T(0,6,19,step===1?'↻  重播口诀':'↻  观看成型口诀',fg));
}
function experience(){
 return `<g transform="translate(26 490) scale(.41)" clip-path="url(#dryLeft)"><use href="#dry"/></g>
 <g transform="translate(-33 490) scale(.41)" clip-path="url(#dryRight)"><use href="#dry"/></g>`+
 T(135,707,24,'簸箕摊薄日晒',red,'kai',1)+T(405,707,24,'土炕烘房干燥',red,'kai',1)+
 ['眼看','手摸','口尝'].map((t,i)=>arrive(G(navX[i],761,dot(-29,0,26,'#ecd6aa')+dot(-29,0,23,bone)+G(-29,0,senseIcon(i),.52)+T(24,8,23,t,fg,'kai',1)),80*i)).join('')+
 brush(270,826,430,48)+T(270,833,20,'凭经验判定成色，没有量化标准',bone)
}
function mnemonic(){run++;timers.forEach(clearTimeout);timers=[];explainStep();if(step!==1)return;
 const seq=[0,0,0,0,1,1,2];const version=run;
 seq.forEach((n,k)=>{const go=()=>{
 if(version!==run)return;
 const b=$('#beat'+n),p=$('#beat'+n+'dot'+(k-[0,4,6][n]));
 if(!b||!p)return;
 p.setAttribute('fill','url(#pill)');p.setAttribute('r',6.6);
 for(let l=0;l<=2;l++)$('#beat'+l+' use').setAttribute('fill',l===n?r:ink);
 if(!reduced){
 const moving=$('#movingTray');
 if([0,4,6].includes(k))moving.setAttribute('class','motion motion'+n);
 b.classList.remove('playing');void b.getBoundingClientRect();b.classList.add('playing')}
 };
 if(reduced)go();else timers.push(setTimeout(go,290+530*k));
 });

}
const stageLabels=['源起','汇流','提速','智造'];
const legends=['竹匾上的手工时代','公私合营与半机械化','工艺现代化的三级跳','从联动线到智慧工厂'];
const sections=[topics,['合营并厂','器具换代','最早定量'],['研发立品','制丸改法','关键一跃'],['首创联动','精密升级','智慧产线']];
const photos={
  tools:'assets/tools.webp',factory:'assets/factory.webp',workshop:'assets/workshop.webp',
  line:'assets/line.webp',xiaoke:'assets/xiaoke.webp',zishen:'assets/zishen.webp'
};
const introductions=[
 null,
 ['tools','传统制药器具 · 示意图','三厂公私合营，制丸从药铺走进厂房。','转动的铜锅取代了手中的竹匾，','药粉仍靠滚动一层层附在丸模上。'],
 ['workshop','包衣锅机械化泛丸车间','新品上市、制丸改法、干燥提速。','二十年间，丸剂生产逐步走向现代化，','湿丸的干燥时间从小时缩短到分钟。'],
 ['line','丸剂机械制丸生产线','联动线把分散的设备连成一条生产线。','智慧工厂把经验转化为参数，','质量控制从事后检验走向在线拦截。']
];
function picture(key,x,y,w,h,fit='meet'){
  return `<image x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" href="${photos[key]}" preserveAspectRatio="xMidYMid ${fit}" class="photoFade"/>`;
}
function intro(){
  const [key,caption,...lines]=introductions[stage];
  return G(270,566,`<g clip-path="url(#photo17)">${picture(key,0,0,344,180,'slice')}</g>`+
    line('M-172 88V-60Q-172-89-145-89H145Q172-89 172-60V88Z',tan,2))+
    T(270,683,18,caption,fg,'',1,500)+divider(270,708,185)+
    lines.map((s,i)=>T(270,751+37*i,22,s)).join('');
}
function choices(items,y=495){
  const span=480/items.length;
  return items.map((s,i)=>{
    const on=pick===i;
    return B('pick'+i,s,30+span*(i+.5),y,span-4,64,
      R(-span/2+7,-24,span-14,48,24,on?ink:bone,on?ink:brass,1.6)+
      T(0,8,21,s,on?bone:ink,'',.8,600),`aria-pressed="${on}"`);
  }).join('');
}
function band(s,y=817){
  return brush(270,y,454,53,ink)+T(270,y+7,20,s,bone,'',.5);
}
function heading(s,y=498){
  return T(270,y,25,s,red,'kai',1.4)+divider(270,y+20,180);
}
function routeArrow(x,y){
  return G(x,y,line('M-30 0H27M13-10L27 0L13 10',tan,3)+dot(-26,0,5));
}
function factory(){
  const dates=['1956','1961'];
  return picture('factory',270,562,476,177)+
    T(270,665,16,'从药铺到厂房 · 场景示意',fg,'',1,500)+
    line('M38 735H502',tan,2)+
    dates.map((s,i)=>B('pick'+i,s+'年',150+240*i,730,223,106,
      T(0,-8,37,s+' 年',pick===i?red:fg,'song')+dot(0,5,10,bone)+dot(0,5,pick===i?8:5,pick===i?'url(#pill)':brass)+
      T(0,42,21,['三厂并立','磨粉独立成厂'][i],pick===i?red:fg),`aria-pressed="${pick===i}"`)).join('')+
    arrive(band(['公私合营，三家药厂并立。','磨粉独立成厂，丸剂由作坊转入厂房。'][pick],825));
}
function equipment(){
  const hot=pick===1;
  const before=hot?G(140,665,stepArt(3),.94):U('hero',130,650,.415);
  const after=hot?U('fan17',397,622)+repeat(3,i=>G(397,706+i*9,line('M-69 0q15 -8 34 0t34 0t34 0t34 0',red,2))):G(398,675,'<use href="#machine0"/><use href="#copperWork"/>',.31);
  return choices(['泛丸器具','干燥方式'])+arrive(before+routeArrow(270,637)+after+
    T(141,761,21,hot?'日晒或土炕烘房':'手工竹匾')+T(397,761,21,hot?'热风烘房':'铜制泛丸锅')+
    band(hot?'干燥方式升级为热风烘房。':'铜锅转动泛丸，也称“包衣球”。'));
}
function counting(){
  const n=12;
  const dots=repeat(n,i=>{
    const x=171+i%4*66,y=565+Math.floor(i/4)*64;
    const on=i<tally;
    return dot(x,y,23,on?'url(#pill)':'url(#gilt17)')+
      `<circle cx="${x}" cy="${y}" r="23" fill="none" stroke="${on?r:brass}" stroke-width="1.6"/>`+
      T(x,y+7,19,String(i+1),on?bone:ink);
  });
  return heading('查数计量起模法')+
    B('board','点按逐粒计数',270,632,326,184,G(-270,-632,dots))+
    T(270,763,21,'已计 '+tally+' 粒（示意）')+
    B('count','逐粒计数',145,819,216,65,brush(0,0,183,50)+T(0,8,21,tally===n?'重新计数':'点按数一粒',bone))+
    B('auto','演示查数计量',395,819,220,65,brush(0,0,181,50,r)+T(0,8,21,auto?'暂停演示':'自动演示',bone));
}
function products(){
  const product=[['xiaoke','消渴丸','1981'],['zishen','滋肾育胎丸','1983']][pick];
  return choices(['1981 · 消渴丸','1983 · 滋肾育胎丸'])+
    arrive(picture(product[0],270,643,304,201)+
      T(270,771,17,'产品包装示意',fg,'',1,500)+band(product[2]+' 年，'+product[1]+'上市。'));
}
function methods(){
  const screw=repeat(6,i=>line('M'+(48+i*23)+' 582l18 52','#db933e',10));
  const honey=R(31,567,182,81,15,ink)+R(38,578,167,60,9,'#f5d8a0')+screw+
    line('M214 609H324','#d98c4a',17)+[575,644].map(y=>G(337,y,dot(0,0,33,ink)+dot(0,0,26,'url(#gilt17)')+
    '<g class="fan">'+repeat(6,i=>`<path d="M0 -9V-26" transform="rotate(${60*i})" stroke="#83481d" stroke-width="4"/>`)+'</g>'+dot(0,0,7,ink))).join('')+
    repeat(3,i=>dot(397+i*39,622,15))+T(122,696,20,'螺旋挤条')+T(337,716,20,'制丸刀轮')+T(441,696,20,'蜜丸');
  return choices(['蜜丸 · 塑制法','水丸 · 机械泛制'])+
    arrive((pick?picture('workshop',270,637,361,196):honey)+
      T(270,767,24,pick?'水丸改用机械泛制':'蜜丸改用塑制法',red,'kai',1)+
      band(pick?'1985 年，机械带动泛丸锅转动。':'1985 年，药料挤成条，再经刀轮成丸。'));
}
function leap(){
  const [before,after,fraction,caption]=pick?
    ['100 分钟','50 分钟',.5,'溶散时间缩短一半。']:['10 小时','10 分钟',1/60,'600 分钟缩短至 10 分钟。'];
  return choices(['湿丸干燥','溶散时间'])+
    arrive(T(270,575,26,'1997 年 · 微波干燥灭菌线',red,'kai',1)+
      ['原工艺','升级后'].map((s,i)=>{
        const y=641+i*93;
        return T(102,y,22,s)+T(389,y,31,i?after:before,i?red:fg)+
          R(54,y+19,432,14,7,'#d2b99266')+
          '<g class="growBar">'+R(54,y+19,i?432*fraction:432,14,4,i?r:ink)+'</g>';
      }).join('')+band(caption));
}
const stations=[
 ['混合','槽形混合机','药粉与蜜水混合'],
 ['炼药','炼药机','将混合药料制成软材'],
 ['制丸','制丸机 × 3','出条、切搓，制成丸粒'],
 ['包衣打底','倾倒式抛光机','为丸粒包衣打底'],
 ['湿丸筛选','湿丸滚筒筛','湿丸分级'],
 ['干燥','微波干燥机 × 2','湿丸经微波干燥成干丸'],
 ['干丸选丸','干丸滚筒筛','筛选干丸'],
 ['包装','智能包装设备','包装工序接入联动线']
];
const symbols=[
 'M-23 -15Q-20 18 0 18Q20 18 23 -15ZM0 -22V6M-9 2L9 5',
 'M-24 13L-11 -4Q0 -17 11 -4L24 13ZM-18 -18H18',
 'M-21 -8a10 10 0 1 0 20 0a10 10 0 1 0 -20 0M1 -8a10 10 0 1 0 20 0a10 10 0 1 0 -20 0M-14 12H14',
 'M-20 -12Q0 -23 20 -12Q0 0 -20 -12Q-18 23 0 19Q18 23 20 -12',
 'M-23 -15H23L15 14H-15ZM-18 -5H18M-15 4H15',
 'M-23 -16H23V16H-23ZM-10 -9q-6 5 0 10t0 10M0 -9q-6 5 0 10t0 10M10 -9q-6 5 0 10t0 10',
 'M-20 -13H20L13 2H-13ZM-11 12h1M0 12h1M11 12h1',
 'M-19 -12L0 -20L19 -12V10L0 20L-19 10ZM-19 -12L0 -2L19 -12M0 -2V20'
];
function linked(){
  const path='M81 546H459V657H81';
  return T(270,486,22,'2008 年 · 中药机制丸联动生产线建成',red)+
    line(path,tan,2)+[144,270,396].map(x=>G(x,546,line('M-5 -6L3 0L-5 6'))+G(x,657,line('M5 -6L-3 0L5 6'))).join('')+
    line('M453 603l6 8 6-8')+
    stations.map(([name,equip],i)=>{
      const active=i===pick;
      const x=81+(i<4?i:7-i)*126,y=i<4?546:657;
      return B('pick'+i,name+'，'+equip,x,y+13,119,104,
        dot(0,-13,31,active?r:ink)+G(0,-13,line(symbols[i],bone,3),.88)+
        T(0,44,20,name,active?red:fg,'',0,700),`aria-pressed="${active}"`);
    }).join('')+divider(270,729,310)+
    arrive(T(270,771,24,(pick+1)+' / 8   '+stations[pick][1],red)+T(270,805,21,stations[pick][2]))+
    B('next','下一道工序',270,843,240,49,T(0,6,18,pick===7?'回到混合  ↻':'下一道工序  ›',fg));
}
function coating(){
  const cut=pick===1;
  const body=dot(205,640,94,'url(#glass17)')+dot(205,640,cut?81:0,'url(#core17)')+
    line('M136 602Q154 571 187 562','#fff9ed',6,.85)+
    line('M269 574L311 549H406',tan,2)+dot(269,574,5)+T(378,585,22,'薄膜层')+
    (cut?line('M209 642L312 685H421',tan,2)+dot(209,642,5)+T(375,672,22,'丸芯'):'');
  return choices(['包衣外观','剖面示意'])+
    arrive(body+T(270,767,18,'结构示意 · 非实际比例',fg,'',1,500))+
    T(270,807,23,'2012 年，自主研发的中药丸剂',red)+T(270,838,23,'无孔薄膜包衣技术实现产业化。',red);
}
function smart(){
  const measures=[['产能','+148%','产能提升 148%'],['人均效率','约 3 倍','人均效率约为原来的 3 倍'],['人力成本','−74%','人力成本降低 74%']];
  return heading('2023 年 · 三期智慧工厂投产')+
    measures.map(([name,value],i)=>{
      const on=pick===i;
      return B('pick'+i,name+value,navX[i],646,162,195,
        dot(0,-12,72,on?ink:bone)+
        `<circle cy="-12" r="75" stroke="${on?r:brass}" stroke-width="2" fill="none" stroke-dasharray="151 5 62 8"/>`+
        T(0,-1,32,value,on?bone:r,'',0,700)+T(0,91,23,name,on?red:fg),
        `aria-pressed="${on}"`);
    }).join('')+arrive(band(measures[pick][2],802));
}
const exhibits=[[history,flow,experience],[factory,equipment,()=>'<g id="counter">'+counting()+'</g>'],[products,methods,leap],[linked,coating,smart]];


let stage=-1,pick=0,tally=0,auto=false;
let timer,zoom=false,portrait=false,compact=false;
const sectionStart=[0,540,540,1080];
const centres=[270,680,940,1350];
function stencil(i){
  const base=i===0?'baseOrigin':'base'+(i-1);
  const mark='title05';
  const size=i===0?.55:1;
  return `<g class="btn" role="button" data-id="open${i}" aria-label="${stageLabels[i]}，${legends[i]}" tabindex="0">
    <rect class="hit" fill="transparent" rx="25"/>
    <g class="lift">${U(base,0,i===0?-10:0,size)}</g>
    <g class="caption"><g class="inkpad" transform="scale(.535 .602) translate(0 -266)"><use href="#${mark}"/></g>
    ${T(0,3,35,stageLabels[i],bone,'kai',3,700)}
    ${T(0,27,17,legends[i],bone,'',1,650)}
    </g></g>`;
}
$('#entries').innerHTML=stageLabels.map((_,i)=>stencil(i)).join('');
function place(i,x,y,f,labelY,labelSize,hitWidth,top,bottomY,show=true){
  const node=$('[data-id="open'+i+'"]');
  node.style.display=show?'':'none';
  node.setAttribute('aria-expanded',i===stage);
  node.querySelector('.lift').style.transform=`translate(${x}px,${y}px) scale(${f})`;
  node.querySelector('.caption').style.transform=`translate(${x}px,${labelY}px) scale(${labelSize})`;
  const hit=node.querySelector('.hit');
  for(const [attr,val] of Object.entries({x:x-hitWidth/2,y:top,width:hitWidth,height:bottomY-top})){
    hit.setAttribute(attr,val);
  }
}
function drawPath(path,count,seconds){
  return `<path d="${path}" stroke="var(--light)" stroke-dasharray="2 11" stroke-linecap="round" stroke-width="2.6" fill="none" opacity=".53"/>`+
   repeat(count,i=>`<circle r="${i%2?5:7}" fill="url(#pill)"><animateMotion path="${path}" dur="${seconds}s" begin="-${i*seconds/count}s" repeatCount="indefinite"/></circle>`);
}
function track(){
  if(stage>=0)return '';
  if(portrait)return drawPath('M150 340Q300 261 450 340M150 721Q300 640 450 721',5,12);
  return drawPath('M410 478 C501 356 574 436 683 449 Q820 515 952 449 C1106 402 1177 352 1350 449',10,25);
}
function switcher(x,y,width){
  const gap=width/4;
  return G(x,y,stageLabels.map((name,i)=>B('jump'+i,name,(i+.5)*gap,0,gap-1,67,
    R(-gap/2+5,-24,gap-10,48,24,i===stage?r:bone,i===stage?r:tan,1.4)+
    T(0,8,23,name,i===stage?bone:ink,'kai',1),`aria-pressed="${i===stage}"`)).join(''));
}
function displayTools(){
  if(portrait||compact){
    $('#tools').innerHTML=stage>=0?switcher(28,49,514):'';
    return;
  }
  const expand=line('M-13-4V-13H-4 M5-13H13V-4 M13 4V13H5 M-4 13H-13V4',fg,2.5);
  const seams=line('M-15-11H15V11H-15Z M-5-11V11M5-11V11',frame.classList.contains('guides')?bone:fg,2.4);
  const small=(k,label,x,face,on=false)=>B(k,label,x,45,60,61,(on?dot(0,0,23,ink):'')+face);
  $('#tools').innerHTML=zoom?B('zoom','返回整屏',481,51,151,74,smallTag('返回整屏',122)):
    (stage>=0?B('zoom','放大阅读',1304,45,132,58,T(0,6,18,'放大阅读')):'')+
    B('bg','切换背景',1412,45,84,58,T(0,6,18,['暖光','白底','黑底'][bg]))+
    small('guides','拼缝参考',1486,seams,frame.classList.contains('guides'))+
    (document.documentElement.requestFullscreen?small('full','全屏',1554,expand):'');
}
function layout(){
  const ratio=innerWidth/innerHeight;
  portrait=ratio<.99;
  compact=!portrait&&innerHeight<560&&innerWidth<1250;
  if(stage<0||portrait||compact)zoom=false;
  const focus=(portrait||compact||zoom)&&stage>=0;
  const wide=focus&&compact;
  const w=wide?1130:focus||portrait?570:1620;
  const h=wide?605:portrait&&stage<0?1060:960;
  const unit=Math.min(innerWidth/w,innerHeight/h);
  frame.style.width=w*unit+'px';
  frame.style.height=h*unit+'px';
  frame.classList.toggle("central",!focus&&(stage===1||stage===2));
  art.setAttribute('viewBox',`0 0 ${w} ${h}`);
  $('#name').style.transform=portrait?'translate(285px,104px) scale(1.29)':stage===1||stage===2?'translate(810px,74px) scale(.86)':'translate(810px,120px) scale(1.32)';
  $('#name').style.display=focus?'none':'';
  $('#guides').style.visibility=portrait||focus?'hidden':'';
  $('#trail').innerHTML=track();
  const middle=stage===1||stage===2;
  centres.forEach((x,i)=>{
    if(focus){
      if(wide)place(i,280,284,1.14,473,1.3,425,100,555,i===stage);
      else place(i,285,225,.7,333,1,329,93,390,i===stage);
    }else if(portrait){
      const row=i<2?0:382;
      place(i,145+280*(i%2),365+row,i===0?.72:.86,496+row,1.03,271,178+row,552+row);
    }else if(middle&&(i===1||i===2)){
      const selected=i===stage;
      place(i,x,243,selected?.68:.54,339,selected?1:.86,242,118,393);
    }else if(i===stage){
      place(i,x,214,i===0?.88:.82,341,1,360,38,399);
    }else{
      place(i,x,448,1,608,i===0?1.11:1,i===0?360:i===3?310:248,237,665);
    }
  });
  content.setAttribute('transform',wide?'translate(565 -360)':focus?'translate(15 0)':stage<0?'translate(0 0)':'translate('+sectionStart[stage]+' 0)');
  displayTools();
}
function mainMenu(){
  const y=418;
  return sections[stage].map((s,i)=>B('t'+i,s,navX[i],y,160,71,
    brush(0,0,147,54,i===state?r:ink)+T(0,9,25,s,bone,'kai',1)+
    (i===state?line('M-36 36H-9M9 36H36',brass,1.8)+dot(0,36,4.5):''),
    `aria-pressed="${i===state}"`)).join('');
}
function drawContent(){
  if(stage<0){
    const x=portrait?285:810,y=portrait?991:789;
    content.innerHTML=G(x,y,divider(0,-34,178)+T(0,11,portrait?23:22,'轻触图标，探索制丸演变',fg,'',1,500));
    return;
  }
  const panel=state<0?(stage===0?menu():intro()):exhibits[stage][state]();
  content.innerHTML=mainMenu()+arrive(panel,20)+bottom();
  if(stage===0&&state===1)mnemonic();
}
function render(section=-1){
  run++;
  timers.forEach(clearTimeout);
  timers=[];
  clearInterval(timer);
  auto=false;
  tally=0;
  state=section;
  pick=0;
  step=1;
  layout();
  drawContent();
}
function switchStage(i){
  stage=stage===i?-1:i;
  render(stage<0?-2:-1);
}
function countOne(){
  tally=tally===12?1:tally+1;
  if(tally===12){
    clearInterval(timer);
    auto=false;
  }
  $('#counter').innerHTML=counting();
}
function action(el){
  const button=el.closest('.btn');
  if(!button)return;
  const k=button.dataset.id==='board'?'count':button.dataset.id;
  const index=Number(k.slice(-1));
  if(k.startsWith('open'))return switchStage(index);
  if(k.startsWith('jump')){stage=index;return render()}
  if(k==='close')return switchStage(stage);
  if(k==='back')return render();
  if(/^t[012]$/.test(k))return render(index);
  if(k.startsWith('pick')||k==='next'){
    pick=k==='next'?(pick+1)%8:index;
    return drawContent();
  }
  if(k==='auto'||k==='count'){
    clearInterval(timer);
    if(k==='count'){auto=false;return countOne()}
    auto=!auto;
    if(auto){
      if(tally===12)tally=0;
      timer=setInterval(countOne,420);
    }
    $('#counter').innerHTML=counting();
    return;
  }
  if(k==='play'||/^s[0123]$/.test(k)){
    step=k==='play'?1:index;
    $('#steps').innerHTML=steps.map((_,i)=>stepGroup(i)).join('');
    return mnemonic();
  }
  if(k==='zoom'){zoom=!zoom;layout();return}
  if(k==='bg'){
    bg=(bg+1)%3;
    frame.classList.toggle('white',bg===1);
    frame.classList.toggle('dark',bg===2);
  }
  if(k==='guides')frame.classList.toggle('guides');
  if(k==='full'){
    if(document.fullscreenElement)document.exitFullscreen();
    else document.documentElement.requestFullscreen().catch(()=>{});
  }
  displayTools();
}
art.addEventListener('click',event=>action(event.target));
document.addEventListener('keydown',event=>{
  if(event.repeat)return;
  if(event.key==='Escape'&&stage>=0){
    if(zoom){zoom=false;layout()}
    else if(state>=0)render();
    else switchStage(stage);
  }
  if(['Enter',' '].includes(event.key)){event.preventDefault();action(event.target)}
  if(['1','2','3','4'].includes(event.key))switchStage(Number(event.key)-1);
});
window.addEventListener('resize',()=>{
  layout();
  if(stage<0)drawContent();
});
render(-2);
if(reduced)art.pauseAnimations();

