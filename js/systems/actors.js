// Each pose has a separate baseline and anchor at the planted foot/centre of balance.
// [left, top, right, bottom, anchorX, groundY, standingHeight]
const chaePoses=[
 [80,34,333,708,221,692,647],
 [455,34,864,708,654,692,647],
 [951,34,1257,708,1101,692,647],
 [1364,34,1780,708,1565,692,647],
 [1815,34,2133,708,1968,692,647]
]
const malePoses=[
 [84,525,235,995,160,984,449],
 [338,525,607,995,463,983,449],
 [660,525,864,995,739,982,449],
 [931,525,1215,995,1068,984,449],
 [1048,47,1420,864,1173,858,803]
]
let inspectDir=0,poseUntil=0
function approach(to,dir,done){
 walk(to,done)
 inspectDir=dir
}
function actorPose(boy,moving,t){
 if(moving)return [1,0,2,3,0,2][Math.floor(t*10+(boy?1:0))%6]
 if(poseUntil>t && (!boy||poseUntil-t<.49))return 4
 return 0
}
function person(boy,pos,moving,t){
 const d=boy?hDepth:depth, height=[192,276,273,306][scene]*(boy?1.07:1)*(1+d/840)
 const y=[580,562,540,579][scene]+d,frame=actorPose(boy,moving,t)
 const pose=(boy?malePoses:chaePoses)[frame]
 const sheet=boy?(frame===4?pics.gesture:pics.walk):pics.chaeWalk
 const [l,top,r,b,anchor,floor,H]=pose
 const width=r-l,sh=b-top,scale=height/H
 const breathing=moving?0:Math.sin(t*2.55+(boy?1.4:0))*.005
 const facing=boy?maleFace:face
 ctx.save()
 ctx.translate(pos,y)
 ctx.fillStyle='#06091b60';ctx.beginPath();ctx.ellipse(0,0,height*(moving?.235:.18),height*.028,0,0,Math.PI*2);ctx.fill()
 ctx.scale(facing*scale,scale*(1+breathing))
 ctx.drawImage(sheet,l,top,width,sh,l-anchor,top-floor,width,sh)
 ctx.restore()
}
function portrait(who,words){
 if(who==='관리인')return 'background-image:url('+url('manager')+');background-size:cover;background-position:center top'
 const chae=who==='채린'
 const curious=/[?？]|창문|편지|전화|번호|명부|사진이잖아|기록|7번|7호|도면|찾았|창살|손잡이|내선|녹음|A면|장부|반달창|보관실/.test(words)
 const smiling=/웃|증거 사진|따라 했|손 잡고|머리에 눈|찍자|호텔로|기대고/.test(words)
 if(chae)return 'background-image:url('+url('chae')+');background-size:200% auto;background-position:'+(curious&&!smiling?'100%':'0%')+' 0'
 const col=smiling?3:2
 return 'background-image:url('+url('couple')+');background-size:400% auto;background-position:'+(col*100/3)+'% 3%'
}
