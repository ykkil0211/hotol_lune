const flakes=Array.from({length:145},()=>[Math.random()*1254,Math.random()*627,Math.random()*1.4+.6])
function weather(t){
 if(scene!==2){
 ctx.save()
 if(scene===1){ctx.beginPath();ctx.rect(308,5,167,365);ctx.clip()}
 if(scene===3){ctx.beginPath();ctx.rect(340,0,530,220);ctx.clip()}
 ctx.fillStyle='#eef5ff'
 for(const [x,y,r] of flakes){
   const left=(x+t*(4+r*5)+4*Math.sin(t*.65+y)+1254)%1254
   const top=(y+t*(10+r*11))%627
   ctx.globalAlpha=(.16+r*.17)*Math.min(1,top/16,(627-top)/16)
   ctx.fillRect(Math.round(left),Math.round(top),r,r)
 }
 ctx.restore()}
 if(scene===1){
 ctx.save();ctx.globalCompositeOperation='lighter'
 for(let [x,y,r] of [[137,410,90],[508,336,98],[1070,305,50]]){
 let g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'#ff941c');g.addColorStop(1,'#ff740000');ctx.fillStyle=g;ctx.globalAlpha=.22+.09*Math.sin(t*8+x)+.05*Math.cos(17*t);ctx.fillRect(x-r,y-r,2*r,2*r)}
 for(let i=0;i<26;i++){let p=(t*.97+i*.37)%1;ctx.globalAlpha=(1-p)*.8;ctx.fillStyle='#ffb338';ctx.fillRect(95+i*3+5*Math.sin(t*6+i),433-p*75,5,18*(1-p))}
 ctx.restore()}
}
