import crypto from 'node:crypto';
import {decrypt,parseCookies,xFetch} from '../_lib/x.js';
export default async function handler(req,res){if(req.method!=='POST')return res.status(405).json({error:'method_not_allowed'});
const s=decrypt(parseCookies(req).yula_session||'');
if(!s?.access_token)return res.status(401).json({error:'not_connected'});
try{const q=String(req.body?.query||'').trim();
const limit=Math.min(Math.max(Number(req.body?.limit||3),1),10);
if(!q)return res.status(400).json({error:'query_required'});
const data=await xFetch('/tweets/search/recent?query='+encodeURIComponent(q+' -is:retweet')+'&max_results=10&expansions=author_id&user.fields=username,protected&tweet.fields=created_at,public_metrics,author_id',s.access_token);
res.json({task_id:crypto.randomUUID(),status:'complete',query:q,data:(data.data||[]).flatMap(post=>{const user=data.includes?.users?.find(u=>u.id===post.author_id);
return user?.protected===false?[{...post,username:user.username}]:[]}).slice(0,limit)})}catch(e){res.status(502).json({error:e.message})}}
