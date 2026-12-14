import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import {projects} from '../catalog.js';import {filterCatalog} from '../core.js';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('five unique project identifiers',()=>{assert.equal(projects.length,5);assert.equal(new Set(projects.map(p=>p.id)).size,5);});
test('JSON and JS catalogs match',()=>assert.deepEqual(JSON.parse(read('catalog.json')),projects));
test('historical test total',()=>assert.equal(projects.reduce((n,p)=>n+p.tests,0),35));
test('empty query returns all',()=>assert.equal(filterCatalog(projects,'  ').length,5));
test('case insensitive search',()=>assert.equal(filterCatalog(projects,'SCORM')[0].id,'open-scorm-toolkit'));
test('multi word query',()=>assert.equal(filterCatalog(projects,'subtitle translation')[0].id,'open-elearning-localization'));
test('category and query intersect',()=>assert.equal(filterCatalog(projects,'contrast','Quality assurance').length,1));
test('no results',()=>assert.equal(filterCatalog(projects,'unmatched text','Analytics').length,0));
test('static cards, links and safe destinations match catalog',()=>{const html=read('index.html');for(const p of projects){assert.ok(html.includes('data-id="'+p.id+'"'));for(const k of ['live','source','checks','deployment']){assert.ok(html.includes('href="'+p[k]+'"'));assert.ok(['github.com','aghani801.github.io'].includes(new URL(p[k]).hostname));assert.equal(new URL(p[k]).protocol,'https:');}}});

test('local WebP previews have valid RIFF container lengths and matching image paths',()=>{const html=read('index.html');for(const p of projects){const path='docs/previews/'+p.id+'.webp';const bytes=readFileSync(new URL('../'+path,import.meta.url));assert.equal(bytes.toString('ascii',0,4),'RIFF');assert.equal(bytes.toString('ascii',8,12),'WEBP');assert.equal(bytes.readUInt32LE(4)+8,bytes.length);assert.ok(html.includes('src="'+path+'"'));}});
