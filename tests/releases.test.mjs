import {test} from 'node:test';
import assert from 'node:assert/strict';
import {selectReleases, installer, safeURL} from '../site/releases.mjs';
test('only published stable versions, newest publication first',()=>assert.deepEqual(selectReleases([{tag_name:'old',published_at:'2026-01-01'},{tag_name:'draft',draft:true},{tag_name:'beta',prerelease:true},{tag_name:'new',published_at:'2026-12-01'}]).map(r=>r.tag_name),['new','old']));
test('prefer Windows exe and exclude signatures; allow missing installer',()=>{assert.equal(installer({assets:[{name:'x.exe.sig'},{name:'x.msi'},{name:'x.exe'}]}).name,'x.exe');assert.equal(installer({assets:[]}),undefined)});
test('untrusted release links cannot execute code or redirect off GitHub',()=>{assert.equal(safeURL('javascript:alert(1)'),null);assert.equal(safeURL('https://evil.test/'),null);assert.equal(safeURL('https://github.com/naufallariff/uwais-telur-releases/releases'), 'https://github.com/naufallariff/uwais-telur-releases/releases')});
