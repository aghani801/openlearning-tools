import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const patterns=[/\beval\s*\(/,/\bnew\s+Function\s*\(/,/\bfetch\s*\(/,/\bXMLHttpRequest\b/,/\bWebSocket\b/,/\.innerHTML\s*=/,/\bdocument\.write\s*\(/,/\blocalStorage\b/,/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/,/gh[pousr]_[A-Za-z0-9]{30,}/];
for(const name of ['app.js','core.js','catalog.js','ai.js'])for(const p of patterns)if(p.test(read(name)))throw Error(name+': blocked pattern '+p);
const html=read('index.html')+read('ai.html');if(!html.includes("connect-src 'none'")||!html.includes("object-src 'none'")||/<script[^>]+https?:/i.test(html))throw Error('CSP or script policy failure.');
console.log('Hub source policy checks passed (heuristic, not malware certification).');
