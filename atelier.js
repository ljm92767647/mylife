import * as T from 'three';

// Finishes use the same metre coordinates as the plan. Keep repeated parts in batches.
export function atelier(){
 const maps=new Map();
 function surface(type){
  if(maps.has(type))return maps.get(type);
  const c=document.createElement('canvas');c.width=c.height=512;
  const g=c.getContext('2d');
  let seed=719;
  const rand=()=> (seed=seed*16807%2147483647)/2147483647;
  g.fillStyle='#fff';g.fillRect(0,0,512,512);
  const wood=type==='oak'||type==='deck';
  if(wood){
   for(let j=0;j<16;j++){
    const y=j*32;
    g.fillStyle='rgba(68,33,10,'+rand()*.17+')';g.fillRect(0,y,512,32);
    g.fillStyle=type==='deck'?'#887461':'#c1ac97';g.fillRect(0,y,512,type==='deck'?2:1);
    g.fillRect((j*157)%512,y,1,32);
    for(let i=0;i<60;i++){
     g.fillStyle='rgba(87,42,20,.04)';g.fillRect(rand()*512,y+rand()*32,rand()*135,1);
    }
   }
  }else if(type==='water'){
   g.fillStyle='#73cdd0';g.fillRect(0,0,512,512);
   const pixels=g.getImageData(0,0,512,512),s=Math.sin;
   for(let i=0;i<512*512;i++){
    const x=i%512*Math.PI/256,y=(i>>9)*Math.PI/256;
    const a=s(5*x+2*s(y*3)+s(8*y)),b=s(8*y+2*s(3*x)+s(4*x+4*y));
    const v=19*(a+b)+52*Math.pow(Math.abs(a*b),5);
    for(let k=0;k<3;k++)pixels.data[4*i+k]+=v;
   }
   g.putImageData(pixels,0,0);
  }else if(type!=='grass'){
   for(let i=0;i<512;i+=128){
    g.fillStyle=type==='roof'?'#808080':'#c1bfb9';
    g.fillRect(i,0,2,512);
    if(type!=='roof')g.fillRect(0,i,512,2);
   }
  }
  if(type!=='water')for(let i=0;i<36000;i++){
   g.fillStyle=type==='grass'?'rgba(32,65,18,.16)':'rgba(50,38,25,.045)';
   g.fillRect(rand()*512,rand()*512,2,3);
  }
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;
  map.wrapS=map.wrapT=T.RepeatWrapping;map.anisotropy=4;maps.set(type,map);return map;
 }
 const finishes={sleep:['oak','#ebcfaa'],living:['oak','#ead0af'],music:['oak','#c99e7b'],play:['oak','#c7b298'],spa:['stone','#bdd0c8'],hall:['stone','#e2dcd1'],service:['stone','#cdd1c8']};
 function finish(r){
  if(r.id==='gym')return ['stone','#71908e'];
  if(r.id==='lawn'||r.id==='fire-zone')return ['grass','#97b477'];
  if(r.id.startsWith('sun-'))return ['deck','#cfaa83'];
  if(r.level!=='SITE')return finishes[r.type];
 }
 function skin(mesh,type){
  const uv=mesh.geometry.attributes.uv,pos=mesh.geometry.attributes.position;
  const scale=type==='deck'?2.25:type==='roof'?1.8:type==='water'?3.6:3.2;
  for(let i=0;i<uv.count;i++)uv.setXY(i,pos.getX(i)/scale,(pos.getZ(i)+pos.getY(i))/scale);
  mesh.material.map=surface(type);
 }
 function start(root,offset,selectables,box){
  const batches=new Map(),dark='#344346',brass='#bb9160',teak='#a67550',linen='#fff7e8';
  let id;
  function part(x,z,w,d,h,c,y=0,shape='box',rotation=0){
   const key=shape;
   if(!batches.has(key))batches.set(key,[]);
   const q=new T.Quaternion().setFromEuler(new T.Euler(0,rotation,0));
   batches.get(key).push([new T.Matrix4().compose(new T.Vector3(x+w/2-offset.x,y+h/2,z+d/2-offset.z),q,new T.Vector3(w,h,d)),new T.Color(c),id]);
  }
  function flush(){
   for(const [shape,items] of batches){
    let geo;
    if(shape==='ball')geo=new T.SphereGeometry(.5,12,8);
    else if(shape==='wheel')geo=new T.CylinderGeometry(.5,.5,1,20).rotateZ(Math.PI/2);
    else if(shape==='round')geo=new T.CylinderGeometry(.5,.5,1,20);
    else if(shape==='leaf')geo=new T.IcosahedronGeometry(.5,1);
    else if(shape==='soft'||shape==='cab'){
     geo=new T.BoxGeometry(1,1,1,6,6,6);
     const p=geo.attributes.position;
     for(let i=0;i<p.count;i++){
      const v=new T.Vector3().fromBufferAttribute(p,i),a=v.clone().clampScalar(-.36,.36);
      v.sub(a).setLength(.14).add(a);
      if(shape==='cab'){v.x*=.88-.23*v.y;v.z*=.84-.34*v.y;}
      p.setXYZ(i,v.x,v.y,v.z);
     }
     geo.computeVertexNormals();
    }else geo=new T.BoxGeometry();
    const m=new T.InstancedMesh(geo,new T.MeshStandardMaterial({roughness:shape==='cab'?.2:.72}),items.length);
    items.forEach(([matrix,c],i)=>{m.setMatrixAt(i,matrix);m.setColorAt(i,c)});
    m.userData.ids=items.map(a=>a[2]);m.castShadow=m.receiveShadow=true;
    root.add(m);selectables.push(m);
   }
  }
  function panel(x,z,w,d,h,c,y,type,room=id){
   const o=box(x,z,w,d,h,c,y,room,{name:type,roughness:type==='water'?.23:.78});skin(o,type);return o;
  }
  function facade(footprint,rooms,showRoof,pathToGate){
   // Low hipped roofs with folded metal seams, cedar soffits and deep eaves.
   const slate='#42535b',edge='#273638',cedar='#b07c51',stone='#c8b699';
   function hip(x,z,w,d,base,rise,cut,room){
    id=room;
    const a=[x,base,z],b=[x+w,base,z],c=[x+w,base,z+d],e=[x,base,z+d],
      l=[x+cut,base+rise,z+d/2],r=[x+w-cut,base+rise,z+d/2];
    const verts=[a,l,r,a,r,b,b,r,c,c,r,l,c,l,e,e,l,a].flat();
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.computeVertexNormals();
    const roof=new T.Mesh(geo,new T.MeshStandardMaterial({color:slate,side:T.DoubleSide,roughness:.62}));
    roof.position.set(-offset.x,0,-offset.z);roof.castShadow=roof.receiveShadow=true;
    roof.userData.roof=true;roof.userData.room=room;root.add(roof);selectables.push(roof);
    part(x,z,w,d,.12,edge,base-.12);
    if(base>6)part(x+.55,z+.6,w-1.1,d-1.25,base-6.7,'#826145',6.52);
    part(x+.09,z+.09,w-.18,d-.18,.065,cedar,base-.18);
    part(x+cut,z+d/2-.07,w-2*cut,.14,.09,edge,base+rise-.035);
    const seams=[];
    for(let i=.4;i<w;i+=.57){
     const run=d/2*Math.min(1,i/cut,(w-i)/cut),dy=rise*run*2/d;
     for(const s of [1,-1]){
      const start=s===1?z:z+d,end=start+s*run;
      seams.push(x+i,base+.014,start,x+i,base+dy+.014,end);
     }
    }
    const lines=new T.BufferGeometry();
    lines.setAttribute('position',new T.Float32BufferAttribute(seams,3));
    const ribs=new T.LineSegments(lines,new T.LineBasicMaterial({color:'#53676d'}));
    ribs.position.set(-offset.x,0,-offset.z);root.add(ribs);
   }
   hip(-.6,-.64,37.2,9.9,6.94,2.22,5,'guest-b');
   hip(-.62,7.8,21.22,8.15,6.83,1.88,4.8,'lounge');
   hip(19.85,7.8,5.77,7.02,6.83,1.32,2.2,'guest-d');
   hip(-.46,15.05,13.9,6.62,3.6,1.43,3.6,'master');
   hip(24.96,8.72,2.74,9.1,3.58,.74,1.15,'billiard');
   hip(17.36,15.24,8.12,2.53,3.56,.74,1.2,'billiard');
   // Front gable framing the panoramic lounge window.
   id='lounge';
   for(let i=0;i<31;i++){
    const h=1.55*(1-Math.abs(i-15)/16);
    part(7.92+i*.134,15.96,.129,.075,h,cedar,6.79);
   }
   for(const s of [-1,1]){
    const angle=-s*Math.atan2(1.8,2.47),len=Math.hypot(2.47,1.8);
    box(10+s*1.235-len/2,10.7,len,5.66,.17,slate,7.58,id).rotation.z=angle;
    box(10+s*1.235-len/2,16.35,len,.09,.19,edge,7.56,id).rotation.z=angle;
   }
   for(const xx of [7.84,11.89])part(xx,15.19,.25,.77,3.49,cedar,3.28);
   part(7.84,15.2,4.3,.88,.15,cedar,6.65);
   part(7.79,15.19,4.46,.84,.15,edge,3.26);
   // Stone piers, timber screens and shaded reveals at each bedroom bay.
   for(const [x,z,base,room] of [[0,21.05,.18,'master'],[7.37,21.05,.18,'master'],[0,15.2,3.28,'guest-a'],[19.29,15.2,3.28,'guest-b'],[26.45,17.4,.18,'billiard']]){
    id=room;
    for(let i=0;i<12;i++)part(x,z,.62,.32,.263,i%3===0?'#b8a384':stone,base+i*.27);
    part(x+.22,z+.322,.16,.11,.46,edge,base+1.53);
    part(x+.242,z+.435,.115,.02,.29,'#ffdf9b',base+1.61);
   }
   for(const [x,z,base,room] of [[0,-.02,.18,'living'],[0,8.6,.18,'living'],[0,8.6,3.28,'guest-a'],[36,1,.18,'living'],[36,1,3.28,'guest-b'],[25,9.1,3.28,'guest-d'],[13,17.6,.18,'guest-c']]){
    id=room;
    const west=x===0;
    for(let i=0;i<14;i++)part(x-(west?.19:.01),z+i*.22,.2,.095,3,cedar,base+.035);
   }
   for(const level of ['1F','2F']){
    const upper=level==='2F',y=upper?6.53:3.28;
    id=upper?'guest-b':'living';
    const path=footprint[level].concat([[0,8.6],[1.9,8.6],[1.9,6.4],[0,6.4]]);
    for(let i=0;i<path.length;i++){
     const [x,z]=path[i],[u,v]=path[(i+1)%path.length];
     if(!upper&&z===17.4&&v===17.4){
      part(17.4,z-.09,9.8,.18,.16,dark,y-.16);continue;
     }
     const a=Math.min(x,u),b=Math.min(z,v),w=Math.abs(x-u),d=Math.abs(z-v);
     part(a-.09,b-.09,w+.18,d+.18,.16,dark,y-.16);
     part(a-.12,b-.12,w+.24,d+.24,upper?.19:.08,'#e8decc',y);

    }
    for(const r of rooms.filter(r=>r.level===level))for(const win of r.windows||[]){
     if(win.vent){
      const y=win.sill+.18;
      id=r.id;
      if(win.side==='w'){
       part(r.x-.13,r.z+win.at,.14,win.width,win.height,dark,y);
       part(r.x-.145,r.z+win.at+.04,.02,win.width-.08,win.height-.08,'#bfd4d2',y+.04);
      }else{
       const wall=win.side==='s'?r.z+r.d:r.z-.12;
       part(r.x+win.at,wall,win.width,.12,win.height,dark,y);
       part(r.x+win.at+.04,wall-.01,win.width-.08,.14,win.height-.08,'#bfd4d2',y+.04);
      }
      continue;
     }
     if(!['s','n'].includes(win.side)||r.entrance)continue;
     const south=win.side==='s',z=south?r.z+r.d+.03:r.z-.12,x=r.x+win.at,w=win.width;
     const base=(upper?3.28:.18)+(win.sill??.65),h=win.height??2.05;
     id=r.id;
     part(x,z,w,.09,h,win.privacy?'#becac5':'#416576',base);
     if(south){
      part(x-.14,z+.02,w+.28,.44,.095,cedar,base+h+.09);
      for(const xx of [x-.11,x+w+.03])part(xx,z,.08,.36,h+.14,edge,base);
      for(const xx of [x+.075,x+w-.31])for(let i=0;i<3;i++)part(xx+i*.069,z+.12,.057,.024,h-.12,'#d1c3a9',base+.06);
     }
     const n=Math.ceil(w/1.45);
     for(let k=0;k<=n;k++)part(x+k*w/n-.035,z-.045,.07,.18,h,dark,base);
     for(const yy of [base,base+h])part(x-.1,z-.11,w+.2,.35,.085,dark,yy);
     if(!win.privacy)for(let k=0;k<n;k++)part(x+k*w/n+.05,z-.012,w/n-.1,.114,h*.37,'#6d919d',base+h*.58);
    }
   }
   id='bbq';
   const deck=rooms.find(r=>r.id==='bbq');
   for(const zz of [deck.z,deck.z+deck.d-.19])part(deck.x,zz,deck.w,.19,.19,cedar,3.04);
   for(const xx of [deck.x,deck.x+deck.w-.19])part(xx,deck.z,.19,deck.d,.19,cedar,3.04);
   for(let i=0;i<=12;i++)part(deck.x+.08+i*.98,deck.z,.09,deck.d,.12,cedar,3.2);
   if(showRoof)panel(deck.x-.08,deck.z,deck.w+.16,deck.d+.1,.11,slate,3.33,'roof');
   id='lawn';
   const pool=rooms.find(r=>r.id==='pool'),south=pathToGate.z+pathToGate.d;
   for(const [x,z,s] of [[1,south-2,1.3],[5,south-2,1],[11,south-2,1.1],[26,south-2,1.25],[32,south-2,1.4],[36,south-3,1],[35,18,1.5],[33,21,1.15],[29,22,1.1],[8,pool.z-4,.65]]){
    part(x-.11,z-.11,.22,.22,2*s,teak,0,'round');
    for(let i=0;i<6;i++){
     const a=i*2.4,t=s*(1.25+i*.08);
     part(x+Math.cos(a)*s*.62-t/2,z+Math.sin(a)*s*.62-t/2,t,t,t*1.22,['#517853','#749356','#8ba568'][i%3],s*(1.2+i*.21),'leaf',a);
    }
   }
   id=null;
   const n=Math.ceil(pathToGate.d),pitch=pathToGate.d/n;
   for(let i=0;i<n;i++)part(pathToGate.x+.05,pathToGate.z+.03+i*pitch,pathToGate.w-.1,pitch-.06,.036,'#dfd6c5',.035);
   id='pool';
   for(const z of [pool.z-.44,pool.z+pool.d])panel(pool.x,z,pool.w,.44,.19,'#f4e6ce',.02,'stone');
   for(const x of [pool.x-.4,pool.x+pool.w])panel(x,pool.z-.44,.4,pool.d+.88,.19,'#f4e6ce',.02,'stone');
  }
  function parking(t){
   id='parking';
   const {x,z,w,d,number,ev}=t,back=Math.floor((number-1)/11)%2===1;
   const stop=z+(back?d-.68:.52);
   for(const xx of [x,x+w])part(xx-.035,z,.07,d,.009,'#fffdf5',.103);
   part(x,z+(back?d-.07:0),w,.07,.009,'#fffdf5',.103);
   for(const xx of [x+.35,x+w-.95]){
    part(xx,stop,.6,.16,.105,dark,.1);
    part(xx+.16,stop-.01,.28,.18,.02,'#ffc14b',.204);
   }
   if(ev){
    const a=x+w/2,b=z+3;
    part(a-.35,b,.7,.12,.01,linen,.11,'box',1.02);
    part(a-.28,b+.19,.58,.12,.01,linen,.11);
    part(a-.35,b+.37,.7,.12,.01,linen,.11,'box',1.02);
   }
  }
  function furniture(r,f){
   id=r.id;
   if(['futsal','basket','tennis'].includes(id))return false;
   const {x,z,w,d,h,color:c,kind:k,face,name}=f;
   const base=id==='bbq'?.18:.076;
   if(k==='tree'){
    part(x+.09,z+.09,w-.18,d-.18,.43,'#bd9170',.08,'round');
    part(x+.29,z+.29,.08,.08,.98,teak,.48,'round');
    for(let i=0;i<7;i++)part(x+.08+.095*Math.sin(i*2),z+.08+.095*Math.cos(i*2),.5,.5,.56,i%2?'#4a795c':'#8ca569',.61+i*.09,'leaf',i);
   }else if(k==='sectional'){
    const pitch=d/f.seats;
    for(let i=0;i<f.seats;i++){
     const len=i>=3?w:f.depth,xx=x+w-len,zz=z+i*pitch;
     part(xx,zz,len,pitch,.18,'#5a746a',.17,'soft');
     part(xx,zz,len-.17,pitch-.012,.16,'#c2d1c1',.34,'soft');
     part(x+w-.19,zz,.19,pitch-.012,.54,c,.34,'soft');
    }
    part(x+w-.57,z+.1,.32,.46,.36,'#ba825e',.49,'soft');
    part(x+w-.57,z+d-.6,.32,.46,.36,linen,.49,'soft');
   }else if(k==='folded'){
    for(const dx of [.12,w-.21])part(x+dx,z,.09,d,1.42,c,.31);
    for(const dx of [.1,w-.2])for(const dz of [.1,d-.25])part(x+dx,z+dz,.12,.17,.17,dark,.08,'wheel');
    part(x+.08,z+.11,w-.16,d-.22,.13,dark,.23);
   }else if(k==='chaise'){
    part(x,z,w,d,.21,'#607873',.17,'soft');
    part(x,z,w,d,.135,c,.36,'soft');
    part(x+.11,z+.1,.37,d-.2,.18,'#ebd6b9',.48,'soft');
   }else if(k==='tatami'){
    for(let i=0;i<8;i++)for(let j=0;j<6;j++){
     part(x+i,z+j,.989,.989,.061,(!i||!j||i===7||j===5)?c:'#a6c8cd',.078);
    }
   }else if(k==='boiler'){
    part(x,z,w,d,h,c,.08,'soft');
    for(const b of [.32,1.12])part(x+.23,z+b,.14,.14,.76,brass,h,'round');
    part(x-.02,z+.38,.035,.8,.45,dark,1.12);
   }else if(k==='seatedshower'){
    part(x,z,w,d,.05,'#a9c1bb',.08);
    part(x+.53,z+.18,.41,.64,.35,'#ddcfb7',.13,'soft');
    part(x+w-.08,z+.44,.045,.045,1.13,dark,.1,'round');
    part(x+w-.27,z+.39,.23,.14,.06,'#a7aeac',1.16,'soft');
    for(let j=0;j<14;j++)part(x+w-.1,z+.45+.25*Math.sin(j*.24),.03,.035,.06,brass,.85-j*.038,'round');
   }else if(k==='dumbbells'){
    for(const dx of [.03,w-.1])part(x+dx,z,.07,d,.98,dark,.08);
    for(let row=0;row<2;row++){
     const y=.28+row*.46;
     part(x,z,w,d,.065,dark,y);
     for(let i=0;i<10;i++){
      const dx=x+.09+i*.173,sz=.108+(i%5)*.009+row*.025;
      part(dx+sz/2-.018,z+.09,.036,.43,.04,'#c3c7bf',y+.13);
      for(const b of [.07,.41])part(dx,z+b,sz,.12,sz,row?'#263b41':'#586e76',y+.067,'soft');
     }
    }
   }else if(k==='bench'&&id==='gym'){
    for(const dx of [.13,w-.24]){
     part(x+dx,z,.11,d,.07,dark,.08);
     part(x+dx,z+d/2-.06,.11,.12,.26,'#aab7bf',.13);
    }
    part(x+.1,z+d/2-.05,w-.2,.1,.11,'#b8bac2',.28);
    part(x,z+.07,w-.36,d-.14,.105,c,.36,'soft');
    part(x+w-.34,z+.07,.34,d-.14,.105,'#263248',.36,'soft');
    part(x+w-.08,z+.1,.03,d-.2,.012,'#cda561',.465);
   }else if(k==='barbell'){
    part(x,z,.05,d,.05,'#8b9d9f',h);
    for(const dz of [.12,d-.26])part(x-.17,z+dz,.39,.14,.39,dark,h-.17,'soft');
   }else if(k==='racing'){
    part(x,z,w,d,.09,dark,.08);
    part(x+.09,z+.13,w-.18,.66,.29,c,.16,'soft');
    part(x+.09,z+.08,w-.18,.12,.74,dark,.15,'soft');
    part(x+.04,z+1.05,w-.08,.14,.07,dark,.63);
    part(x+w/2-.14,z+.94,.28,.085,.28,'#132930',.6,'soft');
   }else if(k==='car'){
    part(x+.06,z+.03,w-.12,d-.06,.76,c,.32,'soft');
    part(x+.09,z+.88,w-.18,d-1.6,.76,'#253c49',.99,'cab');
    part(x+.28,z+1.42,w-.56,2.28,.1,c,1.7,'soft');
    part(x+.45,z+1.68,w-.9,1.57,.03,dark,1.78,'soft');
    for(const m of [0,1]){
     const dx=x+(m?w-.23:.05);
     for(const dz of [z+.6,z+d-1.35]){
      part(dx,dz,.18,.75,.75,'#20252a',.11,'wheel');
      part(dx-.025,dz+.16,.23,.43,.43,'#a8b4b5',.27,'wheel');
      part(dx-.03,dz+.27,.24,.21,.21,dark,.38,'wheel');
     }
     const lx=x+(m?w-.61:.13);
     part(lx,z-.005,.48,.08,.12,'#fff7cd',.79,'soft');
     part(lx,z+d-.08,.48,.08,.15,'#b34234',.79,'soft');
     part(x+(m?w-.29:.23),z+2.58,.06,.1,.55,dark,1.05);
    }
    part(x+.65,z-.01,w-1.3,.04,.22,dark,.54);
    part(x+.74,z+d-.01,.5,.025,.15,linen,.54);
   }else if(k==='charger'){
    part(x,z,w,d,h,c,0,'soft');
    part(x+.045,z+d-.01,w-.09,.035,.34,dark,h-.43);
    part(x+.09,z+d+.03,w-.18,.025,.11,'#93ffca',h-.31);
    for(let i=0;i<24;i++)part(x+.21+.15*Math.cos(i*.262),z+d,.04,.05,.09,dark,.48+.32*Math.sin(i*.262),'ball');
   }else if(k==='bed'||k==='floorbed'){
    const floor=k==='floorbed',top=floor?.15:.59;
    const band=(inset,b,len,ht,col,y)=>{
     if(f.head==='w')part(x+b,z+inset,len,d-2*inset,ht,col,y,'soft');
     else if(f.head==='e')part(x+w-b-len,z+inset,len,d-2*inset,ht,col,y,'soft');
     else part(x+inset,z+(f.head==='s'?d-b-len:b),w-2*inset,len,ht,col,y,'soft');
    };
    if(!floor){
     part(x,z,w,d,.24,'#85634d',.08,'soft');
     band(0,0,.11,.85,'#a6886c',.08);
    }
    part(x+.012,z+.025,w-.024,d-.045,top-(floor?.075:.32),linen,floor?.075:.32,'soft');
    const count=floor?1:2;
    for(let i=0;i<count;i++){
     if(f.head==='w')part(x+.135,z+.06+i*d/count,.39,d/count-.12,.14,linen,top,'soft');
     else if(f.head==='e')part(x+w-.525,z+.06+i*d/count,.39,d/count-.12,.14,linen,top,'soft');
     else part(x+.06+i*w/count,z+(f.head==='s'?d-.525:.135),w/count-.12,.39,.14,linen,top,'soft');
    }
    band(.02,.57,1.4,.1,c,top);
    band(.02,1.4,.4,.055,id==='guest-a'?'#b57f61':'#74928a',top+.095);
    band(.025,.57,.18,.06,linen,top+.09);
   }else if(k==='sofa'||k==='chair'||k==='sunbed'){
    const chair=k==='chair',sun=k==='sunbed',side=face==='w'||face==='e',length=side?d:w,depth=side?w:d;
    const rot=f.angle??({n:0,s:Math.PI,w:Math.PI/2,e:-Math.PI/2}[face]||0);
    function local(a,b,u,v,height,col,y,shape='soft'){
     const dx=a+u/2-length/2,dz=b+v/2-depth/2;
     part(x+w/2+dx*Math.cos(rot)+dz*Math.sin(rot)-u/2,z+d/2-dx*Math.sin(rot)+dz*Math.cos(rot)-v/2,u,v,height,col,y+base,shape,rot);
    }
    for(const a of [.042,length-.09])for(const b of [.04,depth-.09])local(a,b,.045,.045,chair?.31:.15,dark,0,'box');
    if(chair){
     local(0,0,length,depth,.09,c,.3);
     local(0,depth-.055,length,.055,.31,c,.38);
    }else if(sun){
     local(0,0,w,d,.09,teak,.14);
     local(.03,.03,w-.06,d-.06,.1,c,.23);
     local(.08,d-.45,w-.16,.32,.12,linen,.32);
    }else{
     local(0,0,length,depth,.15,'#627873',.14);
     for(let i=0;i<(f.seats||4);i++){
      const l=(length-.24)/(f.seats||4);
      local(.12+i*l,.02,l-.01,depth-.21,.14,'#c4d0bf',.28);
      local(.12+i*l,depth-.205,l-.012,.2,.49,c,.28);
     }
     for(const a of [0,length-.13])local(a,0,.13,depth,.35,c,.26);
     if(f.seats!==1)for(const a of [.16,length-.56])local(a,depth-.45,.4,.24,.38,a<1?'#c68860':linen,.39);
    }
   }else if(k==='table'||k==='counter'){
    const stone=k==='counter'||name==='아일랜드';
    panel(x,z,w,d,.065,stone?'#e9e3d4':c,h-.065+base-.075,stone?'stone':'oak');
    if(stone){
     part(x+.045,z+.04,w-.09,d-.08,h-.15,teak,.08);
     if(face==='w'){
      for(let b=.05;b<d-.45;b+=.64){
       part(x+.02,z+b,.035,.6,h-.2,'#af8863',.11);
       part(x+.005,z+b+.16,.018,.25,.025,dark,h-.18);
      }
      return true;
     }
     const count=Math.ceil(w/.7);
     for(let i=0;i<count;i++){
      part(x+.05+i*(w-.09)/count,z+(face==='n'?.015:d-.06),(w-.09)/count-.02,.045,h-.2,'#b49170',.105);
      part(x+.08+i*(w-.09)/count,z+(face==='n'?0:d-.015),.16,.01,.025,dark,h-.2);
     }
    }else for(const a of [.07,w-.13])for(const b of [.07,d-.13])part(x+a,z+b,.06,.06,h-.14,dark,base);
    if(id==='living'&&name.includes('8인')){
     for(let i=0;i<4;i++)for(const a of [.05,.64]){
      const b=z+.19+i*.8;
      part(x+a,b,.41,.42,.008,'#7c9185',h+.003,'soft');
      part(x+a+.065,b+.07,.28,.28,.025,linen,h+.012,'round');
      part(x+a+.085,b+.09,.24,.24,.008,'#e9dfcc',h+.037,'round');
     }
    }
   }else if(k==='bath'){
    const wood=id==='spa-out';
    panel(x,z,w,d,h,c,0,wood?'deck':'stone');
    panel(x+.2,z+.2,w-.4,d-.4,.03,'#d5fbfc',h,'water');
    for(const b of [z,z+d-.2])part(x,b,w,.2,.08,wood?teak:linen,h);
    for(const a of [x,x+w-.2])part(a,z+.2,.2,d-.4,.08,wood?teak:linen,h);
    if(wood)for(let i=0;i<21;i++)part(x+.02+i*.16,z+d-.015,.145,.035,h-.08,'#c39a6d',.08);
   }else if(k==='toilet'&&face==='e'){
    part(x,z,.18,d,h-.08,linen,.08,'soft');
    part(x+.11,z,w-.11,d,.38,linen,.09,'round');
    part(x+.225,z+.05,w-.29,d-.1,.025,'#98b9ba',.46,'round');
   }else if(k==='toilet'&&face==='w'){
    part(x+w-.18,z,.18,d,h-.08,linen,.08,'soft');
    part(x,z,w-.11,d,.38,linen,.09,'round');
    part(x+.065,z+.05,w-.29,d-.1,.025,'#98b9ba',.46,'round');
   }else if(k==='toilet'){
    part(x,z+(f.reverse?d-.19:0),w,.19,h-.08,'#fbfcfa',.08,'soft');
    part(x,z+(f.reverse?0:.1),w,d-.1,.38,linen,.09,'round');
    part(x+.055,z+(f.reverse?.07:.22),w-.11,d-.29,.025,'#a3bcb9',.46,'round');
   }else if(k==='sink'){
    part(x,z,w,d,.1,c,h-.1,'soft');
    if(id!=='kitchen')part(x+.04,z+.04,w-.08,d-.08,h-.18,teak,.08);
    part(x+.06,z+.11,w-.12,d-.16,.012,'#889fa1',h,'round');
    if(f.side){part(x+w-.06,z+d/2,.035,.035,.26,dark,h);part(x+w-.25,z+d/2,.22,.04,.04,dark,h+.23);return true}part(x+w/2,z+(f.reverse?d-.06:.035),.035,.035,.23,dark,h,'round');
    part(x+w/2,z+(f.reverse?d-.2:.04),.035,.16,.03,dark,h+.21);
   }else if(k==='hob'||k==='mixer'){
    part(x,z,w,d,.055,c,h-.055,'soft');
    if(id==='kitchen')for(const a of [.04,.34])for(const b of [.035,.275]){
     part(x+a,z+b,.2,.2,.009,'#94abac',h,'round');part(x+a+.012,z+b+.012,.176,.176,.009,dark,h+.009,'round');
    }else for(let i=0;i<5;i++){
     part(x+.04+i*.085,z+.1,.02,.38,.01,dark,h);
     part(x+.03+i*.085,z+.16+i*.04,.04,.06,.025,linen,h+.01);
    }
   }else if(k==='box'&&name==='키보드'){
    part(x,z,w,d,.025,dark,h-.025);
    for(let i=0;i<4;i++)part(x+.02,z+.015+i*.032,w-.04,.02,.01,'#759297',h);
   }else if(name.includes('옷장')||name.includes('옷 수납장')){
    part(x,z,w,d,h,c);
    const n=Math.round(w/.6);
    for(let i=0;i<n;i++){
     part(x+.01+i*w/n,z+(face==='n'?-.012:d-.012),w/n-.02,.02,h-.1,'#c7ae8c',.09);
     part(x+.07+i*w/n,z+(face==='n'?-.035:d),.02,.035,.55,brass,.87);
    }
   }else{
    if(k==='box'&&id==='kitchen'){
     part(x,z,w,d,h,c,.08,'soft');
     part(x+.04,z+d-.015,w-.08,.023,.04,dark,h*.78);
     if(name==='오븐')part(x+.05,z+d-.01,w-.1,.025,.48,'#1c2e35',.53);
     if(name==='냉장고')part(x+w/2-.02,z+d-.015,.04,.03,h-.12,dark,.15);
     return true;
    }
    if(k==='rack'&&id==='gym'){
     for(const a of [x,x+w-.08])for(const b of [z,z+d-.08])part(a,b,.08,.08,h,dark);
     for(const b of [z,z+d-.08])for(const y of [.1,h-.09])part(x,b,w,.08,.08,dark,y);
     part(x+w-.08,z,.08,d,.08,dark,h-.09);
     return true;
    }
    if(k==='mirror')for(let i=0;i<8;i++)part(x-.012,z+i*d/8,.02,.022,h,dark);
    if(k==='grill'){
     for(let i=0;i<15;i++)part(x+.06+i*.08,z+.05,.035,d-.1,.025,dark,h);
     for(let i=0;i<4;i++)part(x+.2+i*.28,z+d-.02,.085,.06,.085,brass,h-.18,'ball');
    }
    if(k==='screen'&&w<.8&&d<.8)part(x+w/2-.035,z+d/2-.035,.07,.07,.17,dark,.75);
    if(k==='cylinder'&&id==='music'&&!name.includes('의자'))part(x,z,w,d,.016,linen,h,'round');
    if(k==='pooltable')for(const a of [.07,w-.22])for(const b of [.07,d/2-.075,d-.22])part(x+a,z+b,.15,.15,.03,'#172e30',h+.015,'round');
    if(k==='bag')for(const y of [.44,1.55])part(x-.005,z-.005,w+.01,d+.01,.085,'#b37b54',y,'round');
    return false;
   }
   return true;
  }
  function trim(room,wall,from,to,y,height,low){
   id=room.id;
   function strip(start,len,w,h,c,base){
    if(wall.axis==='x')part(start,wall.z-w/2,len,w,h,c,base);
    else part(wall.x-w/2,start,w,len,h,c,base);
   }
   if(y===0&&height>.13)strip(from,to-from,.184,.085,'#a99a85',.08);
   if(low&&height>=.75)strip(from,to-from,.18,.025,'#968676',y+height);
  }
  function frame(room,wall,from,to,sill,height){
   id=room.id;
   const n=Math.ceil((to-from)/1.5);
   for(let i=0;i<=n;i++){
    const at=from+(to-from)*i/n;
    if(wall.axis==='x')part(at-.025,wall.z-.045,.05,.09,height,dark,sill);
    else part(wall.x-.045,at-.025,.09,.05,height,dark,sill);
   }
   for(const y of [sill,sill+height-.04]){
    if(wall.axis==='x')part(from,wall.z-.06,to-from,.12,.04,dark,y);
    else part(wall.x-.06,from,.12,to-from,.04,dark,y);
   }
  }
  return {panel,flush,facade,parking,furniture,part,trim,frame};
 }
 return {start,finish,skin};
}
