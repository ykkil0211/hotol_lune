// The chapter can be sampled without changing the chapter I checkpoint.
let c2,selected2=-1,misses2=0
function beginTwo(reset=false){
 sound();saved=true;ringing=false;theme=3;beat=0
 if(reset||!s.second)s.second={step:'intro',parts:[3,2,0,1],notes:[],light:100,pull:0}
 c2=s.second;selected2=-1;misses2=0;save()
 setup(3,868);face=1;resumeTwo()
}
function nextTwo(step){c2.step=step;save();resumeTwo()}
function remember2(i){if(!c2.notes.includes(i)){c2.notes.push(i);save();ding()}}
function surface(body='',dim=false){return '<div class="two'+(dim?' dim':'')+'">'+body+'</div>'}
function screen2(body,hint,fn,dim=true){
 const bar='<div class="bar"><span>Ⅱ　 레이븐의 편지</span><div>'+btn('제목','home2','hub')+btn('<img src="assets/ui/book.svg" alt="">','journal','')+btn('⚙','settings','')+'</div></div>'
 ui(surface(body+bar+'<div class="hint">'+hint+'</div>',dim).replace('class="two"',c2.step==='desk'?'class="two room2"':'class="two"'),a=>{
  if(a==='home2')return title()
  if(a==='journal')return journal2()
  fn(a)
 })
}
function journal2(id=6+(c2.notes[c2.notes.length-1]??-1)){
 let records=[...s.found,...c2.notes.map(i=>i+6)]
 if(!records.includes(5))records.unshift(5)
 if(!records.includes(id))id=records[records.length-1]
 const label=i=>i<6?names[i]:entries2[i-6][0]
 const img=id===5?'real2':id===0?'phone':id===3?'night':id>=7&&id<=9?'dec22':'table2'
 const summary=id<6?memo[id]:entries2[id-6][1]
 const list=records.map(i=>btn(label(i),'entry'+i,i===id?'active':'')).join('')
 ui(surface('<div class="twoNotes"><div class="list">'+list+'</div><article><img alt="" src="'+url(img)+'"><h2>'+label(id)+'</h2>'+summary+'</article></div>'+closeBtn(),true),a=>{
  if(a==='back')resumeTwo()
  else if(a?.startsWith('entry'))journal2(+a.slice(5))
 })
}
function resumeTwo(){
 const follow=(key,step,back='')=>talk(secondLines[key],()=>nextTwo(step),back)
 switch(c2.step){
 case 'intro': return ui(veil('<small>HOTEL LUNE　 /　 02</small><h2>레이븐의 편지</h2><div class="serif">12월 22일　·　23:19</div><p>7호실에서 찾은 봉투에 두 사람이 찍었던 네 컷 사진 한 조각이 들어 있었다.</p>'+btn('사진을 다시 본다','look')),a=>{if(a==='look')nextTwo('start')})
 case 'start':return follow('intro','desk',surface('<div class="sliver"></div>'))
 case 'desk':return screen2(spot('mail2',81,57,9,19)+spot('sound2',89,53,7,18),'책상 위 봉투의 뒷면을 살펴보자.',a=>{
   if(a==='sound2')return talk(['채린|테이프가 끝까지 감겨 있어. 일단 사진부터 보자.'],resumeTwo)
   if(a==='mail2'){ui('');approach(879,1,()=>nextTwo('thread'))}
 },false)
 case 'thread':return pullSeam()
 case 'lining':return follow('lining','pieces',surface('<div class="sliver"></div>'))
 case 'pieces':return mosaic()
 case 'cafe':return follow('cafe','lamp',surface('<div class="windowshot booth"></div>',true))
 case 'lamp':return follow('lamp','light')
 case 'light':return lighting()
 case 'reflect':return reflect()
 case 'bird':case 'lens':{
  const k=c2.step
  return talk(secondLines[k],()=>{remember2(k==='bird'?2:3);nextTwo('reflect')},surface('<div class="detail2 boothDetail '+(k==='bird'?'heartShot':'winkShot')+'" role="img" aria-label="'+(k==='bird'?'두 사람이 함께 만든 손하트':'채린이 윙크한 마지막 컷')+'"></div>',true))
 }
 case 'both':return follow('both','reverse',surface('<div class="windowshot booth"></div>',true))
 case 'reverse':return screen2('<button class="windowshot booth" data-a="flip"></button>','완성한 사진을 눌러 뒷면의 소인을 확인하세요.',a=>{if(a==='flip'){hiss(2600,.28,.12);nextTwo('stamp')}})
 case 'stamp':return screen2(card2(false),'이어진 소인에서 날짜와 시각을 확인하자.',a=>{if(a==='date2')nextTwo('post')})
 case 'post':return follow('post','second',surface(card2(false),true))
 case 'second':return talk(secondLines.second,()=>{remember2(4);nextTwo('fold')})
 case 'fold':return screen2(card2(true),'소인 아래 접힌 종이를 눌러 펴 보자.',a=>{if(a==='fold'){hiss(1200,.35,.13);remember2(5);nextTwo('delivery')}})
 case 'delivery':return screen2(card2(true,true),'23시 30분에 두 번째 편지를 누가 건넬까?',a=>{if(a==='delivery')nextTwo('direct')})
 case 'direct':return follow('direct','tape')
 case 'tape':return screen2(spot('rewind',90,69,17,21),'녹음기 아래쪽 버튼을 눌러 테이프를 되감자.',a=>{
  if(a!=='rewind')return toast('오른쪽 녹음기의 검은 버튼을 눌러 보자.')
  tone(180,.12);hiss(1400,1.6,.13);tone(670,1.4,.034)
  ui(surface('<div class="rewindBg"></div><div class="reels"><i></i><i></i></div><div class="hint">◀◀　테이프가 되감기는 중</div>'))
  setTimeout(()=>{tone(160,.12);nextTwo('play')},1650)
 },false)
 case 'play':return screen2('<div class="rewindBg"></div>'+spot('play2',70,80,49,23),'재생 버튼을 눌러 A면을 들어 보자.',a=>{if(a==='play2'){hiss(1700,1.1,.15);nextTwo('reel')}})
 case 'reel':theme=1;return talk(secondLines.reel,()=>{remember2(6);fade(()=>nextTwo('complete'))},surface('<div class="rewindBg"></div>'))
 case 'complete':return ui(veil('<small>HOTEL LUNE　 /　 02</small><h2>제2장 끝</h2><p class="serif">11시 30분, 레이븐이 두 번째 편지를 직접 건넨다.</p><div>'+btn('제3장으로　›','three')+btn('사건 기록부','journal','sub')+btn('제목으로','home2','sub')+'</div>'),a=>{if(a==='three')return beginThree(s.third?.step==='complete');if(a==='journal')journal2();if(a==='home2')title()})
 }
}
function card2(fold,revealed=false){
 return '<div class="postcard">'+btn('☾<br>겨울 우편실<strong>12.22<br>23:30</strong>HOTEL LUNE','date2','stamp2')+(fold?btn(revealed?'제2호 봉투　 /　 발신인 직접 전달　›':'⌃　접힌 부분 펴기',revealed?'delivery':'fold','fold2'):'')+'</div>'
}
function pullSeam(){
 screen2('<button class="thread" data-a="pull" style="--pull:'+c2.pull+'%"><i></i><b>⟶</b></button>','붉은 실을 오른쪽으로 당기거나, 실밥을 세 번 누르세요.',a=>{if(a==='pull')pull(c2.pull+34)},false)
 const b=$('.thread')
 function pull(n){
  c2.pull=Math.min(n,100);b.style.setProperty('--pull',c2.pull+'%');save();hiss(2600,.16,.12)
  if(c2.pull>=98){remember2(0);nextTwo('lining')}
 }
 let from
 b.onpointerdown=e=>{from=e.clientX;b.setPointerCapture(e.pointerId)}
 const percent=e=>Math.max(0,e.clientX-from)*100/b.getBoundingClientRect().width
 b.onpointermove=e=>{if(from!=null)b.style.setProperty('--pull',Math.min(100,c2.pull+percent(e))+'%')}
 b.onpointerup=e=>{if(from!=null&&percent(e)>4){prev=performance.now();pull(c2.pull+percent(e))}from=null}
 b.onpointercancel=()=>{from=null;resumeTwo()}
}
function mosaic(){
 const pieces=c2.parts
 const body=pieces.map((id,i)=>'<button aria-label="사진 조각 '+(i+1)+'" data-a="part'+i+'" class="pane '+(selected2===i?'chosen':id===i?'fixed':'')+'" style="background-position:'+id%2*100+'% '+Math.floor(id/2)*100+'%"></button>').join('')
 const fixed=pieces.filter((v,i)=>v===i).length
 screen2('<div class="sheet2">'+body+'</div><div class="edge2">맞춘 조각<br>'+fixed+' / 4'+btn('도움말','guide','')+'</div>','조각 두 장을 누르거나 서로 끌어 놓아 사진을 맞추세요.',a=>{
  if(a==='guide')return toast('두 손 브이는 왼쪽 위, 하트 필터는 오른쪽 아래에 놓아 봐.')
  if(!a?.startsWith('part'))return
  const n=+a.slice(4)
  if(pieces[n]===n)return toast('금색 테두리는 이미 맞춘 조각이야.')
  if(selected2<0||selected2===n){selected2=selected2===n?-1:n;mosaic()}
  else exchange(selected2,n)
 })
 function exchange(i,j){
  if(i===j||pieces[i]===i||pieces[j]===j)return
  const hit=pieces[i]===j||pieces[j]===i
  selected2=-1
  if(hit){
    ;[pieces[i],pieces[j]]=[pieces[j],pieces[i]]
    save();tone(660,.36)
  }else{misses2++;toast(misses2>=2?'두 손으로 만든 하트는 오른쪽 위야.':'사진 속 포즈를 보고 다른 조각을 맞춰 보자.')}
  if(pieces.every((v,k)=>v===k)){remember2(1);nextTwo('cafe')}else mosaic()
 }
 const board=$('.sheet2')
 let drag
 board.onpointerdown=e=>{
   const el=e.target.closest('.pane');if(!el)return
   const i=+el.dataset.a.slice(4);if(i===pieces[i])return
   drag={el,i,x:e.clientX,y:e.clientY};el.setPointerCapture(e.pointerId)
 }
 board.onpointermove=e=>{
   if(!drag)return
   drag.el.style.zIndex='6';drag.el.style.transform='translate('+(e.clientX-drag.x)+'px,'+(e.clientY-drag.y)+'px)'
 }
 board.onpointercancel=()=>{drag=null;mosaic()}
 board.onpointerup=e=>{
  if(!drag)return
  const {x,y,el,i}=drag;drag=null;el.style.transform='';el.style.zIndex=''
  if(Math.hypot(e.clientX-x,e.clientY-y)<10)return
  prev=performance.now()
  const r=board.getBoundingClientRect(),u=(e.clientX-r.left)/r.width,v=(e.clientY-r.top)/r.height
  if(u<0||v<0||u>1||v>1)return
  exchange(i,Number(u>.5)+2*Number(v>.5))
 }
}
function lighting(){
 screen2('<div class="windowshot booth"><div class="glare"></div></div><div class="lampcontrol">램프 위치<input type="range" aria-label="램프 위치" min="0" max="100" value="'+c2.light+'">'+btn('왼쪽으로','slide','')+'</div>','램프를 왼쪽으로 밀어 사진에 번지는 빛을 걷어 내세요.',a=>{if(a==='slide')move(0)})
 const range=$('.lampcontrol input')
 function move(n){
  c2.light=n;$('.glare').style.opacity=n/100;save()
  if(n<=12){tone(523,.52);nextTwo('reflect')}
 }
 range.oninput=()=>move(+range.value);$('.glare').style.opacity=c2.light/100
}
function reflect(){
 const bird=c2.notes.includes(2),lens=c2.notes.includes(3)
 const ring=(x,y)=>'<i class="mark2" style="left:'+x+'%;top:'+y+'%;width:20%;height:26%"></i>'
 const body='<div class="windowshot booth">'+(bird?ring(61,32):'')+(lens?ring(65,73):'')+
 '<button aria-label="오른쪽 위 손하트 컷" data-a="bird" style="position:absolute;right:0;top:0;width:50%;height:50%"></button><button aria-label="오른쪽 아래 윙크 컷" data-a="lens" style="position:absolute;right:0;bottom:0;width:50%;height:50%"></button></div>'
 screen2(body+'<div class="edge2">확인한 컷<br>'+(Number(bird)+Number(lens))+' / 2'+(bird&&lens?btn('두 컷 비교','both',''):btn('힌트','help',''))+'</div>','오른쪽 위 손하트와 오른쪽 아래 윙크 컷을 확인하세요.',a=>{
  if(a==='bird'||a==='lens'||a==='both')return nextTwo(a)
  toast(!bird?'오른쪽 위에서 두 사람이 손으로 하트를 만들고 있어.':'하트가 떠 있는 오른쪽 아래 컷에서는 채린이가 윙크하고 있어.')
 })
}
