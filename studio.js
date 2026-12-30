const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const hero=$('header'),deck=$('#deck'),dialog=$('dialog'),film=$('#film'),wall=$('#wall')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let paused=reduced.matches,active=0,autoTimer,category='All',shown=0,results=[],queue=[],playing,drag,hovering=false
const picks=[61,49,58,4,36,62,38,56].map(id=>films.find(f=>f.id===id)).filter(Boolean)
$('nav sup').textContent=films.length
const still=f=>'posters/'+f.id+'.svg',clip=f=>'clips/'+f.id+'.mp4'
const time=f=>Math.floor(f.d/60)+':'+String(f.d%60).padStart(2,'0')
const glow=document.createElement('div')
glow.id='glow';hero.prepend(glow)
function silent(parent,f){
 if(!f)return
 const live=parent.querySelector('video')
 if(live){clearTimeout(live.fade);live.fade=null;live.style.opacity='1';return}
 const v=document.createElement('video')
 v.muted=true;v.loop=true;v.playsInline=true;v.src=clip(f)
 v.onplaying=()=>{if(v.fade)return;v.classList.toggle('wide',v.videoWidth>v.videoHeight);v.style.opacity='1'}
 parent.querySelector('img').after(v);v.play().catch(()=>{})
}
function fadeCover(parent){
 const v=parent.querySelector('video')
 if(!v)return
 v.style.opacity='0'
 v.fade=setTimeout(()=>{if(v.parentElement)stop(parent)},490)
}
function stop(parent){
 parent.querySelectorAll('video').forEach(v=>{clearTimeout(v.fade);v.pause();v.removeAttribute('src');v.load();v.remove()})
}
const cards=picks.map((f,i)=>{
 const btn=document.createElement('button')
 btn.className='panel';btn.ariaLabel=f.title
 btn.innerHTML='<img alt="" src="'+still(f)+'">'
 btn.onclick=()=>{if(suppress)return;i===active?openFilm(f,picks):rotate(i)}
 deck.append(btn)
 return btn
})
function schedule(){
 clearTimeout(autoTimer)
 if(!paused&&!hovering&&!dialog.open&&!document.hidden&&scrollY<innerHeight*.8)autoTimer=setTimeout(()=>rotate(active+1),6200)
}
function rotate(n){
 active=(n+picks.length)%picks.length
 const f=picks[active]
 cards.forEach((card,i)=>{
  const half=Math.floor(picks.length/2)
  const d=(i-active+half+picks.length)%picks.length-half,a=Math.abs(d)
  card.style.cssText='--x:'+Math.sign(d)*[0,75,120,145,155][a]+'%;--z:'+(-a*150)+'px;--a:'+(-Math.sign(d)*[0,38,58,70,78][a])+'deg;--o:'+(a>2?0:1)+';--b:'+([1,.76,.44,.2,.1][a])
  card.classList.toggle('current',d===0)
  const cover=card.querySelector('img'),url=still(picks[i])+(d?'#clean':'')
  if(cover.getAttribute('src')!==url)cover.src=url
  card.inert=a>2
  if(d!==0)stop(card)
 })
 glow.style.backgroundImage='url(frames/'+f.id+'.jpg)'
 $('#now').textContent=f.title
 $('#counter').textContent=[active+1,picks.length].map(n=>String(n).padStart(2,'0')).join(' / ')
 $('.timeline').style.setProperty('--progress',active/picks.length*100+'%')
 if(!paused&&!cards[active].querySelector('video'))silent(cards[active],f)
 schedule()
}
let suppress=false
deck.onpointerdown=e=>{drag=e.clientX;suppress=false}
deck.onpointerup=e=>{if(drag==null)return;const distance=e.clientX-drag;drag=null;if(Math.abs(distance)>34){suppress=true;rotate(active-Math.sign(distance));setTimeout(()=>suppress=false,250)}}
deck.onpointercancel=()=>drag=null
$('.show').onmouseenter=()=>{hovering=true;schedule()}
$('.show').onmouseleave=()=>{hovering=false;schedule()}
$('#next').onclick=()=>rotate(active+1)
$('#back').onclick=()=>rotate(active-1)
$('#now').onclick=()=>openFilm(picks[active],picks)
function motion(){
 document.body.classList.toggle('paused',paused)
 $('#pause').textContent=paused?'▶':'Ⅱ'
 $('#pause').ariaLabel=paused?'Resume motion':'Pause motion'
 if(paused){stop(deck);stop(wall);mobileCard=null}
 rotate(active)
}
$('#pause').onclick=()=>{paused=!paused;motion()}
let mobileCard=null,mobileTimer
motion()
function openFilm(f,collection){
 queue=collection;playing=f;clearTimeout(autoTimer)
 const entering=!dialog.open
 if(entering){
  const source=document.activeElement
  const image=source?.querySelector('.still')||source?.closest('.panel')||deck.querySelector('.current')
  dialog.showModal()
  revealPlayer(image)
 }
 stop(wall);stop(deck);mobileCard=null
 $('#error').textContent=''
 $('#caption').textContent=f.title
 $('#info').textContent=label(f)+' / Full film'
 if(emirates(f))flag($('#info'))

 film.poster=still(f);film.src=(location.protocol==='file:'?'https://woassinab.github.io/sinab-portfolio/':'')+'watch/'+f.id+'.mp4';film.loop=false;film.muted=false
 if(!entering&&!paused)film.animate([{clipPath:'inset(0 46%)',opacity:.25},{clipPath:'inset(0)',opacity:1}],{duration:420,easing:'cubic-bezier(.2,.85,.19,1)'})
 film.play().catch(()=>{})
}
function revealPlayer(image){
 if(paused||!image)return
 const a=image.getBoundingClientRect(),b=film.getBoundingClientRect()
 const dx=a.left+a.width/2-b.left-b.width/2,dy=a.top+a.height/2-b.top-b.height/2
 const scale=Math.min(a.height/b.height,a.width/b.width)
 dialog.animate([{transform:'translate('+dx+'px,'+dy+'px) scale('+scale+')',opacity:.35,borderRadius:'42px'},
  {transform:'translate(0,0) scale(1)',opacity:1,borderRadius:'14px'}],
  {duration:540,easing:'cubic-bezier(.20,.85,.19,1)'})
}
film.onerror=()=>{if(film.hasAttribute('src')){$('#error').textContent='Film unavailable. Please try again.'}}
$('#exit').onclick=()=>dialog.close()
dialog.onclose=()=>{film.pause();film.removeAttribute('src');film.load();if(scrollY<innerHeight*.8)rotate(active)}
dialog.onclick=e=>{if(e.target===dialog&&e.target.getBoundingClientRect().top>e.clientY)dialog.close()}
function step(d){if(dialog.open)openFilm(queue[(queue.indexOf(playing)+d+queue.length)%queue.length],queue);else rotate(active+d)}
$('#previous').onclick=()=>step(-1);$('#forward').onclick=()=>step(1)
onkeydown=e=>{if(!$('#reel').open&&!['INPUT','VIDEO'].includes(e.target.tagName)&&(dialog.open||scrollY<innerHeight*.6)){if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)}}
const observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
 if(isIntersecting){target.classList.remove('wait');observer.unobserve(target)}
}),{rootMargin:'0px 0px 60px'})
function more(){
 results.slice(shown,shown+16).forEach((f,i)=>{
  const b=document.createElement('button')
  b.className='tile wait';b.style.transitionDelay=(i%4)*55+'ms'
  b.innerHTML='<span class="still"><img loading="lazy" alt="" src="'+still(f)+'"></span><strong>'+f.title+'</strong><small>'+label(f)+'</small>'
  let timer
  b.onmouseenter=()=>{
   if(matchMedia('(hover:hover)').matches)timer=setTimeout(()=>{if(!paused&&!dialog.open&&b.isConnected&&b.matches(':hover'))silent(b,f)},340)
  }
  b.onmouseleave=()=>{clearTimeout(timer);fadeCover(b)}
  b.onclick=()=>openFilm(f,results)
  if(emirates(f))flag(b.querySelector('small'))
  wall.append(b);observer.observe(b)
 })
 shown+=16
 $('#more').hidden=shown>=results.length
 $('#more').textContent='Show more  ·  '+Math.max(0,results.length-shown)+' left ↓'
}
const sorted=[...picks,...films.filter(f=>!picks.includes(f))]
let folder=''
function flag(node){
 const badge=document.createElement('span')
 badge.className='emirates'
 badge.title='United Arab Emirates'
 badge.setAttribute('aria-hidden','true')
 badge.innerHTML='<i></i>'
 node.prepend(badge)
}
const brandFolders=new Map([[2,'Arghavan'],[3,'Arghavan'],[52,'Construction'],[62,'Construction']])
const brand=f=>brandFolders.get(f.id) || f.event || (f.title.startsWith('Gather ×')?'Haman':f.title.split(' — ')[0])
const emirates=f=>[38,48].includes(f.id)
const label=f=>f.category+(emirates(f)?' · UAE':'')
const shelf=$('#shelf'), up=$('#up')
function brandShelf(){
 const browsing=!folder && !$('#query').value.trim()
 $('#folders').hidden=false
 up.hidden=!folder
 shelf.hidden=!browsing
 wall.hidden=browsing
 $('#mode').hidden=browsing
 shelf.replaceChildren()

 $('#directory').textContent=folder||(browsing?(category==='All'?'Brands':category+' / Brands'):'Search results')
 $('#totals').textContent=results.length+' film'+(results.length===1?'':'s')
 if(!browsing)return
 const groups=new Map()
 for(const f of results){const key=brand(f);if(!groups.has(key))groups.set(key,[]);groups.get(key).push(f)}
 for(const [name,contents] of [...groups].sort((a,b)=>b[1].length-a[1].length)){

  if(!contents.length)continue
  const btn=document.createElement('button')
  btn.className='folder'
  const unit=contents.length===1?'film':'films'
  btn.ariaLabel='Open '+name+' · '+contents.length+' '+unit
  const coverOrder=[36,30,26,24,21,19,11,15,56,41]
  const covers=[...contents].sort((a,b)=>(coverOrder.indexOf(a.id)+1||99)-(coverOrder.indexOf(b.id)+1||99)).slice(0,3).reverse().map(f=>'<img alt="" loading="lazy" src="'+(emirates(f)?'frames/'+f.id+'.jpg':still(f))+'">').join('')
  btn.innerHTML='<span class="case"><span class="prints">'+covers+'</span><span class="flap"><small>'+String(contents.length).padStart(2,'0')+' / '+unit+'</small><b>↗</b></span></span><strong>'+name+'</strong>'
  const meta=document.createElement('small')
  meta.className='folder-tags'
  meta.textContent=[...new Set(contents.map(label))].join(' / ')
  if(contents.some(emirates))flag(meta)
  btn.append(meta)
  btn.onclick=()=>{
   folder=name
   filter()
   up.focus({preventScroll:true})
   if($('#folders').getBoundingClientRect().top<0)$('#folders').scrollIntoView({block:'start'})
  }
  shelf.append(btn)
 }
 if(!results.length)shelf.textContent='No matching films.'
}
up.onclick=()=>{
 const last=folder;$('#query').value=''
 folder=''
 filter()
 all('.folder').find(b=>b.querySelector('strong').textContent===last)?.focus({preventScroll:true})
}
function filter(){
 observer.disconnect();stop(wall);mobileCard=null;wall.replaceChildren();shown=0
 const term=$('#query').value.toLowerCase().trim()
 results=sorted.filter(f=>(category==='All'||category===f.category||category===f.also||(category==='UAE'&&emirates(f)))&&(!folder||brand(f)===folder)&&
  [f.title,f.category,brand(f),f.event,f.also,emirates(f)?"UAE United Arab Emirates":""].join(' ').toLowerCase().includes(term))
 $('#work sup').textContent=results.length
 brandShelf()
 if(wall.hidden){$('#more').hidden=true;return}
 if(!results.length)wall.innerHTML='<p>No matching films.</p>'
 more()
}
for(const key of ['All',...new Set(films.map(f=>f.category)),'UAE']){
 const b=document.createElement('button');b.textContent=key;b.classList.toggle('active',key==='All')
 if(key==='UAE')flag(b)
 b.onclick=()=>{$('#filters .active').classList.remove('active');b.classList.add('active');category=key;folder='';$('#query').value='';filter()}
 $('#filters').append(b)
}
$('#query').oninput=filter;$('#more').onclick=more
$('#mode').onclick=()=>{$('#mode').textContent=wall.classList.toggle('list')?'⊞  Grid':'☷  List'}
$('#portrait').onclick=()=>$('#portrait').classList.toggle('alt')
filter()
const wave=$('#wave')
wave.innerHTML='<i></i>'.repeat(42)
const lines=all('#wave i')
let x=0,y=0,tx=0,ty=0,last=0,heroVisible=true,waveVisible=false,check=0
const progress=$('.timeline'),copy=$('.copy')
onpointermove=e=>{tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5}
function frame(t){
 requestAnimationFrame(frame)
 if(paused||document.hidden||dialog.open||$('#reel').open||t-last<16)return
 last=t;x+=(tx-x)*.075;y+=(ty-y)*.075
 if(heroVisible){
  window.paintScene?.(t,x,y)
  const progress=Math.min(1,scrollY/hero.offsetHeight)
  deck.style.transform='translate3d('+x*14+'px,'+(y*10+Math.sin(t*.0014)*4)+'px,0) rotateY('+(x*11+progress*20)+'deg) rotateX('+(-y*7)+'deg) scale('+(1-progress*.23)+')'
  glow.style.transform='translate('+x*9+'%,'+y*6+'%)'
  copy.style.transform='translateY('+progress*90+'px)'
 }
 if(t-check>115){
  check=t
  const live=deck.querySelector('video')
  if(live?.duration)progress.style.setProperty('--progress',(active+live.currentTime/live.duration)/picks.length*100+'%')
  if(innerWidth<=720&&!heroVisible&&matchMedia('(hover:none)').matches){
   const card=document.elementFromPoint(innerWidth*.29,innerHeight*.49)?.closest('.tile')
   if(card!==mobileCard){
    clearTimeout(mobileTimer)
    if(mobileCard)fadeCover(mobileCard)
    mobileCard=card
    if(card)mobileTimer=setTimeout(()=>{
     if(card===mobileCard&&!paused&&!heroVisible&&!dialog.open&&card.isConnected)silent(card,results[Array.from(wall.children).indexOf(card)])
    },1050)
   }
  }
 }
 if(waveVisible&&!window.paintCode?.(t,x,y))lines.forEach((line,i)=>{line.style.height=(9+76*Math.abs(Math.sin(t*.002+i*.19)*Math.cos(i*.1+x*5)))+'%'})
}
lines.forEach((l,i)=>l.style.height=(10+Math.abs(Math.sin(i*.22))*70)+'%')
new IntersectionObserver(es=>es.forEach(e=>{
 if(e.target===wave)waveVisible=e.isIntersecting
 else{heroVisible=e.isIntersecting;if(!heroVisible){stop(deck);clearTimeout(autoTimer)}else if(!dialog.open)rotate(active)}
})).observe(wave)
new IntersectionObserver(([e])=>{heroVisible=e.isIntersecting;if(!heroVisible){stop(deck);clearTimeout(autoTimer)}else if(!dialog.open)rotate(active)},{threshold:.2}).observe(hero)
document.onvisibilitychange=schedule
requestAnimationFrame(frame)
/* Touch layout */
film.addEventListener('loadedmetadata',()=>film.classList.toggle('landscape',film.videoWidth>film.videoHeight))
film.addEventListener('emptied',()=>film.classList.remove('landscape'))
