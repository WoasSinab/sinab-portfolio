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
