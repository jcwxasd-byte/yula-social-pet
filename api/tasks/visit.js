import crypto from 'node:crypto';
import {decrypt,parseCookies} from '../_lib/x.js';
export default async function handler(req,res){
 if(req.method!=='POST')return res.status(405).json({error:'method_not_allowed'});
 const s=decrypt(parseCookies(req).yula_session||'');
 if(!s?.access_token)return res.status(401).json({error:'not_connected'});
 const target=String(req.body?.target_username||'').replace(/^@/,'').trim();
 const postId=req.body?.post_id?String(req.body.post_id):null;
 if(!target)return res.status(400).json({error:'target_username_required'});
 const task={task_id:crypto.randomUUID(),status:'awaiting_user_review',target_username:target,post_id:postId,created_at:new Date().toISOString(),external_action_sent:false};
 res.status(202).json(task);
}