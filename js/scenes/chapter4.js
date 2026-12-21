function beginFour(reset=false){
 sound()
 saved=true
 ringing=false
 theme=3
 if(reset||!s.fourth)s.fourth={step:'intro',photos:[],order:[]}
 s.fourth.order??=[]
 setup(3,868)
 save()
 resumeFour()
}
function nextFour(step){
 s.fourth.step=step
 save()
 resumeFour()
}
function fourthScreen(body,action){
 const bar='<div class="bar"><span>Ⅳ　잊고 있던 기억</span><div>'+btn('제목','home4','hub')+btn('⚙','settings','')+'</div></div>'
 ui(surface(bar+body,true),a=>{
  if(a==='home4')return title()
  action(a)
 })
}
function memoryPhotos(){
 const photos=s.fourth.photos
 const viewed=pose=>photos.includes(pose)
 const frame=(pose,label,side)=>btn('<span>'+label+(viewed(pose)?' ✓':'')+'</span>',pose,'memoryFrame '+side)
 fourthScreen('<div class="memoryGallery">'+frame('heart','손하트','rightTop')+frame('wink','마지막 윙크','rightBottom')+'</div><div class="archiveHint">'+
 (viewed('heart')&&viewed('wink')?btn('사진 밑의 초안 꺼내기','draft','archiveAction'):'두 사람이 기억하는 컷을 각각 눌러 보세요.')+'</div>',a=>{
  if(a==='draft'&&viewed('heart')&&viewed('wink'))return nextFour('draft')
  if(a==='heart'||a==='wink')nextFour(a)
 })
}
function timelineFour(){
 const order=s.fourth.order
 const display=[0,2,1].map(id=>{
  const r=timelineRecords[id]
  const chosen=order.indexOf(id)
  return btn('<b>'+r.time+'</b><span>'+r.title+'</span><small>'+r.line+'</small>'+(chosen<0?'':'<i>'+ (chosen+1) +'</i>'),'time'+id,'timelineCard'+(chosen<0?'':' picked')+(id===0?' photoTime':''))
 }).join('')
 fourthScreen('<div class="archiveBody"><div class="timeline">'+display+'</div></div><div class="archiveHint">'+(order.length===3?'세 기록을 시간순으로 놓았어요. '+btn('7분의 틈 확인','confirm','archiveAction'):'가장 이른 기록부터 누르세요.　'+order.length+' / 3 '+(order.length?btn('되돌리기','undo','archiveAction'):''))+'</div>',a=>{
  if(a==='undo'){order.pop();save();return timelineFour()}
  if(a==='confirm'&&order.length===3){return nextFour('memory')}
  if(!a?.startsWith('time'))return
  const id=Number(a.slice(4))
  if(order.includes(id))return
  if(id!==[1,2,0][order.length])return toast('기록의 시각을 비교해 더 이른 것부터 놓아 보자.')
  order.push(id)
  save()
  tone(550+order.length*110,.18)
  timelineFour()
 })
}
function resumeFour(){
 const follow=(key,step,back)=>talk(fourthLines[key],()=>nextFour(step),back)
 switch(s.fourth.step){
  case 'intro':return ui(veil('<small>HOTEL LUNE　 /　 04</small><h2>잊고 있던 기억</h2><p class="serif">12월 22일　·　23:30</p><p>두 번째 봉투는 처음부터 현욱이 갖고 있었다.</p>'+btn('편지 받기','receive')),a=>{if(a==='receive')nextFour('arrival')})
  case 'arrival':return follow('arrival','envelope')
  case 'envelope':return fourthScreen('<div class="archiveBody"><div class="archivePaper fourthEnvelope"><small>12월 22일 · 현욱이 직접</small><h2>채린에게</h2>'+btn('봉투 열기','unseal','archiveAction')+'</div></div>',a=>{if(a==='unseal'){hiss(2400,.3,.1);nextFour('timeline')}})
  case 'timeline':return timelineFour()
  case 'memory':return follow('memory','photos')
  case 'photos':return memoryPhotos()
  case 'heart':
  case 'wink':{
   const pose=s.fourth.step
   const photo=pose==='heart'?'heartShot':'winkShot'
   return talk(fourthLines[pose],()=>{
    if(!s.fourth.photos.includes(pose))s.fourth.photos.push(pose)
    nextFour('photos')
   },surface('<div class="detail2 boothDetail '+photo+'"></div>',true))
  }
  case 'draft':return follow('draft','assembled')
  case 'clues':return nextFour('assembled')
  case 'assembled':return fourthScreen('<div class="archiveBody"><article class="archivePaper draftPaper"><h2>채린에게</h2><p>사진관 문 앞에서 일곱 분을 서성였는데,<br>자기가 마지막에 윙크한 걸 보니까<br>그때 못 한 말이 생각났어.</p>'+btn('현욱이 첫 줄을 읽는다','read4','archiveAction')+'</article></div>',a=>{if(a==='read4')nextFour('read')})
  case 'read':return follow('read','insert',surface('<div class="detail2 boothDetail winkShot"></div>',true))
  case 'insert':return fourthScreen('<div class="archiveBody"><article class="archivePaper draftPaper"><h2>봉투에서 나온 쪽지</h2><p>테이프 B면은 둘이 같이.</p>'+btn('쪽지를 건넨다','note4','archiveAction')+'</article></div>',a=>{if(a==='note4')nextFour('after')})
  case 'after':return follow('after','complete')
  case 'complete':return ui(veil('<small>HOTEL LUNE　 /　 04</small><h2>제4장 끝</h2><p class="serif">다음에는 문 앞에서 기다리지 않기로 했다.</p><div>'+btn('제5장으로　›','five')+btn('편지 다시 읽기','letter4','sub')+btn('제목으로','home4','sub')+'</div>'),a=>{
   if(a==='five')return beginFive(s.fifth?.step==='complete')
   if(a==='home4')title()
   if(a==='letter4')nextFour('assembled')
  })
 }
}
