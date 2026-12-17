'use strict';
// Each exhibit is drawn in the same coordinate space, with moving parts on its own timeline.
const factory=[
'<path d="M46 104L50 28H68L72 104Z"/><path fill="#ff5b49" d="M49 39H69V50H49ZM48 60H70V71H48Z"/>'+
'<path d="M18 156V88L121 52V156Z"/><path fill="#298bff" d="M30 101H96V113H30ZM30 123H96V133H30ZM52 156V141H76V156Z"/><path d="M47 101V113M64 101V113M81 101V113M47 123V133M64 123V133M81 123V133M64 141V156"/>'+
'<path fill="#0d61be" d="M120 52L181 78V156H104V87H120Z"/><g stroke-width="1.6" stroke="#baffff" fill="none"><path d="M120 53V156M136 61V156M152 67V156M168 73V156M120 70L181 91M105 90L181 104M105 106L181 117M105 123L181 130M105 139L181 143"/><path class="scanner" stroke="#7affee" stroke-width="4" d="M106 80H180"/></g><path d="M12 157H188" stroke-width="6"/>',
'<path d="M100 113L149 145" stroke-width="17"/><path d="M100 113L149 145" stroke="white" stroke-width="9"/><path fill="#2c93ff" d="M126 141L143 114L186 143A16 16 0 0 1 169 170Z"/>'+
'<circle cx="79" cy="85" r="65"/><circle cx="79" cy="85" r="56" stroke="#1279db" fill="#d8f3ff"/><path fill="#4dafff" d="M36 106H122L110 118H48Z"/><g class="pill"><circle cx="79" cy="83" r="23" fill="#ff5240" stroke="#bc231e"/><path d="M64 81Q66 71 75 69" stroke="white" fill="none"/></g><path class="glint" d="M27 63Q38 35 65 31" fill="none" stroke="white" stroke-width="5"/>',
'<path fill="#0d68b9" d="M15 152V165H28V152M165 152V165H178V152"/><rect x="18" y="126" width="171" height="28" rx="13" fill="#459ef9"/>'+
'<g class="line-boxes"><path d="M78 125V93L91 80H120V113L108 125Z"/><path fill="#badbfb" d="M78 93H108V125H78Z"/><path d="M108 93L120 80"/><path fill="#ff6554" d="M132 125V93L145 80H174V113L162 125Z"/><path fill="#fa4133" d="M132 93H162V125H132Z"/><path d="M162 93L174 80"/></g>'+
'<path d="M38 101V76H54V101"/><path d="M13 39H79V53H13Z"/><path fill="#268cf7" d="M13 53H79L54 79H38Z"/><path d="M9 154V94H68V126H58V154Z"/><path d="M58 94V126"/><path fill="#3695ff" d="M21 110H45V135H21Z"/>'+
[76,101,126,151,176].map(x=>'<circle cx="'+x+'" cy="140" r="6.5"/>').join(''),
'<path fill="#2e90f8" d="M15 147L23 77L47 76L55 147Z"/>'+
'<g class="arm"><path fill="#379cff" d="M25 70L65 25L133 39L129 56L72 47L43 89Z"/><circle cx="69" cy="36" r="14"/><circle fill="#237fd8" cx="69" cy="36" r="5"/><path d="M125 50V61L118 66V78H141V66L134 61V50"/><circle cx="130" cy="47" r="11"/><circle cx="130" cy="47" r="3" fill="#237fd8"/><rect x="103" y="75" width="54" height="35" rx="3"/><path fill="#ff5144" d="M124 75H136V93H124Z"/></g>'+
'<circle cx="35" cy="80" r="15"/><circle fill="#237fd8" cx="35" cy="80" r="6"/><rect x="9" y="127" width="52" height="28" rx="6" fill="#298efa"/><path d="M4 150H67V160H4Z" fill="#1276cd"/><rect x="84" y="121" width="100" height="38" rx="10"/><path fill="#308ee9" d="M84 146H184V153Q184 159 175 159H93Q84 159 84 153Z"/><circle cx="106" cy="157" r="9"/><circle cx="163" cy="157" r="9"/><path d="M119 134H148" stroke-width="7" stroke="#ff534a" class="glint"/>'
];
function emblem(i){
 return '<svg viewBox="0 0 200 200" class="model" aria-hidden="true"><g stroke="#061b34" fill="#f5fcff" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round">'+factory[i]+'</g></svg>';
}
// Pearl River skyline, kapok branches and the steel lattice of Canton Tower.
const petals=Array.from({length:5},(_,i)=>'<path transform="rotate('+72*i+')" d="M0 0C-19 -14 -11 -24 0 -22C11 -24 19 -14 0 0Z"/>').join('');
const branch='<path d="M0 1Q80 119 232 96L338 143M96 79L120 104L124 145M172 98L240 55L300 52M233 97L285 113L348 89" fill="none" stroke-width="2"/>'+
[[109,91,1.1],[130,140,.48],[199,79,.65],[268,55,.7],[235,99,1],[327,96,.5]].map(([x,y,z])=>'<g transform="translate('+x+' '+y+') scale('+z+')" fill="#eb667440" stroke="#ffa593" stroke-width="1.3">'+petals+'<circle r="4" fill="#ffca84"/></g>').join('');
const grid=Array.from({length:15},(_,j)=>'<path d="M'+(44+112*j/14)+' 360 Q'+(117-34*j/14)+' 174 '+(69+62*j/14)+' 94 M'+(44+112*j/14)+' 360 Q'+(66+68*j/14)+' 206 '+(131-62*j/14)+' 94"/>').join('');
document.querySelector('.scenery').insertAdjacentHTML('beforeend',
'<svg class="kapok" viewBox="0 0 360 200" stroke="#7bcffc">'+branch+'</svg>'+
'<svg class="canton" viewBox="0 0 200 365" stroke="#6fc4fe" fill="none"><path d="M100 93V5M96 94L100 21L104 94M69 94H131M72 103H128M75 112H125" stroke-width="2"/><path d="M45 360Q93 161 69 94H131Q107 161 155 360" stroke-width="2"/>'+grid+'<circle cx="100" cy="7" fill="#ff725a" stroke="none" r="4" class="glint"/></svg>');
