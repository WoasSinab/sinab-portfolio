const pointer=$('#pointer')
const root=document.documentElement
const finePointer=matchMedia('(hover:hover) and (pointer:fine)')
let targetTile=null, pulse=[0,0,-10],lastMouse
function cursorAt(e){
 const visible=e.pointerType!=='touch'&&finePointer.matches&&!paused&&!dialog.open&&!e.target.closest('input,video')
 root.classList.toggle('pointer-on',visible)
 if(!visible)return
 const mx=e.clientX,my=e.clientY
 lastMouse=[mx,my]
 pointer.style.translate='calc('+mx+'px - 50%) calc('+my+'px - 50%)'
 const tile=e.target.closest('.tile .still')
 if(tile!==targetTile){
  targetTile?.removeAttribute('style')
  targetTile=tile
 }
 if(tile&&!wall.classList.contains('list')){
  const bounds=tile.getBoundingClientRect()
  const u=(mx-bounds.left)/bounds.width,v=(my-bounds.top)/bounds.height
  tile.style.cssText='--mx:'+u*100+'%;--my:'+v*100+'%;--rx:'+(0.5-v)*12+'deg;--ry:'+(u-.5)*12+'deg'
 }
}
addEventListener('pointermove',cursorAt)
addEventListener('pointerover',cursorAt)
document.addEventListener('pointercancel',()=>delete pointer.dataset.down)
function hideCursor(){root.classList.remove('pointer-on');delete pointer.dataset.down}
document.documentElement.addEventListener('pointerleave',hideCursor)
window.addEventListener('blur',hideCursor)
$('#pause').addEventListener('click',hideCursor)
document.addEventListener('pointerup',()=>delete pointer.dataset.down)
document.addEventListener('pointerdown',e=>{
 if(paused||dialog.open)return
 const bounds=hero.getBoundingClientRect()
 pulse=[e.clientX/bounds.width,1-(e.clientY-bounds.top)/bounds.height,performance.now()/1000]
 if(!root.classList.contains('pointer-on'))return
 pointer.dataset.down=''

})
const head=$('h1')
head.setAttribute('aria-label','SINAB')
head.innerHTML=Array.from('SINAB').map((letter,i)=>'<span class="letter" style="--i:'+i+'">'+letter+'</span>').join('')+'<span>.</span>'
const letters=all('.letter')
let typeRect
function measure(){typeRect=head.getBoundingClientRect();typeRect={x:typeRect.x,y:typeRect.y+scrollY,width:typeRect.width,height:typeRect.height}}
document.fonts.ready.then(measure)
addEventListener('resize',measure)
function tiltLetters(){
 if(!typeRect||!lastMouse)return
 const dy=(lastMouse[1]+scrollY-typeRect.y)/typeRect.height-.5
 const dx=(lastMouse[0]-typeRect.x)/typeRect.width*5.5
 letters.forEach((letter,i)=>{
  const energy=Math.exp(-((dx-i-.5)**2)*1.1-dy*dy*5)
  letter.style.translate='0 '+(-energy*typeRect.height*.095)+'px'
 })
}
function drawField(canvas){
 const gl=canvas.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'})
 if(!gl)return null
 const program=gl.createProgram()
 function attach(type,source){
  const shader=gl.createShader(type)
  gl.shaderSource(shader,source);gl.compileShader(shader)
  if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader))
  gl.attachShader(program,shader)
 }
 attach(gl.VERTEX_SHADER,'attribute vec2 pos; varying vec2 uv; void main(){uv=pos*.5+.5;gl_Position=vec4(pos,0.,1.);}')
 attach(gl.FRAGMENT_SHADER,`
 precision highp float;
 varying vec2 uv;
 uniform float time,ratio;
 uniform vec2 mouse;
 uniform vec3 hit;
 float grain(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
 void main(){
   vec2 aspect=vec2(ratio,1.);
   vec2 p=uv;
   vec2 d=(uv-mouse)*aspect;
   float t=time*.43;
   float radius=length(d);
   float age=max(0.,time-hit.z);
   float wave=length((uv-hit.xy)*aspect)-age*.63;
   float force=exp(-radius*5.);
   p+=d*force*.55;
   p.y+=.047*sin(wave*46.)*exp(-abs(wave)*17.-age*2.5);
   float x=p.x+(mouse.x-.5)*.11;
   float y=p.y+.1*(mouse.y-.5);
   float axis=.47+.31*sin(x*5.6-2.05+.43*sin(t))+.077*sin(9.*x+t*.95)+.14*(mouse.y-.5);
   float width=.065+.21*abs(cos(4.6*x-t*.43));
   float g=(y-axis)/width;
   float a=abs(g);
   float band=exp(-a*2.1);
   float light=.48+.42*cos(x*8.-time*.56+g*.67);
   float ribs=pow(max(0.,cos(g*55.+sin(x*15.+t)*2.-time*1.35)),7.);
   float razor=exp(-abs(g+.12)*65.);
   float fold=exp(-abs(g-.18-.27*sin(9.*x+time*.49))*9.);
   vec3 tint=mix(vec3(.24,.41,.58),vec3(.69,.86,.27),.5+.5*sin(x*9.+t+g*.31));
   vec3 color=tint*band*(.17+.28*light+(.21+.41*light)*ribs);
   color+=vec3(.73,.92,.44)*razor*(.22+.46*light)+tint*.25*fold;
   color+=vec3(.41,.57,.18)*force*(.31+.46*band);
   color+=vec3(.48,.69,.19)*exp(-abs(wave)*65.-age*2.7);
   color*=.9-.5*smoothstep(.22,.6,abs(uv.y-.5));
   color+=.019*grain(gl_FragCoord.xy);
   gl_FragColor=vec4(color,1.);
 }`)
 gl.linkProgram(program)
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))return null
 gl.useProgram(program)
 const buffer=gl.createBuffer()
 gl.bindBuffer(gl.ARRAY_BUFFER,buffer)
 gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW)
 const pos=gl.getAttribLocation(program,'pos')
 gl.enableVertexAttribArray(pos);gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0)
 const loc=name=>gl.getUniformLocation(program,name)
 const time=loc('time'),mouse=loc('mouse'),hit=loc('hit'),aspect=loc('ratio')
 const resize=()=>{
  const ratio=canvas.clientWidth/canvas.clientHeight
  canvas.width=Math.min(1440,canvas.clientWidth)
  canvas.height=Math.round(canvas.width/ratio)
  gl.viewport(0,0,canvas.width,canvas.height);gl.uniform1f(aspect,ratio)
 }
 resize()
 new ResizeObserver(resize).observe(canvas)
 return (t,x,y)=>{
  gl.uniform1f(time,t/1000);gl.uniform2f(mouse,.5+x,.5-y+scrollY/hero.offsetHeight)
  gl.uniform3fv(hit,pulse);gl.drawArrays(gl.TRIANGLES,0,3)
 }
}
const canvas=$('#aurora')
let draw,lastDraw=0
try{draw=window.Sina3D?.filmstrip(canvas)||drawField(canvas)}catch(err){console.warn(err.message)}
// Keep movement available even on machines without WebGL.
if(!draw){
 canvas.style.background='radial-gradient(ellipse at 36% 45%,#dafa5133,transparent 36%),repeating-radial-gradient(ellipse at 110% 0%,transparent 0 18px,#dafa511a 19px,transparent 20px)'
 draw=(t,x,y)=>canvas.style.transform='scale(1.25) translate('+x*14+'%,'+(y*11+Math.cos(t/900)*2)+'%)'
}
window.paintScene=(t,x,y)=>{
 if(t-lastDraw<31)return
 lastDraw=t
 draw(t,x,y,scrollY/hero.offsetHeight,active,picks.length,pulse[2])
 tiltLetters()
}

document.addEventListener('visibilitychange',hideCursor)
reduced.addEventListener('change',()=>{paused=reduced.matches;motion();hideCursor()})
if(window.Sina3D){
 const launch=Sina3D.createReel({films:sorted,poster:still,open:openFilm,isPaused:()=>paused})
 for(const button of all('.reel-launch')){
  button.hidden=false
  button.onclick=()=>{clearTimeout(autoTimer);stop(deck);stop(wall);launch()}
 }
 $('#reel').addEventListener('close',()=>{if(heroVisible&&!dialog.open)rotate(active)})
 let sculpture,attempted=false,lastCode=0
 window.paintCode=(t,x,y)=>{
  if(!attempted){
   attempted=true
   try{sculpture=Sina3D.sculpture(wave)}catch(e){console.warn(e.message)}
  }
  if(sculpture&&t-lastCode>32){lastCode=t;sculpture(t,x,y)}
  return !!sculpture
 }
}

