import {createServer} from 'node:http';import {randomBytes,timingSafeEqual} from 'node:crypto';import {pathToFileURL} from 'node:url';import {run} from './core.mjs';import {readInput,MAX_INPUT} from './input.mjs';
export function createLocalApi(token){
 if(typeof token!=='string'||!/^[a-f0-9]{64}$/.test(token))throw Error('Invalid local API token');
 const expected=Buffer.from('Bearer '+token);
 return createServer({requestTimeout:10000,headersTimeout:5000,maxHeaderSize:8192},async(req,res)=>{
  res.setHeader('Content-Type','application/json; charset=utf-8');res.setHeader('Cache-Control','no-store');res.setHeader('X-Content-Type-Options','nosniff');
  const reply=(status,body)=>{res.writeHead(status);res.end(JSON.stringify(body))};
  if(!/^127\.0\.0\.1:\d+$/.test(req.headers.host||'')||req.headers.origin||req.headers['sec-fetch-site'])return reply(403,{error:'Local clients only'});
  const supplied=Buffer.from(req.headers.authorization||'');if(supplied.length!==expected.length||!timingSafeEqual(supplied,expected))return reply(401,{error:'Unauthorized'});
  const match=/^\/v1\/([a-z-]+)$/.exec(req.url||'');if(req.method!=='POST'||!match)return reply(404,{error:'Use POST /v1/operation'});
  if(req.headers['content-type']!=='application/json')return reply(415,{error:'Expected application/json'});
  if(Number(req.headers['content-length'])>MAX_INPUT)return reply(413,{error:'Input too large'});
  try{reply(200,run(match[1],JSON.parse(await readInput(req))))}catch{if(!res.destroyed)reply(400,{error:'Invalid or oversized input'})}
 });
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){const token=randomBytes(32).toString('hex'),s=createLocalApi(token);s.listen(0,'127.0.0.1',()=>console.error('Local API: http://127.0.0.1:'+s.address().port+'\nPrivate bearer token: '+token))}
