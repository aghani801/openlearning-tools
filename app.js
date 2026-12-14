import {filterCatalog} from './core.js';
import {projects} from './catalog.js';
const $=id=>document.getElementById(id);
const cards=Array.from(document.querySelectorAll('[data-id]'));
function render(){const visible=new Set(filterCatalog(projects,$('search').value,$('category').value).map(p=>p.id));for(const card of cards)card.hidden=!visible.has(card.dataset.id);$('result-count').textContent=visible.size+' '+(visible.size===1?'tool':'tools');$('empty').hidden=visible.size!==0;}
$('filters').hidden=false;
$('search').addEventListener('input',render);
$('category').addEventListener('change',render);
$('reset').addEventListener('click',()=>{$('search').value='';$('category').value='';render();$('search').focus();});
render();
