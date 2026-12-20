import {missing,decrypt,parseCookies} from '../_lib/x.js'
export default function handler(req,res){
 res.setHeader('Cache-Control','no-store')
 const absent=missing()
 const s=absent.length?null:decrypt(parseCookies(req).yula_session||'')
 res.json({ready:!absent.length,missing:absent,connected:Boolean(s?.access_token&&s.expires_at>Date.now())})
}
