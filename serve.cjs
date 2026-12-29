const fs=require('fs'),path=require('path'),root=path.resolve('dist')
require('http').createServer((req,res)=>{
 let p
 try{p=decodeURIComponent(req.url.split('?')[0])}catch{res.writeHead(400);return res.end()}
 if(!/^\/[a-zA-Z0-9_./-]*$/.test(p)||p.includes('..')||p.startsWith('//'))p='/missing'
 let f=path.resolve(root,'.'+p)
 if(fs.statSync(f,{throwIfNoEntry:false})?.isDirectory()){
  if(!p.endsWith('/')){res.writeHead(301,{Location:p+'/'});return res.end()}
  f=path.join(f,'index.html')
 }
 if(!fs.statSync(f,{throwIfNoEntry:false})?.isFile()){
  res.statusCode=404
  f=path.join(root,p.startsWith('/ms/')?'ms/404.html':'404.html')
 }
 res.setHeader('Content-Type',({html:'text/html; charset=utf-8',css:'text/css',js:'text/javascript',svg:'image/svg+xml',webp:'image/webp',json:'application/json',xml:'application/xml',txt:'text/plain'})[path.extname(f).slice(1)]||'application/octet-stream')
 res.setHeader('Cache-Control',p.startsWith('/assets/')?'public, max-age=0, must-revalidate':'no-cache')
 fs.createReadStream(f).pipe(res)
}).listen(6868,'127.0.0.1')
