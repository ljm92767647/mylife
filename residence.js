import {garageOutline,parcels,ramp,gardenPath,gates,fencePieces,outdoorStalls,outdoorAisles,garageAisles} from './site-layout.js?v=retreat-30a';
import {rooms,houseEntrances,levelNames,requirements,C,bounds,footprint,stalls} from './rooms.js?v=retreat-30a';
import {furnishings} from './furniture.js?v=retreat-30a';
const $=s=>document.querySelector(s); let level='SITE',view='3d',selected='pool',showLabels=true,zoom=1,planCenter=null,model=null,panGesture=null,suppressClickUntil=0;
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const current=()=>rooms.filter(r=>r.level===level);
const extents=()=>bounds[level];
function sRect(x,z,w,d,fill,extra=''){return `<rect x="${x}" y="${z}" width="${w}" height="${d}" fill="${fill}" ${extra}/>`}
function furnitureSVG(r){return furnishings(r).map(f=>{
 let p=sRect(f.x,f.z,f.w,f.d,f.color,'rx=".08" stroke="#50635e" stroke-width=".04"');
 if(f.kind==='bed')p+=['e','w'].includes(f.head)?sRect(f.x+(f.head==='w'?.13:f.w-.63),f.z+.1,.5,f.d-.2,'#fffaf0'):sRect(f.x+.1,f.z+(f.head==='s'?f.d-.65:.1),f.w-.2,.52,'#fffaf0');
 const {x,z,w,d,kind,face}=f;
 const stripe=(x,z,w,d,c='#344f52')=>sRect(x,z,w,d,c,'rx=".025"');
 const disk=(x,z,r,c)=>`<circle cx="${x}" cy="${z}" r="${r}" fill="${c}"/>`;
 if(kind==='shelf'){
  const vertical=face==='e'||face==='w',len=vertical?d:w;
  const edge=vertical?x+(face==='e'?w-.08:0):z+d-.08;
  for(let i=.07;i+.18<len;i+=.21)p+=vertical?stripe(edge,z+i,.08,.18,'#486762'):stripe(x+i,edge,.18,.08,'#486762');
 }
 if(kind==='washer')p+=stripe(x+.08,z+d-.08,w-.16,.08)+disk(x+w/2,z+d-.09,.074,'#91b3bc');
 if(kind==='shoecabinet')p+=stripe(x,z+(face==='n'?0:d-.045),w,.045);
 if(kind==='tatami'){
  for(let i=0;i<8;i++)for(let j=0;j<6;j++)p+=stripe(x+i+.025,z+j+.025,.95,.95,i*j&&i<7&&j<5?'#b3d1d1':'#426982');
  if(showLabels)p+=`<text x="${x+4}" y="${z+3}" text-anchor="middle" font-size=".52" fill="#193f4c">주짓수 8 × 6 m</text>`;
 }
 if(kind==='sectional'){
   p='';
   for(let i=0;i<5;i++){
    const len=i>=3?w:f.depth;
    p+=sRect(x+w-len,z+i*d/5,len,d/5,'#a5b9a6','rx=".05" stroke="#5b766b" stroke-width=".028"');
   }
   p+=stripe(x+w-.19,z,.19,d);
 }
 if(face==='n'&&f.name.includes('옷장')){
  p+=stripe(x,z,w,.055);
  for(let i=0;i<6;i++)p+=stripe(x+.1+i*w/6,z+.06,.1,.04,'#f0e4bc');
 }
 if(kind==='chaise')p+=stripe(x+.1,z+.11,.33,d-.22,'#f2e1bc');
 if(kind==='dumbbells'&&showLabels)p+=`<text x="${x+w/2}" y="${z-.24}" font-size=".31" text-anchor="middle" fill="#173a3b">덤벨 1.9 m</text>`;
 if(kind==='tree')p=disk(x+w/2,z+d/2,.35,'#638555')+disk(x+.26,z+.22,.18,'#92ac73');
 if(kind==='dumbbells')for(let i=0;i<10;i++)p+=stripe(x+.1+i*.17,z+.09,.13,.46,'#b3c5c2');
 if(kind==='rack'&&r.id==='gym')p=sRect(x,z,w,d,'none','stroke="#324b4d" stroke-width=".1"')+stripe(x+w-.1,z,.1,d);
 if(kind==='barbell')p+=stripe(x-.17,z+.11,.39,.13)+stripe(x-.17,z+d-.25,.39,.13);
 if(kind==='bench'&&face==='e')p+=`<path d="M${x+w-.6} ${z+.12}l.25 .2-.25 .2" fill="none" stroke="white" stroke-width=".08"/>`;
 if(kind==='racing')p+=stripe(x+.08,z+.06,w-.16,.22)+disk(x+w/2,z+.97,.16,'#173439');
 if(kind==='toilet')p=stripe(x,z+(f.reverse?d-.17:0),w,.17,'#faf9ee')+disk(x+w/2,z+(f.reverse?.25:d-.25),.19,'#f8ffff')+disk(x+w/2,z+(f.reverse?.25:d-.25),.115,'#8db5b9');
 if(kind==='toilet'&&face==='e')p=stripe(x,z,.17,d,'#fcfaf4')+disk(x+w-.24,z+d/2,.2,'#fff')+disk(x+w-.24,z+d/2,.12,'#99babc');
 if(kind==='toilet'&&face==='w')p=stripe(x+w-.17,z,.17,d,'#fcfaf4')+disk(x+.24,z+d/2,.2,'#fff')+disk(x+.24,z+d/2,.12,'#99babc');
 if(f.front){
  const east=f.front==='e',cub=kind==='cubicle',len=east?d:w;
  p=sRect(x,z,w,d,cub?'#e6e6da':'#cce4e4','stroke="#436265" stroke-width=".045"');
  const border=(a,b,width,col)=>east?stripe(x+w-width/2,z+a,width,b,col):stripe(x+a,z+(f.front==='s'?d:0)-width/2,b,width,col);
  p+=border(0,f.at,.075,'#40646d')+border(f.at,f.opening,.1,'#f4f4e8')+border(f.at+f.opening,len-f.at-f.opening,.075,'#40646d');
  if(cub)p+=stripe(x+f.at,z+d-f.opening,.04,f.opening);
  else{
   p+=disk(x+(east?.34:w-.38),z+d*.5,.13,'#608388');
   const u=east?x+w:x+f.at+f.opening,v=east?z+f.at+f.opening:z+(f.front==='s'?d:0);
   p+=disk(u,v,.07,'#aa794b');
   p+=east?stripe(u-.1,v,.04,Math.min(.59,z+d-v)):stripe(u,v+(f.front==='s'?-.1:.08),.53,.04);
  }
 }else if(kind==='shower')p+=disk(x+w*.4,z+d*.48,.16,'#517d86')+stripe(x+w-.06,z,.06,d*.46);
 if(kind==='seatedshower')p+=stripe(x+w-.11,z,.1,d)+stripe(x+.52,z+.2,.39,.6,'#eee4cc')+disk(x+.83,z+.5,.115,'#405457');
 if(kind==='sink')p+=stripe(x+.07,z+.09,w-.14,d-.16,'#789b9f');
 if(kind==='hob')for(let i of [.15,.43])for(let j of [.16,.48])p+=disk(x+i,z+j,.1,'#afbcc1')+disk(x+i,z+j,.065,'#24393e');
 if(kind==='racing')p+=`<path d="M${x+w/2-.14} ${z+1.19}l.14 .14.14-.14" fill="none" stroke="#fff" stroke-width=".06"/>`;
 if(kind==='sofa'){
   const vertical=['w','e'].includes(face);
   p+=vertical?stripe(x+(face==='w'?w-.14:0),z,.14,d):stripe(x,z+(face==='n'?d-.14:0),w,.14);
   for(let i=1;i<(f.seats||4);i++)p+=vertical?stripe(x,z+d*i/(f.seats||4),w,.025,'#e9eee9'):stripe(x+w*i/(f.seats||4),z,.025,d,'#e9eee9');
 }
 if(f.kind==='shoecabinet')p+=`<path d="M${f.x+f.w/2} ${f.z}v${f.d}" stroke="#655e51" stroke-width=".04"/>`;
 if(f.kind==='slipperrack')p+=Array.from({length:3},(_,i)=>sRect(f.x+.06+i*.18,f.z+.06,.12,.18,'#f0e6d0','rx=".03"')).join('');
 if(['pooltable','carom','pingpong','bath'].includes(f.kind))p=sRect(f.x,f.z,f.w,f.d,['bath'].includes(f.kind)?'#9ccecd':f.color,'rx=".12" stroke="#957c59" stroke-width=".2"');
 if(['cylinder','fire','roundtable','bag','cymbal'].includes(f.kind))p=`<ellipse cx="${f.x+f.w/2}" cy="${f.z+f.d/2}" rx="${f.w/2}" ry="${f.d/2}" fill="${f.color}" stroke="#62736c" stroke-width=".05"/>`;
 if(f.kind==='canopy')p=sRect(f.x,f.z,f.w,f.d,'#d8cba4','fill-opacity=".12" stroke="#8f9f7d" stroke-width=".07" stroke-dasharray=".25 .2"');if(f.kind==='floorbed')p+=sRect(f.x+.05,f.z+.05,f.w-.1,.3,'#fffaf1');if(f.kind==='seatedshower')p+=sRect(f.x+.1,f.z+.1,f.w-.2,.4,'#eef3e7');if(f.kind==='tent')p=`<path d="M${f.x} ${f.z+f.d}L${f.x+f.w/2} ${f.z}L${f.x+f.w} ${f.z+f.d}Z" fill="${f.color}" stroke="#92794d" stroke-width=".08"/>`;
 if(f.kind==='ring')p+=sRect(f.x+.85,f.z+.85,6.1,6.1,'none','stroke="#cb6960" stroke-width=".12"'); if(['chair','sunbed'].includes(f.kind)){const face=f.face||'n', cx=f.x+f.w/2,cz=f.z+f.d/2;p+=`<path d="M${cx} ${cz}l${face==='e'?.25:face==='w'?-.25:0} ${face==='s'?.25:face==='n'?-.25:0}" stroke="#254a4a" stroke-width=".06"/>`} const turn=f.angle!=null?'transform="rotate('+(-f.angle*180/Math.PI)+' '+(f.x+f.w/2)+' '+(f.z+f.d/2)+')"':'';
 return `<g ${turn} pointer-events="none"><title>${escape(f.name)} · ${f.w.toFixed(3)} × ${f.d.toFixed(3)} m</title>${p}</g>`}).join('')}
function opening(r,open,isWindow=false){
 if(!open)return '';const {side,at,width}=open;let x=r.x,z=r.z,dx=0,dz=0;
 if(side==='n'||side==='s'){x+=at;z+=side==='s'?r.d:0;dx=width}else{x+=side==='e'?r.w:0;z+=at;dz=width}
 if(isWindow&&open.vent)return `<path d="M${x} ${z}l${dx} ${dz}" stroke="#207887" stroke-width=".24"/><path d="M${x} ${z}l${dx} ${dz}" stroke="white" stroke-width=".1" stroke-dasharray=".1 .06"/>`;
 if(isWindow)return `<path d="M${x},${z}l${dx},${dz}" stroke="${open.privacy?'#79958d':'#298c92'}" stroke-width=".2"/><path d="M${x},${z+.08}l${dx},${dz}" stroke="#daf4f1" stroke-width=".06"/>`;
 if(open.vehicle)return `<path d="M${x},${z}l${dx},${dz}" stroke="${r.color}" stroke-width=".35"/>`;
 if(open.sliding)return `<path d="M${x} ${z}l${dx} ${dz}" stroke="${r.color}" stroke-width=".32"/><path d="M${x} ${z}l${dx*.25} ${dz*.25}M${x+dx*.75} ${z+dz*.75}l${dx*.25} ${dz*.25}" stroke="#668f88" stroke-width=".13"/>`;
 const horizontal=side==='n'||side==='s',ox=horizontal?0:(side==='w'?width:-width),oz=horizontal?(side==='n'?width:-width):0;
 return `<path d="M${x} ${z}l${dx} ${dz}" stroke="${r.color}" stroke-width=".32"/><path d="M${x} ${z}l${ox} ${oz}" stroke="#5d7772" stroke-width=".05"/><path d="M${x+dx} ${z+dz}A${width} ${width} 0 0 ${side==='n'||side==='e'?1:0} ${x+ox} ${z+oz}" stroke="#5d7772" stroke-width=".05" fill="none"/>`;

}
function sportsSVG(r){
 if(r.id==='gym'){
  let tiles='';
  for(let i=1;i<r.w;i++)tiles+=sRect(r.x+i,r.z,.018,r.d,'#a4bbb5');
  for(let j=1;j<16;j++)tiles+=sRect(r.x,r.z+j,r.w,.018,'#a4bbb5');
  for(const t of r.zones){
   const x=r.x+t.x,z=r.z+t.z;
   tiles+=t.r?`<circle cx="${x}" cy="${z}" r="${t.r}" fill="none" stroke="#f6d59b" stroke-width=".06" stroke-dasharray=".18 .14"/>`:sRect(x,z,t.w,t.d,'none','stroke="#f9dfa4" stroke-width=".06" stroke-dasharray=".18 .14"');
   if(t.name&&showLabels)tiles+=`<text x="${x+t.w/2}" y="${z+1.3}" font-size=".32" text-anchor="middle" fill="white">${t.name}</text>`;
  }
  return tiles;
 }
 if(!r.court)return '';const vertical=r.court.vertical;let x=vertical?0:r.x+r.court.x,z=vertical?0:r.z+r.court.z,w=vertical?r.court.d:r.court.w,d=vertical?r.court.w:r.court.d;
 let p=sRect(x,z,w,d,r.id==='tennis'?'#638c99':r.id==='basket'?'#c7ab7e':'#719776','stroke="white" stroke-width=".08"');
 p+=`<path d="M${x+w/2},${z}v${d}" stroke="white" stroke-width=".08"/>`;
 if(r.id==='futsal'||r.id==='basket'){p+=`<circle cx="${x+w/2}" cy="${z+d/2}" r="${r.id==='basket'?1.8:3}" fill="none" stroke="white" stroke-width=".08"/>`;const a=r.id==='basket'?5.8:6,b=r.id==='basket'?4.9:12;[x,x+w-a].forEach(k=>p+=sRect(k,z+(d-b)/2,a,b,'none','stroke="white" stroke-width=".08"'));}
 if(r.id==='tennis')p+=`<path d="M${x},${z+1.37}h${w}M${x},${z+d-1.37}h${w}M${x+w/2-6.4},${z+1.37}v${d-2.74}M${x+w/2+6.4},${z+1.37}v${d-2.74}M${x+w/2-6.4},${z+d/2}h12.8" stroke="white" stroke-width=".07" fill="none"/>`;
 p+=`<text x="${x+w/2}" y="${z+d/2+4}" text-anchor="middle" font-size=".65" fill="white">경기선 ${w} × ${d} m</text>`;return vertical?`<g transform="translate(${r.x+r.court.x+r.court.w} ${r.z+r.court.z}) rotate(90)">${p}</g>`:p;
}
function stallSVG(list){return list.map(t=>{
 const outside=list===outdoorStalls,back=outside?t.z>60:Math.floor((t.number-1)/11)%2===1;
 return sRect(t.x,t.z,t.w,t.d,t.ev?'#84bdaa':outside?'#758891':'#b9c7c6')+
 `<path d="M${t.x} ${t.z+(back?0:t.d)}v${back?t.d:-t.d}h${t.w}v${back?-t.d:t.d}" stroke="#fff" stroke-width=".11" fill="none"/>
 <text x="${t.x+t.w/2}" y="${t.z+(back?.62:t.d-.28)}" text-anchor="middle" font-size=".4" fill="${outside?'#fff':'#173c38'}">${t.ev?'EV ':''}P${t.number}</text>`;
 }).join('')}
function parkingSVG(){return garageAisles.map(t=>sRect(t.x,t.z,t.w,t.d,'#abc3b6')).join('')+stallSVG(stalls)+`<text x="16" y="7.3" text-anchor="middle" font-size=".55">42대 · 순환 주행 통로 6 m</text><text x="16" y="26.3" text-anchor="middle" font-size=".55">연결 주행 통로 6 m</text>`;}
function siteBoundarySVG(){let out='';for(const f of fencePieces())out+=`<path d="M${f.axis==='x'?f.start:f.x} ${f.axis==='z'?f.start:f.z}l${f.axis==='x'?f.end-f.start:0} ${f.axis==='z'?f.end-f.start:0}" stroke="#738f7d" stroke-width=".22"/>`;for(const g of gates){const dx=g.axis==='x'?g.width:0,dz=g.axis==='z'?g.width:0;out+=`<g><title>${g.name}</title><path d="M${g.x} ${g.z}l${dx} ${dz}" stroke="#167d72" stroke-width=".32" stroke-dasharray=".3 .15"/><text x="${g.x+dx/2}" y="${g.z+dz/2-1.2}" text-anchor="middle" font-size=".57" fill="#175e54">${g.name}</text></g>`}return out;}
function rampSVG(){const t=ramp;return sRect(t.x,t.z,t.w,t.d,'#acbdb7','stroke="#6b847c" stroke-width=".12"')+sRect(t.landing.x,t.landing.z,t.landing.w,t.landing.d,'#b2c3ba')+`<path d="M-8,-2v27.5h8" fill="none" stroke="#416e62" stroke-width=".18"/><text x="-8.3" y="10" text-anchor="middle" font-size=".54" transform="rotate(-90 -8.3 10)">지하 램프 · 6 × 24.5 m · P23</text>`;}
function attachPan(){const host=$('#plan');host.style.touchAction='none';host.style.cursor=zoom>1?'grab':'default';host.onpointerdown=e=>{if(zoom<=1||e.button!==0)return;const svg=host.querySelector('svg');const b=svg.viewBox.baseVal,rect=svg.getBoundingClientRect();const scale=Math.min(rect.width/b.width,rect.height/b.height);panGesture={id:e.pointerId,x:e.clientX,y:e.clientY,center:{x:b.x+b.width/2,z:b.y+b.height/2},scale,moved:false};host.style.cursor='grabbing';};host.onpointermove=e=>{if(!panGesture||e.pointerId!==panGesture.id)return;const dx=e.clientX-panGesture.x,dy=e.clientY-panGesture.y;if(!panGesture.moved&&Math.hypot(dx,dy)>4){panGesture.moved=true;host.setPointerCapture(e.pointerId);}if(!panGesture.moved)return;planCenter={x:panGesture.center.x-dx/panGesture.scale,z:panGesture.center.z-dy/panGesture.scale};const b=extents(),svg=host.querySelector('svg');svg.setAttribute('viewBox',`${planCenter.x-b.w/zoom/2} ${planCenter.z-b.d/zoom/2} ${b.w/zoom} ${b.d/zoom}`);};const finish=e=>{if(!panGesture)return;if(panGesture.moved)suppressClickUntil=performance.now()+350;panGesture=null;if(host.hasPointerCapture(e.pointerId))host.releasePointerCapture(e.pointerId);host.style.cursor=zoom>1?'grab':'default';};host.onpointerup=finish;host.onpointercancel=finish;}
function roomSVG(r){let active=r.id===selected;let title=showLabels&&!r.id.startsWith('outdoor-parking')?`<text x="${r.id==='dressing'?r.x+4:r.x+r.w/2}" y="${r.z+(r.d<4?r.d/2:1.1)}" text-anchor="middle" dominant-baseline="middle" font-size="${r.w<4?.38:r.w<6?.55:.72}" fill="#163b3f" font-weight="600" stroke="${r.color}" stroke-width=".12" paint-order="stroke">${escape(r.id==='wc-1b'?'WC B':r.id==='wc-dress'?'양쪽 WC':r.id==='wc-2'?'복도 WC':r.w<3?r.name.replace('1층 공용 화장실 ','WC ').replace('서비스 통로','통로'):r.name)}</text>`:'';
 let bath=r.ensuite?sRect(r.x+r.ensuite.x,r.z+r.ensuite.z,r.ensuite.w,r.ensuite.d,'#dae6e0','stroke="#758c84" stroke-width=".12"')+`<path d="M${r.x+r.ensuite.w-.84},${r.z+r.ensuite.d}h.84" stroke="${r.color}" stroke-width=".2"/><path d="M${r.x+r.ensuite.w-.84},${r.z+r.ensuite.d}v.9" stroke="#53746f" stroke-width=".06"/>`:'';
 let south=r.south&&showLabels?`<text x="${r.x+r.w/2}" y="${r.z+r.d-.8}" text-anchor="middle" font-size=".55" fill="#8e6c2c">S · 정남향</text>`:'';
 return `<g class="plan-room" tabindex="0" role="button" aria-label="${escape(r.name)} 설비 보기" data-room="${r.id}">${r.outline?`<polygon points="${r.outline.map(p=>p.join(',')).join(' ')}" fill="${r.color}" stroke="#657f79" stroke-width=".15"/>`:sRect(r.x,r.z,r.w,r.d,r.color,`stroke="${active?'#1b8174':'#657f79'}" stroke-width="${active?.22:.12}"`)}${r.id==='parking'?parkingSVG():''}${bath}${r.id.startsWith('stairs')?Array.from({length:20},(_,i)=>sRect(r.x+.2+Math.floor(i/10)*1.8,r.z+.5+(i%10)*.3,1.4,.3,i%2?'#baa98b':'#c9baa0','stroke="#9b8c74" stroke-width=".02"')).join('')+sRect(r.x+.2,r.z+3.5,3.2,1.2,'#c9baa0'):''}${sportsSVG(r)}${furnitureSVG(r)}${(r.doors||[]).map(d=>opening(r,d)).join('')}${(r.windows||[]).map(d=>opening(r,d,true)).join('')}${title}${showLabels&&r.type!=='hall'?`<text x="${r.x+r.w/2}" y="${r.z+r.d-.25}" text-anchor="middle" font-size=".36" fill="#40645b">${r.w} × ${r.d} m</text>`:''}${south}</g>`;
}
let showGarage=true;
function garageOverlay(){
 const points=garageOutline.map(p=>p.join(',')).join(' ');
 const bays=stalls.map(t=>sRect(t.x,t.z,t.w,t.d,'none','stroke="#124f86" stroke-width=".09"')).join('');
 const lanes=garageAisles.map(t=>sRect(t.x,t.z,t.w,t.d,'#215b92')).join('');
 const labelY=Math.max(...garageOutline.map(p=>p[1]))+3.6;
 return `<g pointer-events="none" aria-label="지하주차장 범위">
 <polygon points="${points}" fill="#3383ce" fill-opacity=".095" stroke="#f7fbff" stroke-width=".42" stroke-opacity=".8"/>
 <g opacity=".24">${bays}</g><g opacity=".075">${lanes}</g>
 <polygon points="${points}" stroke="#124f86" stroke-width=".26" stroke-dasharray="1 .53" fill="none"/>
 <path d="M6 ${labelY-1.4}v-2.2" stroke="#124f86" stroke-width=".16"/>
 <rect x="-5" y="${labelY-1.45}" width="33" height="2.9" rx=".62" fill="#164e78"/>
 <text x="11.5" y="${labelY+.39}" text-anchor="middle" font-size="1.15" font-weight="600" fill="white">B1 지하주차장 범위 · 43 × 41 m · ${stalls.length}대</text></g>`;
}
function renderPlan(){$('#plan').style.cursor=zoom>1?'grab':'default';let b=extents();let center=planCenter||{x:b.x+b.w/2,z:b.z+b.d/2};let w=b.w/zoom,d=b.d/zoom;let v=`${center.x-w/2} ${center.z-d/2} ${w} ${d}`;let body='';
 if(level==='SITE'){
  body=parcels.map(t=>sRect(t.x,t.z,t.w,t.d,t.id==='home'?'#dce8d1':'#d5e0d0')).join('')+sRect(-12,-7,122,5,'#c6cec9')+sRect(38,70.5,72,5,'#c6cec9')+rampSVG();
  body+=sRect(gardenPath.x,gardenPath.z,gardenPath.w,gardenPath.d,'#c8c4b4');
  body+=outdoorAisles.map(t=>sRect(t.x,t.z,t.w,t.d,'#c4c1af')).join('');
  body+=`<polygon points="${footprint['1F'].map(p=>p.join(',')).join(' ')}" fill="#b2c2c1" stroke="#253e45" stroke-width=".2"/><text x="17" y="9" text-anchor="middle" font-size="1.1">펜션 · 내부 보기</text><text x="17" y="11" text-anchor="middle" font-size=".7">1층 침실 2개 · 2층 침실 3개</text>`;
 }
 if(level==='B1')body=rampSVG();
 body+=current().map(roomSVG).join(''); body+=current().map(r=>(r.openSides||[]).map(side=>{const o={side,at:0,width:['n','s'].includes(side)?r.w:r.d};let x=r.x,z=r.z;if(side==='s')z+=r.d;if(side==='e')x+=r.w;return `<path d="M${x} ${z}l${['n','s'].includes(side)?o.width:0} ${['e','w'].includes(side)?o.width:0}" stroke="${r.color}" stroke-width=".28"/>`}).join('')+(r.doors||[]).map(d=>opening(r,d)).join('')+(r.windows||[]).map(d=>opening(r,d,true)).join('')).join('');
 if(level==='SITE')body+=current().filter(r=>r.indoor).map(r=>(r.doors||[]).map(d=>opening(r,d)).join('')).join('');
 if(level==='1F'||level==='2F')body+=current().filter(r=>r.doors?.length).map(r=>r.doors.map(d=>opening(r,d)).join('')).join('');
 if(level==='SITE')body+=houseEntrances.map(r=>roomSVG(r)+`<text x="${r.x+r.w/2}" y="${r.z+r.d+.65}" text-anchor="middle" font-size=".5" fill="#175e54">${r.id==='entry-side'?'집 옆 출입문 1.4 m':'현관 왼쪽 주방 연결 · 테라스 문 2.4 m'}</text>`).join('')+stallSVG(outdoorStalls)+siteBoundarySVG();if(level==='1F')body+=roomSVG(rooms.find(r=>r.id==='bbq'))+houseEntrances.map(roomSVG).join('');
 if(level==='B1')body+=`<path d="M-2 25.5V6.5H31V25.5Z" stroke="#ecbb58" stroke-width=".09" fill="none" stroke-dasharray="1 1" pointer-events="none"/>`;
 if(level==='1F'||level==='SITE'){
  const deck=rooms.find(r=>r.id==='bbq');
  for(const x of [deck.x+.15,deck.x+deck.w-.15])for(const z of [deck.z+.15,deck.z+deck.d-.15])body+=sRect(x-.07,z-.07,.14,.14,'#354d43');
 }
 if(level!=='SITE'){let total=level==='B1'?43:36,start=level==='B1'?-5:0;body+=`<path d="M${start},-1.5h${total}" stroke="#7c918c" stroke-width=".04"/><text x="${start+total/2}" y="-1.8" text-anchor="middle" font-size=".55" fill="#526a64">${total} m</text>`}
 if(level==='SITE'&&showGarage)body+=garageOverlay();
 let scale=level==='SITE'?10:5;body+=`<path d="M${b.x+2},${b.z+b.d-1}h${scale}" stroke="#294c4a" stroke-width=".16"/><text x="${b.x+2}" y="${b.z+b.d-1.5}" font-size=".55">${scale} m</text>`;
 $('#plan').innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${v}" role="group" aria-label="${levelNames[level]} 공간 배치도" style="font-family:Arial,'Malgun Gothic',sans-serif">${body}</svg>`;
 $('#plan').querySelectorAll('[data-room]').forEach(el=>{el.addEventListener('click',()=>{if(performance.now()>suppressClickUntil)select(el.dataset.room)});el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();select(el.dataset.room)}})});
}
function area(r){return r.outline?Math.abs(r.outline.reduce((sum,p,i)=>{const q=r.outline[(i+1)%r.outline.length];return sum+p[0]*q[1]-q[0]*p[1]},0))/2:r.w*r.d}
function renderDetail(){const r=rooms.find(x=>x.id===selected);if(!r)return;$('#room-detail').innerHTML=`<div class="eyebrow">${levelNames[r.level]}</div><h2>${escape(r.name)}</h2>${r.south?'<span class="pill">S · 정남향 창</span>':''}<div class="dimension">${area(r).toFixed(area(r)%1?1:0)} <small style="font-family:Arial;font-size:14px">m²</small></div><div style="font-size:12px;color:var(--muted)">${r.w} × ${r.d} m · 실제 단위 설계${r.ensuite?' · 개인 화장실 포함':''}</div><details open><summary>설비 · 치수</summary><ul>${r.items.map(x=>`<li>${escape(x)}</li>`).join('')}</ul></details><details><summary>가구별 실제 배치 크기</summary><ul>${furnishings(r).map(f=>`<li>${escape(f.name)} <small>${f.w.toFixed(3)} × ${f.d.toFixed(3)} m</small></li>`).join('')}</ul></details><p>${escape(r.note||'복도 또는 독립 통로에서 접근하는 공간으로 배치했습니다.')}</p>${r.level==='SITE'?'<p>전체 부지 보기는 주택 마당과 담장 밖 운동장 관계를 보여줍니다.</p>':''}`;
 $('#room-picker').querySelectorAll('button').forEach(b=>b.classList.toggle('active',b.dataset.room===selected));
}
function renderPicker(){$('#room-picker').innerHTML=[...current().filter(r=>r.type!=='hall'||r.entrance),...(level==='SITE'?houseEntrances:[])].map(r=>`<button data-room="${r.id}" class="${r.id===selected?'active':''}">${escape(r.name)}</button>`).join('');$('#room-picker').querySelectorAll('button').forEach(b=>b.onclick=()=>select(b.dataset.room));}
function select(id){let r=rooms.find(x=>x.id===id);if(!r)return;selected=id;if(r.level!==level&&!(level==='SITE'&&r.entrance))setLevel(r.level,id);else{renderDetail();renderPlan();model?.highlight(selected)}}
function setLevel(next,id){level=next;syncGarageToggle();selected=id||({SITE:'pool',B1:'parking','1F':'living','2F':'guest-b'})[next];zoom=1;planCenter=null;document.querySelectorAll('[data-level]').forEach(b=>{let on=b.dataset.level===level;b.classList.toggle('active',on);b.setAttribute('aria-pressed',on)});$('#roof-label').classList.remove('hidden');renderPicker();renderDetail();renderPlan();if(model)model.rebuild(level,selected,{lowWalls:$('#walls').checked,roofs:$('#roofs').checked,labels:showLabels,windowsOpen:$('#spa-open').checked});}
async function setView(next){view=next;syncGarageToggle();document.querySelectorAll('[data-view]').forEach(b=>{let on=b.dataset.view===view;b.classList.toggle('active',on);b.setAttribute('aria-pressed',on)});$('#plan').classList.toggle('hidden',view!=='plan');$('#model').classList.toggle('hidden',view!=='3d');$('#viewer-caption').textContent=view==='3d'?'드래그: 회전 · 휠/두 손가락: 확대 · 공간 클릭: 설비':'북쪽 ↑ · 남쪽 ↓ · 확대 후 끌어서 이동 · 방 클릭: 설비';
 if(view==='3d'&&!model){try{const {createModel}=await import('./model3d.js?v=retreat-30a');model=createModel($('#model'),select);model.rebuild(level,selected,{lowWalls:$('#walls').checked,roofs:$('#roofs').checked,labels:showLabels,windowsOpen:$('#spa-open').checked});window.residenceModel=model;}catch(e){$('#model').innerHTML='<div class="error3d"><h2>3D 화면을 열 수 없습니다</h2><p>이 브라우저의 그래픽 기능을 사용할 수 없습니다. 평면도에서 모든 공간과 설비를 확인할 수 있습니다.</p><button id="back-plan">평면도로 돌아가기</button></div>';$('#back-plan').onclick=()=>setView('plan');console.error(e)}}model?.resize();}
document.querySelectorAll('[data-level]').forEach(b=>b.onclick=()=>setLevel(b.dataset.level));document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>setView(b.dataset.view));
$('#reset').onclick=()=>{zoom=1;planCenter=null;renderPlan();model?.reset()};$('#top').onclick=()=>{if(view==='3d')model?.preset('top');else{zoom=1;planCenter=null;renderPlan()}};$('#south').onclick=()=>{if(view==='3d')model?.preset('south');else{setLevel('2F');select('guest-b')}};
function syncGarageToggle(){$('#garage-label').classList.toggle('hidden',view!=='plan'||level!=='SITE')}
$('#garage-overlay').onchange=e=>{showGarage=e.target.checked;renderPlan()};
$('#labels').onchange=e=>{showLabels=e.target.checked;renderPlan();model?.setLabels(showLabels)};for(const id of ['walls','roofs','spa-open'])$('#'+id).onchange=()=>model?.rebuild(level,selected,{lowWalls:$('#walls').checked,roofs:$('#roofs').checked,labels:showLabels,windowsOpen:$('#spa-open').checked});
$('#download-plan').onclick=()=>{let svg=$('#plan svg').cloneNode(true);let b=extents();svg.setAttribute('viewBox',`${b.x} ${b.z} ${b.w} ${b.d}`);svg.setAttribute('width','1600');svg.setAttribute('height',String(Math.round(1600*b.d/b.w)));const url=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)],{type:'image/svg+xml;charset=utf-8'}));let a=document.createElement('a');a.href=url;a.download=`MY-HOME-${level}.svg`;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
const zoomIn=document.createElement('button'),zoomOut=document.createElement('button');zoomIn.textContent='＋ 확대';zoomOut.textContent='− 축소';zoomIn.setAttribute('aria-label','공간 확대');zoomOut.setAttribute('aria-label','공간 축소');$('#reset').after(zoomOut);$('#reset').after(zoomIn);for(const [el,f] of [[zoomIn,1.5],[zoomOut,1/1.5]])el.onclick=()=>{if(view==='3d')model?.zoom(f);else{zoom=Math.max(1,Math.min(6,zoom*f));let r=rooms.find(r=>r.id===selected);planCenter=zoom===1?null:(planCenter||{x:r.x+r.w/2,z:r.z+r.d/2});renderPlan();$('#plan').style.cursor=zoom>1?'grab':'default'}};
$('#req-list').innerHTML=requirements.map(([title,description,id])=>`<div class="req-item"><b>${escape(title)}</b><span>${escape(description)}</span><br>${id.endsWith('.html')?`<a class="text-link" href="${id}">집 세 곳 보기</a>`:`<button data-target="${id}" class="seg" style="padding-left:0;color:var(--teal)">배치 위치 보기</button>`}</div>`).join('');$('#req-list').querySelectorAll('[data-target]').forEach(b=>b.onclick=()=>{select(b.dataset.target);$('.toolbar').scrollIntoView({behavior:'smooth',block:'start'})});
const focus=document.createElement('button');focus.textContent='선택 공간 가까이';$('#reset').after(focus);focus.onclick=()=>{const r=rooms.find(r=>r.id===selected);if(view==='3d')model?.focus(selected);else{zoom=Math.min(6,Math.max(1,bounds[level].w/(r.w*1.5)));planCenter={x:r.x+r.w/2,z:r.z+r.d/2};renderPlan()}};attachPan();$('#viewer-caption').textContent='북쪽 ↑ · 남쪽 ↓ · 확대 후 끌어서 이동';setLevel('SITE');void setView('3d');window.designState=()=>({level,view,selected,zoom,planCenter});
if(document.modelContext?.registerTool){
 const lifecycle=new AbortController();
 Promise.resolve(document.modelContext.registerTool({name:'inspect_residence_space',title:'주택 공간 살펴보기',description:'주택 설계 화면에서 공간을 선택하고 해당 층의 도면 또는 3D를 표시합니다.',inputSchema:{type:'object',properties:{roomId:{type:'string',enum:rooms.map(r=>r.id)},view:{type:'string',enum:['plan','3d']}},required:['roomId'],additionalProperties:false},annotations:{readOnlyHint:false,untrustedContentHint:false},async execute(input){if(!input||typeof input!=='object'||!rooms.some(r=>r.id===input.roomId)||Object.keys(input).some(k=>!['roomId','view'].includes(k))||(input.view&&!['plan','3d'].includes(input.view)))throw new Error('유효한 공간 ID와 보기 방식을 선택하세요.');select(input.roomId);if(input.view)await setView(input.view);const r=rooms.find(r=>r.id===selected);return {room:r.name,level,view,southFacing:!!r.south,equipment:r.items};}}, {signal:lifecycle.signal})).catch(()=>{});
 window.addEventListener('pagehide',()=>lifecycle.abort(),{once:true});
}
