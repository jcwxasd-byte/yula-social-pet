import {createServer} from 'node:http'
import {readFileSync} from 'node:fs'
import status from './api/x/status.js'
import start from './api/auth/x/start.js'
import callback from './api/auth/x/callback.js'
import disconnect from './api/auth/x/disconnect.js'
import {missing} from './api/_lib/x.js'
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8')
const home=read('index.html').replace('<div id="notice"', '<p class="soft">Grok Build 预览 · 仅检测 X 登录。实时搜帖、AI 接口和双端信箱已关闭。</p><div id="notice"')
const pages=new Map([['/',home],['/index.html',home],['/classic.html',read('classic.html')],['/install',read('install.html').replace('__SOURCE__',()=>JSON.stringify(read('safari/cat.js')).replaceAll('<','\\u003c'))]])
const routes=new Map([['/api/x/status',status],['/api/auth/x/start',start],['/api/auth/x/callback',callback],['/api/auth/x/disconnect',disconnect]])
const server=createServer(async(req,res)=>{
 res.setHeader('Cache-Control','no-store')
 res.setHeader('Referrer-Policy','no-referrer')
 res.setHeader('X-Content-Type-Options','nosniff')
 res.status=n=>{res.statusCode=n;return res}
 res.json=v=>{res.setHeader('Content-Type','application/json');res.end(JSON.stringify(v))}
 res.send=v=>{res.setHeader('Content-Type','text/plain');res.end(v)}
 res.redirect=(n,url)=>{res.writeHead(n,{Location:url});res.end()}
 try{
  const u=new URL(req.url,'http://localhost'),p=u.pathname
  if(pages.has(p)){res.setHeader('Content-Type','text/html;charset=utf-8');return res.end(pages.get(p))}
  const handler=routes.get(p)
  if(!handler)return res.status(404).json({error:'not_available_in_preview'})
  if(req.method!==(handler===disconnect?'POST':'GET'))return res.status(405).json({error:'method'})
  if(handler===callback&&missing().length)return res.status(503).json({error:'configuration_required'})
  req.query=Object.fromEntries(u.searchParams)
  await handler(req,res)
 }catch{res.status(500).json({error:'preview_error'})}
})
server.listen(Number(process.env.PORT||3000),process.env.HOST||'127.0.0.1',()=>{
 console.log('Yula preview port',server.address().port)
 console.log('X OAuth missing:',missing().join(', ')||'none (user authorization still required)')
})
