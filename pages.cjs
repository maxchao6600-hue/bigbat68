const fs = require('node:fs')
const path = require('node:path')
const base = '/bigbat68'
process.env.SITE_URL = 'https://bigbat68.com'
require('./build.cjs')
// Mount a non-indexed preview under the repository name.
for (const file of fs.readdirSync('dist', {recursive:true})) {
  const src = path.join('dist', file)
  if (!fs.statSync(src).isFile()) continue
  if (/^assets[\\/](knight|mobile|logo|side-logo|casino-small|bat)\./.test(file)) continue
  if (['robots.txt','sitemap.xml','_headers'].includes(file)) continue
  const dest = path.join('.pages',file)
  fs.mkdirSync(path.dirname(dest), {recursive:true})
  if(file.endsWith('.html')){
    const html = fs.readFileSync(src,'utf8')
      .replace(/(href|src)="\//g,'$1="'+base+'/')
      .replace(/srcset="([^"]+)"/g,(_,set)=>'srcset="'+set.replace(/(^|,\s*)\//g,'$1'+base+'/')+'"')
      .replace('<head>', '<head><meta name="robots" content="noindex,follow">')
    fs.writeFileSync(dest,html)
  } else if(file.endsWith('search.json')){
    const entries=JSON.parse(fs.readFileSync(src,'utf8'))
    for(const item of entries)item.url=base+item.url
    fs.writeFileSync(dest,JSON.stringify(entries))
  } else if(file.endsWith('main.js')){
    fs.writeFileSync(dest,fs.readFileSync(src,'utf8').replace(/'(\/(?:ms\/)?search.json)'/g,"'"+base+"$1'"))
  } else fs.copyFileSync(src,dest)
}
fs.writeFileSync('.pages/.nojekyll','')
