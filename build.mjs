import {readFileSync as read,writeFileSync as write,mkdirSync,cpSync} from 'node:fs'
mkdirSync('dist/server',{recursive:true})
mkdirSync('dist/.openai',{recursive:true})
cpSync('drizzle','dist/drizzle',{recursive:true})
cpSync('.openai/hosting.json','dist/.openai/hosting.json')
const pages=Object.fromEntries(['index.html','classic.html'].map(f=>[f,read(f,'utf8')]))
pages["install"]=read("install.html","utf8").replace("__SOURCE__",()=>JSON.stringify(read("safari/cat.js","utf8")).replaceAll("<","\\u003c"))
write('dist/server/index.js','const pages='+JSON.stringify(pages)+';\n'+read('worker.mjs','utf8'))
