import {run} from './core.mjs';import {readInput} from './input.mjs';
try{if(process.argv.length!==3)throw Error('Usage: node cli.mjs OPERATION < input.json');const r=run(process.argv[2],JSON.parse(await readInput(process.stdin)));console.log(JSON.stringify(r,null,2));if(r.status==='blocked')process.exitCode=2}catch(e){console.error('OpenLearning: '+e.message);process.exitCode=1}
