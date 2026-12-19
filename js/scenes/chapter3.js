function beginThree(reset=false){
 sound();saved=true;theme=3;ringing=false
 if(reset||!s.third)s.third={step:'intro',order:[],notes:[]}
 setup(3,868);save();resumeThree()
}
function nextThree(step){
 s.third.step=step
 save()
 resumeThree()
}
function noteThree(index){
 if(!s.third.notes.includes(index)){s.third.notes.push(index);save();ding()}
}
function thirdScreen(body,hint,action){
 const bar='<div class="bar"><span>Ⅲ　사라진 시간</span><div>'+btn('제목','home3','hub')+btn('<img alt="" src="assets/ui/book.svg">','journal','')+btn('⚙','settings','')+'</div></div>'
 ui(surface(bar+'<div class="archiveBody">'+body+'</div><div class="archiveHint">'+hint+'</div>',true),a=>{
  if(a==='home3')return title()
  if(a==='journal')return journalThree()
  action(a)
 })
}
function journalThree(){
 const notes=s.third.notes.map(i=>'<li><b>'+thirdClues[i][0]+'</b><span>'+thirdClues[i][1]+'</span></li>').join('')
 thirdScreen('<div class="archivePaper archiveJournal"><h2>3장 기록부</h2>'+(notes?'<ul>'+notes+'</ul>':'<p>발송 대장부터 살펴보자.</p>')+'</div>',btn('조사로 돌아가기','back'),a=>{if(a==='back')resumeThree()})
}
function ledgerThree(isCall){
 const rows=[
  ['23:10','체크인 확인','내선 07 · A면 재생'],
  ['23:30','12월 22일 소인','두 번째 봉투 · 발신인 직접 전달']
 ]
 const record=rows.map(([time,title,detail],i)=>btn('<b>'+time+'</b><span>'+title+'<small>'+detail+'</small></span>','row'+i,'ledgerRow')).join('')
 thirdScreen('<div class="archivePaper"><h2>겨울 우편실 발송 대장</h2>'+record+'</div>',isCall?'내선 07과 녹음 A면이 함께 적힌 줄을 누르세요.':'사진 뒷면의 23:30 소인과 일치하는 줄을 누르세요.',a=>{
  if(a!=='row0'&&a!=='row1')return
  if(a!==(isCall?'row0':'row1')){
   return toast(isCall?'이 줄은 봉투 배달 기록이야. 녹음을 재생한 줄을 찾자.':'그건 체크인 때의 전화야. 소인에 찍힌 시간을 확인하자.')
  }
  noteThree(isCall?0:1)
  nextThree(isCall?'call':'delivery')
 })
}
function resumeThree(){
 const next=(key,step,back)=>talk(thirdLines[key],()=>nextThree(step),back)
 switch(s.third.step){
  case 'intro':return ui(veil('<small>HOTEL LUNE　 /　 03</small><h2>사라진 시간</h2><p class="serif">12월 22일　·　23:28</p><p>관리인이 오래된 발송 대장을 들고 7호실로 돌아왔다.</p>'+btn('대장을 받아 든다','open3')),a=>{if(a==='open3')nextThree('read')})
  case 'read':return next('intro','ledger')
  case 'ledger':return ledgerThree(true)
  case 'call':return next('call','dispatch')
  case 'dispatch':return ledgerThree(false)
  case 'timeline':
  case 'found':
  case 'delivery':return next('delivery','complete')
  case 'complete':return ui(veil('<small>HOTEL LUNE　 /　 03</small><h2>제3장 끝</h2><p class="serif">레이븐은 이미 채린 옆에 앉아 있었다.</p><div>'+btn('제4장으로　›','four')+btn('3장 기록부','journal','sub')+btn('제목으로','home3','sub')+'</div>'),a=>{
   if(a==='four')return beginFour(s.fourth?.step==='complete')
   if(a==='home3')title()
   if(a==='journal')journalThree()
  })
 }
}
