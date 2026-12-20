import {decrypt,parseCookies,xFetch} from '../_lib/x.js'
export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store')
 const s=decrypt(parseCookies(req).yula_session||'')
 if(!s?.access_token)return res.status(401).json({error:'not_connected'})
 try{
 const {data:me}=await xFetch('/users/me?user.fields=protected',s.access_token)
 if(me.protected!==false)return res.status(403).json({error:'public_accounts_only'})
 const r=await xFetch('/users/'+me.id+'/tweets?max_results=10&exclude=retweets&tweet.fields=created_at,author_id',s.access_token)
 res.json({data:(r.data||[]).map(x=>({...x,username:me.username}))})
 }catch{res.status(502).json({error:'posts_unavailable'})}
}
