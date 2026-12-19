const has=i=>s.found.includes(i)
function add(i){if(!has(i)){s.found.push(i);save();ding();toast('기록부에 추가됨　·　'+names[i])}}
function map(old=false,cls=''){
 return '<div class="map '+(old?'old ':'')+cls+'">'+['1','2','3',old?(has(3)?'7':'⋯'):'짐 보관실','4','5','6',old?(has(3)?'침구 보관실':'⋯'):'세탁실'].map((n,i)=>btn(n,'room'+i,'')).join('')+'</div>'
}
function book(id=s.found[s.found.length-1],ret=explore){
 let html='<small>사건 기록부　 /　'+(ret===explore?goals[phase()]:'호텔 룬')+'</small>'
 let p=id===1?map():id===2?map(true):id===4?map()+map(true,'match'):''
 let img=id===0?'phone':id===3?'night':id===5?'real2':null
 html+='<div class="note"><div class="preview" style="'+(img?'background-image:url('+url(img)+');background-position:'+(id===0?'top':'bottom')+(id===5?';background-size:contain;background-repeat:no-repeat;background-position:center':''):'')+'">'+p+'</div><div class="list">'+names.map((name,j)=>has(j)?btn(name,'item'+j,id===j?'active':''):'').join('')+'</div></div><div>'+memo[id]+'</div>'
 if(phase()>=4&&ret===explore)html+=btn(has(4)?'관리인에게 제시':'두 도면 겹치기','compare')
 ui(veil(html+closeBtn()),a=>{if(a==='back')ret();else if(a==='compare')has(4)?present():puzzle();else if(a?.startsWith('item'))book(+a.slice(4),ret)})
}
let dx=32,dy=8,angle=180,locked=false
function puzzle(){
 if(s.aligned){angle=dx=dy=0;locked=true}
 function draw(){
 ui(veil('<small>ARCHIVE　 /　 07</small><div>'+(locked?'도면이 겹쳤다. 지금 안내도에서 옛 7호실 자리를 누르자.':'파란 옛 도면을 돌려 계단 ▤ 과 반달창 ◠ 을 맞추자.')+'</div><div class="board">'+map()+map(true,locked?'match':'ghost')+'</div><div class="controls">'+(locked?btn('옛 도면 들추기','peek'):btn('↻ 90° 회전','rotate')+btn('계단에 맞추기','align'))+'</div>'+closeBtn()),a=>{
 if(a==='back')return explore()
 if(locked){
 if(a==='peek'){$('.match').style.visibility=$('.match').style.visibility==='hidden'?'visible':'hidden';return}
 if(a==='room3'){add(4);talk(['채린|짐 보관실이야. 반달창도, 계단 위치도 정확히 일치해.'],explore)}
 else if(a?.startsWith('room'))toast(a==='room7'?'세탁실은 창이 네모야. 반달창을 찾아보자.':'이 방은 예전과 번호가 같아.')
 }else if(a==='rotate'){angle=(angle+90)%360;check()}
 else if(a==='align'){dx=dy=0;check();if(!locked)toast('계단이 왼쪽으로 오도록 종이를 돌려 보자.')}
 })
 if(locked)return
 let paper=$('.old'),drag=null
 function place(){paper.style.transform='translate('+dx+'px,'+dy+'px) rotate('+angle+'deg) scale('+(angle%180?.45:1)+')'}
 function check(){if(!angle&&Math.hypot(dx,dy)<=15){locked=true;s.aligned=true;save();ding();draw()}else place()}
 place()
 paper.onpointerdown=e=>{drag=[e.clientX-dx,e.clientY-dy];paper.setPointerCapture(e.pointerId)}
 paper.onpointermove=e=>{if(!drag)return;dx=Math.max(-65,Math.min(65,e.clientX-drag[0]));dy=Math.max(-26,Math.min(26,e.clientY-drag[1]));place()}
 paper.onpointerup=()=>{drag=null;check()};paper.onpointercancel=()=>drag=null
 }
 draw()
}
function phase(){return [0,1,2,3,4].find(i=>!has(i))??5}
function inspect(i){
 if(i!==phase())return toast(goals[phase()])
 function finish(){
  add(i)
  talk(leads[i],explore)
 }
 function show(body,hint,fn){
  ui(veil('<small>호텔 룬　 /　'+names[i]+'</small>'+body+'<div class="hintline">'+hint+'</div>'+closeBtn()),a=>a==='back'?explore():fn(a))
 }
 if(i===0){
  // Keep the action outside the photo so the picture can shrink on short screens.
  const cover=btn('←　마지막 통화 기록','cover','')
  const log='12.22　23:10　내선 07'
  const picture='<div class="focus" style="background-image:url('+url('phone')+')"><div class="log">'+btn(log,'ok','readout')+cover+'</div></div>'
  ui('<div class="veil phoneView"><small>호텔 룬　 /　발신 기록</small>'+picture+
    '<div class="phoneActions">'+btn('내선 07 기록하기','ok')+'</div>'+closeBtn()+'</div>',a=>{
     if(a==='back')return explore()
     if(a==='cover')return reveal()
     if(a==='ok'){reveal();finish()}
    })
  const b=$('.log [data-a="cover"]')
  let from
  function reveal(){
   if(b.hidden)return
   b.hidden=true
   tone(340,.1)
  }
  b.onpointerdown=e=>{from=e.clientX;b.setPointerCapture?.(e.pointerId)}
  b.onpointermove=e=>{if(from!=null)b.style.transform='translateX('+Math.min(0,e.clientX-from)+'px)'}
  b.onpointerup=e=>{
   if(from!=null&&from-e.clientX>16){prev=performance.now();reveal()}
   else b.style.transform=''
   from=null
  }
  b.onpointercancel=()=>{from=null;b.style.transform=''}
 }
 if(i===1){
  const seen=new Set()
  function view(){
   show('<div class="board">'+map()+'</div>','복도 맨 끝의 두 방을 각각 눌러 확인하세요　'+seen.size+' / 2',a=>{
    if(!['room3','room7'].includes(a))return toast('숫자가 없는 복도 끝 두 칸을 보자.')
    seen.add(a);if(seen.size===2)return finish()
    view()
   })
   for(let key of seen)document.querySelector('[data-a="'+key+'"]').className='noted'
  }
  view()
 }
 if(i===2){
  show('<div class="board" style="transform:rotate(180deg)">'+map(true)+'<button data-a="unfold" style="position:absolute;right:0;top:0;width:27%;height:48%;background:linear-gradient(45deg,#aa885a,#fff2cb 49%,#ab8854 51%,#ecd2a0);box-shadow:0 4px 9px #23160988">◢</button></div>','접힌 왼쪽 아래 모서리를 눌러 전화선 기록을 확인하세요.',a=>{
   if(a!=='unfold')return toast('종이 모서리가 접혀 있어.')
   hiss(2000,.25,.09)
   show('<div class="board" style="transform:rotate(180deg)">'+map(true)+'</div>',btn('장부에 적힌 ‘내선 07 · 7호실’ 기록하기','ok'),a=>{if(a==='ok')finish()})
  })
 }
 if(i===3){
  show('<div class="focus" style="width:62%;background-image:url('+url('night')+');background-size:163% 292%;background-position:51% 76%;border:1.3cqh solid #e8d6b2"><i class="brass"></i>'+spot('window',62,25,29,48)+'</div>','제7호실　·　반달창에 있는 금빛 창살을 짚어 보세요.',a=>{
   if(a==='window')finish()
   else toast('창문 오른쪽의 밝은 창살을 찾아보자.')
  })
 }
}
function present(){
 if(phase()<4)return talk(['관리인|'+['교환기 밑에 마지막 통화 기록이 있습니다.','지금 안내도는 시계 옆에 있어요.','장부 안쪽에 옛 도면을 끼워 뒀습니다.','벽난로 위에 7호실 사진이 있어요.'][phase()]],explore)
 if(!has(4))return puzzle()
 ui(veil('<h2>지금의 짐 보관실이 옛 7호실이다</h2><div class="board">'+map()+map(true,'match')+'</div>'+btn('관리인에게 겹친 도면 건네기','give')+closeBtn()),a=>{if(a==='back')explore();if(a==='give')talk(lines.show,()=>fade(hall))})
}
function explore(){
 save('explore');theme=1;camera=1
 const k=phase(),obj=[[66.7,51,12,21,700],[57,24,12,26,608],[60,52,12,19,625],[11,20,17,28,225],[76,41,11,27,790]]
 const idx=Math.min(k,4)
 const [l,topY,w,b,to]=obj[idx]
 const marker=k===4?'':spot('obj'+idx,l,topY,w,b).replace('aria-label="obj'+idx+'"','aria-label="'+['전화기','안내도','장부','액자','관리인'][idx]+'"')
 ui(hud(goals[k])+marker,(a,px,py)=>{
  if(a==='book'){arrive=null;target=x;depthGoal=depth;return s.found.length?book():toast(goals[k])}
  if(a==='obj'+idx){approach(to,idx===3?-1:1,()=>idx===4?present():inspect(idx));return}
  if(py>.78){walk(px,null,py);return}
  if(py>.40&&Math.abs(px-h)<53){
   arrive=null;target=x;depthGoal=depth;face=h>x?1:-1
   return talk(['현욱|'+together[k]],explore)
  }
  if(py>.30&&py<.58&&px>890&&px<1020){arrive=null;target=x;depthGoal=depth;return present()}
  toast(goals[k])
 })
}
