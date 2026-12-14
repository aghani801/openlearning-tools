export const normalize=value=>String(value??'').normalize('NFKC').toLowerCase().trim();
export function matches(project,query='',category=''){const q=normalize(query);const c=normalize(category);const hay=normalize([project.name,project.category,project.tag,project.description,...project.features].join(' '));return (!c||normalize(project.category)===c)&&q.split(/\s+/).filter(Boolean).every(word=>hay.includes(word));}
export function filterCatalog(projects,query='',category=''){return projects.filter(p=>matches(p,query,category));}
