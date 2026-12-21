function beginEpilogue(reset=false){
 sound()
 saved=true
 ringing=false
 theme=3
 if(reset||!s.epilogue)s.epilogue={step:'door',page:0}
 setup(3,868)
 save()
 resumeEpilogue()
}
function nextEpilogue(step){
 s.epilogue.step=step
 save()
 resumeEpilogue()
}
function epilogueRoom(body=''){return '<div class="epRoom">'+body+'</div>'}
function epilogueScreen(body,action){
 ui(epilogueRoom(body),a=>{
  if(a==='epHome')return title()
  action(a)
 })
}
function updateLetterScrollHint(){
 const hint=$('.epScrollHint')
 if(!hint)return
 const sheet=$('.epSheetText')
 hint.hidden=sheet.scrollHeight<=sheet.clientHeight+1
}
window.addEventListener('resize',updateLetterScrollHint)
function letterEpilogue(){
 const page=s.epilogue.page
 const last=page===finalLetter.length-1
 const paragraphs=finalLetter[page].map(line=>'<p>'+line+'</p>').join('')
 ui(veil('<article class="epLetter"><header><span>TO. 채린</span><span>'+(page+1)+' / '+finalLetter.length+'</span>'+btn('제목','epHome','epButton')+'</header><div class="epSheetText" role="region" aria-label="편지 본문" tabindex="0">'+paragraphs+'</div><footer><span class="epScrollHint" hidden>본문을 위아래로 밀어 읽기</span>'+
 (page?btn('‹ 이전','epPrev','epButton'):'')+btn(last?'편지 덮기':'다음 장　›','epNext','epButton primary')+'</footer></article>','epRead'),a=>{
  if(a==='epHome')return title()
  if(a==='epPrev'&&page>0)s.epilogue.page--
  else if(a==='epNext'){
   if(last)return nextEpilogue('handoff')
   s.epilogue.page++
  }else return
  save()
  letterEpilogue()
 })
 $('.epSheetText').scrollTop=0
 updateLetterScrollHint()
}
function resumeEpilogue(){
 const step=s.epilogue.step
 switch(step){
  case 'door':return ui(veil('<small>HOTEL LUNE　 /　 EPILOGUE</small><h2>이번엔 같이</h2><p class="serif">12월 22일 밤 · 3호실</p>'+btn('3번 열쇠로 문 열기','epDoor')),a=>{
   if(a==='epDoor'){tone(270,.13);nextEpilogue('room')}
  })
  case 'room':return talk(epilogueLines.room,()=>nextEpilogue('camera'),epilogueRoom())
  case 'camera':return epilogueScreen('<div class="epQuiet"><small>3호실 · 창가</small><h2>오늘 밤의 사진</h2>'+btn('찰칵　함께 찍기','epShoot','epButton primary')+'</div>',a=>{
   if(a==='epShoot'){
    epilogueScreen('<div class="epQuiet epCountdown" aria-live="polite"><b id="epCount">3</b></div>',()=>{})
    for(let beat=1;beat<=2;beat++){
     setTimeout(()=>{const count=$('#epCount');if(count)count.textContent=3-beat},beat*650)
    }
    setTimeout(()=>{tone(1100,.08);hiss(2800,.12,.14);nextEpilogue('photo')},1950)
   }
  })
  case 'photo':return talk(epilogueLines.photo,()=>nextEpilogue('envelope'),epilogueRoom('<div class="epAlbumPhoto"></div>'))
  case 'envelope':return epilogueScreen('<div class="epQuiet"><small>12월 22일 · 현욱</small><h2>채린에게</h2>'+btn('마지막 편지 열기','epOpen','epButton primary')+'</div>',a=>{
   if(a==='epOpen'){hiss(2500,.3,.1);nextEpilogue('letter')}
  })
  case 'letter':return letterEpilogue()
  case 'handoff':return epilogueScreen('<div class="epQuiet"><p>채린아, 이제 화면에서 잠깐 눈을 떼고<br>자기 옆에 있는 나한테 손을 내밀어 줄래?</p>'+btn('오늘의 이야기 닫기','epFinish','epButton primary')+'</div>',a=>{
   if(a==='epFinish')nextEpilogue('complete')
  })
  case 'complete':return epilogueScreen('<div class="epQuiet epEnd"><div class="epAlbumPhoto"></div><div><small>HOTEL LUNE　 /　 12.22</small><h2>이번엔 같이</h2><p>'+ (fifthReplies[s.fifth?.reply]?.caption??'오늘 자기 옆에 앉아서') +'</p><div class="epEndActions">'+btn('편지 다시 읽기','epAgain','epButton primary')+btn('제목으로','epHome','epButton')+'</div></div></div>',a=>{
   if(a==='epAgain'){s.epilogue.page=0;nextEpilogue('letter')}
  })
 }
}
