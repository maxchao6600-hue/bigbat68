const fs=require('node:fs')
const en=require('./topics.cjs'), ms=require('./ms.cjs')
const {questions,titles,types,related,esc,stories}=require('./data.cjs')
const host=new URL(process.env.SITE_URL||'https://bigbat68.com').origin
const email='bigbat0314@gmail.com'
const signup='https://bb58585858.com/?afid=OWYxN2Zh/'
const games=['slots','live','sports','fish']
const providers=[
 ['slot_jili','JILI',0],['live_pp','Pragmatic Play',1],['slot_mega','Mega888',0],['live_pt','Playtech',1],['ibc','Maxbet',2],['fish_jili','JILI Fishing',3],
 ['slot_pp','Pragmatic Play',0],['live_sa','SA Gaming',1],['slot_pt','Playtech',0],['live_sexy','Sexy Baccarat',1],['slot_pgs','Pegasus',0],['sport_horse','Horse Racing',2]
]
const routes=Object.keys(en)
const path=(k,bm)=> (bm?'/ms/':'/')+(k==='home'?'':k+'/')
const icons={home:'M3 11 12 3l9 8v10h-6v-7H9v7H3Z',games:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',search:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0ZM15 15l6 6',help:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM9 9a3 3 0 1 1 4 3q-1 .5-1 2M12 17v.1',login:'M13 3h7v18h-7M3 12h12m-5-5 5 5-5 5',menu:'M3 5h18M3 12h18M3 19h18'}
const icon=id=>'<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="'+icons[id]+'"/></svg>'
const date='2026-12-29', published='2026-12-28'
const groups=[['login','register','download','payment-methods'],['home','promotion','casino','our-games','news'],['agent','faq','responsible-gaming','about','contact-us']]
const policies=['privacy','terms','disclaimer','editorial']
const urls=[]
fs.mkdirSync('dist',{recursive:true})
fs.cpSync('assets','dist/assets',{recursive:true})
for(const bm of [false,true]){
const t=(a,b)=>bm?b:a, lang=t('en-MY','ms-MY')
const labels=bm?{home:'Utama',login:'Log Masuk',register:'Daftar',promotion:'Promosi',download:'Muat Turun',agent:'Ejen',faq:'Soalan Lazim',casino:'Panduan Kasino',news:'Berita','our-games':'Permainan','payment-methods':'Pembayaran','responsible-gaming':'Permainan Bertanggungjawab',about:'Tentang Kami','contact-us':'Hubungi Kami'}:{home:'Home',login:'Login',register:'Register',promotion:'Promotion',download:'Download',agent:'Agent',faq:'FAQ',casino:'Casino Guide',news:'News','our-games':'Our Games','payment-methods':'Payment Methods','responsible-gaming':'Responsible Gaming',about:'About Us','contact-us':'Contact Us'}
const pages=bm?ms:en
const name=k=>labels[k]||pages[k][0]
const url=k=>path(k,bm)
const link=(k,label=name(k),cls='')=>'<a class="'+cls+'" href="'+url(k)+'">'+label+'</a>'
const logo=link('home','<img src="/assets/bigbat-gold.png" width="134" height="54" alt="BigBat Malaysia">','logo')
const directory=groups.map((keys,i)=>'<div><strong>'+t(['Account','Explore','Information'],['Akaun','Teroka','Maklumat'])[i]+'</strong>'+keys.map(k=>link(k)).join('')+'</div>').join('')
const search=t('Search','Cari')
const header=k=>`<a class="skip" href="#main">${t('Skip to content','Terus ke kandungan')}</a><header><section>${logo}
<nav aria-label="${t('Primary','Utama')}">${['home','promotion','our-games','casino','news'].map(id=>link(id,name(id),k===id?'active':'')).join('')}</nav>
<button class="find" aria-label="${search}">${icon('search')}</button><a class="locale" hreflang="${t('ms-MY','en-MY')}" href="${path(k,!bm)}">${t('BM','EN')}</a>
${link('login',name('login'),'outline')+link('register',name('register'),'gold')}
<button id="menu" aria-expanded="false" aria-label="${t('All pages','Semua halaman')}" aria-controls="directory">${icon('menu')}</button>
</section><nav id="directory" aria-label="${t('Directory','Direktori')}" hidden>${directory}</nav></header>`
const bottom=`<nav class="bottom" aria-label="${t('Shortcuts','Pintasan')}">${link('home',icon('home')+name('home'))}${link('our-games',icon('games')+t('Games','Permainan'))}<button class="find">${icon('search')}${search}</button>${link('login',icon('login')+name('login'))}${link('faq',icon('help')+'FAQ')}</nav>`
const mail='<a href="mailto:'+email+'">'+email+'</a>'
const footer=`<footer><section>${logo}<nav aria-label="${t('Footer','Pautan')}">${directory}</nav><div class="policies">${policies.map(k=>link(k)).join('')}</div><p>© 2026 BigBat68 · ${mail}<br>${t('Independent guide for adults. We may receive a commission from registration referrals. Gambling carries risk. Follow local laws.','Panduan bebas untuk dewasa. Kami mungkin menerima komisen daripada rujukan pendaftaran. Perjudian berisiko. Patuhi undang-undang tempatan.')}</p></section></footer>${bottom}
<dialog id="search" aria-labelledby="searchTitle"><button class="close" aria-label="${t('Close','Tutup')}">×</button><h2 id="searchTitle">${search} BigBat</h2><input type="search" autofocus aria-label="${search}" placeholder="${t('Try login, JILI, payment…','Cari akaun, JILI, pembayaran…')}"><div role="status"></div><div class="results"></div></dialog>`
const guideTitle=t('Online Casino Guide','Panduan Kasino Dalam Talian')
const hero=`<div class="hero"><div class="scenes" aria-hidden="true"><div></div><div></div></div><section><h1>BigBat <br><em>Malaysia</em> <span>${guideTitle}</span></h1><p>${t('Independent help with BigBat login and registration, plus guides to slots and live casino games.', 'Panduan bebas untuk log masuk, pendaftaran, slot dan permainan kasino langsung BigBat.')}</p><div class="actions">${link('login',t('Login Guide','Log Masuk')+' &nbsp; ↗','gold')+link('register',t('Register Guide','Cara Daftar'),'outline')}</div><div class="controls"><button class="rotation" hidden aria-label="${t('Pause slideshow','Jeda tayangan')}">&#10074;&#10074;</button><button aria-label="${t('Previous slide','Sebelumnya')}">←</button><button aria-label="${t('Next slide','Seterusnya')}">→</button><span>01</span><b></b>03</div></section></div>`
const cards='<section id="games"><div class="row"><h2>'+t('Game Categories','Kategori Permainan')+'</h2>'+link('our-games',t('View all','Semua')+' ↗')+'</div><div class="cards">'+games.map(k=>link(k,'<img loading="lazy" srcset="/assets/sm-'+k+'.webp 480w, /assets/'+k+'.webp 1280w" sizes="(max-width:950px) 43vw, 300px" src="/assets/sm-'+k+'.webp" alt=""><strong>'+name(k)+'</strong><i>↗</i>')).join('')+'</div></section>'
function gallery(k){
 const simple=games.includes(k)
 const list=providers.filter(([,brand,i])=>!simple||games[i]===k)
 return `<section class="gallery"><small>BigBat • ${t('Directory','Direktori')}</small><div class="row"><h2>${t('Providers & Games','Penyedia & Permainan')}</h2>${k==='home'?link('our-games',t('View all','Semua')+' ↗'):''}</div>
 ${k==='our-games'?'<div class="filters">'+['all',...games].map((id,i)=>'<button data-cat="'+id+'" aria-pressed="'+(!i)+'">'+(i?name(id):t('All','Semua'))+'</button>').join('')+'</div>':''}
 <div class="tiles">${list.slice(0,k==='home'?6:12).map(([file,brand,i])=>'<a data-type="'+games[i]+'" href="'+url(simple?'our-games':games[i])+'"><img width="220" height="220" loading="lazy" sizes="(max-width:650px) 29vw, 195px" srcset="/assets/sm-'+file+'.webp 192w, /assets/'+file+'.webp 320w" alt="'+brand+' · '+name(games[i])+'" src="/assets/'+file+'.webp"></a>').join('')}</div>
 <p>${t('Artwork from','Imej daripada')} <a href="https://bigbat58.cc/" rel="nofollow noreferrer">BigBat58</a> · ${t('Availability may vary.','Ketersediaan boleh berubah.')}</p></section>`
}
const register=`<div class="external"><a href="${signup}" rel="sponsored nofollow noopener noreferrer" target="_blank" class="gold">${t('Register on bb58585858.com','Daftar di bb58585858.com')} ↗</a><p>${t('External referral link. We may earn a commission. Check eligibility and local restrictions before continuing.', 'Pautan rujukan luar. Kami mungkin menerima komisen. Semak kelayakan dan sekatan tempatan dahulu.')}</p></div>`
const updates='<section class="updates"><h2>'+t('Latest guide updates','Kemas kini panduan')+'</h2>'+stories.map(id=>link(id,'<time datetime="'+published+'">'+t('28 Dec 2026','28 Dis 2026')+'</time><h3>'+name(id)+'</h3><p>'+pages[id][bm?1:2]+'</p>')).join('')+'</section>'
const comparison='<section class="comparison"><h2>'+t('Compare game formats','Bandingkan format')+'</h2><table><thead><tr><th>'+t('Category','Kategori')+'</th><th>Unit</th><th>'+t('Check first','Semak dahulu')+'</th></tr></thead><tbody>'+games.map((k,i)=>'<tr><th>'+link(k)+'</th><td>'+t(['Spin','Round','Event','Shot'],['Putaran','Pusingan','Acara','Tembakan'])[i]+'</td><td>'+t(['Total cost','Closing timer','Settlement rules','Cannon value'],['Jumlah kos','Pemasa','Syarat keputusan','Nilai meriam'])[i]+'</td></tr>').join('')+'</tbody></table></section>'
const contact=`<section class="draft"><h2>${t('Message templates','Contoh mesej')}</h2><label for="topic">${t('Enquiry type','Jenis pertanyaan')}</label><select id="topic">${t(['Login issue','Payment query','Editorial correction'],['Masalah log masuk','Pertanyaan bayaran','Pembetulan kandungan']).map(o=>'<option>'+o+'</option>').join('')}</select><textarea readonly aria-label="${t('Message draft','Draf mesej')}" rows="5">${t('I cannot sign in on [device]. At [time MYT], I saw [error message]. Please advise on recovery.','Saya tidak dapat log masuk pada [peranti]. Pada [masa MYT], saya melihat [mesej ralat]. Mohon bantuan.')}</textarea><button class="gold" type="button">${t('Copy draft','Salin draf')}</button> <span role="status"></span></section>`

const localFaq={
 home:['Where do I start if my number is already in use?','Check the existing account recovery options before submitting another registration.','login'],
 slots:['What is a payline?','A path through the reels used to evaluate symbols. A ways game may evaluate multiple paths at once.','casino'],
 sports:['Why is the match listed tomorrow?','Compare the schedule time zone with MYT. Late UTC fixtures can fall on the next calendar day in Malaysia.','home'],
 live:['What should I record if video stops?','Keep the round number, table name and time. Check the history before reporting an issue.','contact-us'],
 fish:['Is a burst the same as one shot?','A burst can use multiple shots. The displayed cannon value may apply to each one.','casino'],
 privacy:['Do you save search terms?','The site matches queries in memory on your device. Closing search clears the text.','editorial'],
 terms:['Who handles payment disputes?','Only the parties with transaction records can investigate a specific transfer.','payment-methods'],
 editorial:['How do I request a revision?','Email the page address, disputed wording and a dated public reference.','contact-us'],
 disclaimer:['Does a referral mean official endorsement?','No. A referral records the origin of a visit and does not establish an operator relationship.','about'],
 news:['How do I identify a site update?','Each article has a publication date and links to the guides that changed.','editorial'],
 [stories[0]]:['Where can I compare the two account paths?','Start with the existing account questions in the help centre.','faq'],
 [stories[1]]:['Where can I see the full list?','Use the directory filters to switch between the four formats.','our-games']
}
function faq(k){
 const full=k==='faq'
 const list=bm?(full?groups.flat().filter(id=>id!=='faq'): [k]).map(id=>[...ms[id].at(-1).split('|'),id]):full?Object.values(questions).flat():[localFaq[k],...Object.values(questions).flat().filter(a=>a[2]===k)].filter(Boolean)
 if(!list.length)throw Error('Missing questions '+k)
 return '<section class="questions"><h2>'+t(full?'Frequently asked questions':name(k)+' FAQ',full?'Soalan dan jawapan':'Soalan lazim')+'</h2>'+(full?faqBox:'')+list.map(([q,a,id])=>'<details><summary>'+q+'</summary><p>'+a+' '+(id!==k?link(id,name(id)+' ↗'):'')+'</p></details>').join('')+follow(k)+(full?'':link('faq',t('All questions','Semua soalan')+' ↗'))+'</section>'
}
function links(k){
 const ids=k==='faq'?['contact-us','login','payment-methods']:related[k]||(policies.includes(k)?['about','contact-us','responsible-gaming']:['our-games','casino','responsible-gaming'])
 return '<section class="related"><h2>'+t(k==='home'?'Player Guides':'Related Guides','Panduan berkaitan')+'</h2><div>'+ids.map(id=>link(id,'<strong>'+name(id)+' ↗</strong><p>'+pages[id][bm?1:2]+'</p>')).join('')+'</div></section>'
}

function triage(k){
 const choices={
 login:t(['I forgot my password','Sign-in keeps restarting','My phone number is rejected'],['Terlupa kata laluan','Skrin berulang','Nombor telefon ditolak']),
 register:t(['My number is already in use','No code arrived','I submitted the form twice'],['Nombor telah digunakan','Tiada kod','Borang dihantar dua kali']),
 download:t(['I use Android','I use an iPhone','I see an update prompt'],['Android','iPhone','Kemas kini']),
 'payment-methods':t(['Pending transfer','Different amount','Unrecognised transaction'],['Belum selesai','Amaun berbeza','Transaksi tidak dikenali'])
 }
 const help={
 login:t(['Use recovery on your existing account. If the registered number has changed, request a review from your account provider.','Note the last screen you see before the loop. Check that your browser allows session cookies.','Compare the country selector with the saved identifier. Check for a repeated +60 prefix.'],['Pilih pemulihan akaun. Jika nombor sudah berubah, hubungi penyedia.','Catat skrin terakhir dan semak tetapan kuki sesi.','Periksa sama ada +60 dimasukkan dua kali.']),
 register:t(['Check whether you have a previous account. Use the login guide to find the recovery steps.','Wait for the resend timer. Check the country code and use only the latest request.','Look for a confirmation message before trying again. If you received two confirmations, ask support to check for duplicate records.'],['Semak akaun lama melalui panduan log masuk.','Tunggu pemasa tamat dan semak kod negara.','Jika anda menerima dua pengesahan, minta penyedia menyemak rekod berganda.']),
 download:t(['Check the original publisher listing. We do not host APK files.','Check whether the icon is a website shortcut. APK packages are for Android.','Compare the notice with the version history from the publisher.'],['Semak penerbit asal. Kami tidak menyediakan fail APK.','Semak jenis pintasan. APK hanya untuk Android.','Bandingkan notis dengan sejarah versi penerbit.']),
 'payment-methods':t(['Compare both records and keep the time in MYT. Avoid repeating a pending request.','Compare the net amount with the listed fees and currency.','Contact the payment provider using the contact details in your banking app or on your card.'],['Bandingkan kedua-dua rekod dan simpan masa MYT.','Semak jumlah bersih, caj dan mata wang.','Hubungi penyedia melalui aplikasi bank atau nombor pada kad anda.'])
 }
 if(!choices[k])return ''
 return '<section class="triage"><h2>'+t('What do you need help with?','Apa yang anda perlukan?')+'</h2><div class="filters">'+choices[k].map((s,i)=>'<button aria-pressed="'+(!i)+'" data-help="'+esc(help[k][i])+'">'+s+'</button>').join('')+'</div><p aria-live="polite">'+help[k][0]+'</p></section>'
}
const features=require('./features.cjs')({t,link,hero,gallery,cards,updates})
const {example,follow}=require('./inside.cjs')({t,link,bm,features})
const faqBox='<input id="faq-search" type="search" aria-label="'+t('Filter questions','Tapis soalan')+'" placeholder="'+t('Search questions…','Cari soalan…')+'"><output for="faq-search" id="faq-count"></output>'
const sources='<section class="sources"><h2>'+t('Sources and further reading','Sumber dan bacaan lanjut')+'</h2><ul>'+[
 ['https://mst.sirim.my/','SIRIM',t('Malaysian Standard Time','Waktu Piawai Malaysia')],
 ['https://nfcc.jpm.gov.my/index.php/en/about-nsrc','NSRC',t('How to report financial scams','Cara melaporkan penipuan kewangan')],
 ['https://gamblingtherapy.org/','Gambling Therapy',t('Support for individuals and families','Sokongan individu dan keluarga')]
 ].map(([href,label,why])=>'<li><a href="'+href+'">'+label+' ↗</a> · '+why+'</li>').join('')+'</ul></section>'
const index=[]
for(const k of routes){
 const img=en[k][1]
 if(!fs.existsSync('assets/'+img+'.webp'))throw Error(img)
 const [heading,desc,...sections]=bm?ms[k]:[en[k][0],...en[k].slice(2)]
 if(bm&&k!=='faq')sections.pop()
 const parent=games.includes(k)?'our-games':stories.includes(k)?'news':'home'
 const trail=[...new Set(['home',parent,k])]
 const canonical=host+url(k)
 urls.push(canonical)
 const title=bm?heading+' | '+(k==='home'?'Log Masuk, Daftar & Panduan Kasino':'BigBat68 Malaysia'):titles[k]||heading+' | BigBat Malaysia'
 const image=host+'/assets/'+img+'.webp'
 const site={'publisher':{'@type':'Organization',name:'BigBat68',url:host+'/',logo:host+'/assets/bigbat-gold.png'},'@type':'WebSite','@id':host+'/#website',name:'BigBat68',url:host+'/',inLanguage:['en-MY','ms-MY']}
 const page={'@type':types[k]||'WebPage',name:k==='home'?heading+' '+guideTitle:heading,description:desc,url:canonical,inLanguage:lang,isPartOf:{'@id':site['@id']},image,dateModified:date}
 if(k==='our-games')page.mainEntity={'@type':'ItemList',numberOfItems:games.length,itemListElement:games.map((id,i)=>({'@type':'ListItem',position:i+1,name:name(id),url:host+url(id)}))}
 if(k!=='home')page.breadcrumb={'@type':'BreadcrumbList',itemListElement:trail.map((id,i)=>({'@type':'ListItem',position:i+1,name:name(id),item:host+url(id)}))}
 if(stories.includes(k))page.mainEntity={'@type':'Article',headline:heading,datePublished:published,dateModified:date,image,author:{'@type':'Organization',name:'BigBat68',url:host+url('about')}}
 const head=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${canonical}">
<link rel="alternate" hreflang="en-MY" href="${host+path(k,false)}"><link rel="alternate" hreflang="ms-MY" href="${host+path(k,true)}"><link rel="alternate" hreflang="x-default" href="${host+path(k,false)}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${image}"><meta property="og:locale" content="${lang.replace('-','_')}"><meta property="og:type" content="${stories.includes(k)?'article':'website'}"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/gold-icon.svg">${k==='home'?'<link rel="preload" as="image" fetchpriority="high" href="/assets/casino-phone.webp" media="(max-width:650px)"><link rel="preload" as="image" fetchpriority="high" href="/assets/casino-night.webp" media="(min-width:651px)">':''}<link rel="preload" href="/assets/jakarta.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/assets/style.css?v=guide6">
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':[site,page]})}</script></head>`
 const story=stories.includes(k)
 const stamp='<div class="stamp"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4m8-4v4"/></svg>'+t(stories.includes(k)?'Published':'Updated',stories.includes(k)?'Diterbitkan':'Dikemas kini')+' <time datetime="'+(story?published:date)+'">'+(story?'28':'29')+t(' Dec 2026',' Dis 2026')+'</time> · '+link('editorial',t('Editorial policy','Dasar editorial'))+'</div>'
 const styledHeading=heading.startsWith('BigBat ')?'<span>BigBat</span> '+heading.slice(7):heading.replace(/ (\S+)$/,' <span>$1</span>')
 const intro=`<section class="intro"><div><nav aria-label="Breadcrumb">${trail.map(id=>id===k?'<span aria-current="page">'+name(k)+'</span>':link(id)).join(' <i aria-hidden="true">&#8250;</i> ')}</nav>
 <h1>${styledHeading}</h1><p>${desc}</p>${k==='register'?register:k==='contact-us'?'<strong>'+t('Editorial email','E-mel editor')+' · '+mail+'</strong>':''}${stamp}</div><img fetchpriority="high" src="/assets/${img}.webp" alt=""></section>`
 const reading=sections.length?`<div class="reading"><aside><strong>${t('On this page','Kandungan')}</strong>${sections.map((s,i)=>'<a href="#part-'+(i+1)+'">'+s.split('|')[0]+'</a>').join('')}</aside><article>${sections.map((s,i)=>{const [q,a]=s.split('|');return '<section id="part-'+(i+1)+'"><small>0'+(i+1)+'</small><h2>'+q+'</h2><p>'+a+'</p></section>'}).join('')}</article></div>`:''
 const extras={'our-games':k==='our-games'?gallery(k):'',news:updates,casino:comparison,'contact-us':contact}
 const bulletin=require('./bulletin.cjs')({k,t,link})
 const sourceBlock=['about','editorial','responsible-gaming'].includes(k)?sources:''
 const content=k==='home'?features.homepage(stamp):intro+triage(k)+bulletin+(extras[k]||'')+reading+example(k)+(games.includes(k)?gallery(k):'')+sourceBlock+faq(k)+links(k)
 const text=content.split('<section class="related">')[0].replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim()
 index.push({url:url(k),heading,desc,words:[k,text,...providers.filter(row=>k==='our-games'||games[row[2]]===k).map(row=>row[1])].join(' ')})
 fs.mkdirSync('dist'+url(k),{recursive:true})
 fs.writeFileSync('dist'+url(k)+'index.html',head+'<body>'+header(k)+'<main id="main">'+content+'</main>'+footer+'<script src="/assets/main.js?v=guide6"></script></body></html>')
}
fs.writeFileSync('dist'+url('home')+'search.json',JSON.stringify(index))
fs.writeFileSync('dist'+url('home')+'404.html',`<!doctype html><html lang="${lang}"><head><meta name="robots" content="noindex"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>404 | BigBat68</title><link rel="preload" href="/assets/jakarta.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/assets/style.css?v=guide6"></head><body>${header('home')}<main id="main"><section class="missing"><small>404</small><h1>${t('Page not found','Halaman tidak ditemui')}</h1>${link('home',name('home'),'gold')} <button class="find outline">${search}</button></section></main>${footer}<script src="/assets/main.js?v=guide6"></script></body></html>`)
}
fs.writeFileSync('dist/robots.txt','User-agent: *\nAllow: /\nSitemap: '+host+'/sitemap.xml\n')
fs.writeFileSync('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(u=>'<url><loc>'+u+'</loc><lastmod>'+date+'</lastmod></url>').join('\n')+'\n</urlset>')
fs.writeFileSync('dist/_headers','/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n/assets/*\n  Cache-Control: public, max-age=3600, must-revalidate\n')
console.log(urls.length+' pages built for '+host)


