import fs from 'node:fs'
import vm from 'node:vm'
import assert from 'node:assert/strict'
import hunt from './api/tasks/hunt.js'
import {encrypt} from './api/_lib/x.js'
const html=fs.readFileSync('classic.html','utf8')
const script=html.split('<script>')[1].split('</script>')[0]
const ids=new Map()
function el(){return {style:{},value:'AI',classList:{contains:()=>true,add(){},remove(){},toggle(){}},children:[],append(...a){this.children.push(...a)},replaceChildren(){this.children=[]},get childElementCount(){return this.children.length}}}
for(const [,id] of html.matchAll(/ id="([^"]+)"/g))ids.set(id,el())
const document={getElementById:id=>ids.get(id),createElement:el}
let storage
const ctx=vm.createContext({document,localStorage:{getItem:()=>storage,setItem:(k,v)=>storage=v},setInterval(){},fetch:async path=>{assert.equal(path,'/api/tasks/hunt');return {ok:true,json:async()=>({data:[{id:'1234567890123456789',text:'test',username:'test'}]})}}})
vm.runInContext(script,ctx)
for(const [,fn] of html.matchAll(/onclick="(\w+)\(/g))assert.equal(typeof ctx[fn],'function',fn)
assert.match(ids.get('pet').innerHTML,/svg/)
ctx.wake();ctx.sleep()
await ctx.startHunt(3)
ids.get('results').children[0].children[0].children[1].onclick()
assert.equal(JSON.parse(storage).queue[0].url,'https://x.com/i/web/status/1234567890123456789')
delete process.env.SESSION_SECRET
assert.throws(()=>encrypt({}))
process.env.SESSION_SECRET='x'.repeat(40)
global.fetch=async url=>{assert.match(url,/max_results=10/);return {ok:true,json:async()=>({data:Array.from({length:10},(_,i)=>({id:String(i),author_id:'22'})),includes:{users:[{id:'22',username:'user',protected:false}]}})}}
for(const limit of [3,5]){
 let result
 await hunt({headers:{cookie:'yula_session='+encrypt({access_token:'mock',expires_at:Date.now()+10000})},method:'POST',body:{query:'AI',limit}},{json:r=>result=r})
 assert.equal(result.data.length,limit)
}
console.log('PASS')
import start from './api/auth/x/start.js'
import status from './api/x/status.js'
delete process.env.X_CLIENT_ID
const response={setHeader(){},status(code){this.code=code;return this},json(x){this.data=x}}
start({},response);assert.equal(response.code,503)
status({},response);assert.equal(response.data.ready,false)
const ui=fs.readFileSync('index.html','utf8')
const test=vm.createContext({document,localStorage:{getItem:()=>null,setItem(){}},clearInterval,window:{scrollTo(){}},setTimeout(){},clearTimeout(){}})
for(const [,id] of ui.matchAll(/ id="([^"]+)"/g))ids.set(id,el())
vm.runInContext(ui.split('<script>')[1].split('</script>')[0],test)
const run=s=>vm.runInContext(s,test)
assert.equal(run("parse('https://fake.x.com/b/status/1')"),null)
run("put(parse('https://x.com/a/status/11 AI'));put(parse('https://x.com/b/status/12 AI'));put(parse('https://x.com/b/status/13 AI'));put(parse('https://twitter.com/a/status/11?s=20'))")
assert.equal(run('db.list.length'),3)
assert.equal(run("score(db.list,'AI',2)[1].author"),'a')
assert.equal(run("score(db.list,'none',3).length"),0)
run('go(1);act(0,"liked");act(0,"liked");act(0,"liked")')
assert.equal(run('db.energy'),76)
run("db.mail=[{body:'https://x.com/b/status/77 Nice',incoming:true}];$('sheet').close=()=>{};accept(0)")
assert.equal(run('db.list[0].id'),'77')
console.log('Yula inbox + ranking + setup PASS')
