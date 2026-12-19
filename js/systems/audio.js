let ac,music,fx,noise,beat=0,theme=0,ringing=false
function sound(){
 if(ac){ac.resume();return}
 try{
 ac=new (window.AudioContext||window.webkitAudioContext)()
 music=ac.createGain();fx=ac.createGain()
 music.connect(ac.destination);fx.connect(ac.destination);volume()
 noise=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate)
 let a=noise.getChannelData(0)
 for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1
 setInterval(()=>{
 if(document.hidden)return
 let n=score[theme][beat%score[theme].length]
 if(n&&!ringing){let f=440*2**((n-69)/12);tone(f,2,.14,music);tone(f*2.002,.85,.032,music);if(beat%8===0)tone(f/2,4,.16,music)}
 if(scene===0)hiss(350,1.6,.075)
 if(scene===1){if(beat%2===0)tone(1240,.035,.065);hiss(1800,.08,.02)}
 if(ringing&&beat%5===0)for(let j=0;j<8;j++){tone(935,.13,.1,fx,j*.1);tone(1320,.16,.06,fx,j*.1)}
 beat++
 },510)
 }catch{ac=null}
}
function volume(){if(ac){music.gain.value=s.muted?0:s.music;fx.gain.value=s.muted?0:s.fx}}
function tone(f,d,v=.12,b=fx,delay=0){
 if(!ac)return
 let t=ac.currentTime+delay,o=ac.createOscillator(),g=ac.createGain()
 o.frequency.value=f;o.connect(g);g.connect(b);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.start(t);o.stop(t+d+.02)
}
function hiss(f,d,v){if(!ac)return
 let o=ac.createBufferSource(),g=ac.createGain(),b=ac.createBiquadFilter(),t=ac.currentTime
 o.buffer=noise;b.frequency.value=f;o.connect(b);b.connect(g);g.connect(fx);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+d*.18);g.gain.linearRampToValueAtTime(0,t+d);o.start();o.stop(t+d)}
function ding(){tone(659,.7);tone(988,1,.09,fx,.15)}
document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend():ac.resume()})
