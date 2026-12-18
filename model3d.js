import {atelier} from './atelier.js?v=retreat-30a';
import {parcels,ramp,gardenPath,gates,fencePieces,estateOutline,garageOutline,outdoorStalls,outdoorAisles,garageAisles} from './site-layout.js?v=retreat-30a';
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {rooms,houseEntrances,bounds,footprint,stalls} from './rooms.js?v=retreat-30a';
import {furnishings} from './furniture.js?v=retreat-30a';
export function createModel(host,onSelect){
 const renderer=new THREE.WebGLRenderer({antialias:true,alpha:false});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setClearColor('#e8eeec');renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;host.append(renderer.domElement);
 const scene=new THREE.Scene();const camera=new THREE.PerspectiveCamera(42,1,.1,600);const controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;controls.dampingFactor=.09;controls.maxPolarAngle=Math.PI*.48;controls.minDistance=5;controls.maxDistance=350;controls.target.set(0,0,0);
 scene.add(new THREE.HemisphereLight('#e9f6fc','#697a61',2.7));const sun=new THREE.DirectionalLight('#fff0da',3);sun.position.set(-20,45,30);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.camera.left=-100;sun.shadow.camera.right=100;sun.shadow.camera.top=80;sun.shadow.camera.bottom=-80;sun.shadow.bias=-.001;scene.add(sun);
 let root=new THREE.Group();scene.add(root);let activeLevel='1F',offset={x:18,z:12},selectables=[],floorMeshes=[],labelSprites=[],options={},dragStart=null;
 const materials=new Map(),studio=atelier();let detail;
 function mat(color,extra={}){let key=color+JSON.stringify(extra);if(!materials.has(key))materials.set(key,new THREE.MeshStandardMaterial({color,roughness:.78,...extra}));return materials.get(key)}
 function addMesh(geo,m,x,y,z,room,parent=root){const o=new THREE.Mesh(geo,m);o.position.set(x-offset.x,y,z-offset.z);o.castShadow=true;o.receiveShadow=true;if(room)o.userData.room=room;parent.add(o);if(room)selectables.push(o);return o}
 function box(x,z,w,d,h,color,y=0,room=null,extra={}){return addMesh(new THREE.BoxGeometry(w,h,d),mat(color,extra),x+w/2,y+h/2,z+d/2,room)}
 function cylinder(x,z,w,d,h,color,y=0,room=null){return addMesh(new THREE.CylinderGeometry(Math.min(w,d)/2,Math.min(w,d)/2,h,24),mat(color),x+w/2,y+h/2,z+d/2,room)}
 function line(points,color='#fff',room=null){const g=new THREE.BufferGeometry().setFromPoints(points.map(([x,y,z])=>new THREE.Vector3(x-offset.x,y,z-offset.z)));const o=new THREE.Line(g,new THREE.LineBasicMaterial({color}));root.add(o);if(room)o.userData.room=room;return o}
 function text(content,x,z,size=2.3,room=null,color='#1c4142'){const c=document.createElement('canvas');const ctx=c.getContext('2d');ctx.font='600 30px Arial,"Malgun Gothic",sans-serif';c.width=Math.ceil(ctx.measureText(content).width)+28;c.height=60;ctx.fillStyle='#ffffffe6';ctx.beginPath();ctx.roundRect(1,1,c.width-2,58,8);ctx.fill();ctx.font='600 30px Arial,"Malgun Gothic",sans-serif';ctx.fillStyle=color;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(content,c.width/2,31);const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;const sprite=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,depthTest:false,depthWrite:false}));sprite.position.set(x-offset.x,3.6,z-offset.z);const height=Math.max(.95,size*.45);sprite.scale.set(height*c.width/60,height,1);sprite.renderOrder=10+labelSprites.length;sprite.visible=options.labels;root.add(sprite);labelSprites.push(sprite);if(room)sprite.userData.room=room;return sprite}
 function doorway(r,o){let x=r.x,z=r.z,axis='x',length=r.w;if(o.side==='s')z+=r.d;if(o.side==='e')x+=r.w;if(o.side==='e'||o.side==='w'){axis='z';length=r.d}return {x,z,axis,length,start:(axis==='x'?x:z)+o.at,end:(axis==='x'?x:z)+o.at+o.width,o,r}}
 function roomWalls(r,list){if(r.type==='hall'&&!r.indoor&&!r.entrance&&!r.passage)return;let h=options.lowWalls?.75:(r.height||2.85);
 const all=(r.entrance?[r]:list).flatMap(v=>[...(v.doors||[]).map(o=>doorway(v,o)),...(v.windows||[]).map(o=>({...doorway(v,o),glass:true})),...(v.openSides||[]).map(side=>({...doorway(v,{side,at:0,width:['n','s'].includes(side)?v.w:v.d}),open:true}))]);
 for(const side of ['n','s','e','w']){let wall=doorway(r,{side,at:0,width:['n','s'].includes(side)?r.w:r.d});let start=wall.axis==='x'?wall.x:wall.z,end=start+wall.length;
 let openings=all.filter(a=>a.axis===wall.axis&&Math.abs((a.axis==='x'?a.z:a.x)-(wall.axis==='x'?wall.z:wall.x))<.05&&a.end>start&&a.start<end).sort((a,b)=>a.start-b.start);let at=start;
 function segment(from,to,height=h,y=0,clr='#e7e4d8'){if(to-from<.02||height<=0)return;if(activeLevel!=='SITE')detail.trim(r,wall,from,to,y,height,options.lowWalls);if(wall.axis==='x')box(from,wall.z-.08,to-from,.16,height,clr,y,r.id);else box(wall.x-.08,from,.16,to-from,height,clr,y,r.id)}
 for(const a of openings){const st=Math.max(start,a.start),en=Math.min(end,a.end);segment(at,st);
 if(a.glass){const sill=a.o.sill??.65,gh=a.o.height??2.05;segment(st,en,Math.min(h,sill));if(h>sill+gh)segment(st,en,h-sill-gh,sill+gh);
 if(a.r.id===r.id){const slide=a.o.sliding&&options.windowsOpen,span=slide?(en-st)*.25:en-st;const opts=a.o.privacy?{transparent:false}:{transparent:true,opacity:.25,depthWrite:false};
 if(activeLevel!=='SITE')detail.frame(r,wall,st,st+span,sill,gh);
 if(wall.axis==='x')box(st,wall.z-.035,span,.07,gh,a.o.privacy?'#dbe3dc':'#86bdc1',sill,r.id,opts);else box(wall.x-.035,st,.07,span,gh,a.o.privacy?'#c5d9d6':'#86bdc1',sill,r.id,opts);
 if(a.o.sliding)text(slide?'통창 열림 · 외기 개방':'닫을 수 있는 슬라이딩 통창',r.x+r.w/2,r.z-.2,1.4);if(a.o.privacy&&!a.o.vent){box(st+.05,wall.z-.08,.1,.12,gh,'#617870',sill,r.id);box(st+.1,wall.z+.02,.8,.06,gh,'#dbe3dc',sill,r.id)}if(a.o.privacy&&!a.o.vent)text('불투명 환기창 · 10 cm 개방',r.x+5.9,r.z-.2,1.2);
 }}else if(!a.open){if(h>2.2)segment(st,en,h-2.2,2.2);
 if(a.r.id===r.id&&!a.o.vehicle){const leaf=Math.min(a.o.width,1);const y=options.lowWalls?.7:2.15;if(a.o.sliding){if(wall.axis==='x'){box(st,wall.z-.03,(en-st)*.25,.06,y,'#84aaa9',0,r.id);box(en-(en-st)*.25,wall.z-.03,(en-st)*.25,.06,y,'#84aaa9',0,r.id)}else{box(wall.x-.03,st,.06,(en-st)*.25,y,'#84aaa9',0,r.id);box(wall.x-.03,en-(en-st)*.25,.06,(en-st)*.25,y,'#84aaa9',0,r.id)}if(wall.axis==='x')box(st,wall.z-.05,en-st,.1,.045,'#526f65',y,r.id);else box(wall.x-.05,st,.1,en-st,.045,'#526f65',y,r.id);at=Math.max(at,en);continue;} // open door leaf remains visible in cutaway
 if(wall.axis==='x'){box(st,a.o.side==='s'?wall.z-leaf:wall.z,.065,leaf,y,'#b59877',0,r.id);box(st-.04,wall.z-.09,.08,.18,y+.05,'#6d7d71',0,r.id);box(en-.04,wall.z-.09,.08,.18,y+.05,'#6d7d71',0,r.id);if(a.o.width>1.6)box(en-.065,a.o.side==='s'?wall.z-leaf:wall.z,.065,leaf,y,'#b59877',0,r.id)}else{box(a.o.side==='e'?wall.x-leaf:wall.x,st,leaf,.065,y,'#b59877',0,r.id);box(wall.x-.09,st-.04,.18,.08,y+.05,'#6d7d71',0,r.id);box(wall.x-.09,en-.04,.18,.08,y+.05,'#6d7d71',0,r.id)}
 }}at=Math.max(at,en)}segment(at,end);
 }
 if(r.ensuite){const e=r.ensuite;detail.panel(r.x,r.z,e.w,e.d,.012,'#c3dad6',.077,'stone',r.id);box(r.x+e.w-.08,r.z,.16,e.d,h,'#dbe3dc',0,r.id);box(r.x,r.z+e.d-.08,e.w-.84,.16,h,'#dbe3dc',0,r.id);box(r.x+e.w-.84,r.z+e.d,.06,.9,options.lowWalls?.7:2.15,'#b59877',0,r.id);}
 }
 function drawFurniture(r){for(const f of furnishings(r)){
  if(detail.furniture(r,f))continue;
  let {x,z,w,d,h,color,kind}=f;const id=r.id;const entryBase=activeLevel==='SITE'&&r.entrance?.18:0;
  if(kind==='shoecabinet'){box(x,z,w,d,h,color,entryBase,id);for(let i=0;i<2;i++){box(x+.02+i*w/2,z+(f.face==='n'?-.01:d-.025),w/2-.04,.035,h-.06,'#c3ae8b',entryBase+.03,id);box(x+w/2-.08+i*.16,z+(f.face==='n'?-.04:d+.01),.025,.035,.12,'#576b62',entryBase+h*.52,id)}continue;}
  if(kind==='slipperrack'){for(const xx of [x,x+w-.04])box(xx,z,.04,d,h,color,entryBase,id);for(let tier=0;tier<3;tier++){const y=entryBase+.08+tier*.23;box(x,z,w,d,.035,color,y,id);for(let pair=0;pair<2;pair++)for(let shoe=0;shoe<2;shoe++)box(x+.034+pair*w*.46+shoe*w*.174,z+.045,w*.14,.20,.04,'#eadfc5',y+.035,id)}continue;}
  if(kind==='screen'){const horizontal=f.face==='w'||f.face==='e';const gh=f.screenHeight||w*9/16;if(horizontal){box(x,z,w,d,gh,color,h-gh,id);box(f.face==='e'?x+w+.003:x-.02,z+.04,.02,d-.08,gh-.08,'#537a87',h-gh+.04,id)}else{box(x,z,w,d,gh,color,h-gh,id);box(x+.04,f.face==='s'?z+d+.003:z-.02,w-.08,.02,gh-.08,'#537a87',h-gh+.04,id)}continue;}
  if(kind==='floorbed'){box(x,z,w,d,.06,color,0,id);box(x+.05,z+.08,w-.1,.3,.05,'#fcfaf1',.06,id);continue}
  if(kind==='canopy'){for(const xx of [x,x+w])for(const zz of [z,z+d]){cylinder(xx-.02,zz-.02,.04,.04,h,'#7c8579',0,id);line([[xx,h-.05,zz],[xx+(xx===x?-1.5:1.5),.02,zz+(zz===z?-1.5:1.5)]],'#97a18a');}if(options.roofs){const geo=new THREE.BufferGeometry();const v=[x,h,z,x+w,h,z,x+w,h,z+d,x,h,z,x+w,h,z+d,x,h,z+d];geo.setAttribute('position',new THREE.Float32BufferAttribute(v,3));geo.computeVertexNormals();const o=new THREE.Mesh(geo,mat(color,{side:THREE.DoubleSide,transparent:true,opacity:.55}));o.position.set(-offset.x,0,-offset.z);root.add(o)}continue}
  if(kind==='chair'||kind==='sofa'||kind==='sunbed'){const face=f.face||'n';box(x,z,w,d,kind==='chair'?.45:.43,color,0,id);const thick=kind==='chair'?.06:.15;const backH=kind==='sunbed'?.2:h-.43;
 if(face==='n'||face==='s')box(x,face==='n'?z+d-thick:z,w,thick,backH,color,.43,id);else box(face==='e'?x:x+w-thick,z,thick,d,backH,color,.43,id);continue}
 if(kind==='roundtable'){cylinder(x,z,w,d,.06,color,h-.06,id);cylinder(x+w/2-.16,z+d/2-.16,.32,.32,h-.06,'#a68a68',0,id);continue}
  if(kind==='mirror'){box(x,z,w,d,h,color,0,id,{metalness:.18,roughness:.14});for(let i=0;i<8;i++)line([[x-.015,.8,z+.22+i*1.98],[x-.015,2.95,z+1.55+i*1.98]],'#e2f7fa');continue}
 if(kind==='fan'){box(x,z,w,d,.3,color,h-.3,id);continue}
 if(kind==='table'||kind==='counter'||kind==='bench'){box(x,z,w,d,.08,color,h-.08,id);if(kind==='counter')box(x,z,w,d,h-.08,color,0,id);else for(const dx of [.07,w-.12])for(const dz of [.07,d-.12])box(x+dx,z+dz,.05,.05,h-.08,color,0,id);continue}
  if(kind==='bath'){box(x,z,w,d,h,color,0,id);box(x+.2,z+.2,w-.4,d-.4,.08,'#6ab7bb',h-.06,id,{metalness:.15,roughness:.25});continue}
  if(kind==='cylinder'||kind==='cymbal'||kind==='toilet'||kind==='fire'||kind==='bag'){
   if(kind==='cymbal'){cylinder(x+w/2-.02,z+d/2-.02,.05,.05,h-.06,'#35464d',0,id);cylinder(x,z,w,d,.06,color,h-.06,id)}else if(kind==='bag'){cylinder(x,z,w,d,h-.5,color,.3,id);cylinder(x+w/2-.02,z+d/2-.02,.04,.04,.5,'#6d7775',h-.2,id)}else{cylinder(x,z,w,d,h,color,0,id);if(kind==='fire'){const geo=new THREE.ConeGeometry(w*.22,.85,8);addMesh(geo,mat('#e5aa5a'),x+w/2,.8,z+d/2,id)}}continue;
  }
  if(kind==='tent'){const g=new THREE.BufferGeometry();let v=[0,0,0,w,0,0,w/2,h,0, 0,0,d,w/2,h,d,w,0,d, 0,0,0,w/2,h,0,0,0,d, w/2,h,0,w/2,h,d,0,0,d, w,0,0,w,0,d,w/2,h,0, w/2,h,0,w,0,d,w/2,h,d];g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.computeVertexNormals();const o=new THREE.Mesh(g,mat(color,{side:THREE.DoubleSide}));o.position.set(x-offset.x,0,z-offset.z);o.userData.room=id;o.castShadow=true;root.add(o);selectables.push(o);continue}
  if(kind==='pole'){cylinder(x,z,w,d,h,color,0,id);cylinder(x-.2,z-.2,.6,.6,.04,color,0,id);box(x-.1,z-.05,.4,.2,.16,'#536469',h,id);continue}
  if(kind==='telescope'){cylinder(x+w/2-.06,z+d/2-.06,.12,.12,h-.5,'#4d646b',0,id);box(x+.2,z+.35,f.tubeLength||.432,f.tubeDiameter||.232,f.tubeDiameter||.232,color,h-.35,id);for(let i=0;i<3;i++){let dx=Math.cos(i*2.1)*.55,dz=Math.sin(i*2.1)*.55;line([[x+w/2,h-.8,z+d/2],[x+w/2+dx,.1,z+d/2+dz]],'#475c63')}continue}
  if(kind==='violin'){cylinder(x,z,w,d,.6,color,h-.6,id);box(x+w/2-.06,z+.2,.12,.13,.7,'#7c4e32',h-.3,id);continue}
  if(kind==='rack'){for(const xx of [x,x+w-.08])box(xx,z,.08,d,h,color,0,id);box(x,z,w,.08,.08,color,h-.08,id);box(x,z,w,.08,.08,color,.1,id);continue}
  if(kind==='ring'){box(x,z,w,d,h,color,0,id);x+=.85;z+=.85;w=6.1;d=6.1;for(const xx of [x,x+w])for(const zz of [z,z+d])cylinder(xx-.04,zz-.04,.08,.08,1.8,'#e3e8df',h,id);for(let y=h+.4;y<h+1.6;y+=.35)line([[x,y,z],[x+w,y,z],[x+w,y,z+d],[x,y,z+d],[x,y,z]],'#d45f54');continue}
  if(kind==='shelf'&&r.id==='store-b'){for(const zz of [z,z+d-.055])box(x,zz,w,.055,h,color,0,id);for(let y=.16;y<h;y+=.44){box(x,z,w,d,.04,color,y,id);for(let j=0;j<3;j++)box(x+.04,z+.1+j*.71,.47,.62,.29,j%2?'#819899':'#c6b792',y+.04,id)}continue}
  if(kind==='shelf'){
   const east=f.face==='e',len=east?d:w,depth=east?w:d;
   const panel=(u,v,a,b,ht,c,y)=>east?box(x+v,z+u,b,a,ht,c,y,id):box(x+u,z+v,a,b,ht,c,y,id);
   panel(0,0,len,.04,h,color,0);
   for(const u of [0,len-.045])panel(u,0,.045,depth,h,color,0);
   for(let tier=0;tier<=4;tier++){
    const y=.09+tier*(h-.14)/4;
    panel(0,0,len,depth,.045,'#c8a97d',y);
    if(tier===4)break;
    const n=Math.floor((len-.14)/.21);
    for(let j=0;j<n;j++)panel(.07+j*.21,depth-.26,.18,.24,.22+(j%3)*.04,['#657f83','#b58d6c','#94a598'][(tier+j)%3],y+.045);
   }continue
  }
  if(f.front){
   const cub=kind==='cubicle',east=f.front==='e',length=east?d:w;
   const top=cub&&options.lowWalls?.83:h;
   const glass=cub?{}:{transparent:true,opacity:.32,depthWrite:false};
   const edge=(start,len,y,height,paint,props={},shift=0)=>{
    if(east)box(x+w-.03+shift,z+start,.035,len,height,paint,y,id,props);
    else box(x+start,z+(f.front==='n'?0:d-.03)+shift,len,.035,height,paint,y,id,props);
   };
   for(const at of [0,f.at+f.opening]){
    const len=at===0?f.at:length-at;
    edge(at,len,.1,top-.1,color,glass);
    edge(at,len,top,.04,'#526d6a');
   }
   if(cub){
    for(const xx of [x,x+w-.04])box(xx,z,.04,d,top-.12,color,.12,id);
    box(x+f.at,z+d-f.opening,.04,f.opening,top-.13,'#74988b',.13,id);
   }else{
    box(x,z,w,d,.11,'#d6e7e4',0,id);
    if(east)for(const zz of [z,z+d-.035])box(x,zz,w,.035,h,color,0,id,glass);
    else for(const xx of [x,x+w-.035])box(xx,z,.035,d,h,color,0,id,glass);
    const slide=f.at+f.opening;
    edge(slide,Math.min(f.opening,length-slide),.12,top-.12,'#80b1b8',glass,.04);
    edge(slide,.035,.75,.45,'#456663',{},.075);
    edge(0,length,.11,.03,'#849791');
    const hx=east?x+.14:x+w-.22,hz=z+d*.5;
    cylinder(hx,hz,.04,.04,1.94,'#617673',0,id);
    box(east?hx:hx-.26,hz,.28,.045,.045,'#617673',1.9,id);
    cylinder(hx+(east?.12:-.39),hz-.12,.26,.26,.055,'#779195',1.85,id);
   }
   continue;
  }
  if(kind==='shower'){
   box(x,z,w,d,.11,'#e6eee5',0,id);
   const glass={transparent:true,opacity:.32,depthWrite:false};
   if(f.sideEntry){
    box(x+w-.025,z,.04,d*.46,h,color,0,id,glass);
    box(x+w-.04,z,d*.02,d*.46,.05,'#527672',h,id);
    for(const zz of [z,z+d-.035])box(x,zz,w,.035,h,color,0,id,glass);
    box(x+.06,z+d*.48,.04,.04,1.88,'#607b7a',0,id);
    box(x+.08,z+d*.48,.3,.04,.04,'#617673',1.84,id);
    cylinder(x+.23,z+d*.48-.12,.28,.28,.05,'#779195',1.8,id);
   }else{
    box(x,z+d-.035,w,.07,h,color,0,id,glass);
    cylinder(x+w/2-.03,z+.2,.06,.06,1.8,'#607b7a',0,id);box(x+w/2-.2,z+.2,.4,.4,.07,'#91a3a0',1.8,id);
   }
   continue;
  }
  if(kind==='pooltable'||kind==='carom'||kind==='pingpong'){box(x,z,w,d,.18,'#8f7354',h-.18,id);box(x+.12,z+.12,w-.24,d-.24,.03,color,h,id);for(let i=0;i<4;i++)box(x+(i%2)*(w-.3),z+Math.floor(i/2)*(d-.3),.3,.3,h-.18,'#715c49',0,id);if(kind==='pingpong')box(x+w/2,z,.03,d,.16,'#bccdc6',h,id);else for(let k=0;k<4;k++)cylinder(x+.7+k*.18,z+.5,.09,.09,.09,['#f6f4e9','#d69d53','#c35552','#2e4354'][k],h+.03,id);continue}
  if(kind==='washer'){box(x,z,w,d,h,color,0,id);const door=new THREE.Mesh(new THREE.CylinderGeometry(.214,.214,.06,24),mat('#667e7e'));door.rotation.x=Math.PI/2;door.position.set(x+w/2-offset.x,h*.5,z+d-offset.z+.012);root.add(door);continue}
  if(kind==='piano'){box(x,z,w,d,h,color,0,id);box(x+.07,z+d-.25,w-.14,.24,.07,'#f4f3e8',h,id);for(let k=0;k<16;k++)box(x+.1+k*(w-.2)/16,z+d-.23,.025,.13,.055,'#18282e',h+.07,id);continue}
  if(kind==='car'){box(x,z,w,d,h*.55,color,0,id);box(x+.2,z+1,w-.4,d*.45,h*.45,'#4c6770',h*.55,id);continue}
  box(x,z,w,d,h,color,0,id);
  if(kind==='mixer')for(let i=0;i<7;i++)cylinder(x+.15+i*.13,z+.15,.05,.05,.06,i%2?'#afc2b4':'#4d656f',h,id);
 }}
 function drawStairs(r){
  for(let k=0;k<2;k++)for(let i=0;i<10;i++){
   const x=r.x+.2+1.8*k,z=r.z+.5+(k?9-i:i)*.3,y=.17*(i+1+k*10);
   box(x,z,1.4,.3,.17,'#987654',y-.17,r.id);
   box(x,z+(k?.27:0),1.4,.03,.012,'#f2d7ab',y+.08,r.id);
   if(i%3===0)cylinder(x+(k?0:1.34),z,.055,.055,.88,'#4a5555',y,r.id);
   if(i===0)box(x+(k?0:1.34),r.z+.3,.065,3.46,.07,'#735336',.93+k*1.7+.85,r.id).rotation.x=(k?1:-1)*Math.atan(.17/.3);
  }
 box(r.x,r.z,r.w,r.d,.08,'#d2cbbb',0,r.id);for(let flight=0;flight<2;flight++)for(let i=0;i<10;i++){let zi=flight===0?i:9-i;box(r.x+.2+flight*1.8,r.z+.5+zi*.3,1.4,.3,.08,'#bfae92',.17*(i+1+flight*10),r.id)}box(r.x+.2,r.z+3.5,3.2,1.2,.1,'#d2c6af',1.7,r.id);}
 function court(r){const c=r.court;let x=r.x+c.x,z=r.z+c.z,w=c.w,d=c.d,id=r.id,y=.14;
 box(x,z,w,d,.025,id==='basket'?'#c7ab7e':id==='tennis'?'#638c99':'#719776',.08,id);
 line([[x,y,z],[x+w,y,z],[x+w,y,z+d],[x,y,z+d],[x,y,z]],'#f8faf4');if(!c.vertical)line([[x+w/2,y,z],[x+w/2,y,z+d]],'#f8faf4');
 if(id==='futsal'||id==='basket'){const radius=id==='basket'?1.8:3;const pts=[];for(let i=0;i<=64;i++)pts.push([x+w/2+radius*Math.cos(i/64*2*Math.PI),y,z+d/2+radius*Math.sin(i/64*2*Math.PI)]);line(pts);const a=id==='basket'?5.8:6,b=id==='basket'?4.9:12;for(const k of [x,x+w-a])line([[k,y,z+(d-b)/2],[k+a,y,z+(d-b)/2],[k+a,y,z+(d+b)/2],[k,y,z+(d+b)/2],[k,y,z+(d-b)/2]]);}
 if(id==='futsal')for(const gx of [x,x+w]){box(gx-.05,z+d/2-1.5,.1,3,2,'#d6e7dd',0,id,{wireframe:true});line([[gx,2,z+d/2-1.5],[gx,2,z+d/2+1.5]],'#fff')}
 if(id==='tennis'&&c.vertical){box(x,z+d/2-.02,w,.04,.914,'#a9c2b4',0,id,{transparent:true,opacity:.5,wireframe:true});for(const xx of [x+1.37,x+w-1.37])line([[xx,y,z],[xx,y,z+d]]);for(const zz of [z+d/2-6.4,z+d/2+6.4])line([[x+1.37,y,zz],[x+w-1.37,y,zz]]);line([[x+w/2,y,z+d/2-6.4],[x+w/2,y,z+d/2+6.4]]);return}
 if(id==='tennis'){box(x+w/2-.02,z,.04,d,.914,'#a9c2b4',0,id,{transparent:true,opacity:.5,wireframe:true});for(const zz of [z+1.37,z+d-1.37])line([[x,y,zz],[x+w,y,zz]]);for(const xx of [x+w/2-6.4,x+w/2+6.4])line([[xx,y,z+1.37],[xx,y,z+d-1.37]]);line([[x+w/2-6.4,y,z+d/2],[x+w/2+6.4,y,z+d/2]]);}
 if(id==='basket')for(const gx of [x+.8,x+w-.8]){cylinder(gx,z+d/2,.12,.12,3.6,'#59717a',0,id);box(gx-.025,z+d/2-.9,.05,1.8,1.05,'#d1e1df',2.9,id);const ring=new THREE.Mesh(new THREE.TorusGeometry(.225,.025,8,24),mat('#b98052'));ring.rotation.x=Math.PI/2;ring.position.set(gx+(gx<x+w/2?.35:-.35)-offset.x,3.05,z+d/2-offset.z);root.add(ring)}
 }
 function slab(points,color,y,height,room){const shape=new THREE.Shape();points.forEach(([x,z],i)=>i?shape.lineTo(x,z):shape.moveTo(x,z));shape.closePath();const geo=new THREE.ExtrudeGeometry(shape,{depth:height,bevelEnabled:false});geo.rotateX(Math.PI/2);const mesh=new THREE.Mesh(geo,mat(color));mesh.position.set(-offset.x,y+height,-offset.z);mesh.receiveShadow=true;if(room)mesh.userData.room=room;root.add(mesh);if(room)selectables.push(mesh);}
 function siteBuilding(){
  // Reveal entry interiors in the massing view; the floor plans retain the complete envelope.
  const westCut=[[0,8.6],[1.9,8.6],[1.9,6.4],[0,6.4]];
  const groundWest=[[0,8.6],[1.9,8.6],[1.9,8.2],[2.35,8.2],[2.35,6.8],[1.9,6.8],[1.9,6.4],[0,6.4]];
  const entry=houseEntrances.find(r=>r.id==='entry-terrace'),door=entry.doors.find(d=>d.side==='n');
  const left=entry.x+door.at,right=left+door.width;
  const ground=footprint['1F'].flatMap(p=>p[0]===entry.x&&p[1]===17.4?[[entry.x+entry.w,17.4],[entry.x+entry.w,entry.z],[right,entry.z],[right,entry.z-.45],[left,entry.z-.45],[left,entry.z],[entry.x,entry.z],p]:[p]).concat(groundWest);
  const upper=footprint['2F'].concat(westCut);
  slab(footprint['1F'],'#acbdb7',.1,.08,'living');slab(ground,'#e3e4d9',.18,3.1,'living');slab(upper,'#d7ded3',3.28,3.1,'guest-b');slab(upper,'#46565c',6.38,.15,'guest-b');studio.skin(root.children.at(-1),'roof');detail.facade(footprint,rooms,options.roofs,gardenPath);
  text('펜션 · 내부 보기',16,12,2.8,'living');
 }
 function entryFacade(r){
  const first=root.children.length,previous=options;
  if(activeLevel==='SITE')options={...options,lowWalls:false};
  roomWalls(r,[r]);
  if(activeLevel==='SITE')for(const mesh of root.children.slice(first))mesh.position.y+=.18;
  options=previous;
  if(activeLevel==='SITE')text(r.id==='entry-side'?'미닫이문 현관 · 복도 연결':'신발장 현관 · 맨 왼쪽 주방 연결',r.x+r.w/2,r.z+r.d/2,1.5,r.id);
 }
 function parkingLines(list,aisles,room){const basement=room==='parking',painted=new Set();for(const t of aisles)box(t.x,t.z,t.w,t.d,.015,basement?'#697a80':'#adc4b7',.075,room);for(const t of list){if(basement)detail.parking(t);else{for(const x of [t.x,t.x+t.w]){const key=t.z+'@'+x.toFixed(3);if(painted.has(key))continue;painted.add(key);box(x-.055,t.z,.11,t.d,.015,'#ffffff',.101,room)}box(t.x,t.z+(t.z<60?0:t.d-.1),t.w,.1,.015,'#fff',.103,room)}box(t.x,t.z,t.w,t.d,.015,t.ev?'#418e80':basement?'#95a1a4':'#74858b',.08,room);text((t.ev?'EV P':'P')+t.number,t.x+t.w/2,t.z+((basement?Math.floor((t.number-1)/11)%2:t.z>60)?.5:t.d-.5),.7);}}
 function boundaries(){for(const f of fencePieces()){const length=f.end-f.start;if(f.axis==='x')box(f.start,f.z-.08,length,.16,1.5,'#869b83');else box(f.x-.08,f.start,.16,length,1.5,'#869b83');}
 for(const g of gates){const horizontal=g.axis==='x';for(const at of [0,g.width])box(g.x+(horizontal?at:0)-.08,g.z+(horizontal?0:at)-.08,.16,.16,1.8,'#506f65');const leaf=g.width/2;for(const at of [0,g.width]){if(horizontal)box(g.x+at-.025,g.z,.05,leaf,1.4,'#668980');else box(g.x,g.z+at-.025,leaf,.05,1.4,'#668980');}text(g.name,g.x+(horizontal?g.width/2:0),g.z+(horizontal?0:g.width/2),1.1);}}
 function drawRamp(base){const t=ramp;let vertices=[];const ranges=[0,1.5,t.d-1.5,t.d],levels=[base,base-.12,base-3.48,base-3.6];for(let i=0;i<3;i++){const a=[t.x,levels[i],t.z+ranges[i]],b=[t.x+t.w,levels[i],t.z+ranges[i]],c=[t.x+t.w,levels[i+1],t.z+ranges[i+1]],d=[t.x,levels[i+1],t.z+ranges[i+1]];vertices.push(...a,...b,...c,...a,...c,...d)}const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));geo.computeVertexNormals();const mesh=new THREE.Mesh(geo,mat('#a4b8b0',{side:THREE.DoubleSide}));mesh.position.set(-offset.x,0,-offset.z);root.add(mesh);box(t.landing.x,t.landing.z,t.landing.w,t.landing.d,.08,'#afc0b7',base-3.68);text('담장 밖 지하 진출입 · 6 m',-8,11,1.5);}
 function basementWalls(){const points=garageOutline;const height=options.lowWalls?.75:3.4;for(let i=0;i<points.length;i++){const a=points[i],b=points[(i+1)%points.length];if(a[0]===b[0]){let lo=Math.min(a[1],b[1]),hi=Math.max(a[1],b[1]);if(a[0]===-5){box(-5.08,lo,.16,ramp.landing.z-lo,height,'#d8e1d7');box(-5.08,ramp.landing.z+ramp.landing.d,.16,hi-ramp.landing.z-ramp.landing.d,height,'#d8e1d7')}else box(a[0]-.08,lo,.16,hi-lo,height,'#d8e1d7');}else box(Math.min(a[0],b[0]),a[1]-.08,Math.abs(b[0]-a[0]),.16,height,'#d8e1d7');}}
 function disposeRoot(){root.traverse(o=>{if(o.isInstancedMesh){o.dispose();o.material.dispose()}if(o.geometry)o.geometry.dispose();if(o.userData.roof)o.material.dispose();if(o.material&&o.type==='Sprite'){o.material.map?.dispose();o.material.dispose()}if(o.material?.type==='LineBasicMaterial')o.material.dispose()});scene.remove(root);root=new THREE.Group();scene.add(root);selectables=[];floorMeshes=[];labelSprites=[];}
 function rebuild(level,selected,opt){activeLevel=level;options=opt;offset=level==='SITE'?{x:50,z:33}:level==='B1'?{x:16.5,z:18.5}:{x:18,z:10};disposeRoot();detail=studio.start(root,offset,selectables,box);
  const span=level==='SITE'?100:level==='B1'?34:26;
  Object.assign(sun.shadow.camera,{left:-span,right:span,top:level==='SITE'?80:span,bottom:level==='SITE'?-80:-span,far:level==='SITE'?500:125});
  sun.shadow.camera.updateProjectionMatrix();sun.shadow.bias=level==='SITE'?-.001:-.00018;
  sun.shadow.normalBias=level==='SITE'?0:.025;
  const list=rooms.filter(r=>r.level===level);if(level==='1F')list.push(rooms.find(r=>r.id==='bbq'));if(level==='SITE')list.push(...houseEntrances);
  if(level==='SITE'){for(const p of parcels){const base=box(p.x,p.z,p.w,p.d,.12,p.id==='home'?'#b3ca94':'#d0dec9',-.12);if(p.id==='home')studio.skin(base,'grass');}box(-12,-7,122,5,.06,'#bac5c0');box(38,70.5,72,5,.06,'#bac5c0');box(gardenPath.x,gardenPath.z,gardenPath.w,gardenPath.d,.025,'#c8c4b4',.01);siteBuilding();drawRamp(0);boundaries();parkingLines(outdoorStalls,outdoorAisles,'outdoor-parking');}
 else if(level==='B1'){slab(garageOutline,'#879397',-.3,.3);studio.skin(root.children.at(-1),'stone');
  for(const z of [6.5,25.5])for(let x=2;x<30;x+=2)detail.part(x,z,1,.085,.014,'#ffce73',.093);
  for(const x of [-2,31])for(let z=7;z<25;z+=2)detail.part(x,z,.085,1,.014,'#ffce73',.093);drawRamp(3.6);basementWalls();}
 else slab(footprint[level],'#acbdb7',-.3,.3);
  for(const r of list){if(r.id==='parking'){parkingLines(stalls,garageAisles,'parking');drawFurniture(r);text('42대 · EV 8 · 6 m 순환 통로',16,6.5,1.5,'parking');continue;}let f=box(r.x,r.z,r.w,r.d,r.id.startsWith('outdoor-parking')?.025:.075,r.color,r.entrance&&level==='SITE'?.18:r.parent?.012:0,r.id);const finish=studio.finish(r);f.userData.baseColor=finish?.[1]??r.color;f.userData.finish=finish?.[0];floorMeshes.push(f);
   if(r.id==='pool'){detail.panel(r.x,r.z,r.w,r.d,.13,'#adf6ff',.08,'water',r.id);}
   if(!r.entrance&&((level!=='SITE'&&r.id!=='bbq')||r.indoor))roomWalls(r,list);if(r.entrance)entryFacade(r);if(r.id==='gym'){for(let xx=r.x;xx<r.x+r.w;xx++)line([[xx,.085,r.z],[xx,.085,r.z+r.d]],'#9bb3ae');for(let zz=r.z;zz<r.z+r.d;zz++)line([[r.x,.085,zz],[r.x+r.w,.085,zz]],'#9bb3ae');text('주짓수 · 8 × 6 m',r.x+4.52,r.z+12.32,1.7);for(const t of r.zones){
     const a=r.x+t.x,b=r.z+t.z;
     if(t.r){
      for(let j=0;j<24;j++)line([j,j+.56].map(k=>[a+t.r*Math.cos(k*Math.PI/12),.099,b+t.r*Math.sin(k*Math.PI/12)]),'#f5daa5');
     }else{
      for(let j=0;j<t.w-.12;j+=.36)for(const zz of [b,b+t.d])box(a+j,zz,Math.min(.19,t.w-j),.033,.01,'#fbe0ae',.096,r.id);
      for(let j=0;j<t.d-.12;j+=.36)for(const xx of [a,a+t.w])box(xx,b+j,.033,Math.min(.19,t.d-j),.01,'#fbe0ae',.096,r.id);
      if(t.name)text(t.name,a+t.w/2,b+t.d/2,1.15,r.id);
     }
    }}
   if(r.id.startsWith('stairs'))drawStairs(r);else drawFurniture(r);
   if(['futsal','tennis','basket'].includes(r.id))court(r);
   if(r.indoor&&(!opt.lowWalls||opt.roofs)){for(const xx of [r.x+.12,r.x+r.w-.12])for(const zz of [r.z+.12,r.z+r.d-.12])box(xx-.07,zz-.07,.14,.14,r.height||3,'#8a9c97',0,r.id);}
   if(!(level==='SITE'&&r.id==='bbq')&&(r.roofAlways||((r.roof||r.indoor)&&opt.roofs)))box(r.x-.1,r.z-.1,r.w+.2,r.d+.2,.18,'#647b73',r.height||3,r.id,{transparent:true,opacity:r.roofAlways?.38:.8});
   if(r.id==='bbq'){detail.panel(r.x,r.z,r.w,r.d,.18,'#ca9c75',0,'deck',r.id);for(const xx of [r.x+.15,r.x+r.w-.15])for(const zz of [r.z+.15,r.z+r.d-.15])box(xx-.07,zz-.07,.14,.14,3,'#7f8d7c',.18,r.id);text('주방 바로 앞 · 한 단 +0.18 m',r.x+6,r.z+4.6,1.2);}
   if(r.type!=='hall'&&!r.id.startsWith('outdoor-parking'))text(r.name+(r.south?' · 남향':''),r.x+r.w/2,r.z+r.d/2,r.level==='SITE'?2.8:r.w<5?1.8:2.5,r.id);
  }
  if(level!=='SITE'){text('N · 북쪽',18,-3,2.2);text('S · 남쪽',18,27,2.2,null,'#917440');}
  detail.flush();highlight(selected);resize();reset();
 }
 let dirty=true;
 function invalidate(){dirty=true}
 function highlight(id){invalidate();for(const f of floorMeshes){f.material=mat(f.userData.baseColor,{name:f.userData.finish||'',emissive:f.userData.room===id?'#396c53':'#000000',emissiveIntensity:.12});if(f.userData.finish)studio.skin(f,f.userData.finish)}}
 function reset(){const site=activeLevel==='SITE';const fit=site?Math.max(1,1.3/camera.aspect):Math.max(1,.82/camera.aspect);camera.position.set((site?85:activeLevel==='B1'?43:38)*fit,(site?85:activeLevel==='B1'?45:39)*fit,(site?95:activeLevel==='B1'?49:42)*fit);controls.target.set(0,0,0);controls.update()}
 function preset(name){const s=activeLevel==='SITE';const fit=Math.max(1,(s?1.4:.9)/camera.aspect);const distance=(s?115:activeLevel==='B1'?56:47)*fit;if(name==='top'){camera.position.set(0,distance*1.2,.01);controls.target.set(0,0,0)}else if(name==='south'){camera.position.set(0,distance*.68,distance);controls.target.set(0,0,0)}controls.update()}
 function zoom(factor){const delta=camera.position.clone().sub(controls.target);delta.multiplyScalar(1/factor);if(delta.length()>controls.minDistance&&delta.length()<controls.maxDistance)camera.position.copy(controls.target).add(delta);controls.update()}
 function resize(){invalidate();const w=host.clientWidth,h=host.clientHeight;if(w&&h){renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}}
 new ResizeObserver(resize).observe(host);const ray=new THREE.Raycaster();const mouse=new THREE.Vector2();renderer.domElement.addEventListener('pointerdown',e=>dragStart={x:e.clientX,y:e.clientY});renderer.domElement.addEventListener('pointerup',e=>{if(!dragStart||Math.hypot(e.clientX-dragStart.x,e.clientY-dragStart.y)>6)return;const b=renderer.domElement.getBoundingClientRect();mouse.set((e.clientX-b.left)/b.width*2-1,-(e.clientY-b.top)/b.height*2+1);ray.setFromCamera(mouse,camera);const hit=ray.intersectObjects(selectables).map(h=>h.object.userData.ids?.[h.instanceId]??h.object.userData.room).find(Boolean);if(hit)onSelect(hit)});
 renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();host.insertAdjacentHTML('beforeend','<p class="viewer-caption">그래픽 화면이 중단되었습니다. 평면도를 사용하거나 페이지를 새로고침해 주세요.</p>')});
 // At site scale centimetre-separated markings need a tighter depth range.
 const previousCamera=new THREE.Matrix4();

 renderer.setAnimationLoop(()=>{
  if(host.classList.contains('hidden'))return;
  controls.update();
  camera.updateMatrix();
  if(!dirty&&camera.matrix.elements.every((v,i)=>Math.abs(v-previousCamera.elements[i])<1e-8))return;
  const distance=camera.position.distanceTo(controls.target);
  camera.near=activeLevel==='SITE'?Math.max(.1,Math.min(12,(distance-78)*.25)):0.1;
  camera.updateProjectionMatrix();
  renderer.render(scene,camera);
  previousCamera.copy(camera.matrix);dirty=false;
 });
 function focus(id){const r=rooms.find(r=>r.id===id);if(!r)return;const center=new THREE.Vector3(r.x+r.w/2-offset.x,0,r.z+r.d/2-offset.z);const distance=Math.max(r.w,r.d)*1.4;controls.target.copy(center);camera.position.copy(center).add(new THREE.Vector3(distance*.65,distance,distance*.9));controls.update()}
 return {focus,rebuild,highlight,reset,preset,zoom,resize,setLabels(on){invalidate();labelSprites.forEach(s=>s.visible=on)},info(){return{level:activeLevel,objects:selectables.length,rooms:floorMeshes.length,canvas:renderer.domElement.width+'×'+renderer.domElement.height}}};
}
