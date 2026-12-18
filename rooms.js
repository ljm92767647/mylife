import {yardShift,estateOutline,garageOutline,undergroundStalls} from './site-layout.js?v=retreat-30a';
export const C={living:'#e1d8c8',play:'#c9dce3',music:'#ccd4e0',service:'#d6deda',sleep:'#e3d5bb',spa:'#c4dfd8',outdoor:'#b8ceae',hall:'#e6e7df'};
const D=(side,at,width=1)=>({side,at,width});
const r=(id,name,level,x,z,w,d,type,items,extra={})=>({id,name,level,x,z,w,d,type,color:C[type],items,...extra});
const bed=(id,name,level,x,z,w,bath)=>{const big=id==='guest-a'||id==='guest-b',small=id==='guest-c'||id==='guest-d',d=big?8:small?4.5:7;return r(id,name,level,x,z,w,d,'sleep',id==='master'?['킹 침대 1.8 × 2 m','개인 화장실','벽붙임 옷장 · 스타일러 · 책장','서재 책상 · 컴퓨터','서쪽 벽 TV · 침대와 책상 양쪽에서 시청']:big?['퀸 침대 1.6 × 2 m','개인 화장실','바닥 5인 침구 · 각 0.75 × 2 m','벽붙임 행거 · 이불장','서쪽 벽 TV · 책상']:['침대 1.4 × 2 m','벽붙임 수납장 · 소형 책상','서쪽 벽 TV','같은 층 공용 화장실'],{doors:[D('n',w-1.4,.95)],windows:[{side:'s',at:small?.3:1,width:small?w-.6:w-2}],south:true,ensuite:bath?{x:0,z:0,w:bath,d:2.4}:null,note:big?'남향 64 m². 침대와 별도로 폭 3.75 × 길이 2 m의 5인 바닥 침구를 펼칠 수 있습니다. TV와 수납장은 문 회전 영역에서 떨어진 벽에 배치했습니다.':small?'남향 15.75 m². 침대·책상·수납에 필요한 크기로 줄이고 TV를 출입문과 떨어진 서쪽 벽에 붙였습니다.':'남향 주인방. 서쪽 벽 TV를 침대와 서재 자리에서 모두 볼 수 있고 북쪽 문과 겹치지 않습니다.'});};
export const rooms=[
 r('parking','지하 주차장 · 44대','B1',-7,-2,50,42,'service',['44구획 · 2.7 × 5.5 m','6 m 연결 주행 통로','북쪽 벽 EV 8구획','대표 SUV 5.06 × 1.98 m'],{doors:[{...D('n',2,6),vehicle:true}],note:'11구획 × 4열. 두 개의 6 m 주행 통로가 서쪽 6 m 통로로 연결됩니다. 마당 아래까지 확장하며 지하 창고는 하나입니다.'}),
 r('store-b','지하 창고','B1',32,15,8,10,'service',['지하 창고 1개','생활 · 레저 장비 선반'],{parent:'parking',doors:[D('w',6,1.5)]}),
 r('hall-b','지하 계단 연결홀','B1',31.5,6.4,5,2.2,'hall',['보행 동선'],{parent:'parking'}),
 r('stairs-b','계단','B1',32.4,0,3.6,6.4,'hall',['B1 ↔ 1F ↔ 2F 동일 위치'],{parent:'parking'}),
 r('music','음악방','1F',0,0,7.5,6.4,'music',['1.8 m 양개문','C3X 피아노 1.49 × 1.86 m','건반 1.326 × 0.295 m','22인치 베이스 드럼 세트','마이크 · 바이올린 · 5인 연주 여유'],{doors:[D('s',3,1.8),D('e',4.8,1.2)],windows:[{side:'e',at:.8,width:3,height:1.5,sill:.85}],note:'48 m². 드럼 배치 범위 2.2 × 2.2 m와 피아노 연주석을 별도로 확보했습니다. 동쪽 관찰창과 연결문으로 녹음실에 연결됩니다.'}),
 r('record','녹음실','1F',7.5,0,4.5,6.4,'music',['복도 문 1 m · 음악방 문 1.2 m','음악방 관찰 유리 3 m','컴퓨터 · EDM 장비','동쪽 벽 소파'],{doors:[D('s',2.8,1)],note:'서쪽 음악방을 향해 앉는 작업대. 장비 위로 관찰 유리가 보이고 소파는 동쪽 벽에 붙였습니다.'}),
 r('gaming','게임방','1F',12,0,9,6.4,'play',['PC 5대 · 책상 1.6 × 0.8 m씩','레이싱 리그 2대 · 0.825 × 1.48 m','Xbox TV · 4인 소파','출입문 1.2 m'],{doors:[D('s',4.3,1.2)]}),
 r('board','보드게임방','1F',21,0,6,6.4,'play',['8인 원탁 · 지름 1.829 m','보드게임 선반 깊이 0.35 m','의자 뒤 통행 공간'],{doors:[D('s',2.4,1.2)]}),
 r('wc-1','1층 공용 화장실 A','1F',27,0,2.1,3,'service',['변기 · 세면대'],{doors:[D('s',.6,.9)]}),
 r('wc-1b','1층 공용 화장실 B','1F',29.1,0,2.1,3,'service',['변기 · 세면대'],{doors:[D('s',.6,.9)]}),
 r('wc-hall','화장실 연결홀','1F',27,3,4.2,1.2,'hall',['서비스 통로 연결']),
 r('service-hall','서비스 통로','1F',31.2,0,1.2,6.4,'hall',['화장실 · 공용 복도 연결']),
 r('laundry','세탁실','1F',27,4.2,2.1,2.2,'service',['세탁기 · 건조기'],{doors:[D('s',.7,1)]}),
 r('store-1','1층 창고','1F',29.1,4.2,2.1,2.2,'service',['생활 수납 선반'],{doors:[D('s',.7,1)]}),
 r('stairs-1','계단','1F',32.4,0,3.6,6.4,'hall',['지하 · 2층 연결']),
 r('hall-1','공용 복도','1F',0,6.4,36,2.2,'hall',['거실 · 부엌 문 없이 연결','오락실 독립 출입'],{doors:[D('w',.4,1.4)]}),
 r('living','열린 거실','1F',0,8.6,18,8.8,'living',['100인치 TV · 본체 폭 2.235 m','소파 · 스피커 · PlayStation','복도·부엌과 문 없는 큰 공간'],{openSides:['n','e','s'],note:'북쪽 공용 복도, 남쪽 침실 복도, 동쪽 부엌에 막는 문이 없습니다. 소파와 TV 사이 약 4 m의 시청 거리를 두었습니다.'}),
 r('kitchen','열린 부엌 · 다이닝','1F',18,8.6,8,10.2,'living',['벽면 조리대 깊이 0.6 m','아일랜드 3 × 1.1 m','조리 통로 1.2 m 이상','부엌 내부 식탁 없음 · 거실 쪽 공용 식탁 이용','냉장고 · 오븐 · 식기세척기 · 환풍창','바로 앞 지붕 테라스'],{openSides:['n','w'],doors:[D('s',1.6,2.4)],windows:[{side:'s',at:5.5,width:1.2,height:.6,sill:1.4}],note:'실제 Frangipani 리조트 빌라의 주방·야외 다이닝과 deVOL Pimlico 주방의 벽면 작업대·독립 아일랜드·인접 다이닝을 참고했습니다. 조리 영역과 식탁의 의자·통행 영역을 나누고 남쪽 문으로 테라스에 바로 나갑니다.'}),
 r('billiard','당구장','1F',26,8.6,10,10.2,'play',['9 ft 포켓볼 2.911 × 1.645 m','4구 테이블 3.10 × 1.70 m','각 테이블에 벽쪽 4인 소파 2개씩','큐 스트로크 여유 1.45 m 이상'],{doors:[D('n',4.1,1.2)],windows:[{side:'s',at:3.7,width:2.6}],note:'네 소파를 북·남 벽에 두었습니다. 두 테이블 사이 약 2.96 m, 테이블 외곽 최소 1.45 m 큐 여유를 확보한 102 m² 방입니다.'}),
 bed('master','주인방','1F',0,18.8,8,3),bed('guest-c','손님방 C','1F',8,18.8,3.5,0),bed('guest-d','손님방 D','1F',11.5,18.8,3.5,0),
 r('dressing','탈의실','2F',0,0,5.5,6.4,'spa',['독립 탈의실 · 락커 · 벤치','탈의실 연결 화장실','샤워장 연결문'],{doors:[D('s',3.6,1.2),D('e',4.8,1.2)],note:'복도 → 탈의실 → 샤워장 → 실내 온천 → 실외 온천 순서로 이어집니다.'}),
 r('wc-dress','탈의실 연결 화장실','2F',0,0,2.4,2.8,'service',['탈의실에서만 출입'],{parent:'dressing',doors:[D('e',1.2,.9)]}),
 r('shower','5인 샤워장','2F',5.5,0,5,6.4,'spa',['샤워 부스 5개 · 각 0.9 × 1.2 m','탈의실 · 실내 온천 연결문'],{doors:[D('e',4.8,1.2)],note:'탈의실과 별도 방. 북쪽에 5개 부스를 나란히 두고 남쪽에 이동·건조 공간을 확보했습니다.'}),
 r('spa-in','실내 온천','2F',10.5,0,8,6.4,'spa',['5인 이상 탕 · 수면 3 × 2.5 m','TV · 물침대','배기 환풍기','높은 불투명 환기창 0.9 × 0.4 m','샤워장 → 실내 → 실외 연결문'],{doors:[D('e',4.8,1.2)],windows:[{side:'n',at:5.5,width:.9,height:.4,sill:2.1,privacy:true}],note:'투명 외부 창을 없앴습니다. 시선이 통하지 않는 높은 불투명 창을 약 10 cm만 열고 환풍기를 사용합니다. 탕은 주문 제작 제안이며 5–6인용 Jacuzzi J-475의 2.31 m 정사각 제품을 수용 크기 참고로 삼았습니다.'}),
 r('spa-out','실외 히노끼 온천','2F',18.5,0,8.5,6.4,'spa',['5인 이상 히노끼탕 · 수면 3 × 2.5 m','지붕','크게 열리는 전면 통창','실내 온천 연결문'],{windows:[{side:'n',at:.3,width:7.9,height:2.5,sill:.15,sliding:true}],note:'전면 통창을 열어 외기를 즐기는 지붕 있는 온천입니다. 별도의 2층 밀폐형 테라스는 제거했습니다.'}),
 r('spa-service','온천 설비실','2F',27,0,3,3.2,'service',['설비 · 수건 수납'],{doors:[D('e',1,1)]}),
 r('wc-2','2층 복도 화장실','2F',27,3.2,3,3.2,'service',['복도 직접 출입'],{doors:[D('s',1,1)]}),
 r('upper-entry','2층 계단홀','2F',30,0,2.4,6.4,'hall',['계단 · 공용 복도 연결']),
 r('stairs-2','계단','2F',32.4,0,3.6,6.4,'hall',['지하 · 1층 연결']),
 r('hall-2','2층 복도','2F',0,6.4,36,2.2,'hall',['2층 침실 · 탈의실 · 화장실 연결']),
 bed('guest-a','큰 손님방 A','2F',0,8.6,8,2.4),bed('guest-b','큰 손님방 B','2F',8,8.6,8,2.4),
 r('pool','20인 마당 수영장','SITE',2,30,15,6,'spa',['수면 15 × 6 m · 90 m²','20명 기준 1인당 4.5 m²','수심 1.2–1.5 m 제안'],{note:'주문 제작 수영장의 20인 설계 목표입니다. 운영상 안전 정원과는 별개입니다.'}),
 r('sun-n','북쪽 선베드 4개','SITE',2,27,15,2.5,'outdoor',['선베드 4개 · 각 0.7 × 2 m']),
 r('sun-s','남쪽 선베드 4개','SITE',2,36.5,15,2.5,'outdoor',['선베드 4개 · 각 0.7 × 2 m']),
 r('bbq','주방 앞 지붕 테라스','SITE',18,18.8,12,5,'outdoor',['주방에서 바로 출입','마당보다 0.18 m 한 단 높은 바닥','비를 막는 지붕','8인 테이블 2.5 × 1 m · BBQ'],{roof:true,note:'주방 남쪽 문 바로 앞. 실내와 같은 높이이며 마당으로 한 단 내려갑니다.'}),
 r('lawn','잔디밭 · 캠핑','SITE',0,44,34,16,'outdoor',['망원경 · 텐트 · 캠핑 장비 · 캠프파이어']),
 r('futsal','실내 풋살장','SITE',50,-28,44,26,'outdoor',['경기선 40 × 20 m','경기선 밖 2 m 여유','코트를 향한 의자 10개','44 × 26 m 건물'],{court:{x:2,z:2,w:40,d:20},indoor:true,height:9,doors:[D('s',1,2)],note:'국제 경기 크기 범위 안에서 40 × 20 m를 선택했습니다. 경계 여유와 별도 좌석 띠를 더한 건물 치수입니다.'}),
 r('basket','실내 농구장','SITE',50,4,32,23,'outdoor',['경기선 28 × 15 m','전 방향 2 m 안전 여유','코트를 향한 의자 10개','창고·화장실과 한 건물'],{court:{x:2,z:2,w:28,d:15},indoor:true,height:7,doors:[D('s',1,2),D('e',20,1.5)],note:'32 × 19 m 안전 영역 + 남쪽 4 m 관람·출입 띠. 동쪽 창고·화장실을 합친 38 × 23 m 모듈식 체육관입니다.'}),
 r('sports-store','체육관 창고','SITE',82,4,6,13,'service',['같은 체육관 안 창고','냉장고 · 공 · 장비','탁구대 2.74 × 1.525 m','배구·배드민턴 네트 수납'],{indoor:true,height:7,doors:[D('w',9,1.5)]}),
 r('sports-wc','체육관 화장실','SITE',82,17,6,5,'service',['농구장과 같은 건물','변기 · 세면대'],{indoor:true,height:7,doors:[D('w',2,1.2)]}),
 r('sports-entry','체육관 연결홀','SITE',82,22,6,5,'hall',['창고·화장실 포함한 모듈식 체육관'],{indoor:true,height:7,doors:[D('s',2,2)]}),
 r('tennis','실내 테니스장','SITE',50,33,36.57,20.29,'outdoor',['복식 경기선 23.77 × 10.97 m','후방 6.4 m · 측면 3.66 m','코트를 향한 의자 10개','남쪽 2 m 별도 좌석 띠'],{court:{x:6.4,z:3.66,w:23.77,d:10.97},indoor:true,height:9,doors:[D('s',1,2)],note:'LTA 권장 코트 전체 36.57 × 18.29 m에 좌석 띠 2 m를 더했습니다. 경기선과 건물 경계는 다르게 표시합니다.'}),
 r('gym','매트 GYM','SITE',92,33,18,16,'play',['전체 고밀도 매트 · 288 m²','링 7.8 × 7.8 m · 로프 안 6.1 m','샌드백 2개','랙 + 벤치 2세트','무게별 덤벨 거치대','웨이트 벽 전신 거울'],{indoor:true,height:4,doors:[D('s',9,2)],note:'링·샌드백·웨이트·자유 주짓수 영역을 나눴습니다. 웨이트 영역도 매트 바닥이며 낙하 하중에 적합한 고밀도 재질을 제안합니다.'})
];
// Revision: compact grounds, continuous basement, separated WCs, revised spa access.
const update=(id,data)=>Object.assign(rooms.find(r=>r.id===id),data);
update('parking',{name:'지하주차장 · 44대',x:-5,z:-2,w:43,d:41,outline:garageOutline,doors:[{side:'w',at:34.8,width:6,vehicle:true}],items:['44구획 · 각 2.7 × 5.5 m','11구획 × 4열 · 6 m 연결 통로','북쪽 벽 EV 8구획','담장 밖 차량 램프 진출입','필요한 부분만 지하화 · 1,763 m²'],note:'최소 40대·최대 50대 조건에 맞춘 44대 주차장입니다. 주택과 마당 일부 아래만 사용하며 운동시설 전체 아래로 확장하지 않습니다. 차량 통로는 서쪽 통로와 외부 램프로 이어집니다.'});
update('store-b',{x:31.5,z:28.5,w:6,d:6,doors:[D('w',3,1.5)],note:'남동쪽 구석의 창고 하나. 주차선과 연결 통로를 막지 않습니다.'});
update('wc-1b',{x:29.5,z:8.6,w:3,d:4.5,doors:[D('n',1,1)],items:['당구장·부엌 근처 공용 화장실','북쪽 공용 복도에서 출입'],note:'북쪽 화장실 A와 약 9 m 떨어진 동쪽 활동 공간의 공용 화장실입니다. 두 화장실을 한곳에 붙이지 않았습니다.'});
rooms.push(r('linen-1','북쪽 수납실','1F',29.1,0,2.1,3,'service',['기존 화장실 자리의 수납실'],{doors:[D('s',.6,.9)]}));
update('kitchen',{openSides:['w'],doors:[{...D('s',1.6,2.4),sliding:true}],note:'공용 복도 쪽 북쪽 벽을 복원했습니다. 서쪽 거실과는 벽 없이 이어지고 주방 남쪽 문으로 지붕 테라스에 바로 나갑니다.'});
update('living',{items:['서쪽 벽 부착 100인치 TV','TV를 향하는 소파와 테이블','공용 복도·부엌과 열린 연결'],note:'100인치 TV를 서쪽 벽에 고정하고 소파·테이블을 서쪽 TV 쪽으로 돌렸습니다. 북쪽 복도와 동쪽 부엌은 열린 공간입니다.'});
update('hall-1',{items:['거실과 열린 연결','주방 북쪽 벽','각 오락실 독립 출입']});
update('wc-dress',{name:'탈의·샤워 양쪽 화장실',x:3.1,z:0,w:2.4,d:3.2,doors:[D('w',2.1,.9),D('e',2.1,.9)],items:['서쪽 탈의실 출입문','동쪽 샤워장 출입문','양쪽 출입 잠금 표시'],note:'탈의실과 샤워장 양쪽에서 출입할 수 있는 공용 화장실입니다.'});
update('dressing',{items:['독립 탈의실 · 벽면 락커 · 벤치','샤워장과 양쪽 출입 화장실','샤워장 직접 연결문']});
update('spa-in',{items:['5인 이상 탕 · 수면 3 × 2.5 m','복도 쪽 남쪽 벽 TV','물침대 옆 3인 좌식 샤워','배기 환풍기 · 높은 불투명 환기창','실내탕 → 실외탕 연결문']});
update('spa-out',{roofAlways:true,note:'천장은 항상 유지하고 북쪽 통창만 개방합니다. 화면의 통창 열기 버튼으로 유리 개폐 상태를 바꿀 수 있습니다.'});
update('lawn',{x:1,z:43,w:18,d:10,items:['10인 사용 목표 그늘막 2동 · 각 5.2 × 5.2 m','A: Coleman 4–5인 텐트 4.5 × 3 m','B: 보조 테이블 · 8인 접이식 식탁 1.6 × 0.8 m','B: 접이식 의자 8개 · 천체 망원경','고정 로프·앵커와 중앙 1.3 m 보행 여유'],note:'기존 544 m² 잔디밭을 180 m²로 줄였습니다. 그늘막은 DOD 5.2 m 규격을 참고한 10인 사용 목표 배치이며 제조사의 정원 표기는 아닙니다. 망원경은 B 그늘막의 열린 가장자리에 놓고 관측할 때 하늘 쪽으로 옮깁니다.'});
rooms.push(r('fire-zone','캠프파이어 자리','SITE',25,43,4,4,'outdoor',['별도 캠프파이어 · 그늘막 밖']));
update('futsal',{x:39.5,z:-.5,doors:[D('e',20,2)]});update('gym',{x:85.5,z:-.5,items:['전체 고밀도 매트 · 288 m²','복싱 링 · 샌드백 2개','랙+벤치 2세트 · 무게별 덤벨','동쪽 벽 전체 거울 · 15.84 × 3.9 m']});
update('basket',{x:39.5,z:37});update('sports-store',{x:71.5,z:37});update('sports-wc',{x:71.5,z:50});update('sports-entry',{x:71.5,z:55});
update('tennis',{x:85.5,z:35,w:20.29,d:36.57,court:{x:3.66,z:6.4,w:10.97,d:23.77,vertical:true},doors:[D('w',1,2)],items:['복식 경기선 10.97 × 23.77 m · 회전 배치','안전 여유 포함 · 20.29 × 36.57 m','동쪽 코트를 향한 의자 10개']});
rooms.push(r('outdoor-parking','남쪽 야외 주차 · 14대','SITE',39.5,66,37.8,5.5,'service',['남쪽 14 · 중앙 14 · 동쪽 8구획','구획 2.7 × 5.5 m · 연결 통로 6 m 이상','운동시설 남쪽 차량 출입구'],{note:'코트·건물·보행 공간을 피한 세 구역에 총 36구획을 배치했습니다. 코트 안전 영역을 주차에 사용하지 않습니다.'}));
rooms.push(r('outdoor-parking-n','중앙 야외 주차 · 14대','SITE',39.5,25.5,37.8,5.5,'service',['2.7 × 5.5 m 구획 14개','남쪽 6 m 통로']));rooms.push(r('outdoor-parking-e','동쪽 야외 주차 · 8대','SITE',85.5,20,21.6,5.5,'service',['2.7 × 5.5 m 구획 8개','남쪽 6 m 통로']));
// Tighter living wing and pool-side camping; retain all five south-facing bedrooms.
update('living',{w:11.5,d:6.8,items:['78.2 m² 열린 거실','서쪽 벽 100인치 TV · 4인 소파 2개','남북 세로형 식탁 · 1.1 × 3.2 m','긴 양쪽 면에 4인씩 · 총 8석','양 끝 좌석 없음 · 소파 쪽 통로 1.85 m'],note:'소파 뒤 식탁을 90도 돌려 남북으로 길게 배치했습니다. 크기는 폭 1.1 × 길이 3.2 m이며, 긴 서쪽·동쪽 면에 각각 4명씩 앉습니다. 북쪽·남쪽 양 끝에는 의자가 없습니다. 부엌 안 식탁은 삭제했습니다. 의자를 놓은 상태에서 소파 쪽 약 1.85 m, 주방 쪽 약 1.80 m 통로가 남습니다.'});
update('master',{z:16.8});update('guest-c',{z:16.8});update('guest-d',{level:'2F',x:16,z:8.6});
update('kitchen',{x:11.5});update('billiard',{x:19.5});update('bbq',{x:11.5});
update('pool',{x:1,z:29});update('sun-n',{x:1,z:26});update('sun-s',{x:1,z:35.5});
update('lawn',{x:18,z:27,note:'수영장 바로 동쪽의 180 m² 캠핑 공간입니다. 5.2 m 그늘막 2동과 로프·앵커, 텐트, 식탁, 의자, 망원경의 설치 공간을 유지하며 남쪽 마당을 줄였습니다. 그늘막의 10인 사용은 배치 목표이며 제조사 정원 표기는 아닙니다.'});
update('fire-zone',{x:19,z:37.5});
// Enclosed shoe vestibules, with separate exterior and interior sliding doors.
update('hall-1',{doors:[],items:['현관 미닫이문으로 연결','거실과 열린 연결','각 오락실 독립 출입']});
update('kitchen',{doors:[],windows:[],note:'서쪽 거실과는 열린 공간을 유지합니다. 남쪽 신발장 현관의 맨 왼쪽 미닫이문으로 들어간 뒤 별도 외부 미닫이문을 통해 지붕 테라스로 나갑니다.'});
rooms.push(r('entry-side','집 옆 현관','1F',0,6.4,2.6,2.2,'hall',['사방 벽으로 구획한 신발장 현관','서쪽 외부 미닫이문 · 폭 1.4 m','동쪽 복도 연결 미닫이문 · 폭 1.4 m','벽붙임 신발장 1.2 × 0.35 m','실내화 거치대 0.6 × 0.3 m'],{entrance:true,parent:'hall-1',doors:[{...D('w',.4,1.4),sliding:true},{...D('e',.4,1.4),sliding:true}],note:'외부 → 서쪽 미닫이문 → 신발장 현관 → 동쪽 미닫이문 → 집 안 복도 순서입니다. 신발장과 실내화 거치대는 북쪽 벽에 붙였습니다. 낮은 벽 보기에서는 내부를 볼 수 있도록 벽을 낮춰 표시합니다.'}));
rooms.push(r('entry-terrace','주방 · 지붕 테라스 출입구','1F',11.5,16.9,6.5,1.9,'hall',['사방 벽으로 구획한 신발장 현관','맨 왼쪽 북쪽 벽: 주방 연결 미닫이문 · 폭 1.2 m','남쪽 벽: 지붕 테라스 미닫이문 · 폭 2.4 m','벽붙임 신발장 0.8 × 0.28 m','실내화 거치대 0.6 × 0.3 m'],{entrance:true,doors:[{...D('s',1.6,2.4),sliding:true},{...D('n',.15,1.2),sliding:true}],windows:[{side:'s',at:5.5,width:.8,height:.6,sill:1.4}],note:'주방 연결문은 신발장 구역의 맨 왼쪽 북쪽 벽에 있습니다. 주방 → 왼쪽 미닫이문 → 벽으로 분리된 신발장 현관 → 남쪽 외부 미닫이문 → 지붕 테라스로 이어집니다. 축소한 신발장과 실내화 거치대는 남쪽 문 동쪽 벽에 유지하며, 식탁은 거실에 있습니다.'}));
// Private bedroom entries face each other across a north-connected passage.
update('master',{doors:[D('e',1,.95)],note:'동쪽 침실 복도에서 들어갑니다. 남향 창과 서쪽 벽 TV, 개인 화장실을 유지했습니다.'});
update('guest-c',{x:9.5,d:7,doors:[D('w',1,.95)],note:'주인방 맞은편 복도에서 출입합니다. 남쪽 창은 주인방과 같은 선에 있습니다.'});
update('guest-a',{doors:[D('e',1.05,.95)]});
update('guest-b',{x:12,doors:[D('e',1,.95)]});
update('guest-d',{x:21.5,d:8,doors:[D('w',1,.95)],note:'큰 손님방 B 맞은편 복도에서 출입합니다. 남쪽 창은 A·B와 같은 선에 있습니다.'});
for(const [id,level,x,z,d,pair] of [['passage-c','1F',8,16.8,7,'주인방 · 손님방 C'],['passage-d','2F',20,8.6,8,'큰 손님방 B · 손님방 D']]){
 rooms.push(r(id,'복도',level,x,z,1.5,d,'hall',[pair+' 양쪽 출입','폭 1.5 m · 북쪽 공용 복도 연결'],{passage:true,openSides:['n'],windows:[{side:'s',at:.3,width:.9,sill:.25,height:2.35}]}));
}
rooms.push(r('lounge','2층 거실','2F',8,8.6,4,8,'living',['남향 통창 3.6 × 2.6 m','통창을 바라보는 4인 소파','5인 원탁과 의자 5개','서쪽 문으로 큰 손님방 A 연결'],{openSides:['n'],windows:[{side:'s',at:.2,width:3.6,sill:.1,height:2.6}],note:'북쪽 공용 복도에서 바로 들어오는 32 m² 거실입니다. 원탁 서쪽으로 큰 손님방 A까지 통로를 비워 두었습니다.'}));
update('kitchen',{d:8.2});
update('entry-terrace',{x:13,z:16.8,d:2});
update('bbq',{x:13});
// Shared dimensions and opening schedules for the plan and cutaway.
update('parking',{name:'지하주차장 · 42대',doors:[{...D('w',24.5,6),vehicle:true}],items:['42면 · 2.7 × 5.5 m','P22·P33 자리는 폭 6 m 순환 통로','북쪽 전기차 8면','P23 옆 램프 하단에서 남쪽 주행로 진입'],note:'서쪽 진입로와 동쪽 연결로를 따라 주차장 안에서 한 바퀴 돌 수 있습니다. 기존 주차 번호를 유지했습니다.'});
update('store-b',{x:34.2,z:12.25,w:3.6,d:21.75,doors:[D('w',.55,1.25),D('w',18.15,1.25)],items:['동쪽 벽 수납 선반','서쪽 양 끝 출입문 2개'],note:'북쪽 문은 기존 P22 자리, 남쪽 문은 P44를 향합니다.'});
update('basket',{d:20,doors:[{...D('s',1,2),sliding:true},D('e',18.2,1.3)],items:['28 × 15 m 경기선','남북 여유 각 2 m · 좌석 띠 1 m','관람석 10석 · 동쪽 연결홀'],note:'화장실은 동쪽 연결홀에서 출입합니다.'});
update('sports-entry',{d:2,doors:[{...D('s',2,2),sliding:true}],items:['농구장과 화장실로 각각 연결']});
update('sports-wc',{doors:[D('s',2.4,1.2)],items:['연결홀에서 바로 출입','변기와 세면대 2세트']});
update('tennis',{w:19.29,items:['복식 10.97 × 23.77 m','좌우 여유 각 3.66 m · 좌석 띠 1 m','동쪽 관람석 10석'],note:'경기선 뒤쪽 여유는 양쪽 각각 6.4 m입니다.'});
update('gym',{color:'#789590',items:['전면 헬스 매트 · 288 m²','복싱 링 7.8 × 7.8 m · 샌드백 2개','남서쪽 주짓수 매트 8 × 6 m','동쪽 전신 거울을 향한 랙과 벤치 2세트','남쪽 벽 2단 덤벨 거치대 · 폭 1.9 m']});
update('fire-zone',{x:25.5,z:33.8,w:2.7,d:2.7,parent:'lawn',items:['두 그늘막 사이 남쪽 잔디','야외 화로'],note:'배치 예시입니다. 실제 사용 전 현장 화기 규정과 이격 조건을 확인하세요.'});
update('bbq',{note:'출입문에서 마당 길까지 서쪽을 비우고 동쪽에 8인 식탁과 그릴을 배치했습니다.'});
update('living',{items:['서쪽 100인치 TV와 미디어 콘솔','6인 소파 · 남쪽 등받이 없는 긴 좌석','6인 원형 테이블 · 1인 소파 4개','세로 8인 식탁 · 양쪽 4석씩'],note:'창가 쪽 긴 좌석은 눕기 편하도록 등받이를 두지 않았습니다.'});
update('kitchen',{items:['동쪽 ㄷ자 조리대 · 짧은 남쪽 작업대','북쪽 냉장고 · 오븐 · 식기세척기','조리대에 매립한 싱크와 가스레인지','세로 아일랜드 1.1 × 3 m','테라스 연결 미닫이문']});
update('billiard',{windows:[{side:'s',at:6.4,width:2.6}]});
const vent=(side,at)=>({side,at,width:.86,height:.42,sill:2.15,privacy:true,vent:true});
update('laundry',{x:29.1,z:0,d:3,doors:[D('s',.6,.9)],windows:[vent('n',.62)],items:['세탁기 · 건조기','북쪽 높은 환기창']});
update('linen-1',{name:'수납실',x:27,z:4.2,d:2.2,doors:[D('s',.7,1)],items:['벽면 수납 선반']});
const sanitary=['샤워 부스','세면대 · 변기'];
update('wc-1',{doors:[D('s',.23,.9)],windows:[vent('n',.63)],items:[...sanitary,'북쪽 높은 환기창']});
update('wc-1b',{doors:[D('n',.46,1)],windows:[vent('s',1)],items:[...sanitary,'남쪽 높은 환기창']});
update('wc-2',{doors:[D('s',.55,1)],items:sanitary});
update('wc-dress',{items:['변기 · 세면대','탈의실과 샤워실 양쪽 출입']});
update('master',{windows:[{side:'s',at:4.15,width:3.45},vent('w',.8)],items:['킹 침대 · 동쪽 TV','북쪽 ㄱ자 서재 책상과 컴퓨터','남쪽 옷장 · 서쪽 스타일러','욕실 · 높은 환기창',...sanitary],note:'북서쪽 전용 욕실과 서재를 지나 남쪽 침실로 이어집니다.'});
for(const id of ['guest-c','guest-d'])update(id,{items:['벽붙임 옷장','2인 원형 테이블 · 의자 2개','동쪽 머리맡 침대 · 서쪽 TV'],note:'복도에서 들어오면 옷장과 2인 테이블이 있고 남쪽 창가에 침대가 있습니다.'});
for(const id of ['passage-c','passage-d'])update(id,{items:['폭 1.5 m · 양쪽 침실 출입','남쪽 창가 화분']});
for(const id of ['guest-a','guest-b'])update(id,{items:['남향 창 아래 퀸 침대 · 남쪽 머리맡','별도 바닥 침구 5인','벽붙임 옷장 · 행거 · 이불장','전용 욕실',...sanitary],note:'침대와 바닥 침구를 동시에 이용할 수 있도록 서쪽 바닥 공간을 비웠습니다.'});
update('lounge',{items:['남향 통창 3.6 × 2.6 m','통창을 향한 4인 소파','원형 테이블 · 좌우 1인 소파','서쪽 손님방 A 출입'],note:'북쪽 공용 복도와 큰 손님방 A의 출입 동선을 비워 두었습니다.'});
update('spa-in',{items:['샤워실 옆 5인 탕 · 수면 3 × 2.5 m','물침대 · 탕과 침대 사이를 마주 보는 TV','동쪽 벽 서향 좌식 샤워 3석','불투명 환기창과 환풍기']});
update('spa-out',{w:5.7,windows:[{side:'n',at:.3,width:5.1,height:2.5,sill:.15,sliding:true}],items:['5인 히노끼탕 · 수면 3 × 2.5 m','벽을 등진 세로 벤치','지붕과 개폐식 통창']});
update('spa-service',{x:24.2,w:5.8,items:['온천 순환 설비 · 수건 수납','보일러실 연결']});
rooms.push(r('boiler','보일러실','2F',24.2,3.2,2.8,3.2,'service',['온천 급탕 보일러','남쪽 복도 · 온천 설비실 연결'],{doors:[D('s',.85,1),D('n',.85,1)]}));
// Court dimensions are playing lines plus two clear margins and a seat strip.
update('futsal',{d:25,doors:[{...D('e',17.5,2),sliding:true}],items:['경기선 40 × 20 m','사방 2 m 여유 · 남쪽 관람석 1 m','10석 · 건물 44 × 25 m']});
update('sports-store',{x:71.5,z:47.8,w:3.4,d:3.6,doors:[D('w',1.25,1.15)],items:['접이식 탁구대 · 펼치면 2.74 × 1.525 m','냉장고 · 공 · 네트 · 장비 선반'],note:'화장실과 같은 12.24 m²입니다. 탁구대는 세워 보관하고 경기장으로 꺼내 사용합니다.'});
update('sports-wc',{x:71.5,z:51.4,w:3.4,d:3.6,doors:[D('s',.35,1)],items:['독립 칸 2개 · 양변기 각 1개','공용 세면대 1개 · 연결홀 출입'],note:'두 칸은 각각 약 1.1 × 1.65 m입니다. 소규모 체육관용 개념 배치입니다.'});
update('sports-entry',{w:3.4,doors:[{...D('s',.6,2.2),sliding:true}]});
update('gym',{w:16.5,zones:[...[0,1].map(i=>({x:10.37,z:1.94+i*3.74,r:1.5})),...[0,1].map(i=>({x:12.38,z:.43+i*5.1,w:3.7,d:4.54})),...[0,1].map(i=>({x:10.95+i*2.58,z:11.37,w:2.4,d:2.5,name:'프리웨이트 '+(i+1)}))],items:['전체 헬스 매트 264 m²','링 바닥 7.8 × 7.8 m · 로프 안 6.1 × 6.1 m','주짓수 매트 8 × 6 m','샌드백 2개 · 각 지름 3 m 활동 구역','동쪽 거울 앞 랙과 벤치 2세트','벽붙임 덤벨 랙 · 2.4 × 2.5 m 운동 구역 2곳'],note:'복싱 링과 주짓수 매트 사이 0.82 m를 남겼습니다. 샌드백과 웨이트 사용 범위는 서로 겹치지 않게 나누었습니다. 점선은 장비를 사용하는 범위입니다.'});
update('master',{items:['서쪽 머리맡 킹 침대 · 출입문 옆 동쪽 TV','방 안으로 열리는 남쪽 옷장','ㄱ자 책상 · 스타일러','전용 욕실 · 환기창',...sanitary]});
update('living',{items:['서쪽 TV와 콘솔','일체형 5인 소파 · 남쪽 두 자리 연장','남향 2인 소파 · 6인 원형 테이블','세로형 8인 식탁'],note:'TV를 향한 등받이 한 줄과 길게 뻗은 두 좌석을 한 몸체로 연결했습니다.'});
update('kitchen',{z:9.4,w:5.9,d:6.1,openSides:['w','s'],items:['북쪽 가전과 조리대 · 동쪽 싱크','안쪽으로 꺾이는 남쪽 가스레인지 조리대','세로 아일랜드 1.1 × 3 m','식탁 의자에서 아일랜드까지 1.95 m'],note:'아일랜드와 반도형 조리대 사이 1.35 m를 확보했습니다. 테라스 현관 쪽에는 1.3 m 통로가 있습니다.'});
update('entry-terrace',{w:4.4,doors:[{...D('s',.5,2.4),sliding:true},{...D('n',.15,1.2),sliding:true}],windows:[{side:'s',at:3.25,width:.76,height:.6,sill:1.4}],items:['북쪽 왼쪽 주방 연결문 1.2 m','테라스 미닫이문 2.4 m','벽면 신발장과 실내화 거치대']});
update('billiard',{x:17.4,z:10,w:9.8,d:8.8,doors:[D('n',4.25,1.3)],windows:[{side:'s',at:3.6,width:2.6}],note:'테이블 사이 약 3.2 m, 소파와 테이블 끝 사이는 최소 1.75 m입니다. 양쪽에서 동시에 큐를 쓰는 경우를 고려했습니다.'});
update('wc-1b',{note:'공용 복도에서 들어와 왼쪽에 변기와 세면대, 맞은편에 샤워 부스를 두었습니다.',x:27.2,w:2.5,d:3.4,doors:[D('n',.25,.88)],windows:[vent('s',1.1)]});
update('board',{z:0,d:5.55,doors:[D('s',.28,1)],note:'지름 1.829 m의 원탁과 8석을 유지하고 선반 및 의자 뒤로 약 0.8 m 이상 남겼습니다.'});
update('dressing',{z:1.4,d:5,doors:[D('s',3.57,1.22),{...D('e',3.36,1.52),sliding:true}]});
update('wc-dress',{z:1.4,doors:[D('w',2.1,.9),D('e',2.1,.9)]});
update('shower',{z:1.4,d:5,doors:[D('e',3.5,1.15)]});
update('spa-out',{z:1.05,d:5.35,note:'탕과 벽 벤치 사이 1.25 m, 남쪽으로 1.9 m를 남겼습니다. 지붕 아래 북쪽 창을 열 수 있습니다.'});
for(const id of ['guest-a','guest-b','guest-d','passage-d','lounge'])update(id,{d:6.6});
for(const id of ['guest-a','guest-b'])update(id,{note:'52.8 m²에 남쪽 퀸 침대와 5인용 바닥 침구, 전용 욕실을 함께 배치했습니다.'});
update('lounge',{note:'공용 복도와 A 출입구를 비우고 남향 창가에 원탁과 소파를 모았습니다.'});
// Compact envelope: living and dining now open straight onto the two vestibules.
update('living',{openSides:['n','e']});
update('kitchen',{z:8.6,d:6.8,openSides:['w'],note:'거실과 같은 선에서 시작해 테라스 현관으로 바로 이어집니다. 아일랜드와 반도형 조리대 사이 1.35 m입니다.'});
update('billiard',{z:8.6});
update('board',{z:.85});
update('entry-side',{w:1.9,items:['양쪽 미닫이문 폭 1.4 m','벽붙임 신발장 1 × 0.31 m','실내화 거치대 0.58 × 0.29 m']});
update('entry-terrace',{z:15.4,items:['북쪽 왼쪽 주방 연결문 1.2 m','테라스 미닫이문 2.4 m','신발장 0.75 × 0.28 m · 실내화 거치대']});
update('bbq',{z:17.4});
for(const id of ['master','guest-c','passage-c'])update(id,{z:15.4,d:5.65});
update('guest-d',{d:5.65,note:'손님방 C와 같은 크기입니다. 큰 손님방 B 맞은편 복도에서 출입합니다.'});
update('passage-d',{d:5.65});
update('tennis',{x:85,z:32.8});
update('gym',{x:85});
update('outdoor-parking',{z:64});
update('outdoor-parking-e',{x:84,z:20});
for(const room of rooms)if(['pool','sun-n','sun-s','lawn','fire-zone'].includes(room.id))room.z-=yardShift;
export const houseEntrances=rooms.filter(r=>r.entrance);
export const levelNames={SITE:'전체 부지',B1:'지하 1층','1F':'1층','2F':'2층'};
export const bounds={SITE:{x:-12,z:-7,w:122,d:82.5},B1:{x:-13,z:-5,w:54,d:47},'1F':{x:-2,z:-3,w:40,d:28},'2F':{x:-2,z:-3,w:40,d:23}};
export const footprint={'1F':[[0,0],[21,0],[21,.85],[27,.85],[27,0],[36,0],[36,8.6],[29.7,8.6],[29.7,12],[27.2,12],[27.2,17.4],[13,17.4],[13,21.05],[0,21.05]],'2F':[[0,1.4],[10.5,1.4],[10.5,0],[18.5,0],[18.5,1.05],[24.2,1.05],[24.2,0],[36,0],[36,8.6],[25,8.6],[25,14.25],[20,14.25],[20,15.2],[0,15.2]]};
export const stalls=undergroundStalls;
export const requirements=rooms.filter(x=>x.type!=='hall'||x.entrance).map(x=>[x.name,x.items.join(' · '),x.id]);
