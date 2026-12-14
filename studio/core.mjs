// Pure local checks. No network, filesystem, model calls or execution of supplied content.
const fail=(message)=>{throw new Error(message)};
const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const arr=(x,n)=>Array.isArray(x)&&x.length<=1000?x:fail(n+' must be an array of at most 1000 items');
const str=(x,n)=>typeof x==='string'&&x.length<=100000?x:fail(n+' must be bounded text');
const num=(x,n,min=0,max=1e12)=>typeof x==='number'&&Number.isFinite(x)&&x>=min&&x<=max?x:fail(n+' out of range');
const id=x=>typeof x==='string'&&/^[A-Za-z0-9][A-Za-z0-9_.-]{0,79}$/.test(x)?x:fail('Invalid ID');
const map=(x,n)=>{const m=new Map();for(const a of arr(x,n)){if(!obj(a))fail('Expected object');const k=id(a.id);if(m.has(k))fail('Duplicate ID: '+k);m.set(k,a)}return m};
export const bytes=x=>new TextEncoder().encode(x).length;
const issue=(severity,code,subject,message)=>({severity,code,subject,message});
const report=(operation,findings,details)=>({operation,status:findings.some(x=>x.severity==='error')?'blocked':findings.length?'needs-review':'checks-passed',findings,details});
function alignment(x){
 const o=map(x.objectives,'objectives'), l=map(x.lessons,'lessons'),a=map(x.assessments,'assessments'),f=[],c=new Map([...o.keys()].map(k=>[k,{objective:k,lessons:[],assessments:[]}]));
 if(!o.size)f.push(issue('error','NO_OBJECTIVES','project','At least one objective required'));
 for(const [kind,m] of [['lessons',l],['assessments',a]])for(const [k,v] of m){const refs=arr(v.objectives,'objective links').map(id);if(!refs.length)f.push(issue('warning','UNMAPPED',k,'No objective mapped'));for(const r of new Set(refs)){if(!c.has(r))f.push(issue('error','UNKNOWN_OBJECTIVE',k,'Unknown objective '+r));else c.get(r)[kind].push(k)}}
 for(const v of c.values()){if(!v.lessons.length)f.push(issue('error','NO_LESSON',v.objective,'No supporting lesson'));if(!v.assessments.length)f.push(issue('error','NO_ASSESSMENT',v.objective,'No assessment evidence'))}
 return report('alignment',f,{coverage:[...c.values()],limitation:'Coverage does not demonstrate mastery or instructional quality.'});
}
const placeholders=s=>(s.match(/\{\{[A-Za-z0-9_.-]+\}\}|\{[A-Za-z0-9_.-]+\}|%(?:\d+\$)?[sdif]/g)||[]).sort();
function localization(x){
 const s=map(x.source,'source'),t=map(x.target,'target'),f=[];
 for(const [k,v] of s){const a=str(v.text,'source text');if(!t.has(k)){f.push(issue('error','MISSING_TARGET',k,'Missing translation'));continue}const b=str(t.get(k).text,'target text');if(a.trim()&&!b.trim())f.push(issue('error','EMPTY_TARGET',k,'Empty translation'));if(JSON.stringify(placeholders(a))!==JSON.stringify(placeholders(b)))f.push(issue('error','TOKEN_MISMATCH',k,'Placeholder multiplicity differs'));if(a.length&&b.length/a.length>1.5)f.push(issue('warning','EXPANSION',k,'Inspect target layout: text exceeds 150% of source length'))}
 for(const [k,v] of t){str(v.text,'target text');if(!s.has(k))f.push(issue('warning','EXTRA_TARGET',k,'No source ID'))}
 return report('localization',f,{source:s.size,target:t.size,limitation:'Named brace and printf placeholders only. Human language review required.'});
}
function branching(x){
 const n=map(x.nodes,'nodes'),start=id(x.start),f=[],forward=new Map(),reverse=new Map([...n.keys()].map(k=>[k,[]])),ends=[];
 if(!n.has(start))f.push(issue('error','UNKNOWN_START',start,'Start does not exist'));
 for(const [k,v] of n){if(typeof v.terminal!=='boolean')fail('terminal must be boolean');const edges=[...new Set(arr(v.next,'choices').map(id))];forward.set(k,edges);if(v.terminal){ends.push(k);if(edges.length)f.push(issue('error','TERMINAL_EDGE',k,'Terminal has outgoing choices'))}else if(!edges.length)f.push(issue('error','DEAD_END',k,'No choices'));for(const e of edges){if(!n.has(e))f.push(issue('error','BROKEN_EDGE',k,'Unknown destination '+e));else reverse.get(e).push(k)}}
 const walk=(seeds,g)=>{const seen=new Set(seeds),q=[...seeds];for(let i=0;i<q.length;i++)for(const k of g.get(q[i])||[])if(n.has(k)&&!seen.has(k)){seen.add(k);q.push(k)}return seen};
 const reached=walk(n.has(start)?[start]:[],forward),finish=walk(ends,reverse);
 for(const k of n.keys()){if(!reached.has(k))f.push(issue('warning','UNREACHABLE',k,'Not reachable from start'));else if(!finish.has(k))f.push(issue('error','NO_COMPLETION_PATH',k,'No path to a terminal'))}
 return report('branching',f,{nodes:n.size,reachable:reached.size,terminal:ends.length,limitation:'Does not guarantee termination for every possible learner choice.'});
}
function offline(x){
 const a=map(x.assets,'assets'),speed=num(x.mbps,'mbps',0.001,100000),threshold=num(x.largeBytes??5000000,'largeBytes',1),f=[];let total=0;
 for(const [k,v] of a){const size=num(v.bytes,'asset bytes');if(!Number.isInteger(size)||typeof v.remote!=='boolean')fail('Expected integer bytes and boolean remote');total+=size;if(v.remote)f.push(issue('error','REMOTE_DEPENDENCY',k,'Offline access requires review'));if(size>threshold)f.push(issue('warning','LARGE_ASSET',k,'Asset exceeds size threshold'))}
 return report('offline',f,{totalBytes:total,idealSeconds:total*8/(speed*1e6),limitation:'Inventory estimate excludes overhead; not actual offline execution.'});
}
const secret=/-----BEGIN [A-Z ]*PRIVATE KEY-----|(?:sk-(?:proj-)?|gh[pousr]_)[A-Za-z0-9_-]{20,}|(?:password|api[_ -]?key|secret)\s*[:=]\s*[^ \r\n]{8,}/i;
function contextBudget(x){
 const m=map(x.blocks,'blocks'),budget=num(x.maxBytes,'maxBytes',1,1e7),f=[],selected=[],omitted=[],seen=new Map();let total=0,used=0;
 const a=[...m.values()].map(v=>{const content=str(v.text,'block text');if(typeof v.required!=='boolean')fail('required must be boolean');return {id:v.id,text:content,required:v.required,priority:num(v.priority??0,'priority',0,100),bytes:bytes(content)}});
 for(const v of a){total+=v.bytes;if(secret.test(v.text))f.push(issue('error','POSSIBLE_SECRET',v.id,'Review possible credential before sharing'))}
 a.sort((a,b)=>Number(b.required)-Number(a.required)||b.priority-a.priority);
 for(const v of a){if(!v.required&&seen.has(v.text)){omitted.push({id:v.id,reason:'exact duplicate',aliasOf:seen.get(v.text)});continue}if(!v.required&&used+v.bytes>budget){omitted.push({id:v.id,reason:'budget'});continue}selected.push({id:v.id,bytes:v.bytes,required:v.required});used+=v.bytes;seen.set(v.text,v.id)}
 if(used>budget)f.push(issue('error','REQUIRED_OVER_BUDGET','context','Required evidence exceeds budget; do not silently truncate'));
 return report('context-budget',f,{totalBytes:total,selectedBytes:used,budgetBytes:budget,selected,omitted,illustrativeTokens:Math.ceil(used/4),limitation:'Exact UTF-8 text bytes only. Bytes/4 is a rough illustration, not a tokenizer or billing prediction; no content returned or sent.'});
}
function usageCost(x){
 const input=num(x.input,'input'),cached=num(x.cached,'cached'),output=num(x.output,'output');
 if(![input,cached,output].every(Number.isInteger)||cached>input)fail('Invalid token counts');
 const rates={input:num(x.inputRate,'input rate',0,1e6),cached:num(x.cachedRate,'cached rate',0,1e6),output:num(x.outputRate,'output rate',0,1e6)};
 return report('usage-cost',[],{counts:{input,cached,output},rates,estimatedUSD:((input-cached)*rates.input+cached*rates.cached+output*rates.output)/1e6,limitation:'User-supplied USD per million tokens, excludes cache writes, tools and other fees.'});
}
function release(x){
 const m=map(x.checks,'checks'),f=[];if(!m.size)f.push(issue('error','NO_EVIDENCE','release','No checks supplied'));
 for(const [k,v] of m){if(!['pass','fail','pending'].includes(v.status))fail('Invalid gate status');if(v.status!=='pass'||!str(v.evidence??'','evidence').trim())f.push(issue('error','GATE_OPEN',k,'Gate not passed with evidence'))}
 if(x.humanApproved!==true)f.push(issue('error','HUMAN_REVIEW','release','Human approval not recorded'));
 return report('release',f,{checks:m.size,limitation:'Self-reported evidence not independently authenticated; does not publish.'});
}
export const operations=Object.freeze({alignment,localization,branching,offline,'context-budget':contextBudget,'usage-cost':usageCost,release});
export function run(operation,input){if(typeof operation!=='string'||!Object.hasOwn(operations,operation))fail('Unknown operation');if(!obj(input))fail('Input must be an object');return operations[operation](input)}
