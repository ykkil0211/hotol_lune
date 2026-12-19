const chapterMenu=[
 {key:'start',number:'Ⅰ',name:'존재하지 않는 7번 방',state:()=>saved?(s.stage==='end'?'편지 다시 보기':'이어하기'):'시작'},
 {key:'two',number:'Ⅱ',name:'레이븐의 편지',state:()=>chapterStatus(s.second),open:()=>beginTwo(s.second?.step==='complete')},
 {key:'three',number:'Ⅲ',name:'사라진 시간',state:()=>chapterStatus(s.third),open:()=>beginThree(s.third?.step==='complete')},
 {key:'four',number:'Ⅳ',name:'잊고 있던 기억',state:()=>chapterStatus(s.fourth),open:()=>beginFour(s.fourth?.step==='complete')},
 {key:'five',number:'Ⅴ',name:'모든 사건의 진실',state:()=>chapterStatus(s.fifth),open:()=>beginFive(s.fifth?.step==='complete')},
 {key:'epilogue',number:'✉',name:'에필로그 · 이번엔 같이',state:()=>chapterStatus(s.epilogue),open:()=>beginEpilogue()}
]
function chapterStatus(progress){return !progress?'시작':progress.step==='complete'?'다시 하기':'이어하기'}
function title(){
 setup(0,740);h=630;camera=1.025;ringing=false;theme=0
 const startLabel=saved?'1장 '+chapterMenu[0].state():'이야기 시작'
 const actions=btn(startLabel,'start')+btn('챕터 선택　⌄','chapters','chaptersToggle')
 ui(veil('<small>☾　 H O T E L　 L U N E</small><h1 class="serif">존재하지 않는<br><em>7</em>번 방</h1><div class="titleActions">'+actions+'</div>','title'),handleTitle)
}
function chooseChapter(){
 const rows=chapterMenu.map(chapter=>btn(
  '<b class="chapterNumber">'+chapter.number+'</b><span>'+chapter.name+'</span><small>'+chapter.state()+'</small>',
  chapter.key,'chapterRow'
 )).join('')
 const reset=saved?btn('1장 처음부터','new','chapterReset'):''
 ui(veil('<section class="chapterPicker" aria-label="챕터 선택"><header><h2>챕터 선택</h2>'+btn('닫기','cancel','chapterClose')+'</header><div class="chapterList">'+rows+'</div>'+reset+'</section>','pickerVeil'),handleTitle)
}
function handleTitle(a){
 if(!a)return
 if(a==='chapters')return chooseChapter()
 if(a==='cancel')return title()
 if(a==='new'){
  return ui(veil('<h2>1장을 처음부터 시작할까요?</h2>1장의 조사 기록이 초기화됩니다.<div>'+btn('다시 시작','yes')+btn('취소','no','sub')+'</div>'),b=>{
   if(b==='yes'){sound();s.found=[];s.aligned=false;angle=180;locked=false;dx=32;dy=8;startDate()}
   if(b==='no')chooseChapter()
  })
 }
 const chapter=chapterMenu.find(item=>item.key===a)
 if(!chapter)return
 sound()
 if(chapter.open)return chapter.open()
 if(s.stage==='explore'){setup(1,665);explore()}
 else if(s.stage==='hall')hall()
 else if(s.stage==='room')room()
 else if(s.stage==='end')letter()
 else if(s.stage==='ring'){setup(1,700);ring()}
 else startDate()
}
const memories=[2,3,1,4,0]
const captions=['책 두 권, 지붕 두 개','거울 속에 쏙','집 가는 데 100년','둘이서 하트 하나','크리스마스 네 컷']
function real(i){return '<img draggable="false" class="real" alt="두 사람의 사진" src="'+url('real'+i)+'">'}
function backdrop(i){return veil('<div class="memoryTalk">'+real(i)+'</div>')}
function startDate(){
 saved=true;save('date');setup(0,230);walk(412);ding()
 ui(veil('<small>12월 22일　·　23:08</small>'+real(2)+btn('우리 사진첩 열기　→','date')),a=>{if(a==='date')talk(lines.date,()=>album(1),backdrop(2))})
}
function album(i){
 let id=memories[i]
 ui(veil('<div class="pages">'+btn('‹','previous','arrow')+real(id)+btn('›','next','arrow')+'</div><small>'+(i+1)+' / 5　 '+captions[i]+'</small>'+btn(i===4?'함께 호텔로　→':'다음 사진　→','advance')),a=>{
 if(a==='previous'&&i>0)return album(i-1)
 if(a!=='next'&&a!=='advance')return
 if(i<4)return album(i+1)
 layer.onpointerdown=layer.onpointerup=null;tone(1050,.07)
 talk(lines.tree,()=>talk(lines.street,street),backdrop(0))
 })
 let start
 layer.onpointerdown=e=>start=e.clientX
 layer.onpointerup=e=>{if(Math.abs(start-e.clientX)>38){prev=performance.now();handler(start>e.clientX?'next':'previous')}}
}
function street(){
 ui(hud('호텔 입구를 누르세요.')+spot('door',80,70,16,36),(a,p,y)=>{
 if(a==='door'){ui('');walk(981,()=>{ding();fade(()=>{setup(1,285);walk(707,()=>talk(lines.desk,()=>{tone(280,.1);tone(330,.1,.11,fx,.35);ring()}))})})}
 else if(a==='book')toast('호텔에서 첫 기록을 남겨 보세요.')
 else if(y>.76)walk(p,null,y)
 })
}
function ring(){
 save('ring');ringing=true;theme=1
 talk(lines.ring,()=>ui(hud('울리는 전화기를 누르세요.')+spot('call',66.5,49,14,22),a=>{
 if(a==='call'){ringing=false;ui('');approach(730,1,()=>{hiss(2200,1,.15);talk(lines.voice,()=>{tone(220,.09);talk(lines.after,explore)},veil('<div class="focus" style="margin-bottom:16cqh;background-image:url('+url('phone')+')"></div>'))})}
 if(a==='book')toast('먼저 전화를 받아 보자.')
 }))
}
function hall(){
 setup(2,160);save('hall');theme=1;ui('');walk(565,()=>talk(lines.hall,waitDoor))
 function waitDoor(){ui(hud('복도 끝 짐 보관실로 가자.')+spot('door',81,52,14,48),(a,p,y)=>{
 if(a==='door'){ui('');approach(957,1,()=>fade(room))}
 else if(a==='book')book(4,waitDoor)
 else if(y>.74)walk(p,null,y)
 })}
}
function room(){
 setup(3,438);save('room');theme=1;camera=1;ui('');walk(606,()=>talk(['채린|금색 창살이야. 전화로 말한 책상도 저기 있어.'],desk))
}
function desk(){
 ui(hud('책상 위 물건을 살펴보자.')+spot('tape',89,54,7,19)+spot('mail',81,57,7,19),(a,p,y)=>{
 if(a==='book')return book(4,desk)
 if(a==='mail'||a==='tape'){ui('');approach(878,1,()=>{tone(200,.09);if(a==='tape')talk(['채린|A면 끝…… 방금 그 전화에서 들었던 소리야.'],desk);else envelope()})}
 else if(y>.8)walk(p,null,y)
 })
}
function envelope(){
 ui(veil('<small>수신인　 /　 채린</small><div class="paper" style="background:linear-gradient(32deg,transparent 49%,#936d40 50%,transparent 51%) left/50% 100% no-repeat,linear-gradient(-32deg,transparent 49%,#936d40 50%,transparent 51%) right/50% 100% no-repeat,#edd7af"><button class="seal" data-a="open">R</button></div>봉인을 눌러 편지 열기'+closeBtn()),a=>{if(a==='back')desk();if(a==='open'){add(5);save('end');hiss(3300,.5,.12);letter()}})
}
function letter(){
 setup(3,870);theme=2;beat=0
 ui(veil('<button class="letter" data-a="read">채린에게.<br><br>12월 22일, 채린 씨에게.<br>두 번째 편지는 내가 직접 건네고 싶어요.<br>네 컷을 모으면 약속 시간을 알 수 있어요.<i>Raven</i></button><small>편지를 누르면 사진이 펼쳐집니다</small>'),a=>{
 if(a==='read')talk(lines.end.slice(0,2),()=>{
   ui(veil('<div class="letter">크리스마스까지 기다리기엔 아까워서,<br>오늘 먼저.<i>R.</i></div>'+btn('사진 뒤에 겹친 한 장 꺼내기','second')),b=>{
     if(b==='second')talk(lines.end.slice(4),()=>fade(end),veil('<div class="cafe fragment"></div>'))
   })
 },backdrop(2))
 })
}
function end(){
 ui(veil('<small>HOTEL LUNE　 /　 01</small><h2>제1장 끝</h2><p class="serif">발신인 레이븐. 두 번째 편지는 언제 올까?</p><div>'+btn('제2장으로　›','two')+btn('사건 기록부','book','sub')+btn('제목으로','title','sub')+'</div>'),a=>{if(a==='two')return beginTwo(s.second?.step==='complete');if(a==='book')book(5,end);if(a==='title')title()})
}
loadArt().then(()=>{$('#boot').hidden=true;title();requestAnimationFrame(render)}).catch(()=>{$('#boot').innerHTML=btn('그림을 불러오지 못했습니다 · 다시 시도','retry');$('#boot').onclick=()=>location.reload()})
