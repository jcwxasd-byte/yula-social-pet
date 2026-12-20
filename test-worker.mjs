import {DatabaseSync} from 'node:sqlite'
import assert from 'node:assert/strict'
import worker from './worker.mjs'
import fs from 'node:fs'
const db=new DatabaseSync(':memory:')
db.exec(fs.readFileSync('drizzle/0000_pair.sql','utf8'))
const DB={prepare:s=>({bind:(...a)=>{const q=db.prepare(s);return {run:()=>({meta:q.run(...a)}),first:()=>q.get(...a),all:()=>({results:q.all(...a)})}}}),batch:qs=>qs.map(q=>q.run())}
let cookies={}
async function call(w,p,data,expected=200){
const origin='https://example.org'
const r=await worker.fetch(new Request(origin+'/api/'+p,{headers:{origin,'content-type':'application/json',cookie:cookies[w]||'','oai-authenticated-user-id':w},method:data?'POST':'GET',body:JSON.stringify(data)}),{DB})
if(r.headers.has('set-cookie'))cookies[w]=r.headers.get('set-cookie').split(';')[0]
assert.equal(r.status,expected,p)
return r.json()
}
for(const w of ['a','b','c'])await call(w,'device',{})
const invite=await call('a','invite',{})
await call('b','join',invite)
await call('c','join',invite,400)
await call('a','send',{post:'341',note:'hi'})
const m=await call('b','mail')
assert.equal(m.items[0].post,'341')
assert.equal((await call('c','mail')).items.length,0)
await call('b','ack',{id:m.items[0].id})
assert.equal((await call('a','mail')).items[0].acknowledged,1)
await call('a','unpair',{})
assert.equal((await call('b','mail')).paired,false)
await call('a','auth/x/start',undefined,503)
await call('a','tasks/hunt',{query:'hello'},401)
await call('a','grok',{post:'341'},503)
console.log('PASS pairing, inbox, isolation, receipt, unlink, missing auth')
await call('a','discover',{topic:'pets'},503)
const env={DB,ENABLE_PAID_DISCOVERY:'true',XAI_API_KEY:'mock',XAI_MODEL:'test'}
const req=()=>new Request('https://example.org/api/discover',{method:'POST',headers:{origin:'https://example.org','content-type':'application/json',cookie:cookies.a,'oai-authenticated-user-id':'a'},body:JSON.stringify({topic:'pets'})})
global.fetch=async (url,opt)=>{
 assert.equal(JSON.parse(opt.body).tools[0].type,'x_search')
 const link='https://x.com/test/status/123'
 return Response.json({citations:[link],output:[{content:[{type:'output_text',text:JSON.stringify([{url:link},{url:'https://x.com/test/status/456'}])}]}]})
}
const result=await worker.fetch(req(),env)
assert.equal((await result.json()).cards.length,1)
assert.equal((await worker.fetch(req(),env)).status,429)
console.log('PASS paid feature off, mock X search citations, cooldown')
