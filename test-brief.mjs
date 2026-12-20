import fs from 'node:fs'
import vm from 'node:vm'
import assert from 'node:assert/strict'
const nodes={}
const c=vm.createContext({document:{getElementById:id=>nodes[id]??={classList:{add(){}},close(){},showModal(){}}},window:{scrollTo(){}},setTimeout(){},clearTimeout(){},clearInterval(){},localStorage:{getItem(){},setItem(){}}})
const run=s=>vm.runInContext(s,c)
run(fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0])
assert.equal(run('template'),fs.readFileSync('GROK-BOT.md','utf8'))
assert.match(nodes.view.innerHTML,/交给 Grok/)
const one={url:'https://x.com/test/status/123',claim:'<script>alert()',why:'why',check:'check',ask:'ask'}
c.raw=JSON.stringify([one,one,{...one,url:'https://fake.x.com/test/status/12'}])
run("bring('topic',raw)")
assert.equal(run('rows.length'),1)
assert(!nodes.view.innerHTML.includes('<script>'))
run('follow(0,0)')
assert.match(run("task('topic')"),/"follow":true/)
assert.match(run("bring('topic',raw)"),/看过/)
c.raw=JSON.stringify([{...one,url:'https://x.com/test/status/456'}])
run("bring('topic',raw)")
assert.match(nodes.view.innerHTML,/旧帖/)
assert.match(run("bring('topic','{}')"),/格式/)
console.log('PASS template, deduplication, escaping, memory, previous evidence')
