// Coordinates in metres. Parcels meet at x=38; there is no intervening alley.
export const yardShift=2.75;
const homeDepth=44-yardShift,south=homeDepth-2;
export const parcels=[{id:'home',name:'주택 부지',x:-2,z:-2,w:40,d:homeDepth},{id:'sports',name:'운동시설 부지',x:38,z:-2,w:68,d:72.5}];
export const estateOutline=[[-2,-2],[106,-2],[106,70.5],[38,70.5],[38,south],[-2,south]];
export const ramp={x:-11,z:-2,w:6,d:24.5,landing:{x:-11,z:22.5,w:6,d:6}};
export const gardenPath={x:16,z:22.4,w:2,d:south-22.4};
export const gates=[
 {id:'home-gate',name:'주택 대문',x:-.75,z:-2,axis:'x',width:2.4,vehicle:false},
 {id:'garden-gate',name:'마당 정문',x:16,z:south,axis:'x',width:2,vehicle:false},
 {id:'link-gate',name:'두 부지 연결문',x:38,z:32,axis:'z',width:1.5,vehicle:false},
 {id:'sports-walk',name:'운동시설 사람 출입구',x:104.4,z:70.5,axis:'x',width:1.5,vehicle:false},
 {id:'sports-car',name:'운동시설 차량 출입구',x:77.75,z:70.5,axis:'x',width:6,vehicle:true},
 {id:'garage-gate',name:'담장 밖 지하주차장 진출입',x:-11,z:-2,axis:'x',width:6,vehicle:true}
];
export const fenceSegments=[
 {x:-2,z:-2,axis:'x',length:40},{x:-2,z:-2,axis:'z',length:homeDepth},{x:-2,z:south,axis:'x',length:40},
 {x:38,z:-2,axis:'z',length:72.5},{x:38,z:-2,axis:'x',length:68},{x:106,z:-2,axis:'z',length:72.5},{x:38,z:70.5,axis:'x',length:68}
];
export function fencePieces(){return fenceSegments.flatMap(s=>{const start=s.axis==='x'?s.x:s.z,end=start+s.length;const cuts=gates.filter(g=>g.axis===s.axis&&Math.abs((s.axis==='x'?g.z:g.x)-(s.axis==='x'?s.z:s.x))<.001).sort((a,b)=>(s.axis==='x'?a.x:a.z)-(s.axis==='x'?b.x:b.z));let at=start,out=[];for(const g of cuts){const t=g.axis==='x'?g.x:g.z;if(t>at)out.push({...s,start:at,end:Math.min(t,end)});at=Math.max(at,t+g.width)}if(at<end)out.push({...s,start:at,end});return out.filter(p=>p.end>p.start)})}
const outsideRows=[{x:39.5,z:25.5,count:14},{x:84,z:20,count:8},{x:39.5,z:64,count:14}];
export const outdoorStalls=outsideRows.flatMap((row,j)=>Array.from({length:row.count},(_,i)=>({number:outsideRows.slice(0,j).reduce((n,r)=>n+r.count,0)+i+1,x:row.x+i*2.7,z:row.z,w:2.7,d:5.5})));
export const outdoorAisles=[{x:39.5,z:31,w:38,d:6},{x:84,z:25.5,w:21.6,d:6},{x:77.5,z:25.5,w:6.5,d:45},{x:39.5,z:58,w:38,d:6}];
// Keep the original numbering across the two openings.
export const garageOutline=[[-5,-2],[38,-2],[38,39],[-5,39]];
export const garageAisles=[{x:-5,z:-2,w:6,d:36},{x:1,z:3.5,w:33,d:6},{x:1,z:22.5,w:33,d:6},{x:28,z:9.5,w:6,d:13}];
export const undergroundStalls=Array.from({length:44},(_,i)=>({number:i+1,x:1+i%11*2.7,z:[-2,9.5,17,28.5][Math.floor(i/11)],w:2.7,d:5.5,ev:i<8})).filter(t=>![22,33].includes(t.number));
