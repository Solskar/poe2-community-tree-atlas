const ORIGIN = 'https://solskar.github.io';
const MAX = 256 * 1024;
const BASE = 'poe2-05-10preview-20261130-1137';
const fields = ['matches','newNodes','edges','nodeDetails'];
const headers = {'Access-Control-Allow-Origin':ORIGIN,'Access-Control-Allow-Methods':'POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type','Vary':'Origin','Cache-Control':'no-store','Content-Type':'application/json'};
const reply = (status, data) => new Response(JSON.stringify(data),{status,headers});
export function valid(p){
 if(!p || typeof p !== 'object' || Array.isArray(p) || p.schema !== 'poe2-tree-community-v7' || p.baseline !== BASE || p.scope !== 'contribution') return false;
 if(Object.keys(p).some(k=>!['schema','baseline','scope','contributor','note',...fields].includes(k))) return false;
 if(!fields.every(k=>Array.isArray(p[k]) && p[k].every(r=>r && typeof r==='object' && !Array.isArray(r)))) return false;
 const count=fields.reduce((n,k)=>n+p[k].length,0);
 return count>0 && count<=3000;
}
export default {async fetch(req,env){
 if(new URL(req.url).pathname !== '/submit') return reply(404,{error:'Not found'});
 if(req.headers.get('Origin') !== ORIGIN) return reply(403,{error:'Origin not allowed'});
 if(req.method==='OPTIONS') return new Response(null,{status:204,headers});
 if(req.method!=='POST') return reply(405,{error:'Method not allowed'});
 if(!env.SUBMIT_LIMIT || !env.INBOX) return reply(503,{error:'Inbox not configured'});
 const limit=await env.SUBMIT_LIMIT.limit({key:req.headers.get('CF-Connecting-IP')||'unknown'});
 if(!limit.success) return reply(429,{error:'Too many submissions; try again later'});
 if(!req.headers.get('Content-Type')?.toLowerCase().startsWith('application/json')) return reply(415,{error:'JSON required'});
 if(Number(req.headers.get('Content-Length'))>MAX) return reply(413,{error:'Contribution too large'});
 try {
  if(!req.body) return reply(400,{error:'Empty request'});
  const reader=req.body.getReader(), chunks=[]; let size=0;
  while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>MAX){await reader.cancel();return reply(413,{error:'Contribution too large'});}chunks.push(value);}
  const bytes=new Uint8Array(size);let offset=0;for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.length;}
  let body;try{body=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes));}catch{return reply(400,{error:'Invalid JSON'});}
  if(body?.terms!=='CC0-original-observations-v1' || !valid(body.packet)) return reply(400,{error:'Invalid contribution or missing terms'});
  const payload=JSON.stringify(body.packet,null,2);
  const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(payload));
  const id=Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('');
  await env.INBOX.put('pending/'+id+'.json',payload,{httpMetadata:{contentType:'application/json'},customMetadata:{terms:body.terms}});
  return reply(200,{ok:true,id});
 }catch{return reply(503,{error:'Submission unavailable; download your JSON instead'});}
}};
