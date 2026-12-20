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
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const navX=[102,270,438];
function smallTag(t,w=180){
 return R(-w/2,-23,w,46,23,bone,'#aa8b61',1.5)+T(0,7.5,20,t,ink,'',.5,550)
}
const stageLabels=['源起','汇流','提速','智造'];
const legends=['竹匾上的手工时代','公私合营与半机械化','工艺现代化的三级跳','从联动线到智慧工厂'];
const sections=[topics,['合营并厂','器具换代','最早定量'],['研发立品','制丸改法','关键一跃'],['首创联动','精密升级','智慧产线']];
function createZone(zone){
const panel=$("#p"+zone);let state=-1,step=1,run=0,timers=[],stage=-1,pick=0;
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
const shops=['黄中璜','保滋堂','贵宁堂马伯良'], years=[1662,1669,1820];
const halls=['assets/hall0.webp','assets/hall1.webp','assets/hall2.webp'];
function history(){
 const strip=line('M53 505H487',tan,1.8)+navX.map((x,i)=>{
   const active=pick===i;
   return B('pick'+i,years[i]+'年 '+shops[i],x,505,164,93,
    T(0,-11,27,years[i]+' 年',active?red:fg,'song',1)+dot(0,0,9,bone)+dot(0,0,active?7:4,active?'url(#pill)':brass)+
    (active?brush(0,28,155,39,r):'')+T(0,36,21,shops[i],active?bone:fg,'kai',1),'aria-pressed="'+active+'"');
 }).join('');
 const top=[100,98,91][pick];
 const shop=`<image href="${halls[pick]}" width="500" height="200" x="-250" y="-100" preserveAspectRatio="xMidYMid meet"/>`+
   G(0,top-100,R(-55,-11,110,22,1,'#172739','#e6b85f',1.6)+R(-52,-9,104,18,1,'none','#be9053',.6)+T(0,5.5,15,shops[pick],'#ffe7a3','kai',pick===2?.6:3));
 return strip+B('another','下一家老号',270,662,500,200,shop)+
   T(270,788,16,'门面为艺术示意  ·  轻触画面看下一家',fg,'',1,500)+band('前店后作坊，膏丹丸散手工制售。',828);
}
function counting(){
 const n=pick?6:12,cols=n/2,dist=pick?37:22;
 const pile=`<path d="M-47 0 Q-38 -4 -24 -12 Q-8 -29 2 -27 T24 -16 L47 0" fill="#ce8a3b" stroke="#9e5925" stroke-width="2"/>`+
 repeat(21,i=>dot(Math.sin(i*37)*(12+i),-19+i*.9,1.9,'#ffe3aa'))+
 `<path d="M-55 0 Q-39 29 0 29 T55 0Z" fill="#faefce" stroke="#174260" stroke-width="3"/>
 <path d="M-49 6 Q0 15 49 6 M-23 29H23" stroke="#205775" fill="none" stroke-width="4"/>`;
 function bed(x,core){
  return G(x,663,`<ellipse rx="78" ry="53" fill="#e6b672" stroke="#a5723a" stroke-width="2"/><ellipse rx="73" ry="48" fill="#ffefcf" stroke="#c39456" stroke-width="1.7"/>`+
   repeat(n,i=>{
    const px=(i%cols-(cols-1)/2)*dist,py=(i<cols?-1:1)*(pick?18:14);
    return G(px,py,`<g class="${core?'seed':'grown'}" style="--i:${i}">`+dot(0,0,core?6:pick?13:10.3,core?'url(#gilt17)':'url(#core17)')+'</g>');
   }));
 }
 const arrow=G(146,662,line('M-11 0H11M4 -6L11 0L4 6',tan,2.6))+G(338,662,line('M-11 0H11M4 -6L11 0L4 6',tan,2.6));
 return T(270,488,26,'查数计量起模法',red,'kai',2)+T(270,522,20,'同一份药粉，做大丸还是小丸？')+
 choices(['做小丸','做大丸'],565)+G(71,663,pile)+arrow+bed(243,true)+bed(433,false)+
 T(71,746,20,'药粉等量')+T(243,746,20,'起 '+n+' 个丸模',red)+T(433,746,21,'制 '+n+' 粒'+(pick?'大丸':'小丸'))+
 band(pick?'丸子越大，预估粒数越少，丸模也越少。':'丸子越小，预估粒数越多，丸模也越多。',790)+
 T(270,843,15,'丸模是药丸的内芯，按预估粒数起模。粒数仅作示意。',fg,'',.5,500);
}
function methods(){
 const tabs=choices(['蜜丸 · 塑制法','水丸 · 机械泛制']);
 if(pick)return tabs+arrive(picture('workshop',270,637,361,196)+T(270,767,24,'水丸改用机械泛制',red,'kai',1)+band('1985 年，机械带动泛丸锅转动。'));
 const metal='url(#gilt17)',steel='#16435d';
 const screw=`<clipPath id="barrel"><rect x="44" y="591" width="154" height="58" rx="7"/></clipPath>`+
 `<path d="M54 543H142L114 588H82Z" fill="#d5b16d" stroke="${steel}" stroke-width="4"/>`+
 line('M54 543H142',steel,8)+R(32,580,178,80,13,steel)+R(44,591,154,58,6,'#f7dbab')+
 line('M45 620H203','#995936',15)+
 `<g clip-path="url(#barrel)"><g id="helix">`+repeat(9,i=>line('M'+(i*26)+' 593q23 26 15 55','#ba6926',11)+line('M'+(i*26-2)+' 593q23 26 15 55','#ffbf5d',5))+'</g></g>'+
 `<path d="M203 585L235 607V633L203 655Z" fill="#ce9855" stroke="${steel}" stroke-width="4"/>`+
 repeat(2,i=>dot(53+i*135,654,3,bone)+dot(53+i*135,586,3,bone));
 function wheel(y,id){
  return G(304,y,dot(0,0,40,steel)+dot(0,0,36,metal)+`<g id="${id}">`+repeat(8,i=>`<g transform="rotate(${45*i})">`+
    line('M0 -16V-36','#78431e',5)+line('M2 -17V-34','#ffe6a6',2)+'</g>')+
    dot(0,0,13,ink)+line('M-5 0H5',bone,3)+'</g>');
 }
 const bowl=`<ellipse cx="444" cy="708" rx="61" ry="14" stroke="${steel}" stroke-width="3" fill="#eacb90"/>`+
 repeat(4,i=>dot(412+i*21,705+(i%2)*3,10,'url(#core17)'));
 return tabs+`<g id="machine20">`+screw+
 `<g id="rope"><rect x="234" y="611" width="103" height="18" rx="7" fill="#ae4728"/><path d="M235 615H330" stroke="#f29a48" stroke-width="4" stroke-linecap="round"/></g>`+
 wheel(577,'topWheel')+wheel(663,'lowWheel')+bowl+
 `<g id="drop">`+dot(0,0,11,'url(#core17)')+'</g>'+
 `<path d="M383 708Q444 731 505 708Q493 744 444 744T383 708Z" fill="#fcf2ce" stroke="${steel}" stroke-width="3"/>`+
 line('M394 720Q444 738 494 720',brass,3)+line('M423 745H465',steel,5)+'</g>'+
 T(125,705,22,'螺旋挤条')+T(304,738,22,'制丸刀轮')+T(444,776,21,'蜜丸')+
 B('pause','暂停或继续演示',142,766,190,58,'<g id="motionLabel"></g>')+
 band('1985 年，药料挤成条，经刀轮制成蜜丸。',827);
}
let frameId=0,elapsed=0,running=false;
function startHoney(){
 const parts=['helix','rope','topWheel','lowWheel','drop','motionLabel'].map(id=>panel.querySelector('#'+id));
 const [helix,rope,top,low,drop,label]=parts;
 const transform=(node,value)=>node.setAttribute('transform',value);
 elapsed=reduced?1720:0;
 let last;
 function paint(){
   const u=(elapsed-1080)/1050,p=u-Math.floor(u);
   transform(helix,'translate('+26*((elapsed/525)%1)+' 0)');
   const feed=elapsed<1080?elapsed/1080:Math.min(1,.78+p*.25);
   transform(rope,'translate(234 0) scale('+feed+' 1) translate(-234 0)');
   transform(top,'rotate('+(-45*u)+')');
   transform(low,'rotate('+(45*u)+')');
   let x,y;
   if(p<.57){const t=p/.57;x=337+79*t;y=620+82*t*t}
   else if(p<.86){const t=(p-.57)/.29;x=416+30*t;y=702-92*t*(1-t)}
   else{const t=(p-.86)/.14;x=446+10*t;y=702-23*t*(1-t)+12*t}
   transform(drop,'translate('+x+' '+y+')');
   drop.style.opacity=u<0?0:Math.min(1,(1-p)*15);
 }
 function loop(now){
  if(!running)return;
  elapsed+=last===undefined?0:Math.min(65,now-last);
  last=now;paint();frameId=requestAnimationFrame(loop);
 }
 toggleHoney=()=>{
   running=!running;cancelAnimationFrame(frameId);last=undefined;
   label.innerHTML=smallTag(running?'Ⅱ  暂停演示':'▷  继续演示',165);
   if(running)frameId=requestAnimationFrame(loop);
 };
 paint();running=reduced;toggleHoney();
}
let toggleHoney;



function stepGroup(i){
 const a=i===step;
 return B('s'+i,steps[i],81+i*126,558,119,142,G(0,-5,i===1?'<g class="motion" id="movingTray">'+stepArt(i)+'</g>':stepArt(i),.52)+
 (a?brush(0,48,101,43,r):'')+T(0,56,22,steps[i],a?bone:fg,'',1),`aria-pressed="${a}"`)
}
function flow(){
 return repeat(3,i=>G(144+i*126,546,line('M-13 0H11M5 -6L11 0L5 6',brass,2.8)))+'<g id="steps">'+steps.map((_,i)=>stepGroup(i)).join('')+'</g><g id="explain"></g>'
}
function explainStep(){
 const t=panel.querySelector('#explain');if(!t)return;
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
 const b=panel.querySelector('#beat'+n),p=panel.querySelector('#beat'+n+'dot'+(k-[0,4,6][n]));
 if(!b||!p)return;
 p.setAttribute('fill','url(#pill)');p.setAttribute('r',6.6);
 for(let l=0;l<=2;l++)panel.querySelector('#beat'+l+' use').setAttribute('fill',l===n?r:ink);
 if(!reduced){
 const moving=panel.querySelector('#movingTray');
 if([0,4,6].includes(k))moving.setAttribute('class','motion motion'+n);
 b.classList.remove('playing');void b.getBoundingClientRect();b.classList.add('playing')}
 };
 if(reduced)go();else timers.push(setTimeout(go,290+530*k));
 });

}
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
function products(){
  const product=[['xiaoke','消渴丸','1981'],['zishen','滋肾育胎丸','1983']][pick];
  return choices(['1981 · 消渴丸','1983 · 滋肾育胎丸'])+
    arrive(picture(product[0],270,643,304,201)+
      T(270,771,17,'产品包装示意',fg,'',1,500)+band(product[2]+' 年，'+product[1]+'上市。'));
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
  const path='M81 546H459V579M459 608V657H81';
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


function mainMenu(){
  const y=418;
  return sections[stage].map((s,i)=>B('t'+i,s,navX[i],y,160,71,
    brush(0,0,147,54,i===state?r:ink)+T(0,9,25,s,bone,'kai',1)+
    (i===state?line('M-36 36H-9M9 36H36',brass,1.8)+dot(0,36,4.5):''),
    `aria-pressed="${i===state}"`)).join('');
}
function stop(){
 run++;timers.forEach(clearTimeout);timers=[];
 cancelAnimationFrame(frameId);running=false;toggleHoney=null;
}
function draw(){
 stop();
 if(stage<0){panel.replaceChildren();return}
 const scene=state<0?(stage===0?menu():intro()):exhibits[stage][state]();
 panel.innerHTML=mainMenu()+arrive(scene,20)+bottom();
 if(stage===0&&state===1)mnemonic();
 if(stage===2&&state===1&&!pick)startHoney();
}
function render(section=-1){
 state=section;pick=0;step=1;draw();
}
function open(i){
 if(i===stage)return;
 stage=i;render();
}
function act(k){
 const n=Number(k.slice(-1));
 if(k==='back')return render();
 if(/^t[012]$/.test(k))return render(n);
 if(k.startsWith('pick')||k==='next'||k==='another'){
   pick=k==='next'?(pick+1)%8:k==='another'?(pick+1)%3:n;
   return draw();
 }
 if(k==='pause')return toggleHoney?.();
 if(k==='play'||/^s[0123]$/.test(k)){
   step=k==='play'?1:n;
   panel.querySelector('#steps').innerHTML=steps.map((_,i)=>stepGroup(i)).join('');
   mnemonic();
 }
}
return {panel,open,act,get stage(){return stage},get state(){return state},get pick(){return pick}};
}
const zones=[0,1,2].map(createZone),zoneOf=[0,1,1,2];
const isOpen=i=>zones[zoneOf[i]].stage===i;
let stage=-1,portrait=false,compact=false,zoom=false,bg=0,overview=false;

const centres=[270,680,940,1350];
function stencil(i){
  const base=i===0?'baseOrigin':'base'+(i-1);
  const mark='title05';
  const size=i===0?.55:1;
  return `<g class="btn" role="button" data-id="open${i}" aria-label="${stageLabels[i]}，${legends[i]}" tabindex="0">
    <rect class="hit" fill="transparent" rx="25"/>
    <g class="lift">${U(base,0,i===0?-10:0,size)}</g>
    <g class="caption"><g class="inkpad" transform="scale(.535 .602) translate(0 -266)"><use href="#${mark}"/></g>
    <g class="sequence" transform="translate(53 -9) rotate(3)">
<rect x="-11" y="-12.3" width="22" height="24.6" rx="2.8" fill="#ce402d" stroke="#ffd492" stroke-width=".65"/>
<rect x="-9.4" y="-10.6" width="18.8" height="21.2" rx="1.6" fill="none" stroke="#ffe0ab" stroke-width=".6"/>
${T(0,5.8,16,['壹','贰','叁','肆'][i],'#fff5d4','kai',0,700)}</g>${T(0,3,35,stageLabels[i],bone,'kai',3,700)}
    ${T(0,27,17,legends[i],bone,'',1,650)}
    </g></g>`;
}
$('#entries').innerHTML=stageLabels.map((_,i)=>stencil(i)).join('');
function place(i,x,y,f,labelY,labelSize,hitWidth,top,bottomY,show=true){
  const node=$('[data-id="open'+i+'"]');
  node.style.display=show?'':'none';
  node.setAttribute('aria-expanded',isOpen(i));
  node.querySelector('.lift').style.transform=`translate(${x}px,${y}px) scale(${f})`;
  node.querySelector('.caption').style.transform=`translate(${x}px,${labelY}px) scale(${labelSize})`;
  const hit=node.querySelector('.hit');
  for(const [attr,val] of Object.entries({x:x-hitWidth/2,y:top,width:hitWidth,height:bottomY-top})){
    hit.setAttribute(attr,val);
  }
}
function drawPath(path,count,seconds){
  return `<path d="${path}" stroke="var(--light)" stroke-dasharray="4.4 10.8" stroke-linecap="round" stroke-width="3.6" fill="none" opacity=".77"/>`+
   repeat(count,i=>`<circle r="${i%2?5:7}" fill="url(#pill)"><animateMotion path="${path}" dur="${seconds}s" begin="-${i*seconds/count}s" repeatCount="indefinite"/></circle>`);
}
function track(){
  if(!portrait&&stage>=0)return '';
  if(portrait)return drawPath('M150 340Q300 261 450 340M150 721Q300 640 450 721',5,12);
  return drawPath('M410 478 C501 356 574 436 683 449 Q820 515 952 449 C1106 402 1177 352 1350 449',10,25);
}
function switcher(x,y,width){
  const gap=width/4;
  return G(x,y,stageLabels.map((name,i)=>B('jump'+i,name,(i+.5)*gap,0,gap-1,67,
    R(-gap/2+5,-24,gap-10,48,24,i===stage?r:bone,i===stage?r:tan,1.4)+
    T(0,8,23,name,i===stage?bone:ink,'kai',1),`aria-pressed="${i===stage}"`)).join(''));
}
// 配乐和交互音各有一个总线，多触点共用同一首配乐。
let soundOn=true,musicOn=true,audioCtx,mix,musicBus,score,lastTap=-1,loadingScore=false;
const musicLevel=.245;
try{
 soundOn=localStorage.getItem('wanji-sound')!=='off';
 musicOn=localStorage.getItem('wanji-score')!=='off';
}catch{}
function soundButton(x,y,scale=1){
 const icon=`<path d="M-16 -5H-10L-2 -12V12L-10 5H-16Z" fill="${fg}"/>`+
   line(soundOn?'M3 -6Q10 0 3 6M8 -11Q21 0 8 11':'M4 -5L14 5M14 -5L4 5',fg,2.7);
 return G(x,y,B('sound',soundOn?'关闭点击音效':'开启点击音效',0,0,54,56,icon,'aria-pressed="'+soundOn+'"'),scale);
}
function musicButton(x,y,scale=1){
 const on=musicOn&&!!audioCtx;
 const graphic=`<path d="M-9 9V-10L10 -15V5M-9 -5L10 -10" fill="none" stroke="${fg}" stroke-width="3" stroke-linejoin="round"/>
 <g fill="${fg}"><ellipse cx="-13" cy="10" rx="5.6" ry="4.5"/><ellipse cx="6" cy="6" rx="5.6" ry="4.5"/></g>`+
 (!musicOn?line('M-17 -15L15 15',red,3):on?dot(16,13,3.4):`<path d="M15 0L23 5L15 10Z" fill="${red}"/>`);
 return G(x,y,B('music',on?'关闭背景音乐':'播放背景音乐',0,0,54,56,graphic,'aria-pressed="'+on+'"'),scale);
}
function setBed(){
 if(!musicBus)return;
 const now=audioCtx.currentTime;
 musicBus.gain.cancelScheduledValues(now);
 musicBus.gain.setTargetAtTime(musicOn&&!document.hidden?musicLevel:0,now,musicOn?.35:.055);
}
async function startScore(){
 if(!audioCtx||score||loadingScore||!musicOn||!window.wanjiTrack)return;
 loadingScore=true;
 try{
   const data=atob(window.wanjiTrack),bytes=new Uint8Array(data.length);
   for(let i=0;i<data.length;i++)bytes[i]=data.charCodeAt(i);
   const recording=await audioCtx.decodeAudioData(bytes.buffer);
   const player=audioCtx.createBufferSource();
   player.buffer=recording;player.loop=true;
   // 首尾各留一秒相同乐段，循环点避开压缩音频的空白帧。
   player.loopStart=1.025;player.loopEnd=97.025;
   player.connect(musicBus);
   player.start(0,player.loopStart);
   score=player;window.wanjiTrack=null;
   setBed();
 }catch(e){console.warn('背景音乐解码失败',e)}
 finally{loadingScore=false}
}
window.addEventListener('wanji-ready',startScore);
document.addEventListener('visibilitychange',setBed);
function enableAudio(){
 if(!audioCtx){
   const C=window.AudioContext||window.webkitAudioContext;
   if(!C)return;
   audioCtx=new C({latencyHint:'interactive'});
   mix=audioCtx.createGain();mix.gain.value=soundOn?.48:0;mix.connect(audioCtx.destination);
   musicBus=audioCtx.createGain();musicBus.gain.value=0;musicBus.connect(audioCtx.destination);
 }
 if(audioCtx.state!=='running')audioCtx.resume().catch(()=>{});
 startScore();
}
function toggleMusic(){
 musicOn=!musicOn||!audioCtx;
 try{localStorage.setItem('wanji-score',musicOn?'on':'off')}catch{}
 if(musicOn)enableAudio();
 setBed();layout();
}
function toggleSound(){
 soundOn=!soundOn;
 try{localStorage.setItem('wanji-sound',soundOn?'on':'off')}catch{}
 if(mix)mix.gain.setTargetAtTime(soundOn?.48:0,audioCtx.currentTime,.007);
 if(soundOn)tap('sound');
 layout();
}
// 同一音阶的木击、拨弦、瓷音和柔铃。不同阶段采用不同的入场动机。
function chime(midi,delay,duration,volume,kind){
 const now=audioCtx.currentTime+delay,hz=440*Math.pow(2,(midi-69)/12);
 const ratios=[[1,2.78,4.16],[1,2.003,3.004],[1,2.39,3.96],[1,1.501,2.001]][kind];
 ratios.forEach((ratio,i)=>{
   const osc=audioCtx.createOscillator(),gain=audioCtx.createGain();
   const pitch=hz*ratio,end=now+duration*[1,.69,.4][i];
   osc.frequency.setValueAtTime(pitch*(kind===0?1.065:1.008),now);
   osc.frequency.exponentialRampToValueAtTime(pitch,now+.032);
   gain.gain.setValueAtTime(.0001,now);
   gain.gain.linearRampToValueAtTime(volume*[1,.23,.08][i],now+(kind===3?.012:.003));
   gain.gain.exponentialRampToValueAtTime(.0001,end);
   osc.connect(gain);gain.connect(mix);osc.start(now);osc.stop(end+.01);
   osc.onended=()=>{osc.disconnect();gain.disconnect()};
 });
}
function tap(k){
 if(!soundOn&&!musicOn)return;
 try{
   enableAudio();
   if(!soundOn||!audioCtx||audioCtx.currentTime-lastTap<.065)return;
   lastTap=audioCtx.currentTime;
   const i=Number(k.slice(-1))||0;
   if(/^open|^jump/.test(k)){
     const melody=[[62,69],[64,71],[66,74],[69,76,81]][i];
     melody.forEach((note,j)=>chime(note,j*.082,.36+j*.07,.23-j*.045,i));
   }else if(k==='close'||k==='back'){
     chime(69,0,.19,.16,1);chime(k==='back'?66:62,.07,.28,.19,0);
   }else if(/^t[012]$/.test(k)){
     chime([62,66,69][i],0,.15,.23,0);chime([74,78,81][i],.038,.27,.095,2);
   }else if(k==='play'||k==='pause'){
     chime(71,0,.15,.21,2);chime(74,.057,.21,.14,2);
   }else if(k==='another'||k==='next'||/^(pick|s\d)/.test(k)){
     chime([69,71,74,76,78,76,74,71][i],0,.245,.21,1);
     chime(57,.022,.09,.14,0);
   }else chime(74,0,.18,.2,2);
 }catch{}
}


function displayTools(focus,wide){
 const expand=line('M-13-4V-13H-4 M5-13H13V-4 M13 4V13H5 M-4 13H-13V4',fg,2.5);
 const guides=frame.classList.contains('guides');
 const seams=line('M-15-11H15V11H-15Z M-5-11V11M5-11V11',guides?bone:fg,2.4);
 const small=(k,label,x,face,on=false)=>B(k,label,x,45,60,61,(on?dot(0,0,23,ink):'')+face);
 const phone=portrait||compact;
 if(focus){
   $('#tools').innerHTML=soundButton(27,49)+musicButton(81,49)+switcher(108,49,338)+B('overview','看整屏',505,49,113,67,smallTag('看整屏',105));return;
 }
 if(phone){
   $('#tools').innerHTML=(portrait&&!overview?soundButton(48,53,1.26)+musicButton(521,53,1.26):soundButton(65,64,1.9)+musicButton(178,64,1.9))+(overview?B('restore','放大阅读',1380,75,352,135,G(0,0,smallTag('放大阅读',150),2.2)):'');
   return;
 }
 $('#tools').innerHTML=soundButton(57,45)+musicButton(121,45)+(stage>=0&&innerWidth<2100?B('zoom','放大阅读',1260,45,170,58,T(0,6,18,'放大阅读 · '+stageLabels[stage])):'')+
  B('bg','切换背景',1412,45,84,58,T(0,6,18,['暖光','白底','黑底'][bg]))+
  small('guides','拼缝参考',1486,seams,guides)+
  (document.documentElement.requestFullscreen?small('full','全屏',1554,expand):'');
}
function layout(){
 portrait=innerWidth/innerHeight<.99;
 compact=!portrait&&innerHeight<560&&innerWidth<1250;
 if(stage<0){zoom=false;overview=false}
 if(!portrait&&!compact)overview=false;
 if(innerWidth>=2100)zoom=false;
 const focus=(portrait||compact||zoom)&&stage>=0&&!overview;
 const wide=focus&&compact,grid=portrait&&!focus&&!overview;
 const w=wide?1130:focus||grid?570:1620,h=wide?605:grid?1060:960;
 const unit=Math.min(innerWidth/w,innerHeight/h);
 frame.style.width=w*unit+'px';frame.style.height=h*unit+'px';
 const middle=zones[1].stage>=0;
 frame.classList.toggle('central',!focus&&middle);
 art.setAttribute('viewBox',`0 0 ${w} ${h}`);
 $('#name').style.transform=grid?'translate(285px,104px) scale(1.29)':middle?'translate(810px,74px) scale(.86)':'translate(810px,120px) scale(1.32)';
 $('#name').style.display=focus?'none':'';
 $('#guides').style.visibility=grid||focus?'hidden':'';
 $('#trail').innerHTML=stage<0?track():'';
 const instruction=$('#instruction');
 instruction.innerHTML=stage<0?G(grid?285:810,grid?991:789,divider(0,-34,178)+T(0,11,grid?23:22,'轻触图标，探索制丸演变',fg,'',1,500)):'';
 centres.forEach((x,i)=>{
   if(focus){
     if(wide)place(i,280,284,1.14,473,1.3,425,100,555,i===stage);
     else place(i,285,225,.7,333,1,329,93,380,i===stage);
   }else if(grid){
     const row=i<2?0:382;
     place(i,145+280*(i%2),365+row,i===0?.72:.86,496+row,1.03,271,178+row,552+row);
   }else if(middle&&(i===1||i===2)){
     const selected=isOpen(i);
     place(i,x,243,selected?.68:.54,339,selected?1:.86,242,118,381);
   }else if(isOpen(i)){
     place(i,x,214,i===0?.88:.82,341,1,360,75,381);
   }else place(i,x,448,1,608,i===0?1.11:1,i===0?360:i===3?310:248,237,665);
 });
 zones.forEach(({panel,stage:s},idx)=>{
   panel.style.display=s<0||(focus&&s!==stage)?'none':'';
   panel.setAttribute('transform',wide?'translate(565 -360)':focus?'translate(15 0)':'translate('+540*idx+' 0)');
 });
 displayTools(focus,wide);
}
function activate(i,jump=false){
 const z=zones[zoneOf[i]];
 if(!jump&&isOpen(i)){
  z.open(-1);
  stage=zones.find(item=>item.stage>=0)?.stage??-1;
  if((portrait||compact)&&stage>=0)overview=true;
 }else{
  z.open(i);stage=i;
  if(jump)overview=false;
 }
 layout();
}
function action(button){
 if(!button?.isConnected)return;
 const k=button.dataset.id,n=Number(k.slice(-1)),p=button.closest('[data-zone]');
 if(k==='music')return toggleMusic();
 if(k==='sound')return toggleSound();
 tap(k==='close'||(k.startsWith('open')&&isOpen(n))?'close':k);
 if(k.startsWith('open')||k.startsWith('jump'))return activate(n,k.startsWith('jump'));
 if(p){
  const z=zones[Number(p.dataset.zone)];
  if(k==='close')return activate(z.stage);
  const changed=stage!==z.stage;
  stage=z.stage;
  z.act(k);
  if(changed&&innerWidth<2100&&!overview)layout();
  return;
 }
 if(k==='zoom'||k==='restore'){zoom=true;overview=false}
 if(k==='overview'){zoom=false;overview=portrait||compact}
 if(k==='bg'){
   bg=(bg+1)%3;
   frame.classList.toggle('white',bg===1);frame.classList.toggle('dark',bg===2);
 }
 if(k==='guides')frame.classList.toggle('guides');
 if(k==='full'){
   if(document.fullscreenElement)document.exitFullscreen();
   else document.documentElement.requestFullscreen().catch(()=>{});
 }
 layout();
}
// 红外触摸框的每个触点都独立完成一次按下与抬起。
const touches=new Map();
art.addEventListener('pointerdown',e=>{
 const button=e.target.closest('.btn');
 if(!button||e.button!==0)return;
 if(e.pointerType==='mouse')return;
 e.preventDefault();
 touches.set(e.pointerId,{button,x:e.clientX,y:e.clientY});
 art.setPointerCapture(e.pointerId);
});
art.addEventListener('pointercancel',e=>touches.delete(e.pointerId));
art.addEventListener('pointerup',e=>{
 const item=touches.get(e.pointerId);touches.delete(e.pointerId);
 if(item&&Math.hypot(e.clientX-item.x,e.clientY-item.y)<38)action(item.button);
});
art.addEventListener('click',e=>{
 if((e.pointerType&&e.pointerType!=='mouse')||e.sourceCapabilities?.firesTouchEvents)return;
 action(e.target.closest('.btn'));
});
document.addEventListener('keydown',e=>{
 if(e.repeat)return;
 if(e.key==='Escape'&&stage>=0){
   const z=zones[zoneOf[stage]];
   if(zoom){zoom=false;layout()}
   else if(z.state>=0)z.act('back');
   else activate(stage);
 }
 if(['Enter',' '].includes(e.key)){e.preventDefault();action(e.target.closest('.btn'))}
 if(['1','2','3','4'].includes(e.key))action(art.querySelector('[data-id="open'+(Number(e.key)-1)+'"]'));
});
window.addEventListener('blur',()=>touches.clear());
window.addEventListener('resize',layout);
layout();
if(reduced)art.pauseAnimations();

