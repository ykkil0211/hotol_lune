function beginFive(reset=false){
 sound()
 saved=true
 ringing=false
 theme=3
 if(reset||!s.fifth)s.fifth={step:'intro',page:0,side:'A',reply:null}
 setup(3,868)
 save()
 resumeFive()
}
function nextFive(step){
 s.fifth.step=step
 save()
 resumeFive()
}
function fifthScreen(body,action,style=''){
 const bar='<div class="bar"><span>Ⅴ　모든 사건의 진실</span><div>'+btn('제목','home5','hub')+btn('⚙','settings','')+'</div></div>'
 ui(surface(bar+body,true).replace('class="two dim"','class="two dim fifth '+style+'"'),a=>{
  if(a==='home5')return title()
  action(a)
 })
}
function compareReceipt(){
 const options=[
  ['07-1','◐','끝이 둥글다.'],
  ['07-2','◑','끝이 브이 모양이다.'],
  ['03-2','◓','끝에 직선 접힌 자국이 있다.']
 ]
 const slips=options.map(([code,seal,detail],i)=>btn('<span aria-hidden="true">'+seal+'</span><b>'+code+'</b><small>'+detail+'</small>','slip'+i,'receiptSlip')).join('')
 fifthScreen('<div class="archiveBody"><div class="archivePaper receiptPaper"><h2>첫 봉투의 보관표</h2><p><b>07-2 ◐</b>　끝이 브이 모양이다.</p><div class="receiptOptions">'+slips+'</div></div></div><div class="archiveHint">보관표와 번호가 같고 도장이 이어지는 접수증을 골라 보세요.</div>',a=>{
  if(!a?.startsWith('slip'))return
  if(a!=='slip1')return toast('보관표의 07-2와 잘린 도장 모양을 같이 확인해 보자.')
  ding()
  nextFive('matched')
 })
}
function tapeDeck(){
 const side=s.fifth.side
 fifthScreen('<div class="archiveBody"><div class="deck5"><div class="cassette5" aria-label="테이프 '+side+'면"><b>'+side+'면</b><div><i></i><span></span><i></i></div></div><div class="trackControls">'+btn('테이프 뒤집기','flip5','archiveAction')+btn('▶ 재생','play5','archiveAction')+'</div></div></div><div class="archiveHint">쪽지에 적힌 대로 B면을 틀어 보세요.</div>',a=>{
  if(a==='flip5'){
   s.fifth.side=side==='A'?'B':'A'
   save()
   tone(240,.12)
   tapeDeck()
  }
  if(a==='play5'){
   if(side==='A'){hiss(1400,.3,.13);return toast('“아직 그 편지를 찾지 못했나요?” 쪽지에는 B면이라고 적혀 있어.')}
   s.fifth.page=0
   hiss(1150,.8,.16)
   nextFive('recording')
  }
 })
}
function recordingFive(){
 const page=s.fifth.page
 const last=page===tapeB.length-1
 fifthScreen('<div class="archiveBody"><article class="archivePaper recordingPaper"><small>B면 · 현욱의 녹음　'+(page+1)+' / '+tapeB.length+'</small><p>'+tapeB[page]+'</p></article></div><div class="archiveHint">'+
 (page?btn('‹ 이전 자막','prev5','archiveAction'):'')+btn(last?'■ 재생 끝':'다음 자막　›','next5','archiveAction')+'</div>',a=>{
  if(a==='prev5'&&page>0)s.fifth.page--
  else if(a==='next5'){
   if(last)return nextFive('reply')
   s.fifth.page++
  }else return
  save()
  recordingFive()
 })
}
function resumeFive(){
 const follow=(key,step)=>talk(fifthLines[key],()=>nextFive(step))
 switch(s.fifth.step){
  case 'intro':return ui(veil('<small>HOTEL LUNE　 /　 05</small><h2>모든 사건의 진실</h2><p class="serif">12월 22일 밤 · 7호실</p><p>두 봉투와 테이프가 책상 위에 놓여 있었다.</p>'+btn('봉투 살펴보기','start5')),a=>{if(a==='start5')nextFive('talk')})
  case 'talk':return follow('intro','receipt')
  case 'receipt':return compareReceipt()
  case 'matched':return fifthScreen('<div class="archiveBody"><article class="archivePaper recordingPaper"><small>겨울 우편실 접수증 · 07-2</small><h2>◐◑　일치하는 보관표</h2><p><b>발신명</b>　Raven<br><b>접수인</b>　길현욱</p>'+btn('현욱에게 보여 주기','reveal5','archiveAction')+'</article></div>',a=>{if(a==='reveal5')nextFive('reveal')})
  case 'reveal':return follow('reveal','deck')
  case 'deck':return tapeDeck()
  case 'recording':return recordingFive()
  case 'reply':return fifthScreen('<div class="archiveBody"><article class="archivePaper recordingPaper"><h2>테이프가 멈췄다</h2><div class="fifthReplies">'+fifthReplies.map((r,i)=>btn(r.label,'reply'+i,'draftChoice')).join('')+'</div></article></div>',a=>{
   if(!a?.startsWith('reply'))return
   s.fifth.reply=Number(a.slice(5))
   nextFive('answer')
  })
  case 'answer':{
   const response=fifthReplies[s.fifth.reply]
   const who=s.fifth.reply===2?' ':'채린'
   return talk([who+'|'+response.label,'현욱|'+response.reply],()=>nextFive('after'))
  }
  case 'after':return follow('after','complete')
  case 'complete':return fifthScreen('<div class="archiveBody"><div class="ending5"><div class="endingPhoto5" role="img" aria-label="채린과 현욱의 네 컷 사진"></div><div><small>HOTEL LUNE　 /　 05</small><h2>제5장 끝</h2><p>'+fifthReplies[s.fifth.reply].caption+'</p>'+btn('에필로그로　›','epilogue','archiveAction')+btn('제목으로','home5','sub')+'</div></div></div>',a=>{if(a==='epilogue')beginEpilogue()})
 }
}
