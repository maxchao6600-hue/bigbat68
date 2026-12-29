const $=s=>document.querySelector(s)
const bm=document.documentElement.lang==='ms-MY'
const menu=$('#menu'),directory=$('#directory')
function toggle(open){
 directory.hidden=!open
 menu.setAttribute('aria-expanded',String(open))
}
menu.onclick=()=>toggle(directory.hidden)
document.addEventListener('click',e=>{if(!e.target.closest('header'))toggle(false)})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!directory.hidden){toggle(false);menu.focus()}
 if((e.ctrlKey||e.metaKey)&&e.key==='k'){e.preventDefault();$('.find').click()}
})
const dialog=$('dialog'),query=$('dialog input'),results=$('.results'),statusBox=$('dialog [role=status]')
let entries
function show(){
 const words=query.value.toLowerCase().trim().split(/\s+/)
 results.replaceChildren()
 const hits=entries.map(item=>{
  const primary=(item.heading+' '+item.url).toLowerCase()
  const content=(item.desc+' '+item.words).toLowerCase()
  return {...item,score:words.reduce((total,w)=>total+(primary.includes(w)?5:content.includes(w)?1:-1000),0)}
 }).filter(x=>x.score>0).sort((a,b)=>b.score-a.score)
 statusBox.textContent=hits.length?hits.length+(bm?' hasil':' results'):(bm?'Tiada hasil. Cuba kata lain.':'No results. Try another term.')
 for(const item of hits){
  const a=document.createElement('a'),b=document.createElement('strong')
  a.href=item.url;b.textContent=item.heading
  a.append(b,item.desc);results.append(a)
 }
 results.scrollTop=0
}
query.oninput=()=>{if(entries)show()}
document.querySelectorAll('.find').forEach(btn=>btn.onclick=async()=>{
 toggle(false);dialog.showModal();query.focus()
 try{
  entries??=await (await fetch(bm?'/bigbat68/ms/search.json':'/bigbat68/search.json')).json()
  show()
 }catch{statusBox.textContent=bm?'Carian tidak tersedia.':'Search is unavailable. Please retry.'}
})
$('.close').onclick=()=>dialog.close()
dialog.onclose=()=>{query.value='';results.replaceChildren()}
dialog.onclick=e=>{if(e.target===dialog&&e.clientX<dialog.getBoundingClientRect().left)dialog.close()}

const hero=$('.hero')
if(hero){
 const toggle=$('.rotation')
 const motion=matchMedia('(prefers-reduced-motion: reduce)')
 const panels=[...hero.querySelectorAll('.scenes div')]
 const controls=hero.querySelectorAll('.controls button')
 let slide=0, timer, paused=motion.matches
 function schedule(){
  clearTimeout(timer)
  if(!paused&&!document.hidden)timer=setTimeout(()=>advance(1),6000)
 }
 const prepare=()=>$('.scenes').classList.add('ready')
 if(!paused) setTimeout(prepare,3000)
 function advance(direction){
  prepare()
  slide=(slide+direction+3)%3
  panels.forEach((panel,i)=>panel.classList.toggle('show',slide===i+1))
  hero.style.setProperty('--progress',(slide+1)*100/3+'%')
  $('.controls span').textContent='0'+(slide+1)
  schedule()
 }
 function playback(stop){
  paused=stop
  toggle.textContent=stop?'▶':'❚❚'
  toggle.setAttribute('aria-label',stop?(bm?'Mainkan tayangan':'Play slideshow'):(bm?'Jeda tayangan':'Pause slideshow'))
  schedule()
 }
 toggle.hidden=false
 toggle.onclick=()=>playback(!paused)
 controls[1].onclick=()=>advance(-1)
 controls[2].onclick=()=>advance(1)
 document.addEventListener('visibilitychange',schedule)
 motion.addEventListener('change',()=>playback(motion.matches))
 playback(paused)
}
const filters=document.querySelectorAll('.gallery .filters button')
filters.forEach(btn=>btn.onclick=()=>{
 filters.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)))
 document.querySelectorAll('.tiles a').forEach(a=>a.hidden=btn.dataset.cat!=='all'&&btn.dataset.cat!==a.dataset.type)
})
if($('.draft')){
 const box=$('textarea'),status=$('.draft span')
 const messages=[box.value,bm?'Pada [masa MYT], status transaksi RM[amaun] ialah [status]. Mohon semakan rujukan [empat aksara terakhir].':'At [time MYT] a transfer of RM[amount] showed [status]. Please trace reference ending [last four characters].',bm?'Sila semak [URL], ayat [teks] berdasarkan [sumber awam].':'Please review [page URL]. The text reads [sentence]. I suggest [correction] based on [public reference].']
 $('#topic').onchange=e=>{box.value=messages[e.target.selectedIndex];status.textContent=''}
 $('.draft button').onclick=async()=>{
  try{await navigator.clipboard.writeText(box.value);status.textContent=bm?'Draf disalin.':'Draft copied.'}
  catch{box.select();status.textContent=bm?'Pilih Salin.':'Use Copy on your device.'}
 }
}
const helpers=document.querySelectorAll('[data-help]')
helpers.forEach(btn=>btn.onclick=()=>{
 helpers.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)))
 $('.triage p').textContent=btn.dataset.help
})


const utc=$('#utc')
if(utc){
 const convert=()=>{
  const result=$('#myt')
  if(!utc.value){result.textContent=bm?'Pilih masa UTC':'Choose a UTC time';return}
  const [hour,minute]=utc.value.split(':')
  const local=Number(hour)+8
  const label=local>=24?(bm?'hari berikutnya':'next day'):(bm?'hari yang sama':'same day')
  result.textContent=String(local%24).padStart(2,'0')+':'+minute+' MYT · '+label
 }
 utc.addEventListener('input',convert)
 convert()
}
const faqSearch=$('#faq-search')
if(faqSearch){
 const items=[...document.querySelectorAll('.questions details')]
 faqSearch.oninput=()=>{
  const words=faqSearch.value.trim().toLowerCase().split(/\s+/)
  let total=0
  for(const item of items){
   item.hidden=!words.every(word=>item.textContent.toLowerCase().includes(word))
   if(!item.hidden)total++
  }
  $('#faq-count').textContent=total+' / '+items.length
 }
}
