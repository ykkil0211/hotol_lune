const $=q=>document.querySelector(q),layer=$('#layer'),pop=$('#pop'),canvas=$('canvas'),ctx=canvas.getContext('2d')
const defaults={stage:'date',found:[],music:.52,fx:.58,muted:false}
let s={...defaults,found:[]},saved=false,scene=0,x=340,h=220,target=x,arrive=null,face=1,last=0,step=0,zoom=1,camera=1,feet=[]
try{let raw=localStorage.getItem('lune-ch1-photos-v2');if(raw){Object.assign(s,JSON.parse(raw));saved=true}}catch{}
function save(stage=s.stage){s.stage=stage;try{localStorage.setItem('lune-ch1-photos-v2',JSON.stringify(s))}catch{toast('이 브라우저에서는 진행 기록이 저장되지 않아요.')}}
let toastTimer
function toast(msg){clearTimeout(toastTimer);$('#toast').textContent=msg;toastTimer=setTimeout(()=>$('#toast').textContent='',2300)}
const files={hotel:'backgrounds/hotel',night:'backgrounds/night',walk:'characters/couple',chaeWalk:'characters/chae-open-eyes',gesture:'characters/gesture-dec22',chae:'ui/chae-portrait-v2',couple:'ui/couple',dec22:'objects/dec22',table2:'backgrounds/table',phone:'objects/phone',manager:'ui/manager-portrait'},pics={}
const url=k=>'assets/'+files[k]+((k.startsWith('real')||k==='dec22')?'.webp':'.png')
for(let i=0;i<5;i++)files['real'+i]='memories/'+i
function loadArt(){return Promise.all(Object.keys(files).map(k=>new Promise((ok,no)=>{let a=pics[k]=new Image();a.onload=ok;a.onerror=no;a.src=url(k)})))}
let maleFace=1,depth=0,hDepth=0,depthGoal=0,trailLeft=true
function setup(id,start){
 inspectDir=poseUntil=0;scene=id;x=target=start;h=start-110;face=maleFace=1;arrive=null;feet=[];camera=1;zoom=1.09
 depth=hDepth=depthGoal=0;trailLeft=true
}
function walk(to,fn,y){
 inspectDir=poseUntil=0
 target=Math.max(scene===3?410:165,Math.min([1000,1090,1020,910][scene],to))
 depthGoal=y==null?0:Math.max(-26,Math.min(29,y*627-[580,562,540,579][scene]))
 arrive=fn
 if(Math.abs(target-x)>2)face=Math.sign(target-x)
 if(Math.abs(target-x)>85)trailLeft=target>x
 if(target<250)trailLeft=false
 if(target>975)trailLeft=true
}
function toward(a,b,step){return a+Math.sign(b-a)*Math.min(Math.abs(b-a),step)}
function render(ms){
 let t=ms/1000,dt=Math.min(.05,t-last);last=t
 const moving=Math.abs(target-x)>.5||Math.abs(depthGoal-depth)>.5
 if(moving){
   x=toward(x,target,dt*420);depth=toward(depth,depthGoal,dt*115)
   if(t-step>.32){step=t;hiss(scene?550:2200,.13,.11);if(!scene)feet.push(x)}
 }
 // Follow from the trailing side. Step back a little while the paths cross.
 const hx=Math.min(1160,Math.max(65,x+(trailLeft?-118:118)))
 const dh=Math.max(-36,depth-(Math.abs(h-x)<94?30:9))
 const hm=Math.abs(hx-h)>1||Math.abs(dh-hDepth)>1
 if(Math.abs(hx-h)>1)maleFace=Math.sign(hx-h)
 else if(!moving)maleFace=h>x?-1:1
 h=toward(h,hx,dt*372);hDepth=toward(hDepth,dh,dt*135)
 if(!moving&&arrive&&!hm){
   if(inspectDir&&!poseUntil){
     face=inspectDir;poseUntil=t+.62
     ui('')
   }
   if(poseUntil<=t){
     let f=arrive;arrive=null;inspectDir=poseUntil=0;f()
   }
 }
 zoom+=(camera-zoom)*dt*2.5
 ctx.save();ctx.translate(627,313);ctx.scale(zoom,zoom);ctx.translate(-627,-313)
 ctx.drawImage(scene<2?pics.hotel:pics.night,3,scene%2?631:3,1248,619,0,0,1254,627)
 if(scene===2)[118,373,601,825].forEach((p,i)=>{ctx.fillStyle='#7a451f';ctx.fillRect(p-29,255,58,38);ctx.fillStyle='#edbf80';ctx.font='bold 25px Georgia';ctx.textAlign='center';ctx.fillText(i+3,p,282)})
 if(scene===3){ctx.save();ctx.beginPath();ctx.moveTo(662,157);ctx.lineTo(753,19);ctx.strokeStyle='#dbac5d';ctx.lineWidth=6;ctx.stroke();ctx.restore()}
 if(scene===1){ctx.save();ctx.filter='sepia(1)';ctx.drawImage(pics.night,300,633,620,375,73,70,142,112);ctx.restore()}
 ctx.fillStyle='#192a4544';feet.forEach((a,i)=>ctx.fillRect(a,577+i%2*5,16,4))
 person(true,h,hm,t);person(false,x,moving,t);weather(t);ctx.restore()
 requestAnimationFrame(render)
}
function fade(next){
 $('#shade').className='on';hiss(650,.5,.2);tone(185,.6)
 setTimeout(()=>{next();$('#shade').className=''},530)
}
function btn(label,action,cls='action'){return '<button class="'+cls+'" data-a="'+action+'">'+label+'</button>'}
let handler=()=>{},modalHandler=()=>{}
function ui(html,fn){layer.innerHTML=html;handler=fn||(()=>{})}
function veil(body,extra=''){return '<div class="veil '+extra+'">'+body+'</div>'}
function closeBtn(){return btn('×','back','close')}
let typing=0
function talk(script,done,back=''){
 let i=0,full,el
 function show(){
 let [who,words]=script[i].split('|');full=words
 let f=portrait(who,words)
 ui(back+'<button class="talk" data-a="next">'+(['채린','현욱','관리인'].includes(who)?'<span aria-hidden="true" class="face" style="'+f+'"></span>':'')+'<span class="speech"><b>'+who+'</b><span id="words"></span></span><span class="next">⌄</span></button>',advance)
 el=$('#words');let j=0;typing=setInterval(()=>{el.textContent=words.slice(0,++j);if(j>=words.length)clearInterval(typing)},34)
 }
 function advance(){clearInterval(typing);if(el.textContent!==full){el.textContent=full;return}if(++i===script.length)done();else show()}
 show()
}
function spot(a,l,y,w=9,b=17){return '<button aria-label="'+a+'" class="spot" data-a="'+a+'" style="left:'+l+'%;top:'+y+'%;width:'+w+'%;height:'+b+'%"></button>'}
function hud(hint){return '<div class="bar"><span>Ⅰ　 HOTEL LUNE</span><div>'+btn('<img alt="" src="assets/ui/book.svg">','book','')+btn('⚙','settings','')+'</div></div><div class="hint">'+hint+'</div>'}
let prev=-1000
function tap(e){
 let now=performance.now();if(now-prev<120||$('#shade').className==='on')return
 prev=now
 let a=e.target.closest('[data-a]')?.dataset.a
 if(!pop.hidden){if(a)modalHandler(a);return}
 if(a==='settings'){if(arrive)return;settings();return}
 let r=layer.getBoundingClientRect();handler(a,(e.clientX-r.left)*1254/r.width,(e.clientY-r.top)/r.height)
}
$('#game').addEventListener('click',tap)
document.oncontextmenu=()=>false
document.addEventListener('gesturestart',e=>e.preventDefault())
function settings(){
 pop.hidden=false
 pop.innerHTML=veil('<h2>환경 설정</h2>'+['music','fx'].map((k,i)=>'<label>'+(i?'효과음':'배경음')+'<input type="range" id="'+k+'" min="0" max="1" step=".01" value="'+s[k]+'"></label>').join('')+btn(s.muted?'소리 켜기':'음소거','mute')+btn('계속하기','back','')+closeBtn())
 pop.oninput=e=>{s[e.target.id]=+e.target.value;volume();save()}
 modalHandler=a=>{if(a==='mute'){s.muted=!s.muted;volume();save();settings()}else pop.hidden=true}
}
