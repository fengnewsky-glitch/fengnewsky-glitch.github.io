(()=>{
const river=document.querySelector('#river'),hill=document.querySelector('#mountains');
const c=river.getContext('2d'),g=hill.getContext('2d');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let w,h,u,ys,stars,raf,prev=0;
const tower='<svg viewBox="0 0 530 210" preserveAspectRatio="xMinYMax meet"><defs><pattern id="brick" width="18" height="10" patternUnits="userSpaceOnUse"><path d="M0 0H18M0 5H18M5 0V5M14 5V10" stroke="#57b4ea" opacity=".31" stroke-width=".65"/></pattern><g id="house"><path fill="#071c36" d="M0 96 Q72 76 78 35 C84 -3 129 -3 134 35 Q141 75 209 96V220H0Z"/><path fill="url(#brick)" d="M0 96 Q72 76 78 35 C84 -3 129 -3 134 35 Q141 75 209 96V220H0Z"/><path fill="none" stroke-width="5" d="M0 87Q66 65 71 28C80 -12 132 -12 141 28Q146 65 209 87"/><path fill="none" d="M0 80Q59 63 65 25C75 -18 137 -18 147 25Q153 63 209 80M0 101Q78 82 85 36C89 7 122 7 127 36Q134 82 209 101"/><path d="M64 107H84V159H64ZM129 107H149V159H129Z" fill="#0c3455"/><path d="M66 114H82M66 151H82M70 108V159M78 108V159M131 114H147M131 151H147M135 108V159M143 108V159" stroke-width=".8"/></g></defs><g fill="none" stroke="#57caff" stroke-width="1.4"><use href="#house" transform="translate(230 163) scale(.55)" opacity=".5"/><use href="#house" transform="translate(99 111) scale(.74)" opacity=".8"/><use href="#house" transform="translate(-20 57)"/></g></svg>';
document.querySelector('.towers').innerHTML=tower+'<svg viewBox="0 0 530 210"><g stroke="#57caff" stroke-width="1.4"><use href="#house" transform="translate(147 141) scale(.6)" opacity=".6"/><use href="#house" transform="translate(20 83)"/></g></svg>';
function setup(){
 cancelAnimationFrame(raf);let seed=731;
 const random=()=>((seed=seed*16807%2147483647)/2147483647);
 const box=river.getBoundingClientRect();
 w=box.width;h=box.height;u=Math.max(1,Math.min(w/1600,h/560));
 const d=Math.min(Math.max(1,devicePixelRatio),Math.max(1,4096/w));
 for(const canvas of [hill,river]){canvas.width=w*d;canvas.height=h*d;canvas.getContext('2d').setTransform(d,0,0,d,0,0)}
 const portrait=small.matches;
 ys=portrait?[h*.279,h*.709]:[h*(w/h<=2.5?.476:.452)];
 // Fine mountain contours and clouds behind the exhibits
 for(let i=0;i<5;i++){
   const points=[];
   for(let x=0;x<=w+2;x+=2){
     const t=x/w;
     let y=h*(.83+i*.061)-Math.min(h*.22,w*.105)*(.43+.27*Math.sin(13*t+1.4*i)+.17*Math.cos(30*t+4*i)+.09*Math.sin(57*t+i)+.04*Math.cos(111*t)+.019*Math.sin(390*t)+.009*random());
     points.push([x,y])
   }
   const grad=g.createLinearGradient(0,h*.55,0,h);grad.addColorStop(0,'#2079b261');grad.addColorStop(1,'#06132b95');
   g.fillStyle=grad;g.beginPath();g.moveTo(0,h);for(const [x,y] of points)g.lineTo(x,y);g.lineTo(w,h);g.fill();
   for(let j=0;j<12;j++){
    g.beginPath();g.strokeStyle='rgba(105,211,255,'+(.18-j*.014)+')';g.lineWidth=.65*u;
    for(const [x,y] of points)g.lineTo(x,y+j*(2.4+Math.sin(x/w*30+i))*u);g.stroke();
   }
 }
 for(let i=0;i<w*h/(520*u);i++){
    const x=random()*w,y=random()*h,r=u*(.2+random()*.88);
    g.fillStyle='rgba(158,209,255,'+(.025+random()*.36)+')';g.fillRect(x,y,r,r);
 }
 for(const y of ys){
  for(let i=-15;i<=15;i++){
    g.beginPath();g.strokeStyle='rgba(67,207,255,'+(.24-Math.abs(i)*.012)+')';g.lineWidth=.64*u;
    for(let x=0;x<=w;x+=3)g.lineTo(x,curve(x/w,y)+Math.sin(x/w*22+i*.065)*i*u*2.5);g.stroke();
  }
  for(let j=0;j<2;j++){
    g.beginPath();g.lineWidth=(j?1.5:7)*u;g.strokeStyle=j?'#b2fbff':'#37dfff4a';g.shadowBlur=10*u;g.shadowColor='#15e8ff';
    for(let x=0;x<=w;x++)g.lineTo(x,curve(x/w,y));g.stroke();
  }
  g.shadowBlur=0;
 }
 stars=Array.from({length:Math.floor(w/u*.39)},()=>[random(),random(),random(),random()]);
 prev=-99;draw(0);
}
function curve(t,y){return y+Math.sin(t*Math.PI*4-.1)*Math.min(h*.041,w*.023)}
function draw(time){
 if(!reduce.matches)raf=requestAnimationFrame(draw);
 if(time-prev<30)return;prev=time;
 c.clearRect(0,0,w,h);
 for(const [x0,r,a,b] of stars){
   const x=(x0+time*.000013*(.45+a))%1,y=curve(x,ys[b>.5?ys.length-1:0])+Math.pow(2*r-1,3)*Math.min(w*.13,h*.24)+Math.sin(time*.001+100*a)*5;
   c.fillStyle='rgba(123,211,255,'+(.24+.23*Math.cos(time*.001+a*32))+')';
   c.beginPath();c.arc(x*w,y,u*(.35+1.44*a),0,7);c.fill()
 }
 for(const [k,y] of ys.entries()){
  // Short travelling highlights run along the original blue current.
  for(let j=0;j<4;j++){
    const t=(j*.27+time*.000058+k*.13)%1;
    const x=t*w, length=Math.min(w*.032,90*u);
    const beam=c.createLinearGradient(x-length,0,x,0);
    beam.addColorStop(0,'#448bff00');
    beam.addColorStop(.65,'#73c1ff80');
    beam.addColorStop(1,'#e3f4ff');
    c.beginPath();
    c.moveTo(x-length,curve((x-length)/w,y));
    for(let p=x-length+1;p<=x;p+=2)c.lineTo(p,curve(p/w,y));
    c.lineWidth=1.5*u;
    c.strokeStyle=beam;
    c.stroke();
  }
  // Keep the cyan points, with one extra moving red bead across the wall.
  // Five red beads cannot line up behind the four evenly spaced exhibits.
  const reds=ys.length===1?5:(k===0?3:2),blues=ys.length===1?3:1;
  for(let j=0;j<reds+blues;j++){
    const cyan=j>=reds;
    const offset=cyan?(j-reds+.47)/blues:(j+.15)/reds;
    const t=(offset+time*.000031+k*.1)%1;
    const x=t*w,cy=curve(t,y),r=u*(cyan?3:6.8);
    const grad=c.createRadialGradient(x-r*.28,cy-r*.4,0,x,cy,r);
    grad.addColorStop(0,'#ffffff');grad.addColorStop(.3,cyan?'#adffff':'#ff8060');grad.addColorStop(1,cyan?'#18daff':'#ba0516');
    c.shadowBlur=13*u;c.shadowColor=cyan?'#57f8ff':'#ff4e4e';c.fillStyle=grad;c.beginPath();c.arc(x,cy,r,0,7);c.fill();c.shadowBlur=0;
  }
 }
}
new ResizeObserver(setup).observe(river);reduce.addEventListener('change',setup);
})();
