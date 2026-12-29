const {chromium}=require('playwright-core')
const fs=require('node:fs')
const assert=require('node:assert/strict')
const urls=[...fs.readFileSync('dist/sitemap.xml','utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1])
const origin='http://127.0.0.1:6868'
const paths=urls.map(u=>new URL(u).pathname)
assert.equal(new Set(paths).size,48)
;(async()=>{
 const browser=await chromium.launch({channel:'msedge'})
 try{
 const p=await browser.newPage()
 p.setDefaultTimeout(5000)
 const errors=[],report=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.on('response',r=>{if(!r.ok()&&!r.url().includes('test-missing'))errors.push(r.url())})
 const titles=new Set(),descs=new Set()
 for(const path of paths){
  await p.goto(origin+path)
  const result=await p.evaluate(()=>{
   const q=s=>document.querySelector(s)
   const all=s=>Array.from(document.querySelectorAll(s))
   return {title:document.title,desc:q('meta[name=description]').content,canonical:q('link[rel=canonical]').href,
   schema:JSON.parse(q('script[type="application/ld+json"]').textContent)['@graph'][1].url,
   h1:all('h1').length,h2:all('main h2').length,footer:all('footer nav a').length,faq:all('details').length,
   alternate:all('link[hreflang]').map(el=>el.href),locale:q('.locale').pathname,
   broken:all('a[href^="#"]').filter(a=>!document.getElementById(a.hash.slice(1))).length,
   links:all('a[href^="/"]').map(a=>a.pathname)}
  })
  report.push(result)
  titles.add(result.title);descs.add(result.desc)
  assert(result.title&&result.desc&&result.h1===1&&result.h2>=2&&result.faq&&!result.broken&&result.footer===14,path)
  assert.equal(result.canonical,urls[paths.indexOf(path)])
  assert.equal(result.schema,result.canonical)
  assert(result.links.every(a=>paths.includes(a)),path)
  assert.deepEqual(result.alternate.map(u=>new URL(u).pathname),[path.replace(/^\/ms\//,'/'),'/ms'+path.replace(/^\/ms\//,'/'),path.replace(/^\/ms\//,'/')])
  assert.equal(result.locale,path.startsWith('/ms/')?path.slice(3):'/ms'+path)
  for(const width of [320,390,768,1280,1440]){
   await p.setViewportSize({width,height:850})
   if(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth||document.querySelector('header section').scrollWidth>document.querySelector('header section').clientWidth+1))errors.push(path+' overflow '+width)
  }
 }
 assert.equal(titles.size,48);assert.equal(descs.size,48)
 fs.writeFileSync('audit/routes.json',JSON.stringify(report,null,2))
 for(const prefix of ['','/ms']){
  await p.setViewportSize({width:390,height:844})
  await p.goto(origin+prefix+'/')
  await p.screenshot({path:'audit/'+(prefix?'bm':'en')+'.png'})
  await p.click('.controls button:last-of-type')
  assert.equal(await p.innerText('.controls span'),'02')
  await p.fill('#utc','15:59')
  assert.match(await p.innerText('#myt'),/^23:59/)
  await p.fill('#utc','16:00')
  assert.match(await p.innerText('#myt'),/^00:00 MYT .* (next day|hari berikutnya)$/)
  assert.equal(await p.locator('main h2').count(),12)
  await p.click('#menu')
  assert.equal(await p.locator('#directory a:visible').count(),14)
  await p.click('#directory a[href="'+prefix+'/faq/"]')
  await p.fill('#faq-search','zzzz-no-result')
  assert.equal(await p.locator('details:visible').count(),0)
  await p.fill('#faq-search',prefix?'kod':'code')
  assert(await p.locator('details:visible').count()>0)
  await p.fill('#faq-search','')
  await p.click('summary')
  assert.equal(await p.locator('details[open]').count(),1)
  await p.click('footer a[href="'+prefix+'/contact-us/"]')
  await p.selectOption('#topic',{index:1})
  assert.match(await p.inputValue('textarea'),/RM/)
  await p.click('.bottom .find')
  await p.fill('dialog input','JILI')
  await p.click('.results a[href="'+prefix+'/our-games/"]')
  await p.click('[data-cat=live]')
  assert.equal(await p.locator('.tiles a:visible').count(),4)
  await p.click('header a.gold')
  assert.equal(await p.getAttribute('.external a','href'),'https://bb58585858.com/?afid=OWYxN2Zh/')
  await p.click('.triage button:nth-child(2)')
  assert.equal(await p.innerText('.triage p'),await p.getAttribute('.triage button:nth-child(2)','data-help'))
  const response=await p.goto(origin+prefix+'/test-missing/')
  assert.equal(response.status(),404);assert(await p.isVisible('.missing'))
 }
 await p.setViewportSize({width:1440,height:900})
 await p.goto(origin)
 await p.evaluate(()=>Promise.all(Array.from(document.querySelectorAll('.tiles img')).map(i=>{i.loading='eager';return i.decode()})))
 await p.screenshot({path:'audit/desktop.png'})
 assert.deepEqual(errors,[])
 console.log('PASS 48 pages, 5 widths, schema, navigation, hreflang, FAQ, forms, registration href, search, filters, carousel and HTTP 404')
 }finally{await browser.close()}
})()

