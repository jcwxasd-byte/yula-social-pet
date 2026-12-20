import fs from 'node:fs'
import vm from 'node:vm'
import assert from 'node:assert/strict'
import hunt from './api/tasks/hunt.js'
import {encrypt} from './api/_lib/x.js'
const html=fs.readFileSync('index.html','utf8')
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
 await hunt({headers:{cookie:'yula_session='+encrypt({access_token:'mock'})},method:'POST',body:{query:'AI',limit}},{json:r=>result=r})
 assert.equal(result.data.length,limit)
}
console.log('PASS')
