(() => {
 const github='https://github.com/WoasSinab',framer='https://sinab.framer.website'
 const dev=[
  ['Sintab','Browser extension','A new tab with weather, quick search and nine visual themes.','Sintab','Sintab-aurora.png'],
  ['Sinema','Desktop app','A Windows film and series library with IMDb details.','Sinema','Sinema-icon-512.png'],
  ['SinPrice','Browser extension','Live market prices with cached quotes and badge alerts.','SinPrice','SinPrice-icon.png'],
  ['Zara','React','A fashion storefront with category browsing, a side menu and search.','zara'],
  ['Math Tools','React','A calculator, unit converter and math game in one place.','MathToolJsx'],
  ['QR React','React','A URL-to-QR generator that updates as you type.','QR-React'],
  ['Diatom Bank','React','A banking landing page covering cards, billing and business services.','DiatomBank'],
  ['Tarkhineh','React','A restaurant homepage with a menu and branch finder.','tarkhineh'],
  ['Designer Portfolio','React','An earlier portfolio with selected projects and awards.','Designer-Portfolio'],
  ['Designer 2','React','A second take on my personal portfolio.','Designer-2']
 ]
 const design=[
  ['Farahi Construction Company','Design & development','farahi-construction-company'],
  ['Buxi','Transit app','buxi'],
  ['Zara','Fashion retail','zara-redesign'],
  ['NEX Bank','Digital banking','nex-bank'],
  ['Khatoun Shop','Flower shop','khatoun-shop'],
  ['Narenji Agency','Agency website','narenji-agency','jpg'],
  ['Lux Agency','Agency website','lux-agency','jpg'],
  ['Portfolio','Personal site','portfolio','jpg'],
  ['Portfolio 2','Personal site','portfolio-2','jpg']
 ]
 const code=document.querySelector('#development'),ui=document.querySelector('#ui-work')
 const link=(url,body)=>'<a href="'+url+'" target="_blank" rel="noopener">'+body+'</a>'
 const title=(name,type)=>'<small>'+type+'</small><strong>'+name+' <span aria-hidden="true">↗</span></strong>'
 const preview=(path)=>'<div class="project-image"><img src="projects/'+path+'" alt="" loading="lazy" decoding="async"></div>'
 code.innerHTML=dev.map(([name,type,about,repo,img])=>link(github+'/'+repo,(img?preview(img):'')+title(name,type)+'<p>'+about+'</p>')).join('')
 ui.innerHTML=design.map(([name,type,slug,ext])=>link(framer+'/work/'+slug,preview('preview-'+slug+'.'+(ext||'png'))+title(name,type))).join('')
 const a=document.querySelector('#dev-switch'),b=document.querySelector('#ui-switch'),source=document.querySelector('#project-source')
 function select(isDev){
  a.setAttribute('aria-pressed',String(isDev));b.setAttribute('aria-pressed',String(!isDev))
  code.hidden=!isDev;ui.hidden=isDev
  source.href=isDev?github:framer;source.textContent=isDev?'GitHub ↗':'Framer ↗'
  if(!document.body.classList.contains('paused'))(isDev?code:ui).animate([{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'none'}],{duration:420,easing:'ease-out'})
 }
 a.onclick=()=>select(true);b.onclick=()=>select(false)
})()
