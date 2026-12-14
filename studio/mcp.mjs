// Experimental stdio subset; no filesystem or network tools.
import {operations,run} from './core.mjs';import {MAX_INPUT} from './input.mjs';import {pathToFileURL} from 'node:url';
const versions=['2025-11-25','2025-06-18','2025-03-26','2024-11-05'],names=Object.keys(operations);
export function handle(m){
 const valid=m&&typeof m==='object'&&!Array.isArray(m)&&m.jsonrpc==='2.0'&&typeof m.method==='string',id=valid?m.id??null:null;
 const error=(code,message)=>({jsonrpc:'2.0',id,error:{code,message}}),ok=result=>({jsonrpc:'2.0',id,result});
 if(!valid)return error(-32600,'Invalid request');if(!Object.hasOwn(m,'id'))return null;if(id!==null&&typeof id!=='string'&&typeof id!=='number')return error(-32600,'Invalid ID');
 switch(m.method){case 'initialize':return ok({protocolVersion:versions.includes(m.params?.protocolVersion)?m.params.protocolVersion:versions[0],capabilities:{tools:{}},serverInfo:{name:'openlearning-studio',version:'0.1.0'}});
 case 'ping':return ok({});case 'tools/list':return ok({tools:names.map(n=>({name:n.replaceAll('-','_'),description:'Run local '+n+' check on explicit input JSON.',inputSchema:{type:'object',properties:{input:{type:'object'}},required:['input'],additionalProperties:false}}))});
 case 'tools/call':{const op=names.find(n=>n.replaceAll('-','_')===m.params?.name);if(!op)return error(-32602,'Unknown tool');try{return ok({content:[{type:'text',text:JSON.stringify(run(op,m.params?.arguments?.input))}]})}catch{return ok({isError:true,content:[{type:'text',text:'Invalid input; inspect example JSON.'}]})}}
 default:return error(-32601,'Method not found')}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){let b=Buffer.alloc(0);for await(const c of process.stdin){b=Buffer.concat([b,c]);let i;while((i=b.indexOf(10))!==-1){if(i>MAX_INPUT){console.error('MCP input too large');process.exit(1)}const line=b.subarray(0,i);b=b.subarray(i+1);if(!line.length)continue;let r;try{r=handle(JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(line)))}catch{r={jsonrpc:'2.0',id:null,error:{code:-32700,message:'Parse error'}}}if(r)console.log(JSON.stringify(r))}if(b.length>MAX_INPUT){console.error('MCP input too large');process.exit(1)}}}
