const shots=[...document.querySelectorAll('.shot')],buttons=[...document.querySelectorAll('.rail button:not(#zoom)')],dialog=document.querySelector('dialog'),stage=document.querySelector('.stage')
let active=0
function select(i){
 active=(i+shots.length)%shots.length
 shots.forEach((s,j)=>{
 s.hidden=active!==j&&!document.body.classList.contains('pair')
 s.classList.toggle('current',active===j)
 buttons[j].setAttribute('aria-pressed',String(j===active))
 })
 if(dialog.open)show(active)
}
function show(i){
 const img=shots[i].firstElementChild
 active=i
 dialog.querySelector('img').src=img.src
 dialog.querySelector('img').alt=img.alt
 if(!dialog.open)dialog.showModal()
}
shots.forEach((s,i)=>{s.onclick=()=>show(i);buttons[i].onclick=()=>select(i)})
document.querySelectorAll('[data-index]').forEach(b=>b.onclick=()=>show(+b.dataset.index))
document.querySelector('#zoom').onclick=()=>show(active)
dialog.onclick=()=>dialog.close()
dialog.onclose=()=>select(active)
document.onkeydown=e=>{if(e.key==='ArrowRight')select(active+1);if(e.key==='ArrowLeft')select(active-1)}
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)stage.onpointermove=e=>{
 const r=stage.getBoundingClientRect()
 stage.style.setProperty('--x',(e.clientX-r.left)/r.width*100+'%')
 stage.style.setProperty('--y',(e.clientY-r.top)/r.height*100+'%')
}
select(0)
/* Touch layout */
if(matchMedia('(max-width:720px), (pointer:coarse) and (max-width:1024px)').matches){
 const zoom=document.createElement('button'),position=document.createElement('span')
 zoom.className='magnify'
 position.className='position'
 position.setAttribute('aria-live','polite')
 dialog.append(zoom,position)
 function magnify(on){
  dialog.classList.toggle('expanded',on)
  zoom.textContent=on?'−':'+'
  zoom.ariaLabel=on?'Fit image':'Zoom in'
  dialog.scrollLeft=on?(dialog.scrollWidth-dialog.clientWidth)/2:0
  dialog.scrollTop=on?(dialog.scrollHeight-dialog.clientHeight)/2:0
 }
 function update(){
  magnify(false)
  position.textContent=(active+1)+' / '+shots.length+'   ·   '+buttons[active].textContent
 }
 zoom.onclick=e=>{e.stopPropagation();magnify(!dialog.classList.contains('expanded'))}
 new MutationObserver(update).observe(dialog.querySelector('img'),{attributes:true,attributeFilter:['src']})
 dialog.addEventListener('close',()=>magnify(false))
 for(const el of [stage.querySelector('.art'),dialog]){
  let start,until=0
  el.addEventListener('touchstart',e=>{
   start=e.touches.length===1&&!dialog.classList.contains('expanded')?e.touches[0]:null
  },{passive:true})
  el.addEventListener('touchend',e=>{
   if(!start)return
   const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY
   start=null
   if(Math.abs(dx)<40||Math.abs(dx)<1.4*Math.abs(dy)||shots.length<2)return
   until=performance.now()+320
   select(active+(dx<0?1:-1))
  },{passive:true})
  el.addEventListener('click',e=>{if(performance.now()<until){e.preventDefault();e.stopImmediatePropagation()}},true)
 }
}
