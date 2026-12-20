import crypto from 'node:crypto';
const X_AUTHORIZE='https://x.com/i/oauth2/authorize';
const X_TOKEN='https://api.x.com/2/oauth2/token';
const API='https://api.x.com/2';
export const scopes=['users.read','tweet.read','follows.read'];
export function baseUrl(req){return process.env.APP_URL || `${req.headers['x-forwarded-proto']||'https'}://${req.headers.host}`}
export function sessionCookie(value,maxAge=3600){return `yula_session=${value}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${maxAge}`}
export function randomString(size=32){return crypto.randomBytes(size).toString('base64url')}
export function pkce(){const verifier=randomString(48);const challenge=crypto.createHash('sha256').update(verifier).digest('base64url');return {verifier,challenge}}
export function encrypt(payload){const key=crypto.createHash('sha256').update(sessionSecret()).digest();const iv=crypto.randomBytes(12);const cipher=crypto.createCipheriv('aes-256-gcm',key,iv);const body=Buffer.concat([cipher.update(JSON.stringify(payload),'utf8'),cipher.final()]);return Buffer.concat([iv,cipher.getAuthTag(),body]).toString('base64url')}
export function decrypt(token){try{const raw=Buffer.from(token,'base64url');const key=crypto.createHash('sha256').update(sessionSecret()).digest();const decipher=crypto.createDecipheriv('aes-256-gcm',key,raw.subarray(0,12));decipher.setAuthTag(raw.subarray(12,28));const result=JSON.parse(Buffer.concat([decipher.update(raw.subarray(28)),decipher.final()]).toString());return result.access_token&&!(result.expires_at>Date.now())?null:result}catch{return null}}
export function parseCookies(req){return Object.fromEntries((req.headers.cookie||'').split(';').filter(Boolean).map(v=>{const i=v.indexOf('=');return [v.slice(0,i).trim(),decodeURIComponent(v.slice(i+1))]}))}
export async function xFetch(path,token,options={}){const res=await fetch(API+path,{...options,headers:{Authorization:`Bearer ${token}`,...(options.headers||{})}});const data=await res.json().catch(()=>({}));if(!res.ok)throw new Error(data?.detail||data?.title||`X API ${res.status}`);return data}
export {X_AUTHORIZE,X_TOKEN,API};

function sessionSecret(){
 const key=process.env.SESSION_SECRET
 if(!key||key.length<32)throw Error('Session configuration required')
 return key
}
export function missing(){
 const keys=['X_CLIENT_ID','X_CLIENT_SECRET','SESSION_SECRET','APP_URL']
 return keys.filter(k=>{
 const v=process.env[k]?.trim()
 if(!v)return true
 if(k==='SESSION_SECRET')return v.length<32
 if(k==='APP_URL'){try{return !v.startsWith('https://')||new URL(v).origin!==v}catch{return true}}
 return false
 })
}
