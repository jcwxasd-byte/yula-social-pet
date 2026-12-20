import {missing,baseUrl,encrypt,randomString,pkce,sessionCookie,X_AUTHORIZE,scopes} from '../../_lib/x.js'
export default function handler(req,res){
 res.setHeader('Cache-Control','no-store')
 if(missing().length)return res.status(503).json({error:'configuration_required',missing:missing()})
 const {verifier,challenge}=pkce(),state=randomString()
 const url=new URL(X_AUTHORIZE)
 url.search=new URLSearchParams({response_type:'code',client_id:process.env.X_CLIENT_ID,redirect_uri:baseUrl(req)+'/api/auth/x/callback',scope:scopes.join(' '),state,code_challenge:challenge,code_challenge_method:'S256'})
 res.setHeader('Set-Cookie',sessionCookie(encrypt({verifier,state,until:Date.now()+600000}),600))
 res.redirect(302,url.toString())
}
