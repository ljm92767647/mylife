import {stalls} from './rooms.js?v=retreat-29a';
// All bounding sizes and positions are metres, shared without rescaling by SVG and 3D.
export function furnishings(r){
 const a=[];
 const F=(name,x,z,w,d,h=.8,color='#a89376',kind='box',extra={})=>{const f={name,x:r.x+x,z:r.z+z,w,d,h,color,kind,...extra};a.push(f);return f};
 const chair=(x,z,face='n',name='의자')=>F(name,x,z,.45,.47,.77,'#728a83','chair',{face});
 const sofa=(x,z,face='s',name='4인 소파')=>F(name,x,z,face==='w'||face==='e'?.95:3,face==='w'||face==='e'?3:.95,.85,'#99aaa0','sofa',{face});
 const TV=(x,z,w=1.67,face='s',name='TV')=>F(name,x,z,face==='e'||face==='w'?.101:w,face==='e'||face==='w'?w:.101,1.9,'#213b47','screen',{face,screenHeight:w*9/16});
 const shelf=(x,z,w=1.2,d=.35)=>F('수납 선반',x,z,w,d,2,'#ad987b','shelf',{face:r.id==='store-b'?'w':'s'});
 const toilet=(x,z)=>{F('변기',x,z,.4,.7,.75,'#f0f3ee','toilet');F('세면대',x+.85,z,.6,.5,.85,'#e0e9e2','sink')};
 const table=(x,z,w,d,name='8인 식탁')=>{F(name,x,z,w,d,.74,'#b99a73','table');for(let i=0;i<3;i++){chair(x+.1+i*(w-.65)/2,z-.65,'s');chair(x+.1+i*(w-.65)/2,z+d+.15,'n')}chair(x-.65,z+d/2-.235,'e');chair(x+w+.2,z+d/2-.235,'w')};
 const PC=(x,z,i)=>{F('PC '+i+' · UTESPELARE 책상',x,z,1.6,.8,.75,'#af987b','table');F('PC '+i+' · 27인치 모니터',x+.49,z+.15,.615,.18,1.22,'#263e4b','screen',{screenHeight:.36,face:'s'});F('키보드',x+.55,z+.53,.45,.15,.78,'#35474b');chair(x+.575,z+1.02,'n','PC '+i+' 의자')};
 const single=(x,z,face)=>F('1인 소파',x,z,.84,.84,.84,'#bf9675','sofa',{face,seats:1});
 const circle=(name,x,z,size,height=.46)=>F(name,x,z,size,size,height,'#b79068','roundtable');
 // Front openings are measured along the shower's glass panel.
 const shower=(x,z,w,d,front,at)=>F('샤워 부스 · 미닫이문',x,z,w,d,2.08,'#9ac4c7','shower',{front,at,opening:.72});
 const basin=(x,z,side=false)=>F('세면대',x,z,side?.49:.65,side?.61:.51,.86,'#e3ece7','sink',{side});
 const wc=(x,z,face='s')=>F('양변기',x,z,'we'.includes(face)?.7:.41,'we'.includes(face)?.41:.7,.78,'#f6f6f2','toilet',{face,reverse:face==='n'});
 if(r.id==='master'){
  F('독립 샤워 부스',.12,.13,.89,1.55,2.08,'#99c4c6','shower',{sideEntry:true});
  basin(2.19,.12);wc(1.42,.12);
 }else if(r.ensuite){
  shower(.11,.11,1.08,1.21,'e',.08);basin(1.56,.11);wc(.11,1.61,'e');
 }
 if(r.type==='sleep'){
  if(['guest-c','guest-d'].includes(r.id)){
   F('벽붙임 옷장',1.36,.09,2,.6,2.1,'#b7a384');
   const cz=r.d-3.55;
   circle('2인 원형 테이블',1.66,cz-.39,.78,.72);
   chair(1.825,cz-.98,'s');chair(1.825,cz+.51,'n');
   F('더블 침대',1.38,r.d-1.75,2,1.5,.6,'#eee4ce','bed',{head:'e'});
   TV(.09,r.d-1.95,1.22,'e','서쪽 벽 TV');
  }else if(r.id==='master'){
   F('킹 침대',4.23,2.87,2,1.8,.6,'#efe3cd','bed',{head:'w'});
   F('벽붙임 옷장',.1,r.d-.78,3.76,.68,2.15,'#b7a384','box',{face:'n'});
   F('스타일러',.1,3.22,.6,.65,1.85,'#bac7c1');
   F('ㄱ자 책상 · 북쪽',4.12,.14,1.83,.63,.75,'#b49d7d','table');
   F('ㄱ자 책상 · 옆면',5.32,.77,.63,1.25,.75,'#b49d7d','table');
   chair(4.52,1.04,'n','서재 의자');TV(4.45,.33,.615,'s','서재 컴퓨터');a.at(-1).h=1.2;
   TV(7.8,2.16,1.56,'w','동쪽 벽 TV');
  }else{
   F('퀸 침대',5.4,r.d-2.12,1.6,2,.6,'#eee4ce','bed',{head:'s'});
   F('벽붙임 행거',2.6,.09,1.5,.5,1.75,'#81938b','rack');
   F('벽붙임 옷장',4.3,.09,1.8,.6,2.1,'#b7a384');
   F('벽붙임 이불장',.09,r.d-1.5,.6,1.3,2,'#b6a286','shelf',{face:'e'});
   TV(.09,3.42,1.22,'e','서쪽 벽 TV');
   for(let i=0;i<5;i++)F('바닥 침구 '+(i+1),1.25+i*.75,3.49,.75,2,.06,'#f0eadb','floorbed');
  }
 }
 switch(r.id){
 case 'entry-side':F('현관 벽붙임 신발장',.12,.08,1,.31,1.1,'#b39c7c','shoecabinet');F('현관 실내화 거치대',1.18,.08,.58,.29,.8,'#78968c','slipperrack');break;
 case 'entry-terrace':F('테라스 입구 벽붙임 신발장',3.02,1.64,.75,.28,.9,'#b39c7c','shoecabinet',{face:'n'});F('테라스 입구 실내화 거치대',3.81,1.62,.49,.3,.8,'#78968c','slipperrack');break;
 case 'parking':
  [0,3,6,12,18,25,33,40].forEach((i,k)=>{const s=stalls.find(t=>t.number===i+1);F('P'+s.number+' · SUV 5.06 × 1.98 m',s.x-r.x+.36,s.z-r.z+(s.ev?.40:.22),1.98,5.06,1.8,['#eef0e9','#527585','#293e48'][k%3],'car')});
  for(let i=0;i<8;i++)F('EV '+(i+1)+' 충전기',stalls[i].x-r.x+1.1,-1.9-r.z,.45,.18,1.3,'#3a9b82','charger');break;
 case 'store-b':for(let i=0;i<8;i++)shelf(2.87,.48+i*2.62,.58,2.34);break;
 case 'music':
  F('Yamaha C3X 그랜드 피아노',.55,.6,1.49,1.86,1.01,'#21333d','piano');F('피아노 벤치',.9,2.72,.8,.35,.5,'#4a544f');
  F('Yamaha P-125a 건반',.6,4,1.326,.295,.9,'#283a42','piano');chair(1,4.6,'n','건반 의자');
  F('22인치 베이스 드럼',4.9,1.0,.559,.5,.8,'#9d6550','cylinder');F('스네어 14인치',4.45,1.85,.356,.356,.75,'#ac8c63','cylinder');F('플로어 탐 16인치',5.5,1.8,.406,.406,.8,'#976245','cylinder');F('탐 10인치',4.8,.6,.254,.254,1.1,'#997351','cylinder');F('탐 12인치',5.2,.6,.305,.305,1.05,'#ad7658','cylinder');
  F('드럼 의자',4.93,2,.35,.35,.55,'#344f56','cylinder');for(let i=0;i<3;i++)F('심벌',4.25+i*.75,.35+(i%2)*2.1,.45,.45,1.45,'#b8a260','cymbal');F('마이크',3.3,4,.18,.18,1.65,'#344d55','pole');F('바이올린 · 스탠드',.5,5.3,.25,.6,1.2,'#af7649','violin');break;
 case 'record':
  F('음악방을 향하는 녹음 작업대',.6,1,.75,2.2,.75,'#a48f78','table');TV(.72,1.3,.615,'e','녹음 컴퓨터');a[a.length-1].h=1.22;F('EDM 믹서',.85,2.2,.45,.6,.8,'#35505c','mixer');chair(1.65,1.85,'w','음악방을 향하는 작업 의자');sofa(3.4,1.1,'w','벽쪽 녹음실 소파');shelf(2.7,.15,1.5);break;
 case 'gaming':for(let i=0;i<5;i++)PC(.25+i*1.7,.2,i+1);
  for(let i=0;i<2;i++){F('GTElite 레이싱 리그 '+(i+1),.6+i*1.55,4.5,.825,1.48,.865,'#536472','racing',{face:'s'});TV(.65+i*1.55,5.94,.72,'n','레이싱 PC '+(i+1));a.at(-1).h=1.24}sofa(6.12,2.98,'e');TV(8.7,3.4,1.67,'w','Xbox TV');F('Xbox',8.3,5.45,.151,.151,.301,'#263e34');break;
 case 'board':F('72인치 8인 원탁',2.0855,2.0355,1.829,1.829,.762,'#b99a73','roundtable');for(let i=0;i<8;i++){const angle=i*Math.PI/4;const f=chair(3+1.43*Math.cos(angle)-.225,2.95+1.43*Math.sin(angle)-.235,'n','원탁 의자 '+(i+1));f.angle=Math.PI/2-angle} shelf(.3,.15,5.4);break;
 case 'passage-c':case 'passage-d':F('창가 화분',.42,r.d-.94,.66,.66,1.65,'#65875d','tree');break;
 case 'lounge':
  sofa(.5,2.58,'s','남향 4인 소파');
  circle('거실 원형 테이블',1.39,4.42,1.22);
  single(.18,4.61,'e');single(2.98,4.61,'w');break;
 case 'living':TV(.08,2.1,2.235,'e','서쪽 벽 100인치 TV');F('벽쪽 미디어 콘솔',.18,1.8,.45,3,.5,'#b7a081','table');
  F('5인 일체형 소파 · 남쪽 두 좌석 연장',3.65,2.05,2.44,3.75,.88,'#91a99c','sectional',{face:'w',seats:5,depth:1.1});
  circle('6인 원형 테이블',2.59,2.2,1.54,.48);
  F('남향 2인 소파',2.28,.8,2.05,.93,.85,'#bf9675','sofa',{face:'s',seats:2});
  F('PlayStation',.2,3.4,.1,.26,.39,'#e5ece8');for(const z of [1.3,5])F('스피커',.1,z,.32,.25,1.1,'#254047');F('세로형 8인 식탁 · 양쪽 4인',7.95,1.55,1.1,3.2,.74,'#b99a73','table');for(let i=0;i<4;i++){const z=1.55+.4+i*.8-.235;chair(7.3,z,'e','식탁 서쪽 의자 '+(i+1));chair(9.25,z,'w','식탁 동쪽 의자 '+(i+1));}break;
 case 'kitchen':
  F('냉장고',1.48,.11,.9,.74,1.85,'#a1b3b5');
  F('오븐',2.41,.11,.6,.65,1.55,'#43585d');
  F('식기세척기',3.04,.11,.6,.65,.9,'#a3b4b5');
  F('북쪽 조리대',3.66,.11,2.13,.65,.9,'#d5c2a5','counter');
  F('동쪽 조리대',5.14,.76,.65,2.59,.9,'#d5c2a5','counter',{face:'w'});
  F('남쪽 반도형 조리대',2.6,3.35,3.19,.94,.9,'#d5c2a5','counter',{face:'n'});
  F('매립 싱크대',5.19,1.34,.53,.94,.93,'#b4caca','sink',{side:true});
  F('매립 가스레인지',5.15,3.46,.58,.65,.93,'#29363a','hob');
  F('아일랜드',.15,1.34,1.1,3,.9,'#bca888','table');
  break;
 case 'billiard':
  F('Brunswick 9 ft 포켓볼',1.61,2.94,1.64465,2.911475,.81915,'#327b70','pooltable');
  F('4구 당구대',6.48,2.85,1.7,3.10,.8,'#427b9c','carom');
  for(const x of [.65,6.15]){sofa(x,.13,'s');sofa(x,7.72,'n')}break;
 case 'laundry':F('세탁기',.2,.2,.6,.65,.85,'#e2e9e2','washer',{face:'s'});F('건조기',1.1,.2,.6,.65,.85,'#dce5df','washer',{face:'s'});break;
 case 'linen-1':case 'store-1':shelf(.2,.2,1.6,.5);break;
 case 'wc-1b':shower(.11,2.16,2.28,1.13,'n',.22);basin(1.89,1.22,true);wc(1.68,.35,'w');break;
 case 'wc-1':shower(.11,.11,1.88,1.02,'s',.19);basin(1.49,1.32,true);wc(1.28,2.33,'w');break;
 case 'wc-2':shower(.11,.11,2.78,1.14,'s',.28);basin(2.39,1.42,true);wc(2.18,2.44,'w');break;
 case 'wc-dress':toilet(.3,.4);break;
 case 'dressing':F('벽면 락커',.08,.2,.5,2.7,1.9,'#b7a786','shelf',{face:'e'});F('탈의 벤치',.93,3.43,2.17,.45,.45,'#a99373','table');break;
 case 'shower':for(let i=0;i<5;i++)F('샤워 부스 '+(i+1),.1+i*.975,.2,.9,1.2,2.1,'#95b6b3','shower');break;
 case 'spa-in':case 'spa-out':{
  const inside=r.id==='spa-in';
  F(inside?'5인 실내 온천탕':'5인 히노끼탕',inside?.17:.45,inside?1.04:.51,3.4,2.9,.85,inside?'#acc6c0':'#ba9d76','bath',{waterW:3,waterD:2.5});
  if(inside){
   F('물침대',4.02,1.46,1.8,2,.5,'#dce5cf','bed');
   TV((3.57+4.02)/2-1.45/2,6.21,1.45,'n','탕과 물침대 중앙 TV');
   for(let i=0;i<3;i++)F('서향 좌식 샤워 '+(i+1),6.8,.58+i*1.14,1.1,1,1.2,'#9ebcb5','seatedshower',{face:'w'});
   F('배기 환풍기',7.2,.09,.3,.08,2.7,'#859d97','fan');
  }else F('벽붙임 온천 벤치',5.1,.94,.5,2,.45,'#c1ad8e','bench',{face:'w'});
  break;}
 case 'spa-service':shelf(3,.2,2,.5);F('온천 순환 설비',.4,.35,1.35,1.2,1.2,'#869f9c');break;
 case 'boiler':F('급탕 보일러',1.87,.69,.77,1.58,1.95,'#99acaa','boiler');break;
 case 'sun-n':case 'sun-s':for(let i=0;i<4;i++)F('선베드 '+(i+1),1+i*3.45,.25,.7,2,.42,'#efe2c8','sunbed',{face:r.id==='sun-n'?'s':'n'});break;
 case 'bbq':table(6.55,2,2.5,1,'Bok 규격 8인 야외 식탁');F('BBQ',10.2,.7,1.3,.65,.95,'#586762','grill');break;
 case 'lawn':F('10인 사용 목표 그늘막 A · DOD 규격',1.5,1.5,5.2,5.2,2.5,'#cbbb95','canopy');F('10인 사용 목표 그늘막 B · DOD 규격',11,1.5,5.2,5.2,2.5,'#cbbb95','canopy');F('Coleman 4–5인 텐트',1.85,2.4,4.5,3,1.85,'#c2ae81','tent');table(12.3,3.2,1.6,.8,'8인 Quechua 접이식 식탁');F('캠핑 보조 테이블',3.67,1.65,.9,.6,.7,'#b3a281','table');F('Celestron 8SE · 관측 여유 영역',14.9,5.3,1.2,1.2,1.5,'#a4b8b7','telescope',{tubeLength:.432,tubeDiameter:.232});F('캠핑 장비 수납',11.3,5.5,1,.5,.6,'#879984');break;
 case 'fire-zone':F('캠프파이어',.95,.95,.8,.8,.3,'#a28c68','fire');break;
 case 'tennis':for(let i=0;i<10;i++)chair(r.w-.74,4+i*1.15,'w','코트를 향하는 관람 의자 '+(i+1));break;
 case 'futsal':case 'basket':for(let i=0;i<10;i++)chair(4+i*1.15,r.d-.74,'n','코트를 향하는 관람 의자 '+(i+1));break;
 case 'sports-store':
  shelf(.15,.13,3.05,.42);
  F('접이식 탁구대 · 보관',2.39,.82,.85,1.65,1.7,'#427f82','folded');
  F('냉장고',.16,2.69,.7,.7,1.8,'#b3c5be');
  F('배구·배드민턴 네트 수납',1.05,2.95,2.12,.5,.62,'#97a79f');
  for(let i=0;i<4;i++)F('공',.46+i*.31,.69,.23,.23,.23,'#b39a67','cylinder');
  break;
 case 'sports-wc':
  for(let i=0;i<2;i++){
   const x=.12+1.16*i;
   F('화장실 칸 '+(i+1),x,.11,1.13,1.68,2,'#9fb6ad','cubicle',{front:'s',at:.19,opening:.75});
   wc(x+.36,.22);
  }
  basin(2.78,2.25,true);break;
 case 'gym':
  F('복싱 링 플랫폼',.7,.7,7.8,7.8,.7,'#8aaba8','ring');for(let i=0;i<2;i++)F('샌드백 '+(i+1),10.17,1.74+i*3.74,.4,.4,2,'#536b75','bag');
  F('주짓수 전용 매트',.52,9.32,8,6,.065,'#476f81','tatami');
  for(let i=0;i<2;i++){
   const z=2.7+i*5.1;
   F('거울 방향 랙 '+(i+1),13.86,z-.6223,1.2192,1.2446,2.34315,'#52666b','rack',{face:'e'});
   F('웨이트 벤치 '+(i+1),13.09,z-.3143,1.4351,.62865,.4445,'#354457','bench',{face:'e'});
   F('바벨 '+(i+1),14.76,z-1.1,.05,2.2,1.5,'#5b686b','barbell',{face:'e'});
  }
  F('벽붙임 2단 덤벨 거치대',11.52,15.25,1.9,.65,1.05,'#485b64','dumbbells');F('동쪽 벽 전체 거울',16.33,.08,.08,15.84,3.9,'#b8d8db','mirror');break;
 }
 return a;
}
