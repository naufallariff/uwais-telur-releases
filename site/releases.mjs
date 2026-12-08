export const selectReleases = rows => rows.filter(r => !r.draft && !r.prerelease).sort((a,b)=>new Date(b.published_at)-new Date(a.published_at));
export const installer = r => (r.assets || []).find(a=>/\.exe$/i.test(a.name)) || (r.assets || []).find(a=>/\.msi$/i.test(a.name));
export function safeURL(value) { try { const u=new URL(value); return u.protocol==='https:' && u.hostname==='github.com' && u.pathname.startsWith('/naufallariff/uwais-telur-releases/') ? u.href : null; } catch { return null; } }
